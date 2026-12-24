import { validateRelayRecord } from "./schema.js";
import type { BoardAdapter, RelayRecord, ValidationIssue } from "./types.js";

export interface BoardNormalizationResult {
  boardId: string;
  boardName: string;
  sourceOrigin: string;
  sourceRevision: string;
  records: RelayRecord[];
  rejected: Array<{ raw: unknown; code: string; reason: string }>;
  issues: ValidationIssue[];
}

/**
 * Helper for independent boards (e.g. a 4th campus book bank) to adapt their local
 * catalog format into verified, schema-checked RelayRecord entries without modifying
 * the relay-core solver.
 */
export function normalizeBoardBatch<TRaw>(
  adapter: BoardAdapter<TRaw>,
  rawRows: readonly TRaw[],
  context: { sourceRevision: string; eventId: string; pickupPoint: string },
): BoardNormalizationResult {
  const records: RelayRecord[] = [];
  const rejected: Array<{ raw: unknown; code: string; reason: string }> = [];
  const issues: ValidationIssue[] = [];

  for (const raw of rawRows) {
    const mapped = adapter.normalizeRecord(raw, context);
    if (!mapped.ok) {
      rejected.push({ raw, code: mapped.code, reason: mapped.reason });
      issues.push({
        severity: "warning",
        code: mapped.code,
        message: `${adapter.boardName}: ${mapped.reason}`,
        boardId: adapter.boardId,
      });
      continue;
    }

    const recIssues = validateRelayRecord(mapped.record);
    issues.push(...recIssues);
    if (recIssues.some((i) => i.severity === "error")) {
      rejected.push({
        raw,
        code: "SCHEMA_VALIDATION_FAILED",
        reason: recIssues.map((i) => i.message).join(" "),
      });
      continue;
    }

    records.push(mapped.record);
  }

  return {
    boardId: adapter.boardId,
    boardName: adapter.boardName,
    sourceOrigin: adapter.sourceOrigin,
    sourceRevision: context.sourceRevision,
    records,
    rejected,
    issues,
  };
}
