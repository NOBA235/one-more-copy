import type {
  CandidateEvaluation,
  RelayComparisonResult,
  RelayPath,
  RelayRecord,
} from "../../../packages/relay-core/src/types.js";

export interface BoardInfo {
  boardId: string;
  boardName: string;
  origin: string;
  networkUrl: string;
  pageUrl?: string;
  stockFormatLabel?: string;
  stockFormat?: string;
  purpose?: string;
  status: string;
  sourceRevision: string | null;
  lastCheckedAt?: string | null;
  error?: string | null;
  fetchedUrls?: { manifest?: string; hocon?: string; toolBundle?: string | null } | null;
  recordCount: number;
  excluded?: boolean;
}

export interface EvidenceReceipt {
  id: string;
  time: string;
  requestId: string;
  action: string;
  origin: string;
  effect: string;
  status: string;
  summary: string;
  sourceRevision: string | null;
}

export interface ConsentEntry {
  id: string;
  time: string;
  boardId: string | null;
  peerOrigin: string;
  peerLabel: string;
  decision: string;
  via: string;
  requestPreview: string;
}

export interface EditionCheckEntry {
  id: string;
  time: string;
  boardId: string;
  status: string;
  query: string;
  canonicalCode: string | null;
  rule: string | null;
  reason: string | null;
  sourceRevision: string | null;
}

export interface SavedProposal {
  proposalId: string;
  status: string;
  createdAt: string;
  donorLabel: string;
  candidateCode: string;
  bookTitle: string;
  note: string;
  mode: "live" | "example";
  eventId: string;
  pickupPoint: string;
  recipientCount: number;
  steps: RelayPath["steps"];
  blockedContinuation: RelayPath["blockedContinuation"];
  activeBoardIds: string[];
  excludedBoardIds: string[];
  droppedPledgeCopyIds: string[];
}

export interface TownUiSnapshot {
  mode: "live" | "example";
  version: number;
  demoBanner: string;
  eventId: string;
  eventName: string;
  pickupPoint: string;
  townRevision: string;
  providerDisclosure: string;
  session: {
    candidateCodes: string[];
    excludedBoardIds: string[];
    droppedPledgeCopyIds: string[];
    selectedCandidateId: string | null;
    selectedPathIdByCandidate: Record<string, string>;
    lastUpdatedAt: string;
    statusAnnouncement: string;
    rejectedAgentRecordIds: string[];
  };
  plan: RelayComparisonResult;
  selectedEval: CandidateEvaluation | null;
  selectedPath: RelayPath | null;
  boards: BoardInfo[];
  evidence: {
    boards: BoardInfo[];
    records: RelayRecord[];
    receipts: EvidenceReceipt[];
    consentLog: ConsentEntry[];
    editionChecks: EditionCheckEntry[];
    networkFetches: Array<{
      id: string;
      time: string;
      peerOrigin: string;
      network: string;
      fetchedUrls: { manifest?: string; hocon?: string } | null;
      status: string;
      error: string | null;
    }>;
    validationWarnings: Array<{ time: string; boardId: string; message: string }>;
  };
  savedProposals: SavedProposal[];
  isTestingOs2: boolean;
}

