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

const NETWORK_NAME = "hill_book_bank";
const BASE = "http://localhost:8081";
const CALL_BUDGET = 16000;

globalThis.document = StubDocument.fromHtml(
  await readFile(new URL("../index.html", import.meta.url), "utf8"),
  `${BASE}/`,
);
globalThis.Option = StubOption;

const { registerActions } = await import("../site-actions.js");
const { AssistantMount } = await import("../site.js");
const bridgeMod = await import("../bridge/bridge-actions.js");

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

test("Hill network passes runtime validation and has 2 agents", async () => {
  const loaded = await load();
  assert.deepEqual(validateNetwork(loaded.network).errors, []);
  assert.equal(loaded.network.findFrontMan(), "hill_board_assistant");
  assert.equal(loaded.manifest.peer_policy.mode, "closed");
  const llmAgents = loaded.config.tools.filter((t) => typeof t.instructions === "string");
  assert.equal(llmAgents.length, 2);
});

test("Hill bridge shares only approved read actions for Town Shelf exact origin", async () => {
  const defs = [];
  await bridgeMod.registerActions({ register: (d) => defs.push(d) });
  const names = defs.map((d) => d.name).sort();
  assert.deepEqual(names, ["get_board_state", "validate_course_label"]);
  for (const def of defs) {
    assert.equal(def.effect, "read");
    assert.equal(def.availability, "bridge");
    assert.deepEqual(def.callerOrigins, ["http://127.0.0.1:8080"]);
  }
});

test("Hill get_board_state and validate_course_label map DBMS II -> DB2 and reject OS Core II / ambiguous labels", async (t) => {
  const loaded = await load();
  const registry = await buildRegistry();
  const model = new ScriptedModel([
    { tool: "website_get_board_state", arguments: {} },
    { tool: "website_validate_course_label", arguments: { query: "DBMS II" } },
    { tool: "website_validate_course_label", arguments: { query: "OS Core II" } },
    { tool: "website_validate_course_label", arguments: { query: "DBMS" } },
    { text: "DBMS II maps to DB2 (requested by Livi); OS Core II is legacy/incompatible; DBMS is ambiguous." },
  ]);

  const ctx = makeCtx(loaded, registry, model, async () => true);
  const res = await runAgent(ctx, ctx.frontMan, "Check DBMS II and OS Core II", null, []);
  assert.match(res.text, /DB2/);

  const sent = model.calls[0];
  const budgetUsed = sent.messages[0].content.length + JSON.stringify(sent.tools).length;
  t.diagnostic(`Hill call budget used: ${budgetUsed}/${CALL_BUDGET}`);
  assert.ok(budgetUsed <= CALL_BUDGET);

  const results = model.toolResults(4);
  const boardState = results[0].result;
  assert.equal(boardState.records.length, 2);
  assert.equal(boardState.records[0].requestedResourceCode, "DB2");
  assert.equal(boardState.records[0].releaseResourceCode, "NET4");

  const dbmsResult = results[1].result;
  assert.equal(dbmsResult.ok, true);
  assert.equal(dbmsResult.mapping.canonicalCode, "DB2");

  const os2Result = results[2].result;
  assert.equal(os2Result.ok, false);
  assert.equal(os2Result.status, "incompatible");

  const ambResult = results[3].result;
  assert.equal(ambResult.ok, false);
  assert.equal(ambResult.status, "ambiguous");
});

test("Hill irreversible save_draft_inquiry requires confirmation, refuses stale version, and cancels cleanly", async () => {
  const loaded = await load();
  const registry = await buildRegistry();
  const unconfirmed = makeCtx(loaded, registry, new ScriptedModel([]), undefined);
  const frontSpec = loaded.network.getAgentSpec(loaded.network.findFrontMan());
  const unconfirmedTable = await buildToolTable(unconfirmed, frontSpec, [], null);
  assert.equal(unconfirmedTable.toolByName.get("website_save_draft_inquiry"), undefined);

  const declining = makeCtx(loaded, registry, new ScriptedModel([]), async () => false);
  const table = await buildToolTable(declining, frontSpec, [], null);
  const saveTool = table.toolByName.get("website_save_draft_inquiry");
  const readTool = table.toolByName.get("website_get_board_state");

  const before = (await dispatchToolCall(declining, readTool, {}, null, [])).result;
  const cancelled = await dispatchToolCall(
    declining,
    saveTool,
    { visitorLabel: "K.T.", courseLabel: "DBMS II", expectedVersion: before.version },
    null,
    [],
  );
  assert.equal(cancelled.status, "cancelled");
  assert.equal((await dispatchToolCall(declining, readTool, {}, null, [])).result.version, before.version);

  // Stale expectedVersion refused with no dialog
  const reviewRefusal = AssistantMount.dialogContent({
    action: "save_draft_inquiry",
    origin: BASE,
    effect: "irreversible",
    arguments: { visitorLabel: "K.T.", courseLabel: "DBMS II", expectedVersion: before.version + 99 },
  });
  assert.ok(reviewRefusal.refusal);

  // Confirming via dialog succeeds and increments version
  const chatInput = new StubElement("textarea");
  document.provide("#ns-input", [chatInput]);
  const confirming = makeCtx(loaded, registry, new ScriptedModel([]), AssistantMount.review);
  const pending = dispatchToolCall(
    confirming,
    saveTool,
    { visitorLabel: "K.T.", courseLabel: "DBMS II", note: "Desk A check", expectedVersion: before.version },
    null,
    [],
  );
  const dialog = document.body.children.at(-1);
  assert.equal(dialog.open, true);
  dialog.querySelectorAll("button").find((b) => b.textContent === "Save local inquiry").dispatch("click");
  const receipt = await pending;
  assert.equal(receipt.status, "succeeded");
  assert.equal(receipt.result.ok, true);
  assert.equal(receipt.result.version, before.version + 1);
});
