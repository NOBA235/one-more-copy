import type { BoardAdapter, RelayRecord } from "../src/types.js";

/**
 * Example raw row format for a fictional 4th campus book bank ("Ridge Study Cooperative")
 * that stores local ISBN tags rather than edition codes or course labels.
 */
export interface RidgeRawRow {
  ticketId: string;
  studentHandle: string;
  studentAlias: string;
  wantedIsbnTag: string;
  offeredIsbnTag?: string | null;
  offeredBookBarcode?: string | null;
  pledgeConfirmed?: boolean;
  queuePosition: number;
  eventCode: string;
  deskName: string;
}

const RIDGE_ISBN_CATALOG: Record<string, { code: string; title: string }> = {
  "ISBN-978-0-001-OS3": { code: "OS3", title: "Operating Systems, 3rd ed." },
  "ISBN-978-0-002-DB2": { code: "DB2", title: "Database Systems, 2nd ed." },
  "ISBN-978-0-003-NET4": { code: "NET4", title: "Computer Networks, 4th ed." },
  "ISBN-978-0-004-CPP5": { code: "CPP5", title: "C++ Foundations, 5th ed." },
};

/**
 * Fourth book bank adapter: normalizes Ridge Study Cooperative's ISBN-tag rows
 * into relay-core RelayRecord objects without modifying the solver.
 */
export const ridgeBoardAdapter: BoardAdapter<RidgeRawRow> = {
  boardId: "ridge-coop",
  boardName: "Ridge Study Cooperative",
  sourceOrigin: "https://ridge-coop.campus.example",

  normalizeRecord(raw, context) {
    const wanted = RIDGE_ISBN_CATALOG[raw.wantedIsbnTag];
    if (!wanted) {
      return {
        ok: false,
        code: "UNKNOWN_OR_INCOMPATIBLE_TAG",
        reason: `Unrecognized or incompatible ISBN tag "${raw.wantedIsbnTag}" on ticket ${raw.ticketId}.`,
      };
    }

    let pledgeState: RelayRecord["pledgeState"] = "none";
    let releaseCopyId: string | null = null;
    let releaseResourceCode: string | null = null;
    let releaseRawLabel: string | null = null;
    let releaseRule: string | null = null;

    if (raw.offeredIsbnTag) {
      const offered = RIDGE_ISBN_CATALOG[raw.offeredIsbnTag];
      if (!offered) {
        return {
          ok: false,
          code: "AMBIGUOUS_OFFERED_TAG",
          reason: `Offered ISBN tag "${raw.offeredIsbnTag}" on ticket ${raw.ticketId} is not in Ridge's verified catalog.`,
        };
      }
      if (!raw.offeredBookBarcode) {
        return {
          ok: false,
          code: "MISSING_COPY_ID",
          reason: `Offered book on ticket ${raw.ticketId} is missing a distinct copy barcode.`,
        };
      }
      pledgeState = raw.pledgeConfirmed ? "active_conditional" : "unverified";
      releaseCopyId = raw.offeredBookBarcode;
      releaseResourceCode = offered.code;
      releaseRawLabel = raw.offeredIsbnTag;
      releaseRule = `Ridge ISBN table: ${raw.offeredIsbnTag} -> ${offered.code}`;
    }

    return {
      ok: true,
      record: {
        boardId: this.boardId,
        boardName: this.boardName,
        sourceOrigin: this.sourceOrigin,
        sourceRevision: context.sourceRevision,
        requestId: raw.ticketId,
        participantId: raw.studentHandle,
        participantLabel: raw.studentAlias,
        requestedResourceCode: wanted.code,
        requestedRawLabel: raw.wantedIsbnTag,
        requestedRule: `Ridge ISBN table: ${raw.wantedIsbnTag} -> ${wanted.code}`,
        eventId: raw.eventCode || context.eventId,
        pickupPoint: raw.deskName || context.pickupPoint,
        eligible: true,
        pledgeState,
        releaseCopyId,
        releaseResourceCode,
        releaseRawLabel,
        releaseRule,
        waitOrder: raw.queuePosition,
      },
    };
  },
};
