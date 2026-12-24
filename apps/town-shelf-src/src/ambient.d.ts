declare module "@town-shelf/page" {
  import type { RelayComparisonResult } from "../../../packages/relay-core/src/types.js";
  import type { SavedProposal, TownUiSnapshot } from "./town-page.js";

  export class App {
    static page: {
      subscribe(listener: (snap: TownUiSnapshot) => void): () => void;
      getUiSnapshot(): TownUiSnapshot;
      setMode(mode: "live" | "example"): Promise<{ ok: boolean; mode?: string; reason?: string }>;
      resetLiveSession(): { ok: boolean };
      selectCandidate(candidateIdOrCode: string): { ok: boolean };
      selectPath(candidateId: string, pathId: string): void;
      toggleExcludeBoard(boardId: string): RelayComparisonResult;
      toggleDropPledge(copyId: string): RelayComparisonResult;
      toggleSecondEditionTest(useOs2: boolean): { check: unknown; plan: RelayComparisonResult };
      approveAndFetchPeerBoard(boardId: string): Promise<{ ok: boolean; reason?: string }>;
      declinePeerBoard(boardId: string): { ok: boolean };
      refreshApprovedBoards(): Promise<{ ok: boolean; refreshed: string[] }>;
      checkDraftPlan(args: {
        donorLabel: string;
        candidateCode: string;
        note?: string;
        expectedVersion: number;
      }):
        | { ok: true; normalized: Omit<SavedProposal, "proposalId" | "status" | "createdAt"> }
        | { ok: false; reason: string; field?: string };
      saveDraftPlan(args: {
        donorLabel: string;
        candidateCode: string;
        note?: string;
        expectedVersion: number;
      }):
        | { ok: true; proposal: SavedProposal; version: number; message: string }
        | { ok: false; reason: string };
    };
  }
}

interface Window {
  __omcAskAgent?: (question: string) => boolean;
}
