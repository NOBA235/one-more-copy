# One More Copy

> **“I can sponsor one textbook. Which title could help the most students?”**

**One More Copy** is an open-source, browser-executed **Open Agentic Web (MVP Profile 0.3)** planning tool built for student-run campus book banks and alumni donors — inspired by the needs of second-hand textbook communities in Nagaland.

**Demo records · Proposed handoffs.** All campus boards and student entries in this repository are fictional, opt-in demo records for a single campus exchange day (*Autumn Campus Exchange Day · Kohima Commons · Desk A*). No real students, institutions, funds, payments, shipping, or real reservations are involved. Every physical handoff must still be confirmed in person by real participants, and owning a book is never a requirement for requesting one.

![One More Copy — Town Shelf Donor Planner connected live across three campus origins](screenshots/02-hero-connected-1440.png)

---

## Why This Exists (The Surprising Case)

Across three independent campus book-bank websites — each on its own origin with its own stock format — seven fictional student requests share one campus exchange day:

| Campus Board (Origin) | Stock Format | Active Requests & Voluntary Conditional Pledges |
| --- | --- | --- |
| **Town Shelf** (`http://127.0.0.1:8080`) | Exact edition codes (`OS3`, `DB2`, `NET4`, `CPP5`, legacy `OS2`) | **Azo** needs `OS3`, pledges `DB2` after receipt · **Meren** needs `CPP5` (earliest request, no pledge) · **Senti** needs `NET4` (no pledge) |
| **Hill Book Bank** (`http://localhost:8081`) | Course labels + syllabus mapping table (`"DBMS II" -> DB2`, `"NetLab IV" -> NET4`) | **Livi** needs `DBMS II` (`DB2`), pledges `NetLab IV` (`NET4`) after receipt · **Ili** needs `Intro C++ V` (`CPP5`, no pledge) |
| **River Exchange** (`http://[::1]:8083`) | Book title + separate numeric edition field (rejects near-matches like `NET3` / `OS2`) | **Tia** needs `Computer Networks` ed. `4` (`NET4`), pledges `C++ Foundations` ed. `5` (`CPP5`) after receipt · **Aren** needs `C++ Foundations` ed. `5` (`CPP5`, no pledge) |

Popularity and impact point to opposite answers:

- **C++ Foundations (`CPP5`)**: **3** direct requests → **1** possible recipient (Meren, by earliest wait order; next eligible: Ili, Aren).
- **Computer Networks (`NET4`)**: **2** direct requests → **2** possible recipients (Tia → releases `CPP5` → Meren).
- **Operating Systems (`OS3`)**: **1** direct request → **4** possible recipients (**Azo** gets donated `OS3` → releases `DB2` → **Livi** gets `DB2` → releases `NET4` → **Tia** gets `NET4` → releases `CPP5` → **Meren** gets `CPP5`).

When **Hill Book Bank** is declined or excluded on a fresh run, `OS3` drops to **1** (Azo only), and **`NET4` becomes the strongest option (2 possible recipients)**. If a donor finds **Operating Systems 2nd edition (`OS2`)** instead of `OS3`, Town Shelf's board-owned catalog validator confirms `OS2 != OS3` (0 eligible recipients), and **`NET4` wins**.

---

## Quickstart (Node 22+ · Windows PowerShell & POSIX)

### 1. Install & Build
```powershell
npm install
npm run build
```

### 2. Start All Three Origins (One Command)
```powershell
npm start
```
This launches three separately addressable Open Agentic Web origins with CORS on public artifacts and no framing blocks on `bridge/`:
- **Town Shelf (Main site + Donor Planner):** `http://127.0.0.1:8080/` (`http://127.0.0.1:8080/town_shelf`)
- **Hill Book Bank (First peer):** `http://localhost:8081/` (`http://localhost:8081/hill_book_bank`)
- **River Exchange (Second peer):** `http://[::1]:8083/` (`http://[::1]:8083/river_exchange`)

*(Optional publisher-funded relay mode: copy `.env.example` to `.env`, configure `RELAY_UPSTREAM_API_KEY`, and run `npm run start:relay`.)*

### 3. Run All Automated Tests (One Command)
```powershell
npm test
```
Runs:
1. `@one-more-copy/relay-core` exact solver & schema unit tests (15 tests, including school uniforms non-book test).
2. Official `skills/agentify-website/scripts/build_network.mjs --check` across all 3 origins.
3. Node runtime/action integration tests on Hill Book Bank, River Exchange, and Town Shelf (13 tests).
4. Same-origin inference relay security & rate-limit tests.
5. Real three-origin headless Chrome E2E suite (pre-consent zero-traffic check, decline preventing contact, full 3-origin live bridge reads, what-if pledge drop, `OS2` incompatibility, live partner file edit + refresh with zero planner redeploy, live Neuro SAN agent loop on caller model with zero credential leak, cancel vs confirm).

### 4. Run Official Stage 1 Conformance Checker on All Three Origins
```powershell
npm run verify:conformance
```
Executes Cognizant's official `check_partner.mjs` and `conformance/check_site.mjs --local-site` with Chrome across all three origins and writes reports to [`conformance-reports/`](conformance-reports/).

---

## Reusable Open-Source Library: `packages/relay-core`

[`packages/relay-core/`](packages/relay-core/README.md) is a framework-independent TypeScript library for exact, bounded conditional handoff search over generic resources, requests, and conditional releases (validated with textbooks **and** a non-book school-uniform size swap test).

A fourth campus book bank can join without modifying a single line of solver code by implementing a small `BoardAdapter` (see [`packages/relay-core/examples/fourth-board-adapter.ts`](packages/relay-core/examples/fourth-board-adapter.ts)) and publishing its own Open Agentic Web site with a schema-validated bridge read action.

Run the standalone sample:
```powershell
node packages/relay-core/examples/runnable-sample.mjs
```

---

## Static Hosting & Production Three-Origin Deployment

Generate production static hosting roots for three HTTPS origins (with `_headers`, `.htaccess`, `vercel.json`, and `netlify.toml` pre-configured for CORS on public agent artifacts, `Content-Security-Policy` on `runtime/sandbox-worker.js`, and unblocked framing on `bridge/`):

```powershell
$env:TOWN_ORIGIN="https://town.your-domain.example"
$env:HILL_ORIGIN="https://hill.your-domain.example"
$env:RIVER_ORIGIN="https://river.your-domain.example"
# Optional: $env:PRODUCTION_RELAY_BASE_URL="https://town-relay.your-domain.workers.dev/v1"
npm run build:deploy
```

Deploy each generated folder (`deploy-out/town-shelf`, `deploy-out/hill-book-bank`, `deploy-out/river-exchange`) to three separate HTTPS static hosts (e.g. Cloudflare Pages, Netlify, or Vercel). See [`relay/cloudflare-worker.js`](relay/cloudflare-worker.js) if you want to fund a rate-limited inference proxy for judges.

---

## Project Documentation & Artifacts

- **Architecture & Trust Boundaries:** [`ARCHITECTURE.md`](ARCHITECTURE.md)
- **Judge Test Instructions:** [`JUDGE_GUIDE.md`](JUDGE_GUIDE.md)
- **Reusable Solver Library:** [`packages/relay-core/README.md`](packages/relay-core/README.md)
- **Devpost Submission Draft:** [`DEVPOST_DRAFT.md`](DEVPOST_DRAFT.md)
- **105-Second Demo Script & Checklist:** [`DEMO_SCRIPT.md`](DEMO_SCRIPT.md)
- **Saved Conformance Reports:** [`conformance-reports/`](conformance-reports/)
- **Browser Screenshots (1440 / 768 / 360 px):** [`screenshots/`](screenshots/)
- **Third-Party Attribution & Licenses:** [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) · [`LICENSE`](LICENSE)

---

## Upstream Attribution

Built targeting **Worldwide Agentic Web MVP Profile 0.3** using the unmodified browser runtime (`skills/agentify-website/runtime/`, nsdeploy commit `53a787c`, Apache 2.0), build/linking scripts, and conformance checker from [`cognizant-ai-labs/agentic-web`](https://github.com/cognizant-ai-labs/agentic-web). All upstream reference files (`conformance/`, `docs/`, `examples/`, `skills/`, `tests/`) remain unmodified in this repository.
