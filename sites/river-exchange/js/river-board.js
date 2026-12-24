// River Exchange domain model: title + separate numeric edition catalog with strict edition matching.

export const DEFAULT_RIVER_DATA = {
  boardId: "river-exchange",
  boardName: "River Exchange",
  campusLabel: "Lower Valley College · Nagaland Demo Board",
  stockFormat: "title-and-separate-edition-number",
  sourceRevision: "river-2026.10.14-r1",
  eventId: "EVT-2026-AUTUMN-KHM",
  eventName: "Autumn Campus Exchange Day",
  pickupPoint: "Kohima Commons · Desk A",
  policySummary:
    "Demo records · Proposed handoffs only. River Exchange indexes every textbook by exact title plus edition number and never substitutes older or nearby editions.",
  editionCatalog: [
    { title: "Computer Networks", edition: 4, canonicalCode: "NET4", activeForEvent: true },
    {
      title: "Computer Networks",
      edition: 3,
      canonicalCode: "NET3",
      activeForEvent: false,
      incompatibleNote: "Near-match edition: 3rd edition does not satisfy 4th-edition Computer Networks requests.",
    },
    { title: "C++ Foundations", edition: 5, canonicalCode: "CPP5", activeForEvent: true },
    { title: "Database Systems", edition: 2, canonicalCode: "DB2", activeForEvent: true },
    { title: "Operating Systems", edition: 3, canonicalCode: "OS3", activeForEvent: true },
    {
      title: "Operating Systems",
      edition: 2,
      canonicalCode: "OS2",
      activeForEvent: false,
      incompatibleNote: "Near-match edition: 2nd edition does not satisfy 3rd-edition Operating Systems requests.",
    },
  ],
  rawRequests: [
    {
      requestId: "req-river-tia",
      participantId: "student-tia",
      participantLabel: "Tia",
      needsTitle: "Computer Networks",
      needsEdition: 4,
      pledgeState: "active_conditional",
      releasesTitle: "C++ Foundations",
      releasesEdition: 5,
      releaseCopyId: "copy-river-cpp5-tia",
      waitOrder: 6,
      requestedAt: "2026-10-02T11:45:00Z",
      eligible: true,
    },
    {
      requestId: "req-river-aren",
      participantId: "student-aren",
      participantLabel: "Aren",
      needsTitle: "C++ Foundations",
      needsEdition: 5,
      pledgeState: "none",
      releasesTitle: null,
      releasesEdition: null,
      releaseCopyId: null,
      waitOrder: 7,
      requestedAt: "2026-10-03T08:30:00Z",
      eligible: true,
    },
  ],
};

function norm(value) {
  return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function ordinal(n) {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1: return `${n}st`;
    case 2: return `${n}nd`;
    case 3: return `${n}rd`;
    default: return `${n}th`;
  }
}

export class RiverBoard {
  constructor(data = DEFAULT_RIVER_DATA, origin = "http://[::1]:8083") {
    this.data = structuredClone(data);
    this.origin = origin;
  }

  static async loadFresh(origin = null) {
    const resolvedOrigin =
      origin || (typeof location !== "undefined" && location.origin !== "null" ? location.origin : "http://[::1]:8083");
    if (typeof DOMParser === "undefined" || typeof fetch !== "function") {
      return new RiverBoard(DEFAULT_RIVER_DATA, resolvedOrigin);
    }
    try {
      const url = new URL("../data/board-records.json", import.meta.url).href;
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) {
        return new RiverBoard(DEFAULT_RIVER_DATA, resolvedOrigin);
      }
      const parsed = await response.json();
      return new RiverBoard(parsed, resolvedOrigin);
    } catch {
      return new RiverBoard(DEFAULT_RIVER_DATA, resolvedOrigin);
    }
  }

  lookupTitleEdition(title, edition) {
    const cleanTitle = String(title || "").trim();
    if (!cleanTitle) {
      return { ok: false, status: "ambiguous", reason: "Provide a textbook title and exact integer edition number." };
    }
    if (!Number.isInteger(edition) || edition < 1) {
      return {
        ok: false,
        status: "ambiguous",
        title: cleanTitle,
        reason: `Title "${cleanTitle}" is ambiguous without an exact edition number. Specify the edition integer (for example 4 for Computer Networks or 5 for C++ Foundations).`,
      };
    }

    const catalog = this.data.editionCatalog || [];
    const exact = catalog.find((row) => norm(row.title) === norm(cleanTitle) && row.edition === edition);
    if (!exact) {
      const sameTitleRows = catalog.filter((row) => norm(row.title) === norm(cleanTitle));
      if (sameTitleRows.length > 0) {
        const activeEditions = sameTitleRows
          .filter((r) => r.activeForEvent)
          .map((r) => `${ordinal(r.edition)} (${r.canonicalCode})`);
        return {
          ok: false,
          status: "incompatible",
          title: cleanTitle,
          edition,
          reason: `"${cleanTitle}" (${ordinal(edition)} edition) is not an active compatible edition on River Exchange. Active editions for this title: ${activeEditions.join(", ") || "none"}. Never infer compatibility from a similar title.`,
        };
      }
      return {
        ok: false,
        status: "incompatible",
        title: cleanTitle,
        edition,
        reason: `"${cleanTitle}" (${ordinal(edition)} edition) is not in River Exchange's catalog.`,
      };
    }

    if (!exact.activeForEvent) {
      return {
        ok: false,
        status: "incompatible",
        title: exact.title,
        edition: exact.edition,
        canonicalCode: exact.canonicalCode,
        reason: exact.incompatibleNote || `"${exact.title}" (${ordinal(exact.edition)} edition, ${exact.canonicalCode}) is not compatible with active Autumn Exchange editions.`,
      };
    }

    return {
      ok: true,
      status: "verified",
      title: exact.title,
      edition: exact.edition,
      canonicalCode: exact.canonicalCode,
      rawLabel: `${exact.title} · ${ordinal(exact.edition)} edition`,
      rule: `River title+edition catalog: "${exact.title}" + edition ${exact.edition} -> ${exact.canonicalCode}`,
    };
  }

  normalizedRecords() {
    const records = [];
    const flagged = [];
    for (const row of this.data.rawRequests || []) {
      const need = this.lookupTitleEdition(row.needsTitle, row.needsEdition);
      if (!need.ok) {
        flagged.push({ requestId: row.requestId, reason: need.reason });
        continue;
      }

      let pledgeState = row.pledgeState || "none";
      let releaseCopyId = null;
      let releaseResourceCode = null;
      let releaseRawLabel = null;
      let releaseRule = null;

      if (pledgeState === "active_conditional" && row.releasesTitle) {
        const rel = this.lookupTitleEdition(row.releasesTitle, row.releasesEdition);
        if (!rel.ok) {
          pledgeState = "ambiguous";
          flagged.push({ requestId: row.requestId, reason: rel.reason });
        } else {
          releaseCopyId = row.releaseCopyId || null;
          releaseResourceCode = rel.canonicalCode;
          releaseRawLabel = rel.rawLabel;
          releaseRule = rel.rule;
        }
      }

      records.push({
        boardId: this.data.boardId,
        boardName: this.data.boardName,
        sourceOrigin: this.origin,
        sourceRevision: this.data.sourceRevision,
        requestId: row.requestId,
        participantId: row.participantId,
        participantLabel: row.participantLabel,
        requestedResourceCode: need.canonicalCode,
        requestedRawLabel: need.rawLabel,
        requestedRule: need.rule,
        eventId: this.data.eventId,
        pickupPoint: this.data.pickupPoint,
        eligible: row.eligible !== false,
        pledgeState,
        releaseCopyId,
        releaseResourceCode,
        releaseRawLabel,
        releaseRule,
        waitOrder: row.waitOrder,
        requestedAt: row.requestedAt,
      });
    }
    return { records, flagged };
  }

  publicState() {
    const { records, flagged } = this.normalizedRecords();
    return {
      boardId: this.data.boardId,
      boardName: this.data.boardName,
      campusLabel: this.data.campusLabel,
      sourceOrigin: this.origin,
      sourceRevision: this.data.sourceRevision,
      stockFormat: this.data.stockFormat,
      eventId: this.data.eventId,
      eventName: this.data.eventName,
      pickupPoint: this.data.pickupPoint,
      demoBanner: "Demo records · Proposed handoffs",
      policySummary: this.data.policySummary,
      editionCatalog: (this.data.editionCatalog || []).map((row) => ({ ...row })),
      records,
      flaggedRecords: flagged,
    };
  }

  validateTitleEdition(title, edition) {
    const check = this.lookupTitleEdition(title, edition);
    const { records } = this.normalizedRecords();
    if (!check.ok) {
      return {
        ok: false,
        boardId: this.data.boardId,
        boardName: this.data.boardName,
        sourceOrigin: this.origin,
        sourceRevision: this.data.sourceRevision,
        status: check.status,
        title: check.title || String(title || ""),
        edition: edition ?? null,
        reason: check.reason,
        matchingRecords: [],
      };
    }
    const matchingRecords = records.filter(
      (r) => r.requestedResourceCode === check.canonicalCode || r.releaseResourceCode === check.canonicalCode,
    );
    return {
      ok: true,
      boardId: this.data.boardId,
      boardName: this.data.boardName,
      sourceOrigin: this.origin,
      sourceRevision: this.data.sourceRevision,
      status: "verified",
      mapping: {
        title: check.title,
        edition: check.edition,
        canonicalCode: check.canonicalCode,
        rawLabel: check.rawLabel,
        rule: check.rule,
      },
      matchingRecords,
    };
  }
}
