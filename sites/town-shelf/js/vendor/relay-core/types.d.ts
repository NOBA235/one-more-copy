export type PledgeState = "none" | "active_conditional" | "withdrawn" | "unverified" | "ambiguous";
export interface RelayCandidate {
    candidateId: string;
    copyId: string;
    resourceCode: string;
    label: string;
    subtitle?: string;
    eventId?: string;
    pickupPoint?: string;
}
export interface RelayRecord {
    boardId: string;
    boardName: string;
    sourceOrigin: string;
    sourceRevision: string;
    requestId: string;
    participantId: string;
    participantLabel: string;
    requestedResourceCode: string;
    requestedRawLabel?: string;
    requestedRule?: string;
    eventId: string;
    pickupPoint: string;
    eligible: boolean;
    ineligibleReason?: string;
    pledgeState: PledgeState;
    releaseCopyId?: string | null;
    releaseResourceCode?: string | null;
    releaseRawLabel?: string | null;
    releaseRule?: string | null;
    waitOrder: number;
    requestedAt?: string;
    stale?: boolean;
}
export interface SearchLimits {
    maxRecords?: number;
    maxStates?: number;
    maxDepth?: number;
    maxDurationMs?: number;
}
export interface RelayPlanInput {
    eventId: string;
    pickupPoint: string;
    candidates: RelayCandidate[];
    records: RelayRecord[];
    excludedBoardIds?: string[];
    droppedPledgeCopyIds?: string[];
    staleBoardIds?: string[];
    limits?: SearchLimits;
}
export type BlockedReasonCode = "NO_ELIGIBLE_RECIPIENT" | "NO_OUTGOING_PLEDGE" | "PLEDGE_DROPPED_IN_SCENARIO" | "PLEDGE_INACTIVE" | "NO_COMPATIBLE_RECIPIENT" | "BOARD_EXCLUDED_OR_UNAVAILABLE" | "COPY_OR_PARTICIPANT_ALREADY_USED" | "EVENT_OR_PICKUP_MISMATCH" | "RECORD_STALE" | "SEARCH_BUDGET_REACHED";
export interface BlockedContinuation {
    code: BlockedReasonCode;
    resourceCode: string | null;
    copyId: string | null;
    message: string;
    affectedBoardIds?: string[];
}
export interface CompetingRecipient {
    requestId: string;
    participantId: string;
    participantLabel: string;
    boardId: string;
    boardName: string;
    waitOrder: number;
    sourceRevision: string;
}
export interface HandoffStep {
    stepNumber: number;
    copyId: string;
    copyOrigin: "donor" | "conditional_pledge";
    copySourceBoardId: string | null;
    copySourceBoardName: string;
    copySourceParticipantLabel: string | null;
    resourceCode: string;
    recipientRequestId: string;
    recipientParticipantId: string;
    recipientLabel: string;
    recipientBoardId: string;
    recipientBoardName: string;
    recipientSourceOrigin: string;
    recipientSourceRevision: string;
    waitOrder: number;
    eligibilityEvidence: {
        requestedResourceCode: string;
        requestedRawLabel: string;
        requestedRule: string;
        eventId: string;
        pickupPoint: string;
        sourceRevision: string;
    };
    unlockedRelease: {
        copyId: string;
        resourceCode: string;
        rawLabel: string;
        rule: string;
        status: "active_conditional" | "dropped_in_scenario" | "inactive";
    } | null;
    competingRecipientsByWaitOrder: CompetingRecipient[];
}
export interface RelayPath {
    pathId: string;
    recipientCount: number;
    steps: HandoffStep[];
    waitOrderVector: number[];
    requestIdVector: string[];
    blockedContinuation: BlockedContinuation;
    status: "proposed_pending_confirmation";
}
export interface CandidateEvaluation {
    candidate: RelayCandidate;
    directRequestCount: number;
    eligibleDirectRequestCount: number;
    maxRecipients: number;
    bestPath: RelayPath | null;
    alternativePaths: RelayPath[];
    blockedIfEmpty: BlockedContinuation | null;
    truncated: boolean;
    truncationReason: string | null;
    statesExplored: number;
    durationMs: number;
}
export interface ValidationIssue {
    severity: "error" | "warning";
    code: string;
    message: string;
    recordId?: string;
    copyId?: string;
    boardId?: string;
}
export interface RelayComparisonResult {
    schemaVersion: "1.0";
    eventId: string;
    pickupPoint: string;
    status: "exact" | "best_found_so_far";
    truncated: boolean;
    truncationReasons: string[];
    policyNote: string;
    recommendedCandidateId: string | null;
    tiedWinnerIds: string[];
    evaluations: CandidateEvaluation[];
    activeBoardIds: string[];
    excludedBoardIds: string[];
    droppedPledgeCopyIds: string[];
    validationIssues: ValidationIssue[];
    stats: {
        totalInputRecords: number;
        activeEligibleRecords: number;
        totalStatesExplored: number;
        totalDurationMs: number;
        limitsApplied: Required<SearchLimits>;
    };
}
export interface EvidenceResolutionResult {
    ok: boolean;
    resolvedRecords: RelayRecord[];
    rejectedIds: string[];
    issues: ValidationIssue[];
}
export interface BoardAdapter<TRawRecord = unknown> {
    readonly boardId: string;
    readonly boardName: string;
    readonly sourceOrigin: string;
    normalizeRecord(raw: TRawRecord, context: {
        sourceRevision: string;
        eventId: string;
        pickupPoint: string;
    }): {
        ok: true;
        record: RelayRecord;
    } | {
        ok: false;
        code: string;
        reason: string;
    };
}
