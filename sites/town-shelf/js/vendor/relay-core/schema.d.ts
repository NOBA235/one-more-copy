import type { EvidenceResolutionResult, RelayPlanInput, RelayRecord, ValidationIssue } from "./types.js";
export declare function validateRelayRecord(record: unknown): ValidationIssue[];
export declare function validateCandidate(candidate: unknown): ValidationIssue[];
export declare function validatePlanInput(input: RelayPlanInput): {
    validRecords: RelayRecord[];
    issues: ValidationIssue[];
};
/**
 * Resolves a list of record IDs (e.g. referenced by an LLM agent) strictly against the
 * verified records collected during this run. Never trusts invented IDs in free-form text.
 */
export declare function resolveApprovedRecordIds(requestedIds: readonly string[], approvedRecordsById: ReadonlyMap<string, RelayRecord>): EvidenceResolutionResult;
