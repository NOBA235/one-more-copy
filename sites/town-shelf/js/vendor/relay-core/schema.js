const VALID_PLEDGE_STATES = new Set([
    "none",
    "active_conditional",
    "withdrawn",
    "unverified",
    "ambiguous",
]);
function isNonEmptyString(value, maxLength = 240) {
    return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
}
function isPositiveInt(value) {
    return typeof value === "number" && Number.isInteger(value) && value >= 1;
}
export function validateRelayRecord(record) {
    const issues = [];
    if (!record || typeof record !== "object" || Array.isArray(record)) {
        issues.push({
            severity: "error",
            code: "INVALID_RECORD_TYPE",
            message: "Record must be a plain JSON object.",
        });
        return issues;
    }
    const r = record;
    const reqId = typeof r.requestId === "string" ? r.requestId : undefined;
    const boardId = typeof r.boardId === "string" ? r.boardId : undefined;
    const requiredStrings = [
        ["boardId", 80],
        ["boardName", 120],
        ["sourceOrigin", 240],
        ["sourceRevision", 120],
        ["requestId", 120],
        ["participantId", 120],
        ["participantLabel", 120],
        ["requestedResourceCode", 64],
        ["eventId", 120],
        ["pickupPoint", 160],
    ];
    for (const [field, maxLen] of requiredStrings) {
        if (!isNonEmptyString(r[field], maxLen)) {
            issues.push({
                severity: "error",
                code: "MISSING_OR_INVALID_FIELD",
                message: `Record field "${String(field)}" must be a non-empty string (<= ${maxLen} chars).`,
                recordId: reqId,
                boardId,
            });
        }
    }
    if (typeof r.eligible !== "boolean") {
        issues.push({
            severity: "error",
            code: "INVALID_ELIGIBLE_FLAG",
            message: `Record "${reqId ?? "(unknown)"}" must declare boolean "eligible".`,
            recordId: reqId,
            boardId,
        });
    }
    if (!isPositiveInt(r.waitOrder)) {
        issues.push({
            severity: "error",
            code: "INVALID_WAIT_ORDER",
            message: `Record "${reqId ?? "(unknown)"}" must declare a positive integer "waitOrder".`,
            recordId: reqId,
            boardId,
        });
    }
    if (typeof r.pledgeState !== "string" || !VALID_PLEDGE_STATES.has(r.pledgeState)) {
        issues.push({
            severity: "error",
            code: "INVALID_PLEDGE_STATE",
            message: `Record "${reqId ?? "(unknown)"}" has unsupported pledgeState "${String(r.pledgeState)}".`,
            recordId: reqId,
            boardId,
        });
    }
    if (r.pledgeState === "active_conditional") {
        if (!isNonEmptyString(r.releaseCopyId, 120) || !isNonEmptyString(r.releaseResourceCode, 64)) {
            issues.push({
                severity: "error",
                code: "INCOMPLETE_ACTIVE_PLEDGE",
                message: `Active conditional pledge on "${reqId ?? "(unknown)"}" requires both releaseCopyId and releaseResourceCode.`,
                recordId: reqId,
                boardId,
            });
        }
    }
    if (r.pledgeState === "ambiguous") {
        issues.push({
            severity: "warning",
            code: "AMBIGUOUS_PLEDGE",
            message: `Record "${reqId ?? "(unknown)"}" has an ambiguous pledge and cannot release a copy until clarified.`,
            recordId: reqId,
            boardId,
        });
    }
    return issues;
}
export function validateCandidate(candidate) {
    const issues = [];
    if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) {
        issues.push({
            severity: "error",
            code: "INVALID_CANDIDATE",
            message: "Candidate must be a plain object.",
        });
        return issues;
    }
    const c = candidate;
    for (const field of ["candidateId", "copyId", "resourceCode", "label"]) {
        if (!isNonEmptyString(c[field], 160)) {
            issues.push({
                severity: "error",
                code: "INVALID_CANDIDATE_FIELD",
                message: `Candidate field "${field}" must be a non-empty string.`,
            });
        }
    }
    return issues;
}
export function validatePlanInput(input) {
    const issues = [];
    if (!isNonEmptyString(input.eventId, 120)) {
        issues.push({ severity: "error", code: "INVALID_EVENT_ID", message: "eventId is required." });
    }
    if (!isNonEmptyString(input.pickupPoint, 160)) {
        issues.push({ severity: "error", code: "INVALID_PICKUP_POINT", message: "pickupPoint is required." });
    }
    if (!Array.isArray(input.candidates) || input.candidates.length === 0) {
        issues.push({ severity: "error", code: "MISSING_CANDIDATES", message: "At least one donor candidate is required." });
    }
    else {
        const seenCandidateIds = new Set();
        const seenDonorCopies = new Set();
        for (const candidate of input.candidates) {
            issues.push(...validateCandidate(candidate));
            if (candidate && typeof candidate.candidateId === "string") {
                if (seenCandidateIds.has(candidate.candidateId)) {
                    issues.push({
                        severity: "error",
                        code: "DUPLICATE_CANDIDATE_ID",
                        message: `Duplicate candidateId "${candidate.candidateId}".`,
                    });
                }
                seenCandidateIds.add(candidate.candidateId);
            }
            if (candidate && typeof candidate.copyId === "string") {
                if (seenDonorCopies.has(candidate.copyId)) {
                    issues.push({
                        severity: "error",
                        code: "DUPLICATE_DONOR_COPY_ID",
                        message: `Duplicate candidate copyId "${candidate.copyId}".`,
                        copyId: candidate.copyId,
                    });
                }
                seenDonorCopies.add(candidate.copyId);
            }
        }
    }
    const validRecords = [];
    const seenRequestIds = new Set();
    const seenParticipantIds = new Set();
    const seenCopyIds = new Set();
    for (const c of input.candidates || []) {
        if (c && typeof c.copyId === "string") {
            seenCopyIds.add(c.copyId);
        }
    }
    for (const raw of input.records || []) {
        const recIssues = validateRelayRecord(raw);
        const hasFatal = recIssues.some((i) => i.severity === "error");
        issues.push(...recIssues);
        if (hasFatal) {
            continue;
        }
        if (seenRequestIds.has(raw.requestId)) {
            issues.push({
                severity: "error",
                code: "DUPLICATE_REQUEST_ID",
                message: `Duplicate requestId "${raw.requestId}" rejected; each row must represent one unique request.`,
                recordId: raw.requestId,
                boardId: raw.boardId,
            });
            continue;
        }
        seenRequestIds.add(raw.requestId);
        if (seenParticipantIds.has(raw.participantId)) {
            issues.push({
                severity: "error",
                code: "DUPLICATE_PARTICIPANT_ID",
                message: `Participant "${raw.participantId}" appears more than once; pilot allows one request per participant.`,
                recordId: raw.requestId,
                boardId: raw.boardId,
            });
            continue;
        }
        seenParticipantIds.add(raw.participantId);
        if (raw.releaseCopyId) {
            if (seenCopyIds.has(raw.releaseCopyId)) {
                issues.push({
                    severity: "error",
                    code: "DUPLICATE_COPY_ID",
                    message: `Duplicate physical copyId "${raw.releaseCopyId}" on request "${raw.requestId}" rejected; every listed copy must be distinct.`,
                    recordId: raw.requestId,
                    copyId: raw.releaseCopyId,
                    boardId: raw.boardId,
                });
                continue;
            }
            seenCopyIds.add(raw.releaseCopyId);
        }
        validRecords.push(raw);
    }
    return { validRecords, issues };
}
/**
 * Resolves a list of record IDs (e.g. referenced by an LLM agent) strictly against the
 * verified records collected during this run. Never trusts invented IDs in free-form text.
 */
export function resolveApprovedRecordIds(requestedIds, approvedRecordsById) {
    const resolvedRecords = [];
    const rejectedIds = [];
    const issues = [];
    const seen = new Set();
    for (const id of requestedIds) {
        if (typeof id !== "string" || !id.trim()) {
            rejectedIds.push(String(id));
            issues.push({
                severity: "error",
                code: "INVALID_RECORD_ID",
                message: `Rejected empty or non-string record ID "${String(id)}".`,
            });
            continue;
        }
        if (seen.has(id)) {
            continue;
        }
        seen.add(id);
        const verified = approvedRecordsById.get(id);
        if (!verified) {
            rejectedIds.push(id);
            issues.push({
                severity: "error",
                code: "UNVERIFIED_RECORD_ID",
                message: `Rejected unverified or invented record ID "${id}" not present in this run's approved evidence store.`,
                recordId: id,
            });
            continue;
        }
        resolvedRecords.push(verified);
    }
    return {
        ok: rejectedIds.length === 0,
        resolvedRecords,
        rejectedIds,
        issues,
    };
}
//# sourceMappingURL=schema.js.map