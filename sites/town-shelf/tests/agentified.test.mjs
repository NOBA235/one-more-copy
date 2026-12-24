import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { ActionRegistry } from "../runtime/actions.js";
import { AgentNetwork, validateNetwork } from "../runtime/kernel.js";
import { buildToolTable, dispatchToolCall, runAgent } from "../runtime/runner.js";
import { TraceBus } from "../runtime/trace.js";
import { StubDocument } from "./stub_document.mjs";
import { StubElement } from "./stub_element.mjs";
import { StubOption } from "./stub_option.mjs";
import { ScriptedModel } from "./scripted_model.mjs";

const NETWORK_NAME = "town_shelf";
const BASE = "http://127.0.0.1:8080";
const CALL_BUDGET = 16000;

globalThis.document = StubDocument.fromHtml(
  await readFile(new URL("../index.html", import.meta.url), "utf8"),
  `${BASE}/`,
);
globalThis.Option = StubOption;

const { registerActions } = await import("../site-actions.js");
const { AssistantMount } = await import("../site.js");
const { App } = await import("../js/town-page.js");

async function load() {
  const config = JSON.parse(await readFile(new URL(`../${NETWORK_NAME}.network.json`, import.meta.url), "utf8"));
  const manifest = JSON.parse(await readFile(new URL("../agent-manifest.json", import.meta.url), "utf8"));
  return { config, manifest, network: new AgentNetwork(config, NETWORK_NAME) };
}

function scope() {
  return { base: BASE, network: NETWORK_NAME };
}

async function buildRegistry() {
  const registry = new ActionRegistry();
  await registerActions({ register: registry.register.bind(registry, scope()) });
  return registry;
}

function makeCtx(loaded, registry, model, confirm) {
  return {
    network: loaded.network,
    manifest: loaded.manifest,
    actions: registry,
    baseOrigin: BASE,
    displayOrigin: new URL(BASE).host,
    trace: new TraceBus(),
    isTop: true,
    frontMan: loaded.network.findFrontMan(),
    history: [],
    llm: model,
    confirmWebsiteActions: confirm,
  };
}

test("Town Shelf network is valid, closed-policy, has 2 internal agents + 2 exact peer URLs", async () => {
  const loaded = await load();
  assert.deepEqual(validateNetwork(loaded.network).errors, []);
  assert.equal(loaded.network.findFrontMan(), "town_planner_assistant");
  assert.equal(loaded.manifest.peer_policy.mode, "closed");
  assert.deepEqual(loaded.manifest.allowed_peers, ["http://localhost:8081", "http://[::1]:8083"]);

  const llmAgents = loaded.config.tools.filter((t) => typeof t.instructions === "string");
  assert.equal(llmAgents.length, 2);

  const front = loaded.network.getAgentSpec("town_planner_assistant");
  assert.ok(front.tools.includes("town_eligibility_specialist"));
  assert.ok(front.tools.includes("http://localhost:8081/hill_book_bank"));
  assert.ok(front.tools.includes("http://[::1]:8083/river_exchange"));
  assert.ok(front.instructions.includes("Partner tools ask another site's assistant"));
  assert.ok(front.instructions.includes("always give its link from website_get_board_state"));
});

test("Town Shelf live mode starts with empty peer evidence store (only Town Shelf local records)", async () => {
  App.page.resetLiveSession();
  const snap = App.page.getUiSnapshot();
  assert.equal(snap.mode, "live");
  assert.deepEqual(snap.plan.activeBoardIds, ["town-shelf"]);
  assert.equal(snap.evidence.records.every((r) => r.boardId === "town-shelf"), true);
  const hill = snap.boards.find((b) => b.boardId === "hill-book-bank");
  const river = snap.boards.find((b) => b.boardId === "river-exchange");
  assert.equal(hill.status, "not_contacted");
  assert.equal(river.status, "not_contacted");
});

test("Town Shelf validates OS2 as incompatible with OS3 and rejects invented record IDs in compare_options", async (t) => {
  App.page.resetLiveSession();
  const loaded = await load();
  const registry = await buildRegistry();
  const model = new ScriptedModel([
    { tool: "website_get_board_state", arguments: {} },
    { tool: "website_compare_options", arguments: { recordIds: ["req-hallucinated-999"] } },
    { tool: "website_compare_options", arguments: { candidateCodes: ["OS2", "NET4", "CPP5"] } },
    { text: "Checked OS2: 0 recipients; unverified IDs were rejected." },
  ]);

  const ctx = makeCtx(loaded, registry, model, async () => true);
  const res = await runAgent(ctx, ctx.frontMan, "Compare OS2, NET4, CPP5", null, []);
  assert.match(res.text, /OS2/);

  const sent = model.calls[0];
  const budgetUsed = sent.messages[0].content.length + JSON.stringify(sent.tools).length;
  t.diagnostic(`Town Shelf call budget used: ${budgetUsed}/${CALL_BUDGET}`);
  assert.ok(budgetUsed <= CALL_BUDGET);

  const toolRes = model.toolResults(3);
  assert.equal(toolRes[0].status, "succeeded");
  assert.equal(toolRes[1].result.ok, false);
  assert.match(toolRes[1].result.reason, /Rejected unverified record IDs/);
  assert.equal(toolRes[2].result.ok, true);
  assert.equal(toolRes[2].result.evaluations.find((e) => e.resourceCode === "OS2").maxRecipients, 0);

  // Direct check via eligibility tool confirms OS2 incompatible with OS3
  const os2Check = App.page.validateCatalogEdition("Operating Systems 2nd edition");
  assert.equal(os2Check.ok, false);
  assert.equal(os2Check.status, "incompatible");
});

test("Town Shelf irreversible save_draft_plan enforces review dialog, cancel safety, stale version refusal, and confirm", async () => {
  App.page.resetLiveSession();
  const loaded = await load();
  const registry = await buildRegistry();
  const frontSpec = loaded.network.getAgentSpec("town_planner_assistant");

  const unconfirmed = makeCtx(loaded, registry, new ScriptedModel([]), undefined);
  assert.equal((await buildToolTable(unconfirmed, frontSpec, [], null)).toolByName.get("website_save_draft_plan"), undefined);

  const declining = makeCtx(loaded, registry, new ScriptedModel([]), async () => false);
  const table = await buildToolTable(declining, frontSpec, [], null);
  const saveTool = table.toolByName.get("website_save_draft_plan");
  const readTool = table.toolByName.get("website_get_board_state");

  const before = (await dispatchToolCall(declining, readTool, {}, null, [])).result;
  const cancelled = await dispatchToolCall(
    declining,
    saveTool,
    { donorLabel: "Alumni-A", candidateCode: "OS3", expectedVersion: before.version },
    null,
    [],
  );
  assert.equal(cancelled.status, "cancelled");
  assert.equal((await dispatchToolCall(declining, readTool, {}, null, [])).result.savedProposalsCount, before.savedProposalsCount);

  // Stale expectedVersion refuses without opening dialog
  const stale = AssistantMount.dialogContent({
    action: "save_draft_plan",
    origin: BASE,
    effect: "irreversible",
    arguments: { donorLabel: "Alumni-A", candidateCode: "OS3", expectedVersion: before.version + 7 },
  });
  assert.ok(stale.refusal);

  // Confirming via real AssistantMount.review dialog succeeds
  document.provide("#ns-input", [new StubElement("textarea")]);
  const confirming = makeCtx(loaded, registry, new ScriptedModel([]), AssistantMount.review);
  const pending = dispatchToolCall(
    confirming,
    saveTool,
    { donorLabel: "Alumni-A", candidateCode: "OS3", note: "Kohima Desk A", expectedVersion: before.version },
    null,
    [],
  );
  const dialog = document.body.children.at(-1);
  assert.equal(dialog.open, true);
  dialog.querySelectorAll("button").find((b) => b.textContent === "Save draft proposal").dispatch("click");
  const receipt = await pending;
  assert.equal(receipt.status, "succeeded");
  assert.equal(receipt.result.ok, true);
  assert.equal(receipt.result.proposal.candidateCode, "OS3");
  assert.equal(receipt.result.proposal.status, "pending_physical_confirmation");
});

test("Example mode is isolated from Live mode and computes exact 4 / 2 / 1 scores", async () => {
  App.page.resetLiveSession();
  await App.page.setMode("example");
  const ex = App.page.getUiSnapshot();
  assert.equal(ex.mode, "example");
  assert.equal(ex.plan.recommendedCandidateId, "cand-os3");
  assert.equal(ex.plan.evaluations.find((e) => e.candidate.resourceCode === "OS3").maxRecipients, 4);
  assert.equal(ex.plan.evaluations.find((e) => e.candidate.resourceCode === "NET4").maxRecipients, 2);
  assert.equal(ex.plan.evaluations.find((e) => e.candidate.resourceCode === "CPP5").maxRecipients, 1);

  // Switch back to live mode — peer evidence store is STILL empty!
  await App.page.setMode("live");
  const live = App.page.getUiSnapshot();
  assert.equal(live.mode, "live");
  assert.deepEqual(live.plan.activeBoardIds, ["town-shelf"]);
});
