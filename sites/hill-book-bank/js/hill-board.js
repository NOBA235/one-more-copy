// Hill Book Bank domain model, syllabus-table validator, and record normalizer.
// Works identically on the page, inside the cross-origin bridge frame, and in Node tests.

export const DEFAULT_HILL_DATA = {
  boardId: "hill-book-bank",
  boardName: "Hill Book Bank",
  campusLabel: "Upper Ridge Campus · Nagaland Demo Board",
  stockFormat: "course-labels-with-syllabus-table",
  sourceRevision: "hill-2026.10.14-r1",
  eventId: "EVT-2026-AUTUMN-KHM",
  eventName: "Autumn Campus Exchange Day",
  pickupPoint: "Kohima Commons · Desk A",
  policySummary:
    "Demo records · Proposed handoffs only. Pledges are voluntary and conditional on receiving the requested textbook. Owning a textbook is never required to request one.",
  syllabusTable: [
    {
      courseLabel: "CS-302 · DBMS II",
      shortLabel: "DBMS II",
      canonicalCode: "DB2",
      title: "Database Systems",
      edition: 2,
      editionLabel: "2nd edition",
      activeForEvent: true,
    },
    {
      courseLabel: "CS-304 · NetLab IV",
      shortLabel: "NetLab IV",
      canonicalCode: "NET4",
      title: "Computer Networks",
      edition: 4,
      editionLabel: "4th edition",
      activeForEvent: true,
    },
    {
      courseLabel: "CS-105 · Intro C++ V",
      shortLabel: "Intro C++ V",
      canonicalCode: "CPP5",
      title: "C++ Foundations",
      edition: 5,
      editionLabel: "5th edition",
      activeForEvent: true,
    },
    {
      courseLabel: "CS-301 · OS Core III",
      shortLabel: "OS Core III",
      canonicalCode: "OS3",
      title: "Operating Systems",
      edition: 3,
      editionLabel: "3rd edition",
      activeForEvent: true,
    },
    {
      courseLabel: "CS-301 · OS Core II (Legacy)",
      shortLabel: "OS Core II",
      canonicalCode: "OS2",
      title: "Operating Systems",
      edition: 2,
      editionLabel: "2nd edition (incompatible with OS3)",
      activeForEvent: false,
      incompatibleWith: ["OS3"],
    },
  ],
  ambiguousLabels: ["DBMS", "C++", "Operating Systems", "Networks", "CS-301", "CS-105"],
  rawRequests: [
    {
      requestId: "req-hill-livi",
      participantId: "student-livi",
      participantLabel: "Livi",
      needsCourseLabel: "DBMS II",
      pledgeState: "active_conditional",
      releasesCourseLabel: "NetLab IV",
      releaseCopyId: "copy-hill-net4-livi",
      waitOrder: 3,
      requestedAt: "2026-10-01T11:00:00Z",
      eligible: true,
    },
    {
      requestId: "req-hill-ili",
      participantId: "student-ili",
      participantLabel: "Ili",
      needsCourseLabel: "Intro C++ V",
      pledgeState: "none",
      releasesCourseLabel: null,
      releaseCopyId: null,
      waitOrder: 4,
      requestedAt: "2026-10-01T14:20:00Z",
      eligible: true,
    },
  ],
};

function normalizeKey(value) {
  return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
}

export class HillBoard {
  constructor(data = DEFAULT_HILL_DATA, origin = "http://localhost:8081") {
    this.data = structuredClone(data);
    this.origin = origin;
  }

  static async loadFresh(origin = null) {
    const resolvedOrigin =
      origin || (typeof location !== "undefined" && location.origin !== "null" ? location.origin : "http://localhost:8081");
    if (typeof DOMParser === "undefined" || typeof fetch !== "function") {
      return new HillBoard(DEFAULT_HILL_DATA, resolvedOrigin);
    }
    try {
      const url = new URL("../data/board-records.json", import.meta.url).href;
      const response = await fetch(url, { cache: "no-store" });
      if (!response.ok) {
        return new HillBoard(DEFAULT_HILL_DATA, resolvedOrigin);
      }
      const parsed = await response.json();
      return new HillBoard(parsed, resolvedOrigin);
    } catch {
      return new HillBoard(DEFAULT_HILL_DATA, resolvedOrigin);
    }
  }

  lookupCourseEntry(query) {
    const trimmed = String(query || "").trim();
    if (!trimmed) {
      return { ok: false, status: "ambiguous", reason: "Provide a course label (such as 'DBMS II') or exact edition code (such as 'DB2')." };
    }
    const needle = normalizeKey(trimmed);

    for (const amb of this.data.ambiguousLabels || []) {
      if (normalizeKey(amb) === needle) {
        return {
          ok: false,
          status: "ambiguous",
          query: trimmed,
          reason: `"${trimmed}" is ambiguous without an exact syllabus edition. Use a specific course label from Hill's syllabus table (for example "DBMS II", "NetLab IV", "Intro C++ V", or "OS Core III").`,
        };
      }
    }

    const match = (this.data.syllabusTable || []).find(
      (row) =>
        normalizeKey(row.courseLabel) === needle ||
        normalizeKey(row.shortLabel) === needle ||
        normalizeKey(row.canonicalCode) === needle,
    );

    if (!match) {
      return {
        ok: false,
        status: "incompatible",
        query: trimmed,
        reason: `"${trimmed}" is not in Hill Book Bank's published syllabus table. Compatibility is never inferred from a similar title.`,
      };
    }

    if (!match.activeForEvent) {
      return {
        ok: false,
        status: "incompatible",
        query: trimmed,
        canonicalCode: match.canonicalCode,
        courseLabel: match.courseLabel,
        reason: `${match.courseLabel} maps to ${match.canonicalCode} (${match.editionLabel}), which is not active or compatible with current exchange editions${match.incompatibleWith?.length ? ` (incompatible with ${match.incompatibleWith.join(", ")})` : ""}.`,
      };
    }

    return {
      ok: true,
      status: "verified",
      query: trimmed,
      courseLabel: match.courseLabel,
      shortLabel: match.shortLabel,
      canonicalCode: match.canonicalCode,
      title: match.title,
      edition: match.edition,
      rule: `Hill syllabus table: "${match.shortLabel}" (${match.courseLabel}) -> ${match.canonicalCode}`,
    };
  }

  normalizedRecords() {
    const records = [];
    const flagged = [];
    for (const row of this.data.rawRequests || []) {
      const needCheck = this.lookupCourseEntry(row.needsCourseLabel);
      if (!needCheck.ok) {
        flagged.push({ requestId: row.requestId, reason: needCheck.reason });
        continue;
      }

      let pledgeState = row.pledgeState || "none";
      let releaseCopyId = null;
      let releaseResourceCode = null;
      let releaseRawLabel = null;
      let releaseRule = null;

      if (pledgeState === "active_conditional" && row.releasesCourseLabel) {
        const relCheck = this.lookupCourseEntry(row.releasesCourseLabel);
        if (!relCheck.ok) {
          pledgeState = "ambiguous";
          flagged.push({ requestId: row.requestId, reason: relCheck.reason });
        } else {
          releaseCopyId = row.releaseCopyId || null;
          releaseResourceCode = relCheck.canonicalCode;
          releaseRawLabel = relCheck.courseLabel;
          releaseRule = relCheck.rule;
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
        requestedResourceCode: needCheck.canonicalCode,
        requestedRawLabel: needCheck.courseLabel,
        requestedRule: needCheck.rule,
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
      syllabusTable: (this.data.syllabusTable || []).map((row) => ({ ...row })),
      records,
      flaggedRecords: flagged,
    };
  }

  validateCourseLabel(query) {
    const check = this.lookupCourseEntry(query);
    const { records } = this.normalizedRecords();
    if (!check.ok) {
      return {
        ok: false,
        boardId: this.data.boardId,
        boardName: this.data.boardName,
        sourceOrigin: this.origin,
        sourceRevision: this.data.sourceRevision,
        status: check.status,
        query: check.query || String(query || ""),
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
        courseLabel: check.courseLabel,
        shortLabel: check.shortLabel,
        canonicalCode: check.canonicalCode,
        title: check.title,
        edition: check.edition,
        rule: check.rule,
      },
      matchingRecords,
    };
  }
}
