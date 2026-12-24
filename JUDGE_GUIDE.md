# Judge Test Guide — One More Copy

Follow these steps to verify every Open Agentic Web capability, security boundary, and textbook handoff scenario locally on Windows PowerShell, macOS, or Linux.

## 0. Start All Three Origins

```powershell
npm install
npm run build
npm start
```

Open **Town Shelf (Main Planner):** `http://127.0.0.1:8080/`  
Optional standalone peer pages: `http://localhost:8081/` (Hill Book Bank) and `http://[::1]:8083/` (River Exchange).

---

## Test 1 — Immediate No-Key Inspection (Example Snapshot vs Live Mode)

1. Notice on initial load at `http://127.0.0.1:8080/` that the mode badge reads **`Live campus network · 1/3 boards`**. Open Chrome DevTools → **Network** tab: verify **zero requests** were made to `localhost:8081` or `[::1]:8083`, and `example-snapshot.js` was not fetched.
2. Click **`Explore the example (no key)`** in the top bar.
   - The badge switches clearly to **`Example mode · Local snapshot (no key)`**.
   - Above the fold, compare the three book covers:
     - **OS3 (Operating Systems, 3rd ed.)**: `1` direct request → **`4` possible recipients** (`LONGEST CHAIN`: Azo → Livi → Tia → Meren).
     - **NET4 (Computer Networks, 4th ed.)**: `2` direct requests → **`2` possible recipients** (Tia → Meren; shorter option: Senti).
     - **CPP5 (C++ Foundations, 5th ed.)**: `3` direct requests → **`1` possible recipient** (Meren #1; next eligible by wait order: Ili #4, Aren #7).
3. Click **`Return to Live network`** — verify Live mode is still untouched at `1/3 boards`.

---

## Test 2 — Per-Site Consent, Declining Hill, and Live Three-Origin Federation (No API Key Required)

1. In **Live campus network** mode, scroll to **Connect Campus Boards**.
2. Click **`Decline contact`** on **Hill Book Bank**, then click **`Approve River Exchange`**.
   - Check DevTools Network tab: **zero requests** went to `localhost:8081`.
   - Real cross-origin requests fetched `http://[::1]:8083/agent-manifest.json`, `river_exchange.network.json`, and `bridge/action-bridge.html`.
   - Above the fold, **`NET4` is now the winner (`2` possible recipients: Tia → Meren)** while `OS3` reaches only **1** (Azo, blocked because Hill Book Bank was declined).
3. Now click **`Approve Hill Book Bank`**.
   - Real cross-origin requests fetch `http://localhost:8081/agent-manifest.json`, `hill_book_bank.network.json`, and Hill's action bridge.
   - **`OS3` immediately jumps to `4` possible recipients** (`Azo → Livi → Tia → Meren`), showing Hill's syllabus mapping rule (`"DBMS II" -> DB2`, `"NetLab IV" -> NET4`) right in Step 2!
4. Click **`How we know`** in the header to inspect actual fetched manifest/network URLs, source revisions, per-origin consent log, matched edition rules, and verified action receipts.

---

## Test 3 — "What If This Pledge Falls Through?" & Incompatible Edition (`OS2`)

1. On Step 2 (**Livi**), click **`What if this pledge falls through?`**.
   - `OS3` drops from **4** to **2** possible recipients (`Azo → Livi`), tying `NET4` (`2`), while **Ili** at Hill Book Bank remains counted (Hill was not excluded and Hill's source file was not modified). Click **`Restore Livi's pledge`** to return to **4**.
2. Click **`Test OS 2nd ed. (OS2)`** in the hero toolbar.
   - Town Shelf's exact-edition validator rejects `OS2` for Azo's `OS3` request (`0 eligible`), and **`NET4` wins with 2 possible recipients**. Open **How we know** to see the `[INCOMPATIBLE]` edition check record.

---

## Test 4 — Live Partner Record Edit With Zero Planner Redeploy

1. While `npm start` is running and all 3 boards are connected, edit `sites/hill-book-bank/data/board-records.json`:
   - Change `"sourceRevision"` to `"hill-2026.10.14-r2-test"`, and change Livi's `"pledgeState"` from `"active_conditional"` to `"withdrawn"`.
2. In Town Shelf (without rebuilding or restarting), click **`Refresh approved boards`**.
   - Town Shelf immediately displays `rev hill-2026.10.14-r2-test` and recalculates `OS3` from **4** down to **2** with zero planner redeploy!
3. Revert `sites/hill-book-bank/data/board-records.json` when finished.

---

## Test 5 — Save Proposal Review, Cancel Safety & Printable Handoff Sheet

1. Click **`Save proposal`**, enter initials (e.g. `J.D.`), click **`Review exact proposal`**.
2. Inspect the exact destination, arguments under **Technical details**, and proposed chain. Click **`Cancel without saving`** — verify nothing was saved.
3. Re-open **`Save proposal`**, proceed to review, and click **`Save draft proposal`**.
4. Verify the **Printable Exchange-Day Handoff Sheet** renders with one row per physical copy and a **`PENDING PHYSICAL CONFIRMATION`** stamp (no student contact info, no payment).

---

## Test 6 — Live Natural-Language Multi-Agent Chat (BYOK or Optional Relay)

1. Scroll to **Ask the Campus Book-Bank Agents**, expand **⚙ AI model settings**, and connect a tool-calling provider key (e.g. hosted Otari with `alibaba/qwen3.8-flash`, OpenRouter, OpenAI, or Gemini), then click **Save and start**.
2. Ask:
   - `"I can sponsor one textbook. Which title could help the most students?"`
   - Approve or decline the runtime consent cards for **Hill Book Bank** and **River Exchange** when prompted.
   - Ask: `"I found the second edition of Operating Systems. Does that change your answer?"`
   - Ask: `"Why not C++ Foundations if more people want it?"`
   - Ask: `"Save a draft proposal for OS3 under donor label Judge-A."` (Confirm or press **Keep editing** on the review modal.)
3. Verify in DevTools Network tab that your API key `Authorization` header goes **only** to your selected LLM router — never to `localhost:8081` or `[::1]:8083`.
4. Afterwards, delete your saved key under **⚙ AI model settings → Advanced settings → Delete setup** and close the tab.

---

## Test 7 — Automated Suite & Official Stage 1 Conformance Reports

```powershell
npm test
npm run verify:conformance
```
Saved official reports are stored in [`conformance-reports/`](conformance-reports/).
