# `@one-more-copy/relay-core`

Framework-independent TypeScript library for **exact, bounded conditional handoff planning**.

Given a single donor-supplied resource (a textbook edition, a school uniform size, a lab instrument, etc.) and verified participant records where each participant requests one resource and optionally pledges to release one resource they own **only after receiving what they need**, `relay-core` computes:

- Every valid handoff chain starting from one candidate copy (never reusing a person, request, or physical copy, and never counting disconnected cycles).
- The longest valid path per candidate, breaking ties deterministically by waiting order and then stable request ID.
- Alternative shorter valid paths so donors can inspect or pick a shorter chain.
- Competing eligible recipients by wait order when multiple terminal requests compete for the final copy.
- Explicit blocked-continuation reasons at every stop (excluded board, dropped what-if pledge, stale record, incompatible code, already-served cycle, search budget limit).
- Strict ID resolution (`resolveApprovedRecordIds`) so caller UIs never trust invented record IDs from free-form LLM text.

> **Policy transparency:** The default ranking maximizes the number of possible recipients for proposed handoffs. It does not guarantee physical fulfillment or claim equitable allocation. Every physical handoff must still be confirmed by real participants.

## Install & Build

```powershell
npm install
npm run build:core
npm run test:core
```

## Public API

- `solveRelayPlan(input: RelayPlanInput): RelayComparisonResult`
- `validatePlanInput(input: RelayPlanInput)`
- `validateRelayRecord(record: unknown)`
- `resolveApprovedRecordIds(requestedIds, approvedRecordsById)`
- `normalizeBoardBatch(adapter, rawRows, context)`
- `compareRelayPaths(a, b)`
- JSON Schema: [`schema/relay-input.schema.json`](schema/relay-input.schema.json)

## How a Fourth Book Bank Joins Without Modifying the Solver

A fourth independent campus book bank (for example, **Ridge Study Cooperative** using local ISBN-tag rows) joins in two steps without changing a single line of `relay-core`:

1. **Implement a small `BoardAdapter` on your own site** (see [`examples/fourth-board-adapter.ts`](examples/fourth-board-adapter.ts)) that maps your local stock format through your own catalog table into the `RelayRecord` JSON schema, rejecting incompatible or ambiguous rows explicitly.
2. **Publish your own Open Agentic Web site** (`agent-manifest.json`, `.network.json`, `links.json`, and `bridge/bridge-actions.js`) whose approved read action returns those schema-validated, source-qualified `RelayRecord[]` rows with your `boardId`, `sourceOrigin`, and `sourceRevision`.

Once a donor approves contacting your origin, the caller's `EvidenceStore` validates your returned records against `relay-input.schema.json` and passes them directly to `solveRelayPlan()`.

## Runnable Sample

```powershell
node packages/relay-core/examples/runnable-sample.mjs
```

## Bounds & Safety Limits

Defaults (`DEFAULT_SEARCH_LIMITS`):
- `maxRecords`: `200`
- `maxStates`: `10000`
- `maxDepth`: `25`
- `maxDurationMs`: `250`

If any cap is reached, `result.truncated` is `true`, `result.status` is `"best_found_so_far"`, and `result.truncationReasons` names the exact limit hit.
