import { validatePlanInput } from "./schema.js";
export const DEFAULT_SEARCH_LIMITS = {
    maxRecords: 200,
    maxStates: 10_000,
    maxDepth: 25,
    maxDurationMs: 250,
};
export const POLICY_NOTE = "Policy maximizes the number of possible recipients starting from one donated copy, breaking ties by earliest waiting order and then stable request ID. All handoffs are proposed and pending physical confirmation; this does not guarantee fulfillment or claim equitable allocation.";
function compareVectorsNumeric(a, b) {
    const len = Math.min(a.length, b.length);
    for (let i = 0; i < len; i += 1) {
        if (a[i] !== b[i]) {
            return a[i] - b[i];
        }
    }
    return a.length - b.length;
}
function compareVectorsLex(a, b) {
    const len = Math.min(a.length, b.length);
    for (let i = 0; i < len; i += 1) {
        if (a[i] !== b[i]) {
            return a[i] < b[i] ? -1 : 1;
        }
    }
    return a.length - b.length;
}
/**
 * Deterministic ordering of valid paths for one candidate:
 * 1. Longer path (more possible recipients) first
 * 2. Earlier waiting order sequence (smaller waitOrder numbers first)
 * 3. Stable lexicographic requestId sequence
 */
export function compareRelayPaths(a, b) {
    if (b.recipientCount !== a.recipientCount) {
        return b.recipientCount - a.recipientCount;
    }
    const waitCmp = compareVectorsNumeric(a.waitOrderVector, b.waitOrderVector);
    if (waitCmp !== 0) {
        return waitCmp;
    }
    return compareVectorsLex(a.requestIdVector, b.requestIdVector);
}
/**
 * Deterministic ordering across candidate options:
 * 1. Highest possible recipient count first
 * 2. Earlier best-path wait order sequence (smallest waitOrder first)
 * 3. Stable candidateId
 */
function compareCandidateEvaluations(a, b) {
    if (b.maxRecipients !== a.maxRecipients) {
        return b.maxRecipients - a.maxRecipients;
    }
    if (a.bestPath && b.bestPath) {
        const waitCmp = compareVectorsNumeric(a.bestPath.waitOrderVector, b.bestPath.waitOrderVector);
        if (waitCmp !== 0) {
            return waitCmp;
        }
    }
    return a.candidate.candidateId < b.candidate.candidateId ? -1 : a.candidate.candidateId > b.candidate.candidateId ? 1 : 0;
}
function sortRecordsDeterministically(records) {
    return [...records].sort((a, b) => {
        if (a.waitOrder !== b.waitOrder) {
            return a.waitOrder - b.waitOrder;
        }
        return a.requestId < b.requestId ? -1 : a.requestId > b.requestId ? 1 : 0;
    });
}
function toCompetingRecipient(r) {
    return {
        requestId: r.requestId,
        participantId: r.participantId,
        participantLabel: r.participantLabel,
        boardId: r.boardId,
        boardName: r.boardName,
        waitOrder: r.waitOrder,
        sourceRevision: r.sourceRevision,
    };
}
function diagnoseBlockedSupply(resourceCode, copyId, allRecords, activeRecords, excludedBoardIds, staleBoardIds, usedParticipants, usedRequests, eventId, pickupPoint) {
    const matchingActive = activeRecords.filter((r) => r.requestedResourceCode === resourceCode);
    if (matchingActive.length > 0) {
        const alreadyUsed = matchingActive.filter((r) => usedParticipants.has(r.participantId) || usedRequests.has(r.requestId));
        if (alreadyUsed.length === matchingActive.length) {
            return {
                code: "COPY_OR_PARTICIPANT_ALREADY_USED",
                resourceCode,
                copyId,
                message: `All eligible ${resourceCode} recipients were already served earlier in this chain; cycles cannot reuse a student or copy.`,
            };
        }
    }
    const matchingExcluded = allRecords.filter((r) => r.requestedResourceCode === resourceCode && excludedBoardIds.has(r.boardId));
    if (matchingExcluded.length > 0) {
        const boards = [...new Set(matchingExcluded.map((r) => r.boardId))];
        const boardNames = [...new Set(matchingExcluded.map((r) => r.boardName))].join(", ");
        return {
            code: "BOARD_EXCLUDED_OR_UNAVAILABLE",
            resourceCode,
            copyId,
            affectedBoardIds: boards,
            message: `No connected recipient for ${resourceCode}; matching board (${boardNames}) is excluded or declined in this run.`,
        };
    }
    const matchingStale = allRecords.filter((r) => r.requestedResourceCode === resourceCode && (r.stale || staleBoardIds.has(r.boardId)));
    if (matchingStale.length > 0) {
        const boards = [...new Set(matchingStale.map((r) => r.boardId))];
        return {
            code: "RECORD_STALE",
            resourceCode,
            copyId,
            affectedBoardIds: boards,
            message: `Matching ${resourceCode} request is marked stale and cannot be scheduled until refreshed.`,
        };
    }
    const matchingWrongEvent = allRecords.filter((r) => r.requestedResourceCode === resourceCode &&
        (r.eventId !== eventId || r.pickupPoint !== pickupPoint));
    if (matchingWrongEvent.length > 0) {
        return {
            code: "EVENT_OR_PICKUP_MISMATCH",
            resourceCode,
            copyId,
            message: `Requests for ${resourceCode} belong to a different exchange event or pickup point.`,
        };
    }
    return {
        code: "NO_COMPATIBLE_RECIPIENT",
        resourceCode,
        copyId,
        message: `No eligible request on connected boards matches exact resource code ${resourceCode}.`,
    };
}
function evaluateSingleCandidate(candidate, eventId, pickupPoint, allValidRecords, activeEligibleRecords, excludedBoardIds, droppedPledgeCopyIds, staleBoardIds, limits) {
    const startedAt = Date.now();
    const candidateEvent = candidate.eventId ?? eventId;
    const candidatePickup = candidate.pickupPoint ?? pickupPoint;
    const directActiveMatches = allValidRecords.filter((r) => !excludedBoardIds.has(r.boardId) && r.requestedResourceCode === candidate.resourceCode);
    const eligibleDirectMatches = activeEligibleRecords.filter((r) => r.requestedResourceCode === candidate.resourceCode &&
        r.eventId === candidateEvent &&
        r.pickupPoint === candidatePickup);
    // If the candidate itself does not match the exchange event/pickup point, zero recipients.
    if (candidateEvent !== eventId || candidatePickup !== pickupPoint) {
        return {
            candidate,
            directRequestCount: directActiveMatches.length,
            eligibleDirectRequestCount: 0,
            maxRecipients: 0,
            bestPath: null,
            alternativePaths: [],
            blockedIfEmpty: {
                code: "EVENT_OR_PICKUP_MISMATCH",
                resourceCode: candidate.resourceCode,
                copyId: candidate.copyId,
                message: `Candidate ${candidate.resourceCode} is bound to ${candidateEvent} / ${candidatePickup}, not ${eventId} / ${pickupPoint}.`,
            },
            truncated: false,
            truncationReason: null,
            statesExplored: 1,
            durationMs: Math.max(0, Date.now() - startedAt),
        };
    }
    let statesExplored = 0;
    let truncated = false;
    let truncationReason = null;
    const completedPaths = [];
    const checkBudget = () => {
        if (truncated) {
            return false;
        }
        if (statesExplored >= limits.maxStates) {
            truncated = true;
            truncationReason = `Search state cap reached (${limits.maxStates} states).`;
            return false;
        }
        if (Date.now() - startedAt > limits.maxDurationMs) {
            truncated = true;
            truncationReason = `Search time budget reached (${limits.maxDurationMs} ms).`;
            return false;
        }
        return true;
    };
    const recordPath = (steps, blocked) => {
        const clonedSteps = steps.map((s) => ({
            ...s,
            eligibilityEvidence: { ...s.eligibilityEvidence },
            unlockedRelease: s.unlockedRelease ? { ...s.unlockedRelease } : null,
            competingRecipientsByWaitOrder: s.competingRecipientsByWaitOrder.map((c) => ({ ...c })),
        }));
        const requestIdVector = clonedSteps.map((s) => s.recipientRequestId);
        completedPaths.push({
            pathId: `${candidate.candidateId}::${requestIdVector.join("->")}`,
            recipientCount: clonedSteps.length,
            steps: clonedSteps,
            waitOrderVector: clonedSteps.map((s) => s.waitOrder),
            requestIdVector,
            blockedContinuation: blocked,
            status: "proposed_pending_confirmation",
        });
    };
    const dfs = (supply, steps, usedParticipants, usedRequests, usedCopies) => {
        if (!checkBudget()) {
            if (steps.length > 0) {
                recordPath(steps, {
                    code: "SEARCH_BUDGET_REACHED",
                    resourceCode: supply.resourceCode,
                    copyId: supply.copyId,
                    message: truncationReason ?? "Search limit reached; showing best path found so far.",
                });
            }
            return;
        }
        statesExplored += 1;
        if (steps.length >= limits.maxDepth) {
            truncated = true;
            truncationReason = `Maximum chain depth cap reached (${limits.maxDepth} handoffs).`;
            recordPath(steps, {
                code: "SEARCH_BUDGET_REACHED",
                resourceCode: supply.resourceCode,
                copyId: supply.copyId,
                message: truncationReason,
            });
            return;
        }
        if (usedCopies.has(supply.copyId)) {
            if (steps.length > 0) {
                recordPath(steps, {
                    code: "COPY_OR_PARTICIPANT_ALREADY_USED",
                    resourceCode: supply.resourceCode,
                    copyId: supply.copyId,
                    message: `Copy ${supply.copyId} was already handed off earlier in this chain.`,
                });
            }
            return;
        }
        const compatibleRecipients = sortRecordsDeterministically(activeEligibleRecords.filter((r) => r.requestedResourceCode === supply.resourceCode &&
            !usedParticipants.has(r.participantId) &&
            !usedRequests.has(r.requestId)));
        if (compatibleRecipients.length === 0) {
            if (steps.length > 0) {
                const blocked = diagnoseBlockedSupply(supply.resourceCode, supply.copyId, allValidRecords, activeEligibleRecords, excludedBoardIds, staleBoardIds, usedParticipants, usedRequests, eventId, pickupPoint);
                recordPath(steps, blocked);
            }
            return;
        }
        const competingList = compatibleRecipients.map(toCompetingRecipient);
        for (const recipient of compatibleRecipients) {
            if (!checkBudget()) {
                break;
            }
            const nextParticipants = new Set(usedParticipants);
            const nextRequests = new Set(usedRequests);
            const nextCopies = new Set(usedCopies);
            nextParticipants.add(recipient.participantId);
            nextRequests.add(recipient.requestId);
            nextCopies.add(supply.copyId);
            const hasRelease = recipient.pledgeState === "active_conditional" &&
                Boolean(recipient.releaseCopyId) &&
                Boolean(recipient.releaseResourceCode);
            const isDroppedInScenario = hasRelease && Boolean(recipient.releaseCopyId && droppedPledgeCopyIds.has(recipient.releaseCopyId));
            const unlockedRelease = hasRelease
                ? {
                    copyId: recipient.releaseCopyId,
                    resourceCode: recipient.releaseResourceCode,
                    rawLabel: recipient.releaseRawLabel || recipient.releaseResourceCode,
                    rule: recipient.releaseRule || `Exact code ${recipient.releaseResourceCode}`,
                    status: isDroppedInScenario ? "dropped_in_scenario" : "active_conditional",
                }
                : recipient.releaseCopyId && recipient.releaseResourceCode
                    ? {
                        copyId: recipient.releaseCopyId,
                        resourceCode: recipient.releaseResourceCode,
                        rawLabel: recipient.releaseRawLabel || recipient.releaseResourceCode,
                        rule: recipient.releaseRule || `Exact code ${recipient.releaseResourceCode}`,
                        status: "inactive",
                    }
                    : null;
            const step = {
                stepNumber: steps.length + 1,
                copyId: supply.copyId,
                copyOrigin: supply.origin,
                copySourceBoardId: supply.sourceBoardId,
                copySourceBoardName: supply.sourceBoardName,
                copySourceParticipantLabel: supply.sourceParticipantLabel,
                resourceCode: supply.resourceCode,
                recipientRequestId: recipient.requestId,
                recipientParticipantId: recipient.participantId,
                recipientLabel: recipient.participantLabel,
                recipientBoardId: recipient.boardId,
                recipientBoardName: recipient.boardName,
                recipientSourceOrigin: recipient.sourceOrigin,
                recipientSourceRevision: recipient.sourceRevision,
                waitOrder: recipient.waitOrder,
                eligibilityEvidence: {
                    requestedResourceCode: recipient.requestedResourceCode,
                    requestedRawLabel: recipient.requestedRawLabel || recipient.requestedResourceCode,
                    requestedRule: recipient.requestedRule || `Exact code ${recipient.requestedResourceCode}`,
                    eventId: recipient.eventId,
                    pickupPoint: recipient.pickupPoint,
                    sourceRevision: recipient.sourceRevision,
                },
                unlockedRelease,
                competingRecipientsByWaitOrder: competingList.filter((c) => c.requestId !== recipient.requestId),
            };
            const nextSteps = [...steps, step];
            if (!hasRelease) {
                const blocked = recipient.pledgeState === "none"
                    ? {
                        code: "NO_OUTGOING_PLEDGE",
                        resourceCode: null,
                        copyId: null,
                        message: `${recipient.participantLabel} has no outgoing pledge; chain completes cleanly here.`,
                    }
                    : {
                        code: "PLEDGE_INACTIVE",
                        resourceCode: recipient.releaseResourceCode || null,
                        copyId: recipient.releaseCopyId || null,
                        message: `${recipient.participantLabel}'s outgoing pledge is "${recipient.pledgeState}" and cannot be released.`,
                    };
                recordPath(nextSteps, blocked);
                continue;
            }
            if (isDroppedInScenario) {
                recordPath(nextSteps, {
                    code: "PLEDGE_DROPPED_IN_SCENARIO",
                    resourceCode: recipient.releaseResourceCode,
                    copyId: recipient.releaseCopyId,
                    message: `Scenario assumes ${recipient.participantLabel}'s ${recipient.releaseResourceCode} pledge falls through (source board record unchanged).`,
                });
                continue;
            }
            if (nextCopies.has(recipient.releaseCopyId)) {
                recordPath(nextSteps, {
                    code: "COPY_OR_PARTICIPANT_ALREADY_USED",
                    resourceCode: recipient.releaseResourceCode,
                    copyId: recipient.releaseCopyId,
                    message: `Copy ${recipient.releaseCopyId} is already in use earlier in this chain.`,
                });
                continue;
            }
            // Recipient receives their needed copy first, THEN releases their conditional pledge.
            dfs({
                copyId: recipient.releaseCopyId,
                resourceCode: recipient.releaseResourceCode,
                origin: "conditional_pledge",
                sourceBoardId: recipient.boardId,
                sourceBoardName: recipient.boardName,
                sourceParticipantLabel: recipient.participantLabel,
            }, nextSteps, nextParticipants, nextRequests, nextCopies);
        }
    };
    dfs({
        copyId: candidate.copyId,
        resourceCode: candidate.resourceCode,
        origin: "donor",
        sourceBoardId: null,
        sourceBoardName: "Donor copy",
        sourceParticipantLabel: null,
    }, [], new Set(), new Set(), new Set());
    completedPaths.sort(compareRelayPaths);
    const bestPath = completedPaths.length > 0 ? completedPaths[0] : null;
    const alternativePaths = completedPaths.slice(1);
    const blockedIfEmpty = bestPath === null
        ? diagnoseBlockedSupply(candidate.resourceCode, candidate.copyId, allValidRecords, activeEligibleRecords, excludedBoardIds, staleBoardIds, new Set(), new Set(), eventId, pickupPoint)
        : null;
    return {
        candidate,
        directRequestCount: directActiveMatches.length,
        eligibleDirectRequestCount: eligibleDirectMatches.length,
        maxRecipients: bestPath ? bestPath.recipientCount : 0,
        bestPath,
        alternativePaths,
        blockedIfEmpty,
        truncated,
        truncationReason,
        statesExplored,
        durationMs: Math.max(0, Date.now() - startedAt),
    };
}
/**
 * Exact bounded search over verified request/pledge records for a single donor copy.
 */
export function solveRelayPlan(input) {
    const startedAt = Date.now();
    const limits = {
        maxRecords: input.limits?.maxRecords ?? DEFAULT_SEARCH_LIMITS.maxRecords,
        maxStates: input.limits?.maxStates ?? DEFAULT_SEARCH_LIMITS.maxStates,
        maxDepth: input.limits?.maxDepth ?? DEFAULT_SEARCH_LIMITS.maxDepth,
        maxDurationMs: input.limits?.maxDurationMs ?? DEFAULT_SEARCH_LIMITS.maxDurationMs,
    };
    const { validRecords, issues } = validatePlanInput(input);
    const validationIssues = [...issues];
    const truncationReasons = [];
    let truncated = false;
    let boundedRecords = validRecords;
    if (validRecords.length > limits.maxRecords) {
        truncated = true;
        const reason = `Input record cap reached (${limits.maxRecords} of ${validRecords.length} records evaluated).`;
        truncationReasons.push(reason);
        validationIssues.push({
            severity: "warning",
            code: "INPUT_RECORD_CAP_REACHED",
            message: reason,
        });
        boundedRecords = sortRecordsDeterministically(validRecords).slice(0, limits.maxRecords);
    }
    const excludedBoardIds = new Set(input.excludedBoardIds || []);
    const droppedPledgeCopyIds = new Set(input.droppedPledgeCopyIds || []);
    const staleBoardIds = new Set(input.staleBoardIds || []);
    const activeEligibleRecords = [];
    const activeBoardSet = new Set();
    for (const record of boundedRecords) {
        if (excludedBoardIds.has(record.boardId)) {
            continue;
        }
        activeBoardSet.add(record.boardId);
        if (record.stale || staleBoardIds.has(record.boardId)) {
            validationIssues.push({
                severity: "warning",
                code: "STALE_RECORD_SKIPPED",
                message: `Skipped stale record "${record.requestId}" from "${record.boardName}" (rev ${record.sourceRevision}).`,
                recordId: record.requestId,
                boardId: record.boardId,
            });
            continue;
        }
        if (!record.eligible) {
            validationIssues.push({
                severity: "warning",
                code: "INELIGIBLE_RECORD_SKIPPED",
                message: `Skipped ineligible record "${record.requestId}": ${record.ineligibleReason || "not eligible"}.`,
                recordId: record.requestId,
                boardId: record.boardId,
            });
            continue;
        }
        if (record.eventId !== input.eventId || record.pickupPoint !== input.pickupPoint) {
            validationIssues.push({
                severity: "warning",
                code: "EVENT_MISMATCH_SKIPPED",
                message: `Skipped record "${record.requestId}" for event "${record.eventId}" / "${record.pickupPoint}".`,
                recordId: record.requestId,
                boardId: record.boardId,
            });
            continue;
        }
        activeEligibleRecords.push(record);
    }
    const evaluations = (input.candidates || []).map((candidate) => evaluateSingleCandidate(candidate, input.eventId, input.pickupPoint, boundedRecords, activeEligibleRecords, excludedBoardIds, droppedPledgeCopyIds, staleBoardIds, limits));
    let totalStatesExplored = 0;
    for (const ev of evaluations) {
        totalStatesExplored += ev.statesExplored;
        if (ev.truncated) {
            truncated = true;
            if (ev.truncationReason && !truncationReasons.includes(ev.truncationReason)) {
                truncationReasons.push(ev.truncationReason);
            }
        }
    }
    const ranked = [...evaluations].sort(compareCandidateEvaluations);
    const topScore = ranked.length > 0 ? ranked[0].maxRecipients : 0;
    const tiedWinnerIds = topScore > 0
        ? ranked.filter((ev) => ev.maxRecipients === topScore).map((ev) => ev.candidate.candidateId)
        : [];
    const recommendedCandidateId = topScore > 0 ? ranked[0].candidate.candidateId : null;
    return {
        schemaVersion: "1.0",
        eventId: input.eventId,
        pickupPoint: input.pickupPoint,
        status: truncated ? "best_found_so_far" : "exact",
        truncated,
        truncationReasons,
        policyNote: POLICY_NOTE,
        recommendedCandidateId,
        tiedWinnerIds,
        evaluations,
        activeBoardIds: [...activeBoardSet].sort(),
        excludedBoardIds: [...excludedBoardIds].sort(),
        droppedPledgeCopyIds: [...droppedPledgeCopyIds].sort(),
        validationIssues,
        stats: {
            totalInputRecords: input.records.length,
            activeEligibleRecords: activeEligibleRecords.length,
            totalStatesExplored,
            totalDurationMs: Math.max(0, Date.now() - startedAt),
            limitsApplied: limits,
        },
    };
}
//# sourceMappingURL=solver.js.map