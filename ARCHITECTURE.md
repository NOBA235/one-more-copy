# Architecture Overview — One More Copy

## 1. Three-Origin Open Agentic Web Topology

One More Copy is structured as three independent static Open Agentic Web origins — never a single database with cosmetic tabs:

```text
┌────────────────────────────────────────────────────────────────────────────┐
│  Origin A: Town Shelf (Main Site + Donor Planner)                          │
│  http://127.0.0.1:8080/town_shelf  (HTTPS in production)                   │
│                                                                            │
│  - React 19 + TypeScript UI (built via Vite -> assets/planner-ui.js)       │
│  - Shared singleton App.page (js/town-page.js)                             │
│  - Caller-side EvidenceStore (js/evidence-store.js) — starts EMPTY in live │
│  - Exact solver: @one-more-copy/relay-core (js/vendor/relay-core/)         │
│  - Official unmodified browser runtime (runtime/)                          │
│  - Neuro SAN network (town_shelf.hocon -> town_shelf.network.json):        │
│      * town_planner_assistant (front_man)                                  │
│      * town_eligibility_specialist (local exact-edition validator)         │
│  - Strict closed peer_policy -> allowed_peers: [Hill, River]               │
└───────────────┬─────────────────────────────────────────┬──────────────────┘
                │ Consent before contact (0 bytes prior)  │ Consent before contact
                │ Hidden iframe bridge + caller's model   │ Hidden iframe bridge + caller's model
                ▼                                         ▼
┌────────────────────────────────────┐   ┌────────────────────────────────────┐
│ Origin B: Hill Book Bank           │   │ Origin C: River Exchange           │
│ http://localhost:8081/hill_book_bank│  │ http://[::1]:8083/river_exchange   │
│                                    │   │                                    │
│ Stock format:                      │   │ Stock format:                      │
│   Course labels + syllabus table   │   │   Title + separate edition integer │
│   ("DBMS II" -> DB2)               │   │   (rejects near-match NET3 / OS2)  │
│                                    │   │                                    │
│ Agents (2):                        │   │ Agents (2):                        │
│   * hill_board_assistant (front)   │   │   * river_board_assistant (front)  │
│   * hill_catalog_validator         │   │   * river_edition_validator        │
│                                    │   │                                    │
│ Bridge reads (origin-restricted):  │   │ Bridge reads (origin-restricted):  │
│   * get_board_state                │   │   * get_board_state                │
│   * validate_course_label          │   │   * validate_title_edition         │
│ Local-only write (never bridged):  │   │ Local-only write (never bridged):  │
│   * save_draft_inquiry             │   │   * save_draft_inquiry             │
└────────────────────────────────────┘   └────────────────────────────────────┘
```

## 2. How Agents, Tools, and `EvidenceStore` Stay Grounded

1. **Zero Peer Fixture Leakage in Live Mode:**
   - Town Shelf's live code (`js/town-board.js`, `js/evidence-store.js`, `js/town-page.js`) NEVER imports Hill Book Bank or River Exchange data.
   - `js/example-snapshot.js` is dynamically imported ONLY when the donor explicitly selects **Explore the example**, and runs in a strictly separate session container (`sessions.example` vs `sessions.live`).
2. **Caller-Side Verified `EvidenceStore`:**
   - `site.js` boots the unmodified `runtime/index.js`, then attaches a non-invasive observer around `engine.actions.execute` and `trace`.
   - Whenever ANY read action executes (local Town Shelf or cross-origin Hill/River action bridge), `EvidenceStore.ingestActionExecution(entry, receipt)` verifies:
     - the true origin of the executing `ActionRegistry` entry matches `record.sourceOrigin`,
     - every record passes `@one-more-copy/relay-core`'s `validateRelayRecord()` schema check.
   - When the front agent calls `website_compare_options`, optional `recordIds` are resolved strictly via `resolveApprovedRecordIds()` against `EvidenceStore`. Any hallucinated or unverified ID from free-form model text is rejected.
3. **Deterministic Exact Solver (`packages/relay-core`):**
   - No LLM arithmetic or hidden ranking. All recipient counts, tie-breaks (wait order, then stable request ID), competing terminal lists, shorter alternative paths, and blocked-continuation diagnoses come strictly from `solveRelayPlan()`.
   - Bounded by `maxRecords` (200), `maxStates` (10,000), `maxDepth` (25), and `maxDurationMs` (250ms); truncation sets `status: "best_found_so_far"` and discloses the limit hit.

## 3. Trust, Consent, and Credential Boundaries

- **Consent before contact:** Neither `agent-manifest.json`, `.network.json`, `links.json`, nor `bridge/action-bridge.html` is fetched from a peer until explicit donor approval (either via the per-site consent card in **Connect campus boards** or the runtime's consent card in chat). Refusal sends zero requests and purges any previously held data for that board.
- **Closed peer policy & strict bridge origins:** Town Shelf declares `"peer_policy": { "mode": "closed" }` with exact `allowed_peers`. Hill Book Bank and River Exchange restrict `callerOrigins` in `bridge/bridge-actions.js` strictly to Town Shelf's exact origin.
- **Pluggable inference & key isolation:** Peer networks execute inside Town Shelf's browser using the caller's active LLM router, model, and step limit (`runtime/engine.js`). Visitor BYOK keys are sent ONLY to the chosen LLM router — never to Hill or River, never in URLs, prompts, traces, or action arguments.
- **Private context (`sly_data`) denied by default:** No cross-origin `allow.to_downstream` or `allow.to_upstream` rules are declared on any network.
- **Runtime-owned review of writes:** `save_draft_plan` (Town) and `save_draft_inquiry` (Hill/River) are marked `effect: "irreversible"`, verified with a read-only `expectedVersion` check, and require explicit modal `<dialog>` confirmation showing exact destination and arguments. Cancelling makes zero state changes; thrown/timed-out writes report `unknown` without retrying.
- **Optional same-origin relay (`relay/`):** Adds a server-only upstream key for fixed allowlisted models with per-IP rate limiting and `max_tokens` caps while refusing any incoming visitor `Authorization` header and performing zero server-side agent orchestration.
