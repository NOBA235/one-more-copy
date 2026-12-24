import type { BoardAdapter, RelayRecord, ValidationIssue } from "./types.js";
export interface BoardNormalizationResult {
    boardId: string;
    boardName: string;
    sourceOrigin: string;
    sourceRevision: string;
    records: RelayRecord[];
    rejected: Array<{
        raw: unknown;
        code: string;
        reason: string;
    }>;
    issues: ValidationIssue[];
}
/**
 * Helper for independent boards (e.g. a 4th campus book bank) to adapt their local
 * catalog format into verified, schema-checked RelayRecord entries without modifying
 * the relay-core solver.
 */
export declare function normalizeBoardBatch<TRaw>(adapter: BoardAdapter<TRaw>, rawRows: readonly TRaw[], context: {
    sourceRevision: string;
    eventId: string;
    pickupPoint: string;
}): BoardNormalizationResult;
