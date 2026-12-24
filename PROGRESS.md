# One More Copy — Progress Log

## Upstream Reference Recorded
- Repository: `cognizant-ai-labs/agentic-web` (local checkout in project tree, commit `337855d` initial import of upstream MVP Profile 0.3, dated 18 Nov 2026)
- Browser runtime: `skills/agentify-website/runtime/` (nsdeploy commit `53a787c`, Apache 2.0, copied unchanged into all 3 sites' `runtime/` folders)
- Spec target: Worldwide Agentic Web Minimum Viable Specification, MVP Profile 0.3
- Upstream directories (`conformance/`, `docs/`, `examples/`, `skills/`, `tests/`) kept 100% unmodified.
- Added `reference/` to `.gitignore`.

## Completed Milestones
- [x] **Milestone 1 (`packages/relay-core`)**: Built framework-independent TypeScript solver, JSON Schema (`schema/relay-input.schema.json`), `BoardAdapter` + 4th-board adapter example (`examples/fourth-board-adapter.ts`), runnable sample, README, Apache-2.0 LICENSE, and 15/15 passing unit tests (including non-book school uniform sizes test, cycles, greedy-choice trap, duplicate copy IDs, stale records, bounded truncation, and unverified ID rejection).
- [x] **Milestone 2 (Peer Sites)**: Built `sites/hill-book-bank` (`http://localhost:8081/hill_book_bank`, course labels + syllabus table) and `sites/river-exchange` (`http://[::1]:8083/river_exchange`, title + separate edition number with near-match rejection). Each publishes a 2-agent Neuro SAN `.network.json`, strict origin-checked read-only action bridge, local confirmation dialog for writes, visible agent UI, and passing Node integration tests.
- [x] **Milestone 3 (Main Site — Town Shelf)**: Built `sites/town-shelf` (`http://127.0.0.1:8080/town_shelf`) with React 19 + TypeScript + Vite UI (`apps/town-shelf-src/`) sharing singleton `App.page`, caller-side `EvidenceStore` (starts empty in live mode, never imports partner fixtures), dynamically imported strictly isolated Example mode, university library exhibition aesthetic, custom SVG/CSS book covers, "What if this pledge falls through?", "How we know" provenance drawer, exact review Save Proposal modal, printable handoff sheet, and 2-agent Neuro SAN network calling both peers.
- [x] **Milestone 4 (Scripts, Relay & Static Hosting)**: Built `npm start` (`scripts/start-all.mjs`), `npm test` (`scripts/run-all-tests.mjs`), `npm run verify:conformance` (`scripts/run-conformance.mjs`), `npm run build:deploy` (`scripts/build-deployment.mjs` generating `_headers`, `.htaccess`, `vercel.json`, `netlify.toml`), optional rate-limited same-origin inference relay (`relay/relay-server.mjs` + `relay/cloudflare-worker.js` + security tests), and `.env.example`.
- [x] **Milestone 5 (Verification & Official Conformance)**:
  - `build_network.mjs --check`: PASS (0 errors, 0 warnings across all 3 sites + all 3 production deploy bundles).
  - `check_partner.mjs`: PASS for Hill (`--origin http://127.0.0.1:8080`), River (`--origin http://127.0.0.1:8080`), and Town Shelf (public).
  - Official `conformance/check_site.mjs --local-site` (with Chrome): **PASS on all 3 origins** (`conformance-reports/conformance-{town-shelf,hill-book-bank,river-exchange}.json`). Real external LLM model request (`P2`) was skipped because no `CONFORMANCE_*_API_KEY` environment variable was set in this local environment.
  - Real 3-origin Chrome E2E (`e2e/browser-three-origin.test.mjs`): **8/8 checks PASS** (zero pre-consent traffic, decline preventing contact, 4/2/1 scores across live bridges, what-if pledge drop, `OS2` incompatibility, live partner file mutation + refresh with zero planner redeploy, live Neuro SAN chat on caller model with zero credential leak, cancel vs confirm).
- [x] **Milestone 6 (Screenshots & Docs)**: Captured & visually inspected 9 Chrome screenshots across 1440px, 768px, and 360px (`screenshots/`), applied visual polish, and authored `README.md`, `ARCHITECTURE.md`, `JUDGE_GUIDE.md`, `DEVPOST_DRAFT.md`, `DEMO_SCRIPT.md`, and `THIRD_PARTY_NOTICES.md`.

## Remaining Items Outside Local Environment
- Public HTTPS deployment of the three static roots (`deploy-out/town-shelf`, `deploy-out/hill-book-bank`, `deploy-out/river-exchange`) requires choosing external hosting accounts/domains (not published automatically without authorization).
- Running `conformance/check_site.mjs` with a live external provider key (`CONFORMANCE_OTARI_API_KEY` or another provider key) on the final public HTTPS URLs once deployed.
