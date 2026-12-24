import { validateRelayRecord } from "./schema.js";
/**
 * Helper for independent boards (e.g. a 4th campus book bank) to adapt their local
 * catalog format into verified, schema-checked RelayRecord entries without modifying
 * the relay-core solver.
 */
export function normalizeBoardBatch(adapter, rawRows, context) {
    const records = [];
    const rejected = [];
    const issues = [];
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
//# sourceMappingURL=adapter.js.map