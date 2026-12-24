// Town Shelf local board data & exact-edition catalog validator.
// STRICTLY contains ONLY Town Shelf's own local records — NEVER imports peer fixtures.

export const DEFAULT_TOWN_DATA = {
  boardId: "town-shelf",
  boardName: "Town Shelf",
  campusLabel: "Central Kohima Campus · Main Book Bank & Donor Planner",
  stockFormat: "exact-edition-codes",
  sourceRevision: "town-2026.10.14-r1",
  eventId: "EVT-2026-AUTUMN-KHM",
  eventName: "Autumn Campus Exchange Day",
  pickupPoint: "Kohima Commons · Desk A",
  policySummary:
    "Demo records · Proposed handoffs only. Pledges are voluntary and conditional on receiving a needed textbook. Owning a book is never a requirement for requesting one.",
  catalog: [
    {
      code: "OS3",
      title: "Operating Systems",
      edition: 3,
      editionLabel: "3rd edition",
      subject: "Systems",
      callNumber: "QA76.76 · OS3",
      activeForEvent: true,
    },
    {
      code: "OS2",
      title: "Operating Systems",
      edition: 2,
      editionLabel: "2nd edition",
      subject: "Systems (Legacy)",
      callNumber: "QA76.76 · OS2",
      activeForEvent: false,
      incompatibleWith: ["OS3"],
      incompatibleNote:
        "Operating Systems 2nd edition (OS2) does not satisfy Azo's Operating Systems 3rd edition (OS3) request.",
    },
    {
      code: "DB2",
      title: "Database Systems",
      edition: 2,
      editionLabel: "2nd edition",
      subject: "Data",
      callNumber: "QA76.9 · DB2",
      activeForEvent: true,
    },
    {
      code: "NET4",
      title: "Computer Networks",
      edition: 4,
      editionLabel: "4th edition",
      subject: "Networks",
      callNumber: "TK5105 · NET4",
      activeForEvent: true,
    },
    {
      code: "CPP5",
      title: "C++ Foundations",
      edition: 5,
      editionLabel: "5th edition",
      subject: "Programming",
      callNumber: "QA76.73 · CPP5",
      activeForEvent: true,
    },
  ],
  ambiguousQueries: [
    "Operating Systems",
    "Database Systems",
    "Computer Networks",
    "C++",
    "C++ Foundations",
    "OS",
    "DB",
    "NET",
  ],
  rawRequests: [
    {
      requestId: "req-town-azo",
      participantId: "student-azo",
      participantLabel: "Azo",
      needsCode: "OS3",
      pledgeState: "active_conditional",
      releasesCode: "DB2",
      releaseCopyId: "copy-town-db2-azo",
      waitOrder: 2,
      requestedAt: "2026-10-01T09:15:00Z",
      eligible: true,
    },
    {
      requestId: "req-town-meren",
      participantId: "student-meren",
      participantLabel: "Meren",
      needsCode: "CPP5",
      pledgeState: "none",
      releasesCode: null,
      releaseCopyId: null,
      waitOrder: 1,
      requestedAt: "2026-10-01T08:00:00Z",
      eligible: true,
    },
    {
      requestId: "req-town-senti",
      participantId: "student-senti",
      participantLabel: "Senti",
      needsCode: "NET4",
      pledgeState: "none",
      releasesCode: null,
      releaseCopyId: null,
      waitOrder: 5,
      requestedAt: "2026-10-02T10:30:00Z",
      eligible: true,
    },
  ],
};

// Configured partner metadata (network URLs & display labels only — zero partner fixture records!).
export const PARTNER_BOARDS = [
  {
    boardId: "hill-book-bank",
    boardName: "Hill Book Bank",
    networkName: "hill_book_bank",
    origin: "http://localhost:8081",
    networkUrl: "http://localhost:8081/hill_book_bank",
    pageUrl: "http://localhost:8081/",
    stockFormatLabel: "Course labels + syllabus table",
    purpose: "Read Hill Book Bank's public course-labeled requests and conditional pledges for Autumn Campus Exchange Day.",
  },
  {
    boardId: "river-exchange",
    boardName: "River Exchange",
    networkName: "river_exchange",
    origin: "http://[::1]:8083",
    networkUrl: "http://[::1]:8083/river_exchange",
    pageUrl: "http://[::1]:8083/",
    stockFormatLabel: "Title + separate edition number",
    purpose: "Read River Exchange's public title-and-edition requests and conditional pledges for Autumn Campus Exchange Day.",
  },
];

function norm(value) {
  return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
}

export class TownBoard {
  constructor(data = DEFAULT_TOWN_DATA, origin = "http://127.0.0.1:8080") {
    this.data = structuredClone(data);
    this.origin = origin;
  }

  static async loadFresh(origin = null) {
    const resolvedOrigin =
      origin || (typeof location !== "undefined" && location.origin !== "null" ? location.origin : "http://127.0.0.1:8080");
    if (typeof DOMParser === "undefined" || typeof fetch !== "function") {
      return new TownBoard(DEFAULT_TOWN_DATA, resolvedOrigin);
    }
    try {
      const url = new URL("../data/board-records.json", import.meta.url).href;
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) {
        return new TownBoard(DEFAULT_TOWN_DATA, resolvedOrigin);
      }
      const parsed = await response.json();
      return new TownBoard(parsed, resolvedOrigin);
    } catch {
      return new TownBoard(DEFAULT_TOWN_DATA, resolvedOrigin);
    }
  }

  catalogByCode(code) {
    return (this.data.catalog || []).find((c) => norm(c.code) === norm(code)) || null;
  }

  validateCatalogEdition(query) {
    const trimmed = String(query || "").trim();
    if (!trimmed) {
      return {
        ok: false,
        status: "ambiguous",
        boardId: this.data.boardId,
        sourceRevision: this.data.sourceRevision,
        reason: "Provide an exact edition code (OS3, DB2, NET4, CPP5, or OS2) or a full title with edition number.",
      };
    }

    const needle = norm(trimmed);
    for (const amb of this.data.ambiguousQueries || []) {
      if (norm(amb) === needle) {
        return {
          ok: false,
          status: "ambiguous",
          query: trimmed,
          boardId: this.data.boardId,
          sourceRevision: this.data.sourceRevision,
          reason: `"${trimmed}" omits the exact edition. Specify an exact edition code (OS3, DB2, NET4, CPP5) or edition number — compatibility is never inferred from a similar title.`,
        };
      }
    }

    // Match exact code OR exact "<title>, <edition>..." patterns
    let match = (this.data.catalog || []).find((item) => norm(item.code) === needle);
    if (!match) {
      if (/operating\s+systems.*(2nd|second|\b2\b)/i.test(trimmed)) {
        match = this.catalogByCode("OS2");
      } else if (/operating\s+systems.*(3rd|third|\b3\b)/i.test(trimmed)) {
        match = this.catalogByCode("OS3");
      } else if (/database\s+systems.*(2nd|second|\b2\b)/i.test(trimmed)) {
        match = this.catalogByCode("DB2");
      } else if (/computer\s+networks.*(4th|fourth|\b4\b)/i.test(trimmed)) {
        match = this.catalogByCode("NET4");
      } else if (/c\+\+\s+foundations.*(5th|fifth|\b5\b)/i.test(trimmed)) {
        match = this.catalogByCode("CPP5");
      }
    }

    if (!match) {
      return {
        ok: false,
        status: "incompatible",
        query: trimmed,
        boardId: this.data.boardId,
        sourceRevision: this.data.sourceRevision,
        reason: `"${trimmed}" does not match any edition in Town Shelf's verified catalog. Compatibility is never inferred from a similar title.`,
      };
    }

    const records = this.normalizedRecords();
    const matchingRequests = records.filter((r) => r.requestedResourceCode === match.code);

    if (!match.activeForEvent) {
      return {
        ok: false,
        status: "incompatible",
        query: trimmed,
        boardId: this.data.boardId,
        sourceRevision: this.data.sourceRevision,
        code: match.code,
        title: match.title,
        edition: match.edition,
        editionLabel: match.editionLabel,
        incompatibleWith: match.incompatibleWith || [],
        reason:
          match.incompatibleNote ||
          `${match.title} (${match.editionLabel}, ${match.code}) is not compatible with active exchange editions.`,
        matchingRecords: [],
      };
    }

    return {
      ok: true,
      status: "verified",
      query: trimmed,
      boardId: this.data.boardId,
      sourceRevision: this.data.sourceRevision,
      code: match.code,
      title: match.title,
      edition: match.edition,
      editionLabel: match.editionLabel,
      callNumber: match.callNumber,
      rule: `Town Shelf exact code table: ${match.code} = ${match.title}, ${match.editionLabel}`,
      matchingRecords: matchingRequests,
    };
  }

  normalizedRecords() {
    const out = [];
    for (const row of this.data.rawRequests || []) {
      const need = this.catalogByCode(row.needsCode);
      if (!need || !need.activeForEvent) continue;
      const rel = row.releasesCode ? this.catalogByCode(row.releasesCode) : null;
      out.push({
        boardId: this.data.boardId,
        boardName: this.data.boardName,
        sourceOrigin: this.origin,
        sourceRevision: this.data.sourceRevision,
        requestId: row.requestId,
        participantId: row.participantId,
        participantLabel: row.participantLabel,
        requestedResourceCode: need.code,
        requestedRawLabel: `${need.code} · ${need.title} (${need.editionLabel})`,
        requestedRule: `Town Shelf exact edition code: ${need.code}`,
        eventId: this.data.eventId,
        pickupPoint: this.data.pickupPoint,
        eligible: row.eligible !== false,
        pledgeState: row.pledgeState || "none",
        releaseCopyId: rel ? row.releaseCopyId : null,
        releaseResourceCode: rel ? rel.code : null,
        releaseRawLabel: rel ? `${rel.code} · ${rel.title} (${rel.editionLabel})` : null,
        releaseRule: rel ? `Town Shelf exact edition code: ${rel.code}` : null,
        waitOrder: row.waitOrder,
        requestedAt: row.requestedAt,
      });
    }
    return out;
  }

  publicState() {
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
      catalog: (this.data.catalog || []).map((c) => ({ ...c })),
      records: this.normalizedRecords(),
      partnerLinks: PARTNER_BOARDS.map((p) => ({
        boardId: p.boardId,
        boardName: p.boardName,
        pageUrl: p.pageUrl,
        networkUrl: p.networkUrl,
        stockFormatLabel: p.stockFormatLabel,
      })),
    };
  }
}
