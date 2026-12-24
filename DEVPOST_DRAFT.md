# Devpost Submission Draft — One More Copy

## Tagline
**“I can sponsor one textbook. Which title could help the most students?”** — A browser-executed Open Agentic Web planner showing how one donated book can unlock a multi-campus chain of voluntary handoffs.

## Inspiration
In student-run textbook exchanges — inspired by second-hand textbook communities in Nagaland — alumni donors often buy whichever title has the longest waitlist. Yet when students voluntarily pledge to pass on a book they already own *after* receiving the book they need, the least-requested title can sometimes unlock a chain of handoffs across multiple campus book banks. Most campus boards are independent, use incompatible stock formats (edition codes vs. course labels vs. title-and-edition ledgers), and have no reason or budget to build a central student database.

## What It Does
**One More Copy** connects three separately addressable Open Agentic Web sites — **Town Shelf** (main site + donor planner), **Hill Book Bank** (peer 1), and **River Exchange** (peer 2) — directly in the donor's browser:
- **Contrast popularity vs. impact in 10 seconds:** Above the fold, three physical-looking typographic textbook covers show *Direct requests* alongside *Possible recipients*. On our deterministic demo fixture, **C++ Foundations (`CPP5`)** has 3 requests (1 recipient), **Computer Networks (`NET4`)** has 2 requests (2 recipients), and **Operating Systems (`OS3`)** has just 1 request — yet can reach **4 students** across all three boards (`Azo → Livi → Tia → Meren`), using 1 donated copy and 3 conditional pledges.
- **Consent-gated, browser-executed peer agents:** Before Town Shelf touches Hill Book Bank or River Exchange, the donor sees the exact destination origin and purpose and chooses Approve or Decline. Declining Hill Book Bank prevents any network contact, never reuses declined data, and shifts the winning recommendation to **`NET4` (2 possible recipients)**.
- **Board-owned catalog validation:** Each board interprets its own stock format through board-owned tools — Town Shelf validates exact codes (rejecting incompatible `OS2` for `OS3`), Hill Book Bank maps course labels (`"DBMS II" → DB2`) via its syllabus table, and River Exchange enforces strict title + edition matching (rejecting near-match `Computer Networks` 3rd edition).
- **What-if simulation & printable handoff sheet:** Donors can toggle *"What if this pledge falls through?"* on any conditional pledge without modifying source records, inspect every network URL, source revision, consent decision, and verified tool receipt in the **"How we know"** drawer, and confirm a local draft proposal to generate a printable exchange-day handoff sheet marked **Pending physical confirmation**.
- **No-key exploration & BYOK / optional relay:** Visitors can explore a strictly separated local example snapshot immediately with no API key, run live three-origin bridge reads with no key, or bring their own LLM key (or configure our optional rate-limited same-origin inference relay) for natural-language agent planning.

## How We Built It
- **Open Agentic Web (MVP Profile 0.3):** Integrated the official unmodified `agentify-website` browser runtime (`nsdeploy`), authored two-agent Neuro SAN `.hocon` networks for all three origins, built `.network.json`, `.well-known/` discovery files, and cross-origin action bridges with `build_network.mjs`, and enforced closed `peer_policy` + strict `callerOrigins`.
- **Reusable Open-Source Solver (`@one-more-copy/relay-core`):** Built a framework-independent TypeScript library implementing an exact, bounded DFS search over generic resources, requests, and conditional releases, with JSON Schema validation, deterministic wait-order tie-breaking, cycle/duplicate guards, search caps, strict evidence ID resolution, a fourth-board adapter example, and a non-book test (school uniform sizes).
- **Grounded Evidence Architecture:** Live mode starts with an empty peer evidence store. Verified `ActionRegistry` tool receipts from local and cross-origin bridge reads populate a caller-side `EvidenceStore`, separating verified facts from free-form model prose and rejecting invented record IDs.
- **Editorial Exhibition UI:** Built Town Shelf's planner in React 19, TypeScript, and Vite with custom SVG/CSS book covers, warm library exhibition palette (`#F7F3E9`, `#153C34`, `#AF422B`, `#C29B55`, `#202822`), accessible native `<dialog>` modals and drawers, reduced-motion support, and responsive layouts tested at 360px, 768px, and 1440px.

## Challenges We Ran Into
- Keeping **live mode strictly isolated from example fixtures** while still making the tool intelligible within 10 seconds without requiring an API key — solved by dynamically importing `example-snapshot.js` only on explicit user opt-in and allowing direct consent-gated bridge reads in Live mode.
- Ensuring **zero credential leakage** and **exact cross-origin verification** across three distinct loopback origins (`127.0.0.1:8080`, `localhost:8081`, `[::1]:8083`) so cookies stay isolated and peer requests carry zero `Authorization` headers.
- Preventing LLM arithmetic or hallucinated IDs by binding `website_compare_options` strictly to verified `ActionRegistry` receipts in the caller-side `EvidenceStore`.

## Accomplishments That We're Proud Of
- **All three origins pass Cognizant's official Stage 1 conformance checker (`conformance/check_site.mjs --local-site`) and `check_partner.mjs`** with Chrome, plus zero errors and zero warnings from `build_network.mjs --check`.
- **End-to-end three-origin Chrome verification** proving zero pre-consent requests, decline preventing contact, live partner edits updating the recommendation with zero planner redeploy, peer execution on the caller's model/router, and cancel vs. confirm safety on writes.
- **`packages/relay-core`** passes 15 unit tests covering cycles, greedy-choice traps, stale data, duplicate copy IDs, ambiguous titles, bounded truncation, a fourth book bank adapter, and a non-book school uniform swap.

## What We Learned
Declarative Neuro SAN `.network.json` files paired with origin-checked browser action bridges make cross-site coordination possible without centralizing sensitive student data or trusting remote code. Separating deterministic exact search (`relay-core`) from natural-language intent interpretation lets each layer do what it is best at.

## What's Next
- Deploy all three static sites to three production HTTPS origins using the included `scripts/build-deployment.mjs` pipeline and optional `relay/cloudflare-worker.js` proxy.
- Invite additional campus boards to join using the documented `BoardAdapter` pattern in `packages/relay-core` without touching the solver.
- Add optional real-model CI checks when hosted provider credentials are configured.

## Built With
TypeScript, React, Vite, Node.js 22+, Neuro SAN HOCON, Open Agentic Web (MVP Profile 0.3), HTML/CSS/SVG, Chrome DevTools Protocol
