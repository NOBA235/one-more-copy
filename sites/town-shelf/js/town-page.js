// Town Shelf Page Controller (singleton App.page).
// Shared identically by the React UI, site.js, site-actions.js, and Node integration tests.
//
// Enforces:
// - Live mode starts with an EMPTY peer evidence store (zero partner fixtures imported).
// - Example mode dynamically imports ./example-snapshot.js into a strictly separate session.
// - Real 3-origin peer contact happens ONLY after explicit visitor consent, using the
//   official runtime's resolveRemote + ActionBridgeClient (or Neuro SAN agent tool calls).
// - All handoff recommendations come from the exact bounded solver in relay-core.

import {
  resolveApprovedRecordIds,
  solveRelayPlan,
} from "./vendor/relay-core/index.js";
import { EvidenceStore } from "./evidence-store.js";
import { DEFAULT_TOWN_DATA, PARTNER_BOARDS, TownBoard } from "./town-board.js";

const DEFAULT_CANDIDATE_CODES = ["OS3", "NET4", "CPP5"];

export class TownPage {
  constructor() {
    const origin =
      typeof location !== "undefined" && location.origin !== "null"
        ? location.origin
        : "http://127.0.0.1:8080";
    this.origin = origin;
    this.townBoard = new TownBoard(DEFAULT_TOWN_DATA, origin);
    this.evidence = new EvidenceStore(origin);
    this.evidence.setLocalBoard(this.townBoard.publicState(), {
      requestId: "local-boot-0",
      action: "town_shelf#get_board_state",
      origin,
      effect: "read",
      status: "succeeded",
      sourceRevision: this.townBoard.data.sourceRevision,
      summary: `Loaded ${this.townBoard.normalizedRecords().length} local Town Shelf records (same origin).`,
    });

    this.mode = "live"; // "live" | "example"
    this.exampleData = null;

    // Separate scenario settings per mode so Example & Live sessions never leak into each other!
    this.sessions = {
      live: this.createDefaultScenarioState(),
      example: this.createDefaultScenarioState(),
    };

    this.version = 0;
    this.savedProposals = [];
    this.runtimeEngine = null;
    this.providerDisclosure = "No LLM key active — deterministic solver and direct bridge reads run locally in your browser. When you configure an LLM provider in AI model settings, your chat text and verified tool results go only to that selected provider.";
    this.listeners = new Set();

    // Load fresh Town Shelf disk records if running in browser (same origin only!).
    if (typeof DOMParser !== "undefined") {
      void this.refreshLocalBoard();
    }
  }

  createDefaultScenarioState() {
    return {
      candidateCodes: [...DEFAULT_CANDIDATE_CODES],
      excludedBoardIds: [],
      droppedPledgeCopyIds: [],
      selectedCandidateId: null,
      selectedPathIdByCandidate: {},
      lastUpdatedAt: new Date().toISOString(),
      statusAnnouncement: "",
      rejectedAgentRecordIds: [],
    };
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify() {
    const snap = this.getUiSnapshot();
    for (const listener of this.listeners) {
      try {
        listener(snap);
      } catch (err) {
        console.error("TownPage listener error", err);
      }
    }
  }

  attachEngine(engine) {
    this.runtimeEngine = engine;
    this.updateProviderDisclosure();
    this.notify();
  }

  updateProviderDisclosure() {
    if (!this.runtimeEngine) return;
    const router = this.runtimeEngine.userRouter?.baseUrl || this.runtimeEngine.top?.manifest?.llm_router?.base_url || "";
    const model = this.runtimeEngine.modelOverride || this.runtimeEngine.callerModel?.() || "alibaba/qwen3.8-flash";
    const funded = Boolean(this.runtimeEngine.publisherFundedLLM);
    const hasKey = Boolean(this.runtimeEngine.byokKey && this.runtimeEngine.byokKey !== "demo");
    if (funded && !hasKey) {
      this.providerDisclosure = `Site-funded relay active (${router}, model ${model}). Chat text and verified board records go to this relay only; no visitor key is sent and peer origins never receive credentials.`;
    } else if (hasKey) {
      this.providerDisclosure = `Visitor BYOK active (${router}, model ${model}). Your key is sent ONLY to this router — never to Hill Book Bank, River Exchange, URLs, prompts, or traces.`;
    } else {
      this.providerDisclosure = `No LLM key configured yet. Direct bridge reads & the exact solver run locally with no key; add a key in AI model settings below to run natural-language agent chat via ${router || "your chosen provider"}.`;
    }
  }

  activeSession() {
    return this.sessions[this.mode];
  }

  async refreshLocalBoard() {
    this.townBoard = await TownBoard.loadFresh(this.origin);
    this.evidence.setLocalBoard(this.townBoard.publicState(), {
      requestId: `local-read-${Date.now()}`,
      action: "town_shelf#get_board_state",
      origin: this.origin,
      effect: "read",
      status: "succeeded",
      sourceRevision: this.townBoard.data.sourceRevision,
      summary: `Refreshed Town Shelf (${this.townBoard.data.sourceRevision})`,
    });
    this.notify();
  }

  async setMode(nextMode) {
    if (nextMode !== "live" && nextMode !== "example") {
      return { ok: false, reason: 'Mode must be "live" or "example".' };
    }
    if (nextMode === "example" && !this.exampleData) {
      const mod = await import("./example-snapshot.js");
      this.exampleData = mod.createExampleSnapshot();
    }
    this.mode = nextMode;
    this.activeSession().statusAnnouncement =
      nextMode === "example"
        ? "Switched to Example mode (local snapshot). Live network session remains separate."
        : "Switched to Live campus network mode. Peer data comes only from approved origins.";
    this.notify();
    return { ok: true, mode: this.mode };
  }

  resetLiveSession() {
    this.mode = "live";
    this.evidence.resetLive();
    this.evidence.setLocalBoard(this.townBoard.publicState(), {
      requestId: `local-reset-${Date.now()}`,
      action: "town_shelf#get_board_state",
      origin: this.origin,
      effect: "read",
      status: "succeeded",
      sourceRevision: this.townBoard.data.sourceRevision,
      summary: "Fresh live run started — peer evidence store reset to empty.",
    });
    this.sessions.live = this.createDefaultScenarioState();
    this.sessions.live.statusAnnouncement = "Fresh live run started. Peer boards require approval before contact.";
    if (this.runtimeEngine) {
      this.runtimeEngine.consent?.clear();
      this.runtimeEngine.registry?.cache?.clear?.();
      this.runtimeEngine.actions?.remoteLoads?.clear?.();
    }
    this.notify();
    return { ok: true };
  }

  candidateFromCode(code) {
    const clean = String(code || "").trim().toUpperCase();
    const meta = this.townBoard.catalogByCode(clean);
    return {
      candidateId: `cand-${clean.toLowerCase()}`,
      copyId: `copy-donor-${clean.toLowerCase()}`,
      resourceCode: clean,
      label: meta ? meta.title : clean,
      subtitle: meta ? meta.editionLabel : "Custom edition code",
    };
  }

  computePlan(overrideOptions = null) {
    const session = this.activeSession();
    const candidateCodes = overrideOptions?.candidateCodes?.length
      ? overrideOptions.candidateCodes
      : session.candidateCodes;
    const excludedBoardIds = overrideOptions?.excludedBoardIds ?? session.excludedBoardIds;
    const droppedPledgeCopyIds = overrideOptions?.droppedPledgeCopyIds ?? session.droppedPledgeCopyIds;

    const candidates = candidateCodes.map((code) => this.candidateFromCode(code));
    const records =
      this.mode === "example" && this.exampleData
        ? this.exampleData.records
        : overrideOptions?.records || this.evidence.allVerifiedRecords();

    return solveRelayPlan({
      eventId: this.townBoard.data.eventId,
      pickupPoint: this.townBoard.data.pickupPoint,
      candidates,
      records,
      excludedBoardIds,
      droppedPledgeCopyIds,
    });
  }

  selectedEvaluation(plan) {
    const session = this.activeSession();
    if (!plan.evaluations.length) return null;
    if (session.selectedCandidateId) {
      const found = plan.evaluations.find((e) => e.candidate.candidateId === session.selectedCandidateId);
      if (found) return found;
    }
    if (plan.recommendedCandidateId) {
      const rec = plan.evaluations.find((e) => e.candidate.candidateId === plan.recommendedCandidateId);
      if (rec) return rec;
    }
    return plan.evaluations[0];
  }

  selectCandidate(candidateIdOrCode) {
    const session = this.activeSession();
    const plan = this.computePlan();
    const found = plan.evaluations.find(
      (e) =>
        e.candidate.candidateId === candidateIdOrCode ||
        e.candidate.resourceCode.toLowerCase() === String(candidateIdOrCode || "").toLowerCase(),
    );
    if (!found) {
      return { ok: false, reason: `Candidate "${candidateIdOrCode}" is not in the active comparison.` };
    }
    session.selectedCandidateId = found.candidate.candidateId;
    session.statusAnnouncement = `Inspecting ${found.candidate.label} (${found.candidate.resourceCode}): ${found.maxRecipients} possible recipient${found.maxRecipients === 1 ? "" : "s"}.`;
    this.notify();
    return { ok: true, candidateId: found.candidate.candidateId, maxRecipients: found.maxRecipients };
  }

  selectPath(candidateId, pathId) {
    const session = this.activeSession();
    session.selectedPathIdByCandidate = {
      ...session.selectedPathIdByCandidate,
      [candidateId]: pathId,
    };
    session.statusAnnouncement = "Updated selected handoff path for inspection.";
    this.notify();
  }

  toggleExcludeBoard(boardId) {
    const session = this.activeSession();
    const set = new Set(session.excludedBoardIds);
    if (set.has(boardId)) {
      set.delete(boardId);
    } else {
      set.add(boardId);
    }
    session.excludedBoardIds = [...set];
    session.selectedCandidateId = null;
    const plan = this.computePlan();
    const winner = plan.evaluations.find((e) => e.candidate.candidateId === plan.recommendedCandidateId);
    session.statusAnnouncement = set.has(boardId)
      ? `Excluded ${boardId}. ${winner ? `Strongest option is now ${winner.candidate.resourceCode} (${winner.maxRecipients} possible recipients).` : "No eligible recipients."}`
      : `Re-included ${boardId}. ${winner ? `Strongest option is now ${winner.candidate.resourceCode} (${winner.maxRecipients} possible recipients).` : ""}`;
    this.version += 1;
    this.notify();
    return plan;
  }

  toggleDropPledge(copyId) {
    const session = this.activeSession();
    const set = new Set(session.droppedPledgeCopyIds);
    if (set.has(copyId)) {
      set.delete(copyId);
    } else {
      set.add(copyId);
    }
    session.droppedPledgeCopyIds = [...set];
    const plan = this.computePlan();
    session.statusAnnouncement = set.has(copyId)
      ? `Scenario simulation: removed pledge copy ${copyId} without editing source board data.`
      : `Restored pledge copy ${copyId} in scenario simulation.`;
    this.version += 1;
    this.notify();
    return plan;
  }

  toggleSecondEditionTest(useOs2) {
    const session = this.activeSession();
    const check = this.townBoard.validateCatalogEdition(useOs2 ? "OS2" : "OS3");
    this.evidence.recordEditionCheck(check);
    session.candidateCodes = useOs2 ? ["OS2", "NET4", "CPP5"] : [...DEFAULT_CANDIDATE_CODES];
    session.selectedCandidateId = null;
    const plan = this.computePlan();
    const winner = plan.evaluations.find((e) => e.candidate.candidateId === plan.recommendedCandidateId);
    session.statusAnnouncement = useOs2
      ? `Checked OS2 via Town Shelf catalog: incompatible with OS3 (0 recipients). ${winner ? `${winner.candidate.resourceCode} now leads with ${winner.maxRecipients} possible recipients.` : ""}`
      : "Restored Operating Systems 3rd edition (OS3) candidate.";
    this.version += 1;
    this.notify();
    return { check, plan };
  }

  /**
   * Direct per-site consent flow for "Connect campus boards" in Live mode.
   * Uses the official Open Agentic Web runtime (resolveRemote + ActionBridgeClient)
   * ONLY AFTER explicit donor approval — NEVER sends requests before consent!
   */
  async approveAndFetchPeerBoard(boardId) {
    const partner = PARTNER_BOARDS.find((p) => p.boardId === boardId);
    if (!partner) {
      return { ok: false, reason: `Unknown peer board "${boardId}".` };
    }
    this.mode = "live";
    // If previously excluded, re-include when donor explicitly approves contact
    this.sessions.live.excludedBoardIds = this.sessions.live.excludedBoardIds.filter((id) => id !== boardId);
    this.evidence.recordConsent({
      boardId: partner.boardId,
      peerOrigin: partner.origin,
      peerLabel: partner.boardName,
      decision: "allow",
      via: "per-site-consent",
      requestPreview: partner.purpose,
    });

    if (!this.runtimeEngine) {
      this.evidence.markBoardUnreachable(boardId, "Open Agentic Web browser runtime has not finished booting.");
      this.notify();
      return { ok: false, reason: "Runtime is not ready yet." };
    }

    try {
      // Force fresh manifest/bridge resolution on refresh so live edits on peers are seen immediately!
      const key = `${partner.origin}::${partner.networkName}`;
      this.runtimeEngine.registry?.cache?.delete?.(key);
      const session = await this.runtimeEngine.resolveRemote(partner.networkUrl, [], null, this.runtimeEngine.top.manifest, this.runtimeEngine.top.base);
      const scope = { base: session.base, network: session.network.name };
      const catalog = this.runtimeEngine.actions.catalog(scope);
      const readEntry = catalog.find((a) => a.name === "get_board_state" && a.effect === "read");
      if (!readEntry) {
        throw new Error(`${partner.boardName}'s action bridge did not expose get_board_state to ${this.origin}. Check callerOrigins.`);
      }
      const plan = this.runtimeEngine.actions.prepare({
        kind: "action",
        action: readEntry.ref,
        arguments: {},
      });
      const receipts = await this.runtimeEngine.actions.execute(plan, async () => true, `connect-${boardId}-${Date.now()}`);
      const receipt = receipts?.[0];
      if (!receipt || receipt.status !== "succeeded") {
        throw new Error(receipt?.error || `Bridge read on ${partner.boardName} did not succeed.`);
      }
      this.sessions.live.selectedCandidateId = null;
      this.version += 1;
      const computed = this.computePlan();
      const winner = computed.evaluations.find((e) => e.candidate.candidateId === computed.recommendedCandidateId);
      this.sessions.live.statusAnnouncement = `Connected ${partner.boardName} (${receipt.result?.sourceRevision || "verified"}). ${winner ? `Recommended copy: ${winner.candidate.resourceCode} (${winner.maxRecipients} possible recipients).` : ""}`;
      this.notify();
      return { ok: true, boardId, receipt: receipt.result, plan: computed };
    } catch (error) {
      const msg = String(error?.message || error);
      this.evidence.markBoardUnreachable(boardId, msg);
      this.sessions.live.statusAnnouncement = `${partner.boardName} could not be reached: ${msg}`;
      this.notify();
      return { ok: false, boardId, reason: msg };
    }
  }

  declinePeerBoard(boardId) {
    const partner = PARTNER_BOARDS.find((p) => p.boardId === boardId);
    if (!partner) {
      return { ok: false, reason: `Unknown peer board "${boardId}".` };
    }
    this.mode = "live";
    this.evidence.recordConsent({
      boardId: partner.boardId,
      peerOrigin: partner.origin,
      peerLabel: partner.boardName,
      decision: "decline",
      via: "per-site-consent",
      requestPreview: partner.purpose,
    });
    const set = new Set(this.sessions.live.excludedBoardIds);
    set.add(boardId);
    this.sessions.live.excludedBoardIds = [...set];
    this.sessions.live.selectedCandidateId = null;
    this.version += 1;
    const plan = this.computePlan();
    const winner = plan.evaluations.find((e) => e.candidate.candidateId === plan.recommendedCandidateId);
    this.sessions.live.statusAnnouncement = `Declined contact with ${partner.boardName}. Zero requests sent; declined data is excluded. ${winner ? `Strongest option is now ${winner.candidate.resourceCode} (${winner.maxRecipients} possible recipients).` : ""}`;
    this.notify();
    return { ok: true, boardId, plan };
  }

  async refreshApprovedBoards() {
    this.mode = "live";
    await this.refreshLocalBoard();
    const approvedIds = this.evidence
      .boardList()
      .filter((b) => b.boardId !== "town-shelf" && b.status === "approved_connected")
      .map((b) => b.boardId);
    const results = [];
    for (const boardId of approvedIds) {
      results.push(await this.approveAndFetchPeerBoard(boardId));
    }
    return { ok: true, refreshed: approvedIds, results };
  }

  // --- Site Action handlers shared with Neuro SAN agents ---

  async getBoardStateForAgent() {
    if (typeof DOMParser !== "undefined" && typeof fetch === "function") {
      await this.refreshLocalBoard();
    }
    const plan = this.computePlan();
    return {
      ...this.townBoard.publicState(),
      mode: this.mode,
      version: this.version,
      expectedVersion: this.version,
      verifiedEvidenceSummary: {
        boards: this.evidence.boardList(),
        verifiedRecordIds: this.evidence.allVerifiedRecords().map((r) => r.requestId),
      },
      currentComparison: {
        recommendedCandidateId: plan.recommendedCandidateId,
        tiedWinnerIds: plan.tiedWinnerIds,
        status: plan.status,
        excludedBoardIds: plan.excludedBoardIds,
        droppedPledgeCopyIds: plan.droppedPledgeCopyIds,
        options: plan.evaluations.map((e) => ({
          candidateId: e.candidate.candidateId,
          code: e.candidate.resourceCode,
          title: e.candidate.label,
          edition: e.candidate.subtitle,
          directRequests: e.directRequestCount,
          possibleRecipients: e.maxRecipients,
          steps: (e.bestPath?.steps || []).map((s) => ({
            step: s.stepNumber,
            copyId: s.copyId,
            code: s.resourceCode,
            recipient: s.recipientLabel,
            requestId: s.recipientRequestId,
            boardId: s.recipientBoardId,
            boardName: s.recipientBoardName,
            sourceRevision: s.recipientSourceRevision,
          })),
          blockedReason: e.bestPath?.blockedContinuation?.message || e.blockedIfEmpty?.message || null,
        })),
      },
      savedProposalsCount: this.savedProposals.length,
      latestProposal: this.savedProposals.length ? { ...this.savedProposals[this.savedProposals.length - 1] } : null,
      pageFacts: TownPage.factsIn(typeof document !== "undefined" ? document : null),
    };
  }

  static factsIn(doc) {
    if (!doc) {
      return {
        demoBanner: "Demo records · Proposed handoffs",
        pickupPoint: DEFAULT_TOWN_DATA.pickupPoint,
        partnerLinks: PARTNER_BOARDS.map((p) => ({ name: p.boardName, href: p.pageUrl })),
      };
    }
    const hillEl = doc.getElementById("link-hill-book-bank");
    const riverEl = doc.getElementById("link-river-exchange");
    return {
      demoBanner: doc.getElementById("demo-banner-text")?.textContent?.trim() || "Demo records · Proposed handoffs",
      pickupPoint: DEFAULT_TOWN_DATA.pickupPoint,
      partnerLinks: [
        { name: "Hill Book Bank", href: hillEl?.href || hillEl?.getAttribute?.("href") || PARTNER_BOARDS[0].pageUrl },
        { name: "River Exchange", href: riverEl?.href || riverEl?.getAttribute?.("href") || PARTNER_BOARDS[1].pageUrl },
      ],
    };
  }

  validateCatalogEdition(query) {
    const res = this.townBoard.validateCatalogEdition(query);
    this.evidence.recordEditionCheck(res);
    this.notify();
    return res;
  }

  /**
   * Action: compare_options (effect: "write")
   * Updates the visible Town Shelf planner comparison using ONLY verified records in
   * EvidenceStore (never trusting invented IDs from free-form LLM text!).
   */
  compareOptions(args = {}) {
    const session = this.activeSession();

    // If the agent passed explicit recordIds, strictly resolve them against approved run evidence!
    let recordSubset = null;
    let rejectedIds = [];
    if (Array.isArray(args.recordIds) && args.recordIds.length > 0) {
      const approvedMap =
        this.mode === "example" && this.exampleData
          ? new Map(this.exampleData.records.map((r) => [r.requestId, r]))
          : this.evidence.approvedRecordsMap();
      const resolved = resolveApprovedRecordIds(args.recordIds, approvedMap);
      rejectedIds = resolved.rejectedIds;
      if (resolved.resolvedRecords.length === 0 && rejectedIds.length > 0) {
        return {
          ok: false,
          reason: `Rejected unverified record IDs (${rejectedIds.join(", ")}). Only IDs returned by verified board read actions in this run may be used.`,
          rejectedIds,
        };
      }
      recordSubset = resolved.resolvedRecords;
    }

    if (Array.isArray(args.candidateCodes) && args.candidateCodes.length > 0) {
      const cleaned = [];
      for (const rawCode of args.candidateCodes) {
        const code = String(rawCode || "").trim().toUpperCase();
        if (!code || !/^[A-Z0-9_-]{2,20}$/.test(code)) {
          return { ok: false, reason: `Invalid edition code "${rawCode}".` };
        }
        if (!cleaned.includes(code)) cleaned.push(code);
      }
      session.candidateCodes = cleaned;
    }

    if (Array.isArray(args.excludedBoardIds)) {
      session.excludedBoardIds = [...new Set(args.excludedBoardIds.map(String))];
    }
    if (Array.isArray(args.droppedPledgeCopyIds)) {
      session.droppedPledgeCopyIds = [...new Set(args.droppedPledgeCopyIds.map(String))];
    }

    session.rejectedAgentRecordIds = rejectedIds;
    const plan = this.computePlan(recordSubset ? { records: recordSubset } : null);

    if (typeof args.selectedCode === "string" && args.selectedCode.trim()) {
      const match = plan.evaluations.find(
        (e) => e.candidate.resourceCode.toUpperCase() === args.selectedCode.trim().toUpperCase(),
      );
      if (match) {
        session.selectedCandidateId = match.candidate.candidateId;
      }
    } else {
      session.selectedCandidateId = plan.recommendedCandidateId;
    }

    this.version += 1;
    session.lastUpdatedAt = new Date().toISOString();
    const winner = plan.evaluations.find((e) => e.candidate.candidateId === plan.recommendedCandidateId);
    session.statusAnnouncement = winner
      ? `Updated comparison: ${winner.candidate.resourceCode} reaches ${winner.maxRecipients} possible recipients.`
      : "Updated comparison: no eligible recipients found for the current options.";
    this.notify();

    return {
      ok: true,
      mode: this.mode,
      version: this.version,
      rejectedRecordIds: rejectedIds,
      recommendedCandidateId: plan.recommendedCandidateId,
      tiedWinnerIds: plan.tiedWinnerIds,
      status: plan.status,
      activeBoardIds: plan.activeBoardIds,
      excludedBoardIds: plan.excludedBoardIds,
      droppedPledgeCopyIds: plan.droppedPledgeCopyIds,
      policyNote: plan.policyNote,
      evaluations: plan.evaluations.map((e) => ({
        candidateId: e.candidate.candidateId,
        resourceCode: e.candidate.resourceCode,
        title: e.candidate.label,
        edition: e.candidate.subtitle,
        directRequestCount: e.directRequestCount,
        maxRecipients: e.maxRecipients,
        steps: (e.bestPath?.steps || []).map((s) => ({
          stepNumber: s.stepNumber,
          copyId: s.copyId,
          resourceCode: s.resourceCode,
          recipientLabel: s.recipientLabel,
          recipientRequestId: s.recipientRequestId,
          boardName: s.recipientBoardName,
          sourceRevision: s.recipientSourceRevision,
          unlockedCopyId: s.unlockedRelease?.copyId || null,
          unlockedCode: s.unlockedRelease?.resourceCode || null,
          competingWaitOrder: s.competingRecipientsByWaitOrder.map((c) => `${c.participantLabel} (#${c.waitOrder}, ${c.boardName})`),
        })),
        blockedContinuation: e.bestPath?.blockedContinuation || e.blockedIfEmpty,
      })),
    };
  }

  validSaveCodes() {
    return ["OS3", "NET4", "CPP5", "DB2"];
  }

  checkDraftPlan(args) {
    const donorLabel = String(args?.donorLabel || "").trim();
    const candidateCode = String(args?.candidateCode || "").trim().toUpperCase();
    const note = String(args?.note || "").trim();
    const expectedVersion = args?.expectedVersion;

    if (!donorLabel || donorLabel.length > 60) {
      return { ok: false, field: "donorLabel", reason: "Enter a donor display label or initials (1 to 60 characters; no personal contact info)." };
    }
    if (/@|\+?\d{7,}/.test(donorLabel) || /@|\+?\d{7,}/.test(note)) {
      return { ok: false, field: "note", reason: "Do not include email addresses, phone numbers, or payment details in a handoff proposal." };
    }
    const catCheck = this.townBoard.validateCatalogEdition(candidateCode);
    if (!catCheck.ok) {
      return { ok: false, field: "candidateCode", reason: catCheck.reason };
    }
    if (note.length > 240) {
      return { ok: false, field: "note", reason: "Keep the proposal note under 240 characters." };
    }
    if (!Number.isInteger(expectedVersion) || expectedVersion !== this.version) {
      return {
        ok: false,
        field: "expectedVersion",
        reason: `Planner state changed (expected version ${expectedVersion}, current version ${this.version}). Read the board state again before saving.`,
      };
    }

    const plan = this.computePlan({
      candidateCodes: [candidateCode],
    });
    const ev = plan.evaluations[0];
    if (!ev || ev.maxRecipients === 0 || !ev.bestPath) {
      return {
        ok: false,
        field: "candidateCode",
        reason: `No eligible recipients match ${candidateCode} across currently connected boards.`,
      };
    }

    const chosenPathId = this.activeSession().selectedPathIdByCandidate[ev.candidate.candidateId];
    const allPaths = [ev.bestPath, ...ev.alternativePaths];
    const chosenPath = allPaths.find((p) => p.pathId === chosenPathId) || ev.bestPath;

    return {
      ok: true,
      normalized: {
        donorLabel,
        candidateCode,
        bookTitle: `${catCheck.title}, ${catCheck.editionLabel}`,
        note: note || "Proposed single-copy donation for Autumn Campus Exchange Day.",
        mode: this.mode,
        eventId: this.townBoard.data.eventId,
        pickupPoint: this.townBoard.data.pickupPoint,
        recipientCount: chosenPath.recipientCount,
        steps: chosenPath.steps,
        blockedContinuation: chosenPath.blockedContinuation,
        activeBoardIds: plan.activeBoardIds,
        excludedBoardIds: plan.excludedBoardIds,
        droppedPledgeCopyIds: plan.droppedPledgeCopyIds,
      },
    };
  }

  saveDraftPlan(args) {
    const check = this.checkDraftPlan(args);
    if (!check.ok) {
      return check;
    }
    this.version += 1;
    const proposal = {
      proposalId: `OMC-${String(this.version).padStart(3, "0")}`,
      status: "pending_physical_confirmation",
      createdAt: new Date().toISOString(),
      ...check.normalized,
    };
    this.savedProposals.push(proposal);
    this.activeSession().statusAnnouncement = `Saved local draft proposal ${proposal.proposalId} for ${proposal.candidateCode} (${proposal.recipientCount} proposed recipients, pending physical confirmation).`;
    this.notify();
    return {
      ok: true,
      version: this.version,
      proposal,
      message: `Saved local draft proposal ${proposal.proposalId} for ${proposal.bookTitle} (${proposal.recipientCount} proposed recipients, pending physical confirmation). No external write or reservation was sent.`,
    };
  }

  getUiSnapshot() {
    const session = this.activeSession();
    const plan = this.computePlan();
    const selectedEval = this.selectedEvaluation(plan);
    let selectedPath = selectedEval?.bestPath || null;
    if (selectedEval && selectedEval.bestPath) {
      const preferredId = session.selectedPathIdByCandidate[selectedEval.candidate.candidateId];
      if (preferredId) {
        const allPaths = [selectedEval.bestPath, ...selectedEval.alternativePaths];
        selectedPath = allPaths.find((p) => p.pathId === preferredId) || selectedEval.bestPath;
      }
    }

    const boards =
      this.mode === "example" && this.exampleData
        ? this.exampleData.boards.map((b) => ({
            ...b,
            excluded: session.excludedBoardIds.includes(b.boardId),
            recordCount: this.exampleData.records.filter((r) => r.boardId === b.boardId).length,
          }))
        : this.evidence.boardList().map((b) => ({
            ...b,
            excluded: session.excludedBoardIds.includes(b.boardId),
          }));

    return {
      mode: this.mode,
      version: this.version,
      demoBanner: "Demo records · Proposed handoffs",
      eventId: this.townBoard.data.eventId,
      eventName: this.townBoard.data.eventName,
      pickupPoint: this.townBoard.data.pickupPoint,
      townRevision: this.townBoard.data.sourceRevision,
      providerDisclosure: this.providerDisclosure,
      session: { ...session },
      plan,
      selectedEval,
      selectedPath,
      boards,
      evidence: this.evidence.snapshot(),
      savedProposals: [...this.savedProposals],
      isTestingOs2: session.candidateCodes.includes("OS2"),
    };
  }
}

export class App {
  static page = new TownPage();
}
