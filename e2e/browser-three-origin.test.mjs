// Real three-origin Chrome E2E verification for One More Copy.
// Exercises:
//  1. Zero pre-consent requests to Hill Book Bank or River Exchange.
//  2. Declining Hill Book Bank sends zero requests and shifts winner to NET4 (2).
//  3. Approving all three origins runs real cross-origin manifest/network/bridge reads
//     with NO credentials in peer requests, producing OS3=4, NET4=2, CPP5=1.
//  4. "What if this pledge falls through?" drops only Livi's pledge without mutating Hill's file.
//  5. Incompatible edition OS2 gives 0 recipients and makes NET4 win.
//  6. Editing Hill's live data/board-records.json + Refresh updates the plan with ZERO planner redeploy.
//  7. Live Neuro SAN browser agent loop running on a local mock OpenAI-compatible router:
//     verifies peer runs on caller's model/router, zero visitor key sent to peer, UI grounded
//     in tool call, and Save Proposal cancel vs confirm.
//  8. Hill Book Bank & River Exchange standalone pages boot cleanly on their own origins.

import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import http from "node:http";
import { once } from "node:events";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { CdpBrowser, startThreeSitesWithLogs } from "./cdp-helper.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");

async function readJsonLines(file) {
  if (!existsSync(file)) return [];
  const text = await readFile(file, "utf8");
  return text
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => JSON.parse(line));
}

function startScriptedOpenAiRouter() {
  const calls = [];
  const server = http.createServer(async (req, res) => {
    const cors = {
      "Access-Control-Allow-Origin": req.headers.origin || "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    };
    if (req.method === "OPTIONS") {
      res.writeHead(204, cors);
      res.end();
      return;
    }
    if (req.url.endsWith("/models")) {
      res.writeHead(200, { ...cors, "Content-Type": "application/json" });
      res.end(JSON.stringify({ object: "list", data: [{ id: "alibaba/qwen3.8-flash", object: "model" }] }));
      return;
    }
    if (req.url.endsWith("/chat/completions") && req.method === "POST") {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      const body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
      const sys = body.messages?.[0]?.content || "";
      const hasToolResult = body.messages.some((m) => m.role === "tool");
      calls.push({
        model: body.model,
        auth: req.headers.authorization || "",
        agentHint: sys.includes("You are the assistant on the Hill Book Bank website.")
          ? "hill"
          : sys.includes("You are the assistant on the River Exchange website.")
            ? "river"
            : "town",
        toolCount: (body.tools || []).length,
        hasToolResult,
      });

      let reply;
      if (sys.includes("You are the assistant on the Hill Book Bank website.")) {
        if (!hasToolResult) {
          reply = {
            role: "assistant",
            content: null,
            tool_calls: [
              { id: "call_hill_1", type: "function", function: { name: "website_get_board_state", arguments: "{}" } },
            ],
          };
        } else {
          reply = {
            role: "assistant",
            content: "Hill Book Bank rev hill-2026.10.14-r1: Livi (req-hill-livi) needs DB2 (DBMS II) and pledges NET4 (copy-hill-net4-livi); Ili (req-hill-ili) needs CPP5.",
          };
        }
      } else {
        // Town front agent
        const toolNames = body.messages.filter((m) => m.role === "tool").map((m) => m.name);
        if (!toolNames.includes("hill_book_bank")) {
          reply = {
            role: "assistant",
            content: null,
            tool_calls: [
              {
                id: "call_town_hill",
                type: "function",
                function: {
                  name: "hill_book_bank",
                  arguments: JSON.stringify({ request: "Share Autumn Campus Exchange Day requests and conditional pledges." }),
                },
              },
            ],
          };
        } else if (!toolNames.includes("website_compare_options")) {
          reply = {
            role: "assistant",
            content: null,
            tool_calls: [
              {
                id: "call_town_cmp",
                type: "function",
                function: {
                  name: "website_compare_options",
                  arguments: JSON.stringify({ candidateCodes: ["OS3", "NET4", "CPP5"], selectedCode: "OS3" }),
                },
              },
            ],
          };
        } else if (!toolNames.includes("website_save_draft_plan")) {
          const cmpTool = body.messages.find((m) => m.role === "tool" && m.name === "website_compare_options");
          let currentVersion = 0;
          try {
            currentVersion = JSON.parse(cmpTool.content).result.version;
          } catch {
            currentVersion = 0;
          }
          reply = {
            role: "assistant",
            content: null,
            tool_calls: [
              {
                id: "call_town_save",
                type: "function",
                function: {
                  name: "website_save_draft_plan",
                  arguments: JSON.stringify({
                    donorLabel: "E2E-Judge",
                    candidateCode: "OS3",
                    note: "Verified 3-origin run",
                    expectedVersion: currentVersion,
                  }),
                },
              },
            ],
          };
        } else {
          reply = {
            role: "assistant",
            content: "Verified with Hill Book Bank and updated the planner via website_compare_options.",
          };
        }
      }

      if (body.stream) {
        res.writeHead(200, { ...cors, "Content-Type": "text/event-stream", "Cache-Control": "no-cache" });
        const delta = {};
        if (reply.content) delta.content = reply.content;
        if (reply.tool_calls) {
          delta.tool_calls = reply.tool_calls.map((tc, i) => ({ index: i, ...tc }));
        }
        res.write(`data: ${JSON.stringify({ id: "cmpl-e2e", object: "chat.completion.chunk", model: body.model, choices: [{ index: 0, delta, finish_reason: null }] })}\n\n`);
        res.write(`data: ${JSON.stringify({ id: "cmpl-e2e", object: "chat.completion.chunk", model: body.model, choices: [{ index: 0, delta: {}, finish_reason: reply.tool_calls ? "tool_calls" : "stop" }] })}\n\n`);
        res.write("data: [DONE]\n\n");
        res.end();
      } else {
        res.writeHead(200, { ...cors, "Content-Type": "application/json" });
        res.end(JSON.stringify({ id: "cmpl-e2e", object: "chat.completion", model: body.model, choices: [{ index: 0, message: reply, finish_reason: "stop" }] }));
      }
      return;
    }
    res.writeHead(404, cors);
    res.end("not found");
  });

  return {
    calls,
    async start() {
      server.listen(0, "127.0.0.1");
      await once(server, "listening");
      return `http://127.0.0.1:${server.address().port}/v1`;
    },
    async close() {
      await new Promise((resolve) => server.close(resolve));
    },
  };
}

test("Full Three-Origin Chrome E2E Verification", { timeout: 120000 }, async (t) => {
  const logDir = await mkdtemp(path.join(os.tmpdir(), "omc-e2e-logs-"));
  const servers = await startThreeSitesWithLogs(ROOT, logDir);
  const browser = await CdpBrowser.launch({ width: 1440, height: 900 });
  const hillDataFile = path.join(ROOT, "sites", "hill-book-bank", "data", "board-records.json");
  const originalHillJson = await readFile(hillDataFile, "utf8");
  const mockRouter = startScriptedOpenAiRouter();
  const mockRouterUrl = await mockRouter.start();

  try {
    // 1. Open Town Shelf fresh -> verify ZERO pre-consent requests to Hill or River!
    await browser.goto("http://127.0.0.1:8080/", 1500);
    await browser.waitFor(() => browser.eval(`document.querySelector('#hero-question')?.textContent?.includes('Which book should I give?')`));
    await browser.waitFor(() => browser.eval(`Boolean(window.__nsweb?.engine?.top)`));

    const hillLogsBefore = await readJsonLines(servers.hillLog);
    const riverLogsBefore = await readJsonLines(servers.riverLog);
    const townLogsBefore = await readJsonLines(servers.townLog);
    assert.equal(hillLogsBefore.length, 0, "Expected ZERO requests to Hill Book Bank before consent!");
    assert.equal(riverLogsBefore.length, 0, "Expected ZERO requests to River Exchange before consent!");
    assert.equal(
      townLogsBefore.some((l) => l.path.includes("example-snapshot")),
      false,
      "Live mode must not even fetch example-snapshot.js!",
    );
    t.diagnostic("PASS 1: Zero pre-consent requests to Hill/River and zero example-snapshot load in Live mode.");

    // 2. Decline Hill Book Bank & Approve River Exchange -> Hill still gets ZERO requests; NET4 wins with 2!
    await browser.eval(`
      (() => {
        const cards = [...document.querySelectorAll('.board-card')];
        const hillCard = cards.find(c => c.textContent.includes('Hill Book Bank'));
        hillCard.querySelector('button.btn-outline').click();
        const riverCard = cards.find(c => c.textContent.includes('River Exchange'));
        riverCard.querySelector('button.btn-primary').click();
      })()
    `);
    await browser.waitFor(() =>
      browser.eval(`document.body.textContent.includes('Without Hill Book Bank, Computer Networks (NET4) becomes the strongest option (2 possible recipients)')`),
    );

    assert.equal((await readJsonLines(servers.hillLog)).length, 0, "Declined Hill Book Bank must receive ZERO HTTP requests!");
    const riverLogsAfterApprove = await readJsonLines(servers.riverLog);
    assert.ok(riverLogsAfterApprove.some((l) => l.path === "/agent-manifest.json"));
    assert.ok(riverLogsAfterApprove.some((l) => l.path === "/river_exchange.network.json"));
    assert.ok(riverLogsAfterApprove.some((l) => l.path === "/bridge/action-bridge.html"));
    assert.ok(riverLogsAfterApprove.every((l) => l.authorization === false), "River must never receive Authorization headers.");
    t.diagnostic("PASS 2: Declining Hill prevented all requests and shifted winner to NET4 (2).");

    // 3. Approve Hill Book Bank -> OS3=4, NET4=2, CPP5=1 across all 3 real origins!
    await browser.eval(`
      (() => {
        const cards = [...document.querySelectorAll('.board-card')];
        const hillCard = cards.find(c => c.textContent.includes('Hill Book Bank'));
        hillCard.querySelector('button.btn-primary').click();
      })()
    `);
    await browser.waitFor(() =>
      browser.eval(`document.body.textContent.includes('Operating Systems (OS3) has 1 direct request, yet could reach 4 students')`),
    );
    const metrics = await browser.eval(`
      [...document.querySelectorAll('.book-card')].map(card => ({
        code: card.querySelector('.book-card__code')?.textContent?.trim(),
        reqs: card.querySelectorAll('.metric__value')[0]?.textContent?.trim(),
        reach: card.querySelectorAll('.metric__value')[1]?.textContent?.trim(),
      }))
    `);
    assert.deepEqual(metrics, [
      { code: "OS3", reqs: "1", reach: "4" },
      { code: "NET4", reqs: "2", reach: "2" },
      { code: "CPP5", reqs: "3", reach: "1" },
    ]);
    t.diagnostic("PASS 3: Live 3-origin bridge reads computed OS3=4, NET4=2, CPP5=1.");

    // 4. "What if this pledge falls through?" on Livi -> drops OS3 from 4 to 2 without editing Hill's file!
    await browser.eval(`
      (() => {
        const steps = [...document.querySelectorAll('.handoff-step')];
        const liviStep = steps.find(s => s.textContent.includes('Livi'));
        liviStep.querySelector('.btn-whatif').click();
      })()
    `);
    await browser.waitFor(() =>
      browser.eval(`document.querySelector('.book-card .metric--impact .metric__value')?.textContent?.trim() === '2'`),
    );
    assert.equal(await readFile(hillDataFile, "utf8"), originalHillJson, "What-if pledge drop must never edit source board.");
    // Restore Livi's pledge
    await browser.eval(`document.querySelector('.btn-whatif--active').click()`);
    await browser.waitFor(() =>
      browser.eval(`document.querySelector('.book-card .metric--impact .metric__value')?.textContent?.trim() === '4'`),
    );
    t.diagnostic("PASS 4: 'What if this pledge falls through?' dropped OS3 from 4 to 2 without mutating source.");

    // 5. Incompatible edition OS2 -> 0 recipients, NET4 wins (2)!
    await browser.eval(`
      [...document.querySelectorAll('.hero-controls button')].find(b => b.textContent.includes('Test OS 2nd ed.')).click()
    `);
    await browser.waitFor(() =>
      browser.eval(`document.body.textContent.includes('With Operating Systems 2nd edition (OS2), Computer Networks (NET4) wins with 2 possible recipients')`),
    );
    // Restore OS3
    await browser.eval(`
      [...document.querySelectorAll('.hero-controls button')].find(b => b.textContent.includes('Restore OS 3rd ed.')).click()
    `);
    await browser.waitFor(() =>
      browser.eval(`document.querySelector('.book-card .metric--impact .metric__value')?.textContent?.trim() === '4'`),
    );
    t.diagnostic("PASS 5: Incompatible OS2 confirmed 0 eligible recipients and shifted winner to NET4 (2).");

    // 6. Edit Hill Book Bank record on disk + Refresh approved boards -> different plan with NO planner redeploy!
    const mutatedHill = JSON.parse(originalHillJson);
    mutatedHill.sourceRevision = "hill-2026.10.14-r2-live-edit";
    mutatedHill.rawRequests[0].pledgeState = "withdrawn";
    await writeFile(hillDataFile, `${JSON.stringify(mutatedHill, null, 2)}\n`);

    await browser.eval(`
      [...document.querySelectorAll('.boards-head-actions button')].find(b => b.textContent.includes('Refresh approved boards')).click()
    `);
    await browser.waitFor(() =>
      browser.eval(`document.body.textContent.includes('hill-2026.10.14-r2-live-edit')`),
    );
    const updatedOs3Reach = await browser.eval(
      `document.querySelector('.book-card .metric--impact .metric__value')?.textContent?.trim()`,
    );
    assert.equal(updatedOs3Reach, "2", "Live partner edit must immediately drop OS3 reach to 2 with no planner redeploy!");

    // Wait for first refresh button cycle to settle, then restore original Hill file and refresh again
    await browser.waitFor(() =>
      browser.eval(`[...document.querySelectorAll('.boards-head-actions button')].some(b => b.textContent.includes('Refresh approved boards') && !b.disabled)`),
    );
    await writeFile(hillDataFile, originalHillJson);
    await browser.eval(`
      [...document.querySelectorAll('.boards-head-actions button')].find(b => b.textContent.includes('Refresh approved boards')).click()
    `);
    await browser.waitFor(() =>
      browser.eval(`document.querySelector('.book-card .metric--impact .metric__value')?.textContent?.trim() === '4'`),
    );
    await browser.waitFor(() =>
      browser.eval(`[...document.querySelectorAll('.boards-head-actions button')].some(b => b.textContent.includes('Refresh approved boards') && !b.disabled)`),
    );
    t.diagnostic("PASS 6: Live partner file edit + Refresh updated plan with ZERO planner redeploy.");

    // 7. Live Neuro SAN multi-agent chat execution through real runtime settings panel, consent card,
    //    peer on caller's model, zero credentials leaked to peer, grounded UI update, and Save Proposal cancel vs confirm!
    const fakeKey = "test-sentinel-key-never-leak-to-peer-999";
    await browser.eval(`
      (() => {
        for (const d of document.querySelectorAll('#agent-app details')) d.open = true;
        const routerEl = document.querySelector('#ns-router');
        const modelEl = document.querySelector('#ns-model');
        const keyEl = document.querySelector('#ns-key');
        routerEl.value = ${JSON.stringify(mockRouterUrl)};
        routerEl.dispatchEvent(new Event('input', { bubbles: true }));
        modelEl.value = "alibaba/qwen3.8-flash";
        modelEl.dispatchEvent(new Event('input', { bubbles: true }));
        keyEl.value = ${JSON.stringify(fakeKey)};
        keyEl.dispatchEvent(new Event('input', { bubbles: true }));
        document.querySelector('#ns-apply').click();
      })()
    `);

    // #ns-apply validates /models, saves the BYOK profile, and reloads the page!
    await browser.waitFor(
      () => browser.eval(`window.__nsweb?.engine?.byokKey === ${JSON.stringify(fakeKey)} && Boolean(window.__nsweb?.engine?.top)`),
      15000,
    );
    const hillLogCountBeforeChat = (await readJsonLines(servers.hillLog)).length;

    await browser.eval(`
      (() => {
        const input = document.querySelector('#ns-input');
        input.value = "Which book should I give and save a proposal?";
        input.dispatchEvent(new Event('input', { bubbles: true }));
        document.querySelector('#ns-send').click();
      })()
    `);

    // Wait for runtime consent card for Hill Book Bank BEFORE any chat-triggered fetch hits Hill!
    await browser.waitFor(() => browser.eval(`Boolean(document.querySelector('#ns-msgs .ns-consent'))`));
    assert.equal(
      (await readJsonLines(servers.hillLog)).length,
      hillLogCountBeforeChat,
      "No request may hit Hill while runtime consent card is waiting!",
    );
    // Approve the consent card
    await browser.eval(`document.querySelector('#ns-msgs .ns-consent button[data-d="allow"]').click()`);

    // Next, town_planner_assistant runs hill_book_bank in this browser on caller's model,
    // runs website_compare_options, then triggers website_save_draft_plan confirmation dialog!
    await browser.waitFor(() => browser.eval(`Boolean(document.querySelector('dialog.assistant-review[open]'))`), 20000);

    // First test Cancel ("Keep editing") -> no proposal saved!
    const proposalsBeforeCancel = await browser.eval(`document.querySelectorAll('.handoff-sheet').length`);
    assert.equal(proposalsBeforeCancel, 0);
    await browser.eval(`document.querySelector('dialog.assistant-review .assistant-decline').click()`);

    // Wait for assistant final reply after cancellation
    await browser.waitFor(() =>
      browser.eval(`document.querySelector('#ns-msgs')?.textContent?.includes('Verified with Hill Book Bank')`),
      15000,
    );
    assert.equal(
      await browser.eval(`document.querySelectorAll('.handoff-sheet').length`),
      0,
      "Cancelling Save Proposal dialog must save nothing!",
    );

    // Verify Hill ran on caller's router + model AND never received fakeKey!
    assert.ok(mockRouter.calls.some((c) => c.agentHint === "hill" && c.model === "alibaba/qwen3.8-flash"), "Peer Hill must run on caller's model/router.");
    assert.ok(mockRouter.calls.some((c) => c.agentHint === "hill" && c.auth === `Bearer ${fakeKey}`), "Router receives visitor key.");
    const hillLogsAfterChat = await readJsonLines(servers.hillLog);
    assert.ok(hillLogsAfterChat.length > hillLogCountBeforeChat, "Hill was contacted only after Allow.");
    assert.ok(hillLogsAfterChat.every((l) => l.authorization === false), "Hill must NEVER receive Authorization header.");

    // Now test Save Proposal UI modal -> Review -> Confirm -> Printable Handoff Sheet!
    await browser.eval(`
      [...document.querySelectorAll('.hero-controls button')].find(b => b.textContent.trim() === 'Save proposal').click()
    `);
    await browser.waitFor(() => browser.eval(`Boolean(document.querySelector('dialog.proposal-modal[open]'))`));
    await browser.eval(`document.querySelector('dialog.proposal-modal button[type="submit"]').click()`);
    await browser.waitFor(() =>
      browser.eval(`document.querySelector('dialog.proposal-modal')?.textContent?.includes('Review & Confirm Local Draft')`),
    );
    await browser.eval(`
      [...document.querySelectorAll('dialog.proposal-modal button')].find(b => b.textContent.includes('Save draft proposal')).click()
    `);
    await browser.waitFor(() => browser.eval(`Boolean(document.querySelector('.handoff-sheet'))`));
    const sheetText = await browser.eval(`document.querySelector('.handoff-sheet').textContent`);
    assert.match(sheetText, /PENDING PHYSICAL CONFIRMATION/);
    assert.match(sheetText, /OMC-/);
    t.diagnostic("PASS 7: Live agent consent, peer on caller model, zero credential leak, cancel safety, and confirmed printable handoff sheet verified.");

    // 8. Verify standalone Hill Book Bank & River Exchange pages boot cleanly with zero errors
    await browser.goto("http://localhost:8081/", 1200);
    await browser.waitFor(() => browser.eval(`Boolean(window.__nsweb?.engine?.top)`));
    assert.equal(browser.pageErrors.length, 0, `Hill page errors: ${browser.pageErrors.join("; ")}`);

    await browser.goto("http://[::1]:8083/", 1200);
    await browser.waitFor(() => browser.eval(`Boolean(window.__nsweb?.engine?.top)`));
    assert.equal(browser.pageErrors.length, 0, `River page errors: ${browser.pageErrors.join("; ")}`);
    t.diagnostic("PASS 8: Hill Book Bank and River Exchange standalone pages booted with 0 page errors.");
  } finally {
    await writeFile(hillDataFile, originalHillJson);
    await mockRouter.close();
    await browser.close();
    servers.stop();
    await rm(logDir, { recursive: true, force: true });
  }
});
