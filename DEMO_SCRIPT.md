# One More Copy — 105-Second Demo Script & Submission Checklist

**Target runtime:** 1 minute 45 seconds (105 seconds — safely under the 2-minute YouTube limit).  
**Voice:** Read naturally in your own voice. All numbers below match the live demo fixture; no adoption, savings, or real institutions are claimed.

![Reference browser screen for the opening comparison](screenshots/02-hero-connected-1440.png)

---

## Timestamped Script & Screen Cues

### 0:00 – 0:16 | Popularity vs. Impact
- **[SCREEN CUE]:** Open **Town Shelf** (`http://127.0.0.1:8080/`) with all three boards connected (or in Example mode first), showing **"Which book should I give?"** and the three book covers (`OS3`, `NET4`, `CPP5`). Highlight the two metrics on each cover.
- **[SPOKEN]:**  
  “Imagine you can sponsor just one textbook for a student-run campus book exchange. Look at the requests: three students want C++ Foundations, two want Computer Networks, and only one wants Operating Systems third edition. Popularity says buy C++. Yet Operating Systems can reach **four** students.”

### 0:16 – 0:38 | Real Three-Origin Consent & Browser Execution
- **[SCREEN CUE]:** Click **`Start fresh live run`** (open Chrome DevTools Network panel briefly to show zero peer requests). Scroll to **Connect Campus Boards** showing **Town Shelf**, **Hill Book Bank** (`localhost:8081`), and **River Exchange** (`[::1]:8083`). Click **`Approve Hill Book Bank`** and **`Approve River Exchange`**. Open **`How we know`** drawer briefly to show the fetched manifest URLs, source revisions, and action receipts.
- **[SPOKEN]:**  
  “There is no central student database here. These are three separate Open Agentic Web sites on three different origins, each with its own stock format — Town uses edition codes, Hill uses course labels like ‘DBMS II’, and River uses titles with separate edition numbers. Nothing leaves this browser until I approve each board. Once approved, their published Neuro SAN networks and read-only action bridges run right in my browser.”

### 0:38 – 0:54 | Follow the Chain of Actual Copies
- **[SCREEN CUE]:** Close the drawer and scroll through **Steps 01–04** of the **Operating Systems (`OS3`)** handoff chain so the viewer sees the book cover visually transform (`OS3` → `DB2` → `NET4` → `CPP5`).
- **[SPOKEN]:**  
  “Follow the actual physical copies. My donated Operating Systems third edition goes to Azo at Town Shelf, who then releases Database Systems to Livi at Hill Book Bank — matched through Hill's syllabus table. Livi releases Computer Networks to Tia at River Exchange, and Tia releases C++ Foundations to Meren, who has nothing to give and still receives a book. One donation plus three voluntary pledges.”

### 0:54 – 1:12 | Exclude Hill Book Bank & Watch the Answer Change
- **[SCREEN CUE]:** Click **`Exclude Hill Book Bank`** (or demonstrate declining Hill on a fresh run). Scroll back up to show the vermilion **`LONGEST CHAIN`** stamp jump onto **Computer Networks (`NET4`)**, and briefly click **`Test OS 2nd ed. (OS2)`** to show exact edition rejection (`0 eligible`).
- **[SPOKEN]:**  
  “Now watch what happens if Hill Book Bank is excluded or declined. Operating Systems stops at Azo — just one student — and Computer Networks fourth edition immediately becomes the strongest choice, reaching two students via Tia and Meren. Declined data is never reused. And if I only found Operating Systems second edition, Town's catalog validator rejects the near-match and Networks wins again.”

### 1:12 – 1:30 | Save Proposal, Review Modal & Reusable Library
- **[SCREEN CUE]:** Re-include Hill, click **`Save proposal`** → **`Review exact proposal`** → **`Save draft proposal`**, revealing the **Printable Exchange-Day Handoff Sheet** stamped `PENDING PHYSICAL CONFIRMATION`. Then switch briefly to `packages/relay-core/README.md` or terminal running `npm test` showing the school-uniforms test passing.
- **[SPOKEN]:**  
  “When I'm ready, Save Proposal shows an exact review before writing a local draft and produces a printable handoff sheet marked pending physical confirmation — no accounts, payments, or student contact details. Under the hood, the exact bounded solver lives in `packages/relay-core`, an open-source TypeScript library that works on any conditional exchange — our tests even run it on school uniform sizes.”

### 1:30 – 1:45 | How a Fourth Campus Joins
- **[SCREEN CUE]:** Show `packages/relay-core/examples/fourth-board-adapter.ts` briefly, then return to the Town Shelf exhibition view.
- **[SPOKEN]:**  
  “And because every board owns its own catalog adapter and Open Agentic Web manifest, a fourth campus book bank can publish its own site and join the exchange without changing a single line of the solver. One more copy — planned transparently across the Open Agentic Web.”

---

## Pre-Submission & Judging-Window Uptime Checklist

- [ ] **YouTube video:** Record in your own voice using the 105-second script above; confirm total length is **under 2:00** and visibility is set to **Public** (or Unlisted if permitted by rules; Devpost requires Public).
- [ ] **Deploy all three static HTTPS origins:** Run `npm run build:deploy` with your real `TOWN_ORIGIN`, `HILL_ORIGIN`, and `RIVER_ORIGIN` HTTPS URLs, and host each folder (`deploy-out/town-shelf`, `deploy-out/hill-book-bank`, `deploy-out/river-exchange`) on three separate static HTTPS hosts (e.g. Cloudflare Pages / Netlify / Vercel).
- [ ] **Verify CORS & bridge headers on live HTTPS URLs:** Run:
  - `node skills/agentify-website/scripts/check_partner.mjs https://<hill-host>/hill_book_bank --origin https://<town-host>`
  - `node skills/agentify-website/scripts/check_partner.mjs https://<river-host>/river_exchange --origin https://<town-host>`
  - `node conformance/check_site.mjs https://<town-host>/`
  - `node conformance/check_site.mjs https://<hill-host>/`
  - `node conformance/check_site.mjs https://<river-host>/`
- [ ] **Optional real-model check:** Re-run `conformance/check_site.mjs` with `CONFORMANCE_OTARI_API_KEY` (or your chosen provider's `CONFORMANCE_*_API_KEY`) set in your local shell so `P2 page.model` verifies a live model reply as well.
- [ ] **Optional judge funding:** If deploying `relay/cloudflare-worker.js`, set a strict spending cap on the provider key, restrict `ALLOWED_ORIGIN` to Town Shelf's HTTPS origin, verify no key is committed anywhere in git, and keep the worker + all three static hosts online until after judging closes.
- [ ] **Devpost fields:** Paste from `DEVPOST_DRAFT.md`, attach public repository URL (`https://github.com/NOBA235/one-more-copy`), public HTTPS URLs for all three origins, screenshots from `screenshots/`, and the YouTube demo link.
