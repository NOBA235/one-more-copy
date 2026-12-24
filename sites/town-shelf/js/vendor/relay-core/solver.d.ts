import type { RelayComparisonResult, RelayPath, RelayPlanInput, SearchLimits } from "./types.js";
export declare const DEFAULT_SEARCH_LIMITS: Required<SearchLimits>;
export declare const POLICY_NOTE = "Policy maximizes the number of possible recipients starting from one donated copy, breaking ties by earliest waiting order and then stable request ID. All handoffs are proposed and pending physical confirmation; this does not guarantee fulfillment or claim equitable allocation.";
/**
 * Deterministic ordering of valid paths for one candidate:
 * 1. Longer path (more possible recipients) first
 * 2. Earlier waiting order sequence (smaller waitOrder numbers first)
 * 3. Stable lexicographic requestId sequence
 */
export declare function compareRelayPaths(a: RelayPath, b: RelayPath): number;
/**
 * Exact bounded search over verified request/pledge records for a single donor copy.
 */
export declare function solveRelayPlan(input: RelayPlanInput): RelayComparisonResult;
