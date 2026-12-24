import { DEFAULT_RIVER_DATA, RiverBoard } from "./river-board.js";

const VALID_TITLES = [...new Set(DEFAULT_RIVER_DATA.editionCatalog.map((r) => r.title))];

export class RiverPage {
  constructor() {
    const origin =
      typeof location !== "undefined" && location.origin !== "null"
        ? location.origin
        : "http://[::1]:8083";
    this.board = new RiverBoard(DEFAULT_RIVER_DATA, origin);
    this.version = 0;
    this.savedInquiries = [];
    this.bindControls();
    this.render();
    void this.refreshFromDisk();
  }

  async refreshFromDisk() {
    this.board = await RiverBoard.loadFresh(this.board.origin);
    this.render();
  }

  validTitles() {
    return [...VALID_TITLES];
  }

  getState() {
    return {
      ...this.board.publicState(),
      version: this.version,
      savedInquiriesCount: this.savedInquiries.length,
      latestInquiry: this.savedInquiries.length ? { ...this.savedInquiries[this.savedInquiries.length - 1] } : null,
      pageFacts: RiverPage.factsIn(typeof document !== "undefined" ? document : null),
    };
  }

  async getLiveState() {
    if (typeof DOMParser !== "undefined" && typeof fetch === "function") {
      this.board = await RiverBoard.loadFresh(this.board.origin);
      this.render();
    }
    return this.getState();
  }

  static factsIn(doc) {
    if (!doc) {
      return { notice: "", pickupDesk: "", homeLink: "" };
    }
    const notice = doc.getElementById("board-notice")?.textContent?.trim() || "";
    const pickupDesk = doc.getElementById("pickup-desk")?.textContent?.trim() || "";
    const homeEl = doc.getElementById("town-planner-link");
    const homeLink = homeEl ? homeEl.href || homeEl.getAttribute?.("href") || "" : "";
    return { notice, pickupDesk, homeLink };
  }

  validateTitleEdition(title, edition) {
    return this.board.validateTitleEdition(title, edition);
  }

  checkDraftInquiry(args) {
    const label = String(args?.visitorLabel || "").trim();
    const title = String(args?.title || "").trim();
    const edition = args?.edition;
    const note = String(args?.note || "").trim();
    const expectedVersion = args?.expectedVersion;

    if (!label || label.length > 60) {
      return { ok: false, field: "visitorLabel", reason: "Enter a short visitor label or initials (1 to 60 characters; no personal contact info)." };
    }
    if (/@|\+?\d{7,}/.test(label) || /@|\+?\d{7,}/.test(note)) {
      return { ok: false, field: "note", reason: "Do not include email addresses or phone numbers in a demo board draft." };
    }
    const mapping = this.board.lookupTitleEdition(title, edition);
    if (!mapping.ok) {
      return { ok: false, field: "edition", reason: mapping.reason };
    }
    if (note.length > 240) {
      return { ok: false, field: "note", reason: "Keep the draft note under 240 characters." };
    }
    if (!Number.isInteger(expectedVersion) || expectedVersion !== this.version) {
      return {
        ok: false,
        field: "expectedVersion",
        reason: `Board draft state changed (expected version ${expectedVersion}, current version ${this.version}). Read the board state again before saving.`,
      };
    }
    return {
      ok: true,
      normalized: {
        visitorLabel: label,
        title: mapping.title,
        edition: mapping.edition,
        canonicalCode: mapping.canonicalCode,
        rawLabel: mapping.rawLabel,
        note: note || "Pending physical check at pickup table.",
      },
    };
  }

  saveDraftInquiry(args) {
    const check = this.checkDraftInquiry(args);
    if (!check.ok) {
      return check;
    }
    this.version += 1;
    const inquiry = {
      draftId: `RIVER-DRAFT-${String(this.version).padStart(3, "0")}`,
      boardId: this.board.data.boardId,
      sourceRevision: this.board.data.sourceRevision,
      status: "local_draft_pending_confirmation",
      createdAt: new Date().toISOString(),
      ...check.normalized,
    };
    this.savedInquiries.push(inquiry);
    this.clearFormError();
    this.render();
    return {
      ok: true,
      version: this.version,
      inquiry,
      message: `Saved local demo inquiry ${inquiry.draftId} for ${inquiry.rawLabel} (${inquiry.canonicalCode}). No external write or reservation was made.`,
    };
  }

  clearFormError() {
    const err = typeof document !== "undefined" ? document.getElementById("draft-error") : null;
    if (err) err.textContent = "";
  }

  bindControls() {
    if (typeof document === "undefined") {
      return;
    }
    const form = document.getElementById("draft-form");
    if (form && typeof form.addEventListener === "function") {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const visitorLabel = document.getElementById("visitor-label")?.value || "";
        const title = document.getElementById("title-select")?.value || "";
        const edition = Number(document.getElementById("edition-input")?.value);
        const note = document.getElementById("draft-note")?.value || "";
        const res = this.saveDraftInquiry({
          visitorLabel,
          title,
          edition,
          note,
          expectedVersion: this.version,
        });
        const err = document.getElementById("draft-error");
        if (!res.ok) {
          if (err) err.textContent = res.reason;
          return;
        }
        if (err) err.textContent = "";
        if (document.getElementById("draft-note")) {
          document.getElementById("draft-note").value = "";
        }
      });
    }
  }

  render() {
    if (typeof document === "undefined") {
      return;
    }
    const state = this.board.publicState();

    const revEl = document.getElementById("source-revision");
    if (revEl) revEl.textContent = state.sourceRevision;

    const rowsEl = document.getElementById("board-records-body");
    if (rowsEl && "innerHTML" in rowsEl && typeof document.createElement === "function") {
      rowsEl.textContent = "";
      for (const rec of state.records) {
        const tr = document.createElement("tr");
        const cells = [
          rec.participantLabel,
          `${rec.requestedRawLabel} (${rec.requestedResourceCode})`,
          rec.pledgeState === "active_conditional"
            ? `Releases ${rec.releaseRawLabel} (${rec.releaseResourceCode}) after receipt`
            : "No pledge required",
          `#${rec.waitOrder}`,
          rec.requestId,
        ];
        for (const text of cells) {
          const td = document.createElement("td");
          td.textContent = text;
          tr.append(td);
        }
        rowsEl.append(tr);
      }
    }

    const catEl = document.getElementById("edition-catalog-body");
    if (catEl && "innerHTML" in catEl && typeof document.createElement === "function") {
      catEl.textContent = "";
      for (const row of state.editionCatalog) {
        const tr = document.createElement("tr");
        const cells = [
          row.title,
          String(row.edition),
          row.canonicalCode,
          row.activeForEvent ? "Active for Autumn Exchange" : row.incompatibleNote || "Incompatible near-match",
        ];
        for (const text of cells) {
          const td = document.createElement("td");
          td.textContent = text;
          tr.append(td);
        }
        catEl.append(tr);
      }
    }

    const draftStatus = document.getElementById("draft-status");
    if (draftStatus) {
      if (this.savedInquiries.length === 0) {
        draftStatus.textContent = "No local draft notes saved in this browser tab.";
      } else {
        const latest = this.savedInquiries[this.savedInquiries.length - 1];
        draftStatus.textContent = `Latest local draft: ${latest.draftId} — ${latest.visitorLabel} asked about ${latest.rawLabel} (${latest.canonicalCode}) · Status: pending confirmation.`;
      }
    }
  }
}

export class App {
  static page = new RiverPage();
}
