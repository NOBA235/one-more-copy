Build ONE MORE COPY for the Cognizant Open Agentic Web Challenge.

You are my product engineer and interaction designer. Work directly in the current repository. Inspect the project and its instructions, preserve unrelated work, make a short plan, then immediately build, run, test and improve the app. Continue through all milestones. Make reversible choices independently. Keep a concise PROGRESS.md for resuming. Do not stop after scaffolding or producing a landing page.

01 / THE PROMISE

“I can sponsor one textbook. Which title could help the most students?”

Build a browser-based planning tool for student-run book banks and alumni donors. Several independent campus websites have their own requests and conditional offers. A student voluntarily pledges to pass on a book they own only after receiving a book they need. The last student can participate without anything to give. One new copy can therefore start a sequence of handoffs.

A donor should understand the recommendation within 10 seconds, inspect the source of every handoff, change one assumption, and watch the answer change. No central student database, funds, real reservations, outbound messages, shipping or accounts are necessary. Deliver a planning tool for a single campus exchange day. A real participant must still confirm each physical handoff. A pledge is voluntary, and owning a book must never be a requirement for requesting one.

Build a new, standalone, open-source project inspired by the needs of second-hand textbook communities in Nagaland. Use fictional campus boards and opt-in demo records. No real students, affiliations, logos or connections to a production marketplace. Display “Demo records · Proposed handoffs” clearly. Use English. Never equate requests matched with deliveries completed.

02 / FIRST, BUILD THE SURPRISING CASE

Deploy three separately addressable agentic websites. Each has its own functional page, agent network, local records, rules and independently replaceable data source. The main site also hosts the donor planner. They may share a monorepo. Use three different origins in both development and production.

Use the following deterministic demo fixture. Each row is one unique fictional student request. All share one exchange event and the same pickup point. All listed copies are distinct. All pledges are active and conditional. The codes specify fictional titles and exact editions.

OS3 = Operating Systems, third edition
DB2 = Database Systems, second edition
NET4 = Computer Networks, fourth edition
CPP5 = C++ Foundations, fifth edition

Town Shelf / main site
Azo needs OS3 and will release DB2 after receipt.
Meren needs CPP5 and has no pledge. Meren has the earliest CPP5 request.
Senti needs NET4 and has no pledge.

Hill Book Bank / first peer
Livi needs DB2 and will release NET4 after receipt.
Ili needs CPP5 and has no pledge.

River Exchange / second peer
Tia needs NET4 and will release CPP5 after receipt.
Aren needs CPP5 and has no pledge.

There are three donor options. One donated copy of CPP5 can meet one of three requests. One donated copy of NET4 can meet two requests in sequence by going to Tia, who releases CPP5 to Meren. One OS3 can meet four. Azo receives OS3, Livi receives Azo’s DB2, Tia receives Livi’s NET4 and Meren receives Tia’s CPP5. The least requested option can start the longest chain. The four copies are one donation and three existing pledges. There is no freely available starting copy in this fixture.

The second reveal matters just as much. Exclude Hill Book Bank or decline contact with it on a fresh run. OS3 now reaches only Azo. NET4 becomes the strongest option with two possible recipients. Show what failed and why the recommendation changed. Never reuse declined data in this calculation. Provide a separate “What if this pledge falls through?” control that removes just Livi’s offer from the current scenario, without editing the source or implying the site withdrew it.

All expected numbers are tests, never UI constants. Support custom questions like “What if I bring Networks instead?” and “Why not C++ if more people want it?” Show a useful partial answer if only one or two sites are accessible.

03 / READ THE OFFICIAL IMPLEMENTATION BEFORE CHOOSING FILE FORMATS

Consult these current upstream references, record the exact revision used, and preserve applicable licenses and notices.

https://cognizant-agenticweb.devpost.com/rules
https://github.com/cognizant-ai-labs/agentic-web
https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md
https://github.com/cognizant-ai-labs/agentic-web/blob/main/skills/agentify-website/SKILL.md
https://github.com/cognizant-ai-labs/agentic-web/blob/main/skills/agentify-website/references/linking.md
https://github.com/cognizant-ai-labs/agentic-web/blob/main/conformance/README.md

Target the accepted MVP Profile 0.3. Use the official agentify-website browser runtime as distributed, copied unchanged with its license, plus the documented build and linking workflow. Prefer proven upstream examples for bootstrapping. If the runtime, check tools or spec cannot be retrieved, continue the UI, solver and tests, document the missing pieces, and leave conformance explicitly unverified. Do not make up an incompatible manifest or substitute a scripted animation.

Use a lightweight Node 22+ build, TypeScript, React and Vite for the planner if compatible with the reference integration. Plain HTML, CSS and JavaScript are fine for the partners. Keep the official runtime files and generated public assets reachable under stable paths. Favor a static frontend and small modules over a heavy backend. Support Windows PowerShell. Provide one command to start all three sites and one command to run tests.

04 / MAKE THE AGENTS NECESSARY

The main front agent reads a donor’s intent, delegates to a local eligibility specialist, asks approved peer networks to interpret their own catalogs, and uses registered actions to compare the resulting options. A peer must contribute meaningful information unavailable on the caller’s site. The main site must not import partner fixtures in live mode. The planner may supply a separate cached demonstration only in the labeled example mode. Live mode must start with an empty evidence store.

Give each board a genuinely different stock format. For example Town uses exact edition codes, Hill uses course labels and a published table mapping “DBMS II” to DB2, and River uses a title plus a separate edition field. Include a near-match with an incompatible edition as a negative test. Agents can suggest interpretations or ask clarifying questions. A board-owned tool validates each mapping against the local catalog, event and pledge rules. Reject or flag ambiguous data. Never infer compatibility from a similar title. For example, let the donor ask “I found the second edition of Operating Systems. Does that change your answer?” Confirm via the Town catalog that OS2 does not satisfy Azo’s OS3 request. With all boards connected and OS3 replaced by OS2, NET4 should now win. This also makes a good live judge test.

Each peer should answer useful questions independently. Expose only approved public reads to the partner through the documented action bridge. Return short, schema-validated offer records with board ID, stable request and copy IDs, edition codes, event, pledge state, priority and source revision. Check records against real tool results. Let the board-owned read action return source-qualified records to a caller-side event store through the documented runtime integration. The agent can reference those records by ID. The solver must resolve those IDs against the approved data for this run. Never trust invented IDs in free-form model text. Use no broad access to partner state. Pass only a short public query. Keep contact details, raw chat history and private context out of peer calls. Disclose what the selected inference provider receives.

Publish on EACH origin a real agent-manifest.json with the correct network name, front_man, hocon path, router metadata and peer policy, the resolved data-only Neuro SAN .network.json, links.json, browser runtime, working interface and any generated bridge or discovery assets required by the chosen integration. Author HOCON and build with the official scripts. Use real callable agents with schemas, instructions and tools. Register grounded website actions with names, effects, argument schemas and handlers shared by the visible UI. Include an easy read such as get_board_state and a local write such as save_draft_plan. Expose a normal, visible agent interface on the main page and each peer so a visitor can directly exercise it.

Resolve exact named network URLs through their site-base manifests. Configure strict partner origins, HTTPS in production and appropriate CORS on public assets. Run the local and approved peer graphs in the visitor’s browser with the caller’s active model and router. The backend may protect an inference key but must not secretly orchestrate the agents. Use the existing action bridge for partner-owned reads and verify origin permissions. Never download and execute arbitrary peer code. No central database with three cosmetic campus tabs.

Before third-party contact, including manifest fetch or prefetch, identify the destination and purpose and obtain consent. Enforce origin policy for subsequent hops. Refusal must prevent contact. Keep private context denied by default. Validate graph structure and arguments. Bound depth, calls, concurrency and time. Handle invalid manifests, errors, timeouts, budget exhaustion and composition cycles honestly. Do not let a peer override the router or receive inference credentials. Require an exact, runtime-owned review of every write with its destination and arguments. On cancellation make no change. On an uncertain write outcome, show “Unknown” and never blindly retry.

Provide a free, usable judging path. Prefer a rate-limited, same-origin inference relay using a server-only key and fixed allowed upstream and models if available. Keep orchestration in the browser. Support the reference model settings and optional user-controlled key path. Do not embed keys in the build, URL, prompts, peer requests, traces or logs. Use a compatible tool-calling provider verified against the chosen runtime. Otari is optional. If selected, document actual experience and required submission fields without inventing feedback.

Also provide an immediate, no-key “Explore the example” that uses the real solver with an explicitly labeled local snapshot. Keep example and live network sessions separate. Without credentials, users must know exactly which mode is running. During live use, already approved and validated results can be re-evaluated instantly without another model call. Never silently replace missing partners with the demo.

05 / BUILD A REUSABLE OPEN-SOURCE COMPONENT

Create packages/relay-core as a framework-independent TypeScript library. Make the inputs generic resources, requests and conditional releases. Ship a documented JSON schema, public types, a small board adapter example, a runnable sample, tests and a README that lets a fourth book bank participate without modifying the solver. Include one small non-book test, such as school uniforms in different sizes. The product UI stays focused on textbooks. Include a suitable open-source license for original code and keep third-party notices.

Implement an exact, bounded search for the small pilot. A candidate donation is one available copy. Enumerate compatible recipients for it. Mark that request, person and physical copy used. Only then may that recipient release their one pledged copy. Continue with the next person or stop. Branch across all valid recipients, including those with no outgoing pledge. Never reuse a person, request or physical copy, or count disconnected cycles. Enforce availability, eligibility, compatible editions and the common pickup event. Determine the longest valid path per candidate. Use waiting time, then stable IDs for deterministic ties. Explain that the policy maximizes the number of possible recipients and allow the donor to choose a shorter path. Show the next eligible person by wait order when several terminal requests compete. Do not claim equitable allocation or guaranteed fulfillment.

Keep the pilot limited to one donor, one request and at most one release per participant. Cap input size, search states and duration. If truncated, mark “Best found so far” and disclose the limit. Return an ordered, verifiable plan with the origin of each book, the recipient, the eligibility evidence and a reason for each blocked continuation. No LLM arithmetic, hidden ranking or manufactured impact counts.

06 / DESIGN THE EXPERIENCE

Aim for a beautifully typeset university library exhibition. Warm paper #F7F3E9, deep spruce #153C34, strong vermilion #AF422B, muted ochre #C29B55, dark ink #202822. Editorial serif headlines, restrained sans-serif controls, monospaced catalog numbers, subtle library date stamps and precise rules. Create original typographic book covers using CSS and SVG geometry, no copyrighted book art. Avoid neon agent diagrams, generic SaaS dashboards and unnecessary navigation.

Above the fold show “Which book should I give?” and three physical-looking book covers. Reveal request counts and possible recipients as different measures. On selection show the book’s path as a readable sequence of handoffs. Each step names who gets what, which board supplied the fact and what becomes available next. Make the book change visually between steps. Use restrained motion only when the plan changes. Stack vertically on phones. Honor reduced motion and keyboard navigation, use visible focus and live status text. Check 360, 768 and 1440 px widths.

Keep the natural-language agent input discoverable, with example questions. Show “Connect campus boards”, per-site consent and “Compare my options”. Provide a compact “How we know” drawer showing actual network URLs, approved contacts, source revisions, action receipts, matched edition rules and any unavailable board. Separate verified tool events from prose. Never expose hidden model reasoning or secrets. Add a “Save proposal” flow with exact review, cancel and local confirmation. Allow a printable handoff sheet with one row per copy and a clear pending status. No payments, external writes or student contact information.

07 / TEST AND SHIP

Prioritize a small end-to-end live path within the first two days. Get one main network, one partner, one real tool read and the official page check working before investing in visual polish. Add the second partner and execute the full demo. Maintain independent local fixtures and run automated checks even when keys are unavailable.

Test the three expected scores, the changed winner without Hill, an incompatible edition, stale data, a pledge that disappears, no eligible recipients, duplicate copy IDs, ambiguous titles, deterministic ties, a cycle, a greedy-choice trap and a bounded search. Run browser tests on all origins. Verify no pre-consent request, rejection preventing contact, exact network resolution, a peer using the caller’s model, no credentials in partner requests, a UI change grounded in a tool call, and cancel versus confirm. Change one partner record, refresh approved results and demonstrate a different plan with no planner redeploy.

Run upstream build_network.mjs with --check and check_partner.mjs with the true calling origin. From the official upstream checkout run the full conformance checker on each actual public URL with Chrome or Chromium. Use its documented --local-site mode for local testing. Save reports and resolve failures. A file-only test is insufficient. Record whether a real model request was skipped. Independently test the real three-origin flow, since the official page check does not exercise live partners. Never claim a pass without a report or a live deployment without a URL.

Include .env.example, lockfile, reliable setup instructions, static hosting configuration for three origins, real CORS and bridge headers, screenshots of the running website, an architecture overview, the reusable library guide, judge test instructions and an English Devpost draft. Do not publish or spend funds without authorization. If deployment is unavailable, provide exact steps and list the remaining unverified checks.

Write a 105-second demo script for me to explain in my own voice, with screen cues. Open with the contrast between popularity and impact. Show real peer consent and browser execution. Follow the chain of actual copies. Exclude Hill and show the new recommendation. Save a draft and show the reusable library. End with how a fourth campus can join. Include at least one actual browser screenshot and a short checklist for submission and keeping the site working through the end of judging. The public YouTube video must be under two minutes. Do not generate narration or fabricate adoption, measured savings or participating institutions.

At the end tell me what actually works, what you ran, what remains blocked and the shortest commands to see the result. Start implementation now.