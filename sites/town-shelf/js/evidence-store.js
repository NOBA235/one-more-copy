// Caller-side EvidenceStore for One More Copy (Town Shelf).
//
// Invariants:
// 1. Live mode starts with an EMPTY peer evidence store (never imports peer fixtures).
// 2. Records from external origins are accepted ONLY from verified ActionRegistry tool
//    executions whose true action origin matches the record's sourceOrigin AND pass
//    relay-core schema validation.
// 3. Declined or excluded origins have their data purged and are NEVER reused.
// 4. Verified tool receipts, consent decisions, network URLs, source revisions, and
//    edition validation rules are tracked separately from free-form model prose.

import { validateRelayRecord } from "./vendor/relay-core/index.js";
import { PARTNER_BOARDS } from "./town-board.js";

function originOf(url) {
  try {
    return new URL(url).origin;
  } catch {
    return String(url || "");
  }
}

export class EvidenceStore {
  constructor(localOrigin = "http://127.0.0.1:8080") {
    this.localOrigin = localOrigin;
    this.resetLive();
  }

  resetLive() {
    this.boards = new Map();
    this.recordsByBoard = new Map();
    this.receipts = [];
    this.consentLog = [];
    this.editionChecks = [];
    this.networkFetches = [];
    this.validationWarnings = [];

    for (const partner of PARTNER_BOARDS) {
      this.boards.set(partner.boardId, {
        boardId: partner.boardId,
        boardName: partner.boardName,
        origin: partner.origin,
        networkUrl: partner.networkUrl,
        pageUrl: partner.pageUrl,
        stockFormatLabel: partner.stockFormatLabel,
        purpose: partner.purpose,
        status: "not_contacted", // not_contacted | approved_connected | declined | unreachable
        sourceRevision: null,
        lastCheckedAt: null,
        error: null,
        fetchedUrls: null,
      });
    }
  }

  setLocalBoard(townState, receipt = null) {
    this.boards.set(townState.boardId, {
      boardId: townState.boardId,
      boardName: townState.boardName,
      origin: townState.sourceOrigin || this.localOrigin,
      networkUrl: `${(townState.sourceOrigin || this.localOrigin).replace(/\/$/, "")}/town_shelf`,
      pageUrl: `${(townState.sourceOrigin || this.localOrigin).replace(/\/$/, "")}/`,
      stockFormatLabel: "Exact edition codes",
      purpose: "Local main campus board (same origin).",
      status: "local_connected",
      sourceRevision: townState.sourceRevision,
      lastCheckedAt: new Date().toISOString(),
      error: null,
      fetchedUrls: null,
    });
    this.ingestValidatedRecords(townState.boardId, townState.sourceOrigin || this.localOrigin, townState.records || []);
    if (receipt) {
      this.recordReceipt(receipt);
    }
  }

  ingestValidatedRecords(boardId, expectedOrigin, candidateRecords) {
    const verified = [];
    const expectedNorm = originOf(expectedOrigin);
    for (const raw of candidateRecords || []) {
      const issues = validateRelayRecord(raw);
      if (issues.some((i) => i.severity === "error")) {
        this.validationWarnings.push({
          time: new Date().toISOString(),
          boardId,
          message: `Rejected invalid record ${raw?.requestId || "(unknown)"}: ${issues.map((i) => i.message).join(" ")}`,
        });
        continue;
      }
      if (originOf(raw.sourceOrigin) !== expectedNorm) {
        this.validationWarnings.push({
          time: new Date().toISOString(),
          boardId,
          message: `Rejected record ${raw.requestId} because sourceOrigin (${raw.sourceOrigin}) did not match verified action origin (${expectedOrigin}).`,
        });
        continue;
      }
      if (raw.boardId !== boardId) {
        this.validationWarnings.push({
          time: new Date().toISOString(),
          boardId,
          message: `Rejected record ${raw.requestId} because boardId (${raw.boardId}) did not match board (${boardId}).`,
        });
        continue;
      }
      verified.push(structuredClone(raw));
    }
    this.recordsByBoard.set(boardId, verified);
    return verified;
  }

  recordConsent({ boardId = null, peerOrigin, peerLabel, decision, via = "ui", requestPreview = "" }) {
    const normalized = originOf(peerOrigin);
    this.consentLog.push({
      id: `consent-${this.consentLog.length + 1}`,
      time: new Date().toISOString(),
      boardId,
      peerOrigin: normalized || peerOrigin,
      peerLabel,
      decision,
      via,
      requestPreview: String(requestPreview || "").slice(0, 140),
    });

    const board = this.findBoardByOriginOrId(boardId, peerOrigin);
    if (board && decision === "decline") {
      board.status = "declined";
      board.error = "Contact declined by donor. No data fetched or reused from this origin.";
      board.sourceRevision = null;
      board.lastCheckedAt = new Date().toISOString();
      // NEVER reuse previously fetched records after a decline on a fresh run!
      this.recordsByBoard.delete(board.boardId);
    }
  }

  recordNetworkFetch({ peerOrigin, network, fetchedUrls, status = "ok", error = null }) {
    this.networkFetches.push({
      id: `fetch-${this.networkFetches.length + 1}`,
      time: new Date().toISOString(),
      peerOrigin,
      network,
      fetchedUrls: fetchedUrls || null,
      status,
      error,
    });
    const board = this.findBoardByOriginOrId(null, peerOrigin);
    if (board) {
      if (status === "ok" && fetchedUrls) {
        board.fetchedUrls = fetchedUrls;
      } else if (status === "error") {
        board.status = "unreachable";
        board.error = error || "Peer site could not be fetched or validated.";
        board.lastCheckedAt = new Date().toISOString();
        this.recordsByBoard.delete(board.boardId);
      }
    }
  }

  recordEditionCheck(check) {
    if (!check || typeof check !== "object") return;
    this.editionChecks.push({
      id: `edcheck-${this.editionChecks.length + 1}`,
      time: new Date().toISOString(),
      boardId: check.boardId || "unknown",
      status: check.status || (check.ok ? "verified" : "incompatible"),
      query: check.query || check.title || "",
      canonicalCode: check.code || check.mapping?.canonicalCode || null,
      rule: check.rule || check.mapping?.rule || null,
      reason: check.reason || null,
      sourceRevision: check.sourceRevision || null,
    });
  }

  recordReceipt(receipt) {
    this.receipts.push({
      id: `rcpt-${this.receipts.length + 1}`,
      time: new Date().toISOString(),
      requestId: receipt.requestId || "",
      action: receipt.action || "",
      origin: receipt.origin || "",
      effect: receipt.effect || "read",
      status: receipt.status || "succeeded",
      summary: receipt.summary || "",
      sourceRevision: receipt.sourceRevision || null,
    });
    if (this.receipts.length > 60) {
      this.receipts = this.receipts.slice(-60);
    }
  }

  /**
   * Called automatically by Town Shelf's runtime observer whenever ANY ActionRegistry
   * action completes (local or remote partner bridge).
   */
  ingestActionExecution(entry, receipt) {
    if (!entry || !receipt) return false;
    const actionOrigin = originOf(entry.base);
    const result = receipt.result;

    this.recordReceipt({
      requestId: receipt.requestId,
      action: `${entry.network}#${entry.name}`,
      origin: actionOrigin,
      effect: entry.effect,
      status: receipt.status,
      sourceRevision: result?.sourceRevision || null,
      summary:
        receipt.status === "succeeded"
          ? result?.records
            ? `Verified ${result.records.length} record(s) from ${result.boardName || entry.network} (${result.sourceRevision || "rev?"})`
            : result?.mapping?.rule || result?.rule || result?.reason || result?.message || "Completed"
          : receipt.error || receipt.status,
    });

    if (receipt.status !== "succeeded" || !result || typeof result !== "object") {
      return false;
    }

    if (entry.name === "get_board_state" && typeof result.boardId === "string" && Array.isArray(result.records)) {
      const board = this.findBoardByOriginOrId(result.boardId, actionOrigin);
      if (board && originOf(board.origin) === actionOrigin) {
        const verified = this.ingestValidatedRecords(board.boardId, actionOrigin, result.records);
        board.status = board.boardId === "town-shelf" ? "local_connected" : "approved_connected";
        board.sourceRevision = result.sourceRevision || board.sourceRevision;
        board.lastCheckedAt = new Date().toISOString();
        board.error = null;
        return verified.length >= 0;
      }
      if (result.boardId === "town-shelf" && actionOrigin === originOf(this.localOrigin)) {
        this.setLocalBoard(result);
        return true;
      }
    }

    if (
      entry.name === "validate_catalog_edition" ||
      entry.name === "validate_course_label" ||
      entry.name === "validate_title_edition"
    ) {
      this.recordEditionCheck(result);
      return true;
    }

    return false;
  }

  markBoardUnreachable(boardId, message) {
    const board = this.boards.get(boardId);
    if (!board) return;
    board.status = "unreachable";
    board.error = message;
    board.lastCheckedAt = new Date().toISOString();
    this.recordsByBoard.delete(boardId);
  }

  findBoardByOriginOrId(boardId, originOrHost) {
    if (boardId && this.boards.has(boardId)) {
      return this.boards.get(boardId);
    }
    const targetOrigin = originOf(originOrHost);
    const targetHost = String(originOrHost || "").replace(/^https?:\/\//i, "").replace(/\/.*$/, "");
    for (const board of this.boards.values()) {
      if (originOf(board.origin) === targetOrigin) {
        return board;
      }
      try {
        if (new URL(board.origin).host === targetHost) {
          return board;
        }
      } catch {
        // ignore
      }
    }
    return null;
  }

  allVerifiedRecords() {
    const all = [];
    for (const [boardId, records] of this.recordsByBoard.entries()) {
      const board = this.boards.get(boardId);
      if (board && (board.status === "declined" || board.status === "unreachable")) {
        continue;
      }
      all.push(...records);
    }
    return all;
  }

  approvedRecordsMap() {
    return new Map(this.allVerifiedRecords().map((r) => [r.requestId, r]));
  }

  boardList() {
    return [...this.boards.values()].map((b) => ({
      ...b,
      recordCount: (this.recordsByBoard.get(b.boardId) || []).length,
    }));
  }

  snapshot() {
    return {
      boards: this.boardList(),
      records: this.allVerifiedRecords(),
      receipts: [...this.receipts],
      consentLog: [...this.consentLog],
      editionChecks: [...this.editionChecks],
      networkFetches: [...this.networkFetches],
      validationWarnings: [...this.validationWarnings],
    };
  }
}
