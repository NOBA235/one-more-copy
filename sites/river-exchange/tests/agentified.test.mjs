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

const NETWORK_NAME = "river_exchange";
const BASE = "http://[::1]:8083";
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

test("River network passes runtime validation and has 2 agents", async () => {
  const loaded = await load();
  assert.deepEqual(validateNetwork(loaded.network).errors, []);
  assert.equal(loaded.network.findFrontMan(), "river_board_assistant");
  assert.equal(loaded.manifest.peer_policy.mode, "closed");
  const llmAgents = loaded.config.tools.filter((t) => typeof t.instructions === "string");
  assert.equal(llmAgents.length, 2);
});

test("River bridge shares only approved read actions for Town Shelf exact origin", async () => {
  const defs = [];
  await bridgeMod.registerActions({ register: (d) => defs.push(d) });
  const names = defs.map((d) => d.name).sort();
  assert.deepEqual(names, ["get_board_state", "validate_title_edition"]);
  for (const def of defs) {
    assert.equal(def.effect, "read");
    assert.equal(def.availability, "bridge");
    assert.deepEqual(def.callerOrigins, ["http://127.0.0.1:8080"]);
  }
});

test("River validate_title_edition matches Computer Networks ed 4 -> NET4 and rejects ed 3 near-match and missing edition", async (t) => {
  const loaded = await load();
  const registry = await buildRegistry();
  const model = new ScriptedModel([
    { tool: "website_get_board_state", arguments: {} },
    { tool: "website_validate_title_edition", arguments: { title: "Computer Networks", edition: 4 } },
    { tool: "website_validate_title_edition", arguments: { title: "Computer Networks", edition: 3 } },
    { tool: "website_validate_title_edition", arguments: { title: "Computer Networks" } },
    { text: "Edition 4 matches NET4 (Tia); edition 3 is incompatible; omitted edition is ambiguous." },
  ]);

  const ctx = makeCtx(loaded, registry, model, async () => true);
  const res = await runAgent(ctx, ctx.frontMan, "Check Computer Networks editions", null, []);
  assert.match(res.text, /NET4/);

  const sent = model.calls[0];
  const budgetUsed = sent.messages[0].content.length + JSON.stringify(sent.tools).length;
  t.diagnostic(`River call budget used: ${budgetUsed}/${CALL_BUDGET}`);
  assert.ok(budgetUsed <= CALL_BUDGET);

  const results = model.toolResults(4);
  const state = results[0].result;
  assert.equal(state.records.length, 2);
  assert.equal(state.records[0].requestedResourceCode, "NET4");
  assert.equal(state.records[0].releaseResourceCode, "CPP5");

  assert.equal(results[1].result.ok, true);
  assert.equal(results[1].result.mapping.canonicalCode, "NET4");

  assert.equal(results[2].result.ok, false);
  assert.equal(results[2].result.status, "incompatible");

  assert.equal(results[3].result.ok, false);
  assert.equal(results[3].result.status, "ambiguous");
});

test("River irreversible save_draft_inquiry requires confirmation, refuses incompatible edition, and confirms cleanly", async () => {
  const loaded = await load();
  const registry = await buildRegistry();
  const frontSpec = loaded.network.getAgentSpec(loaded.network.findFrontMan());

  const declining = makeCtx(loaded, registry, new ScriptedModel([]), async () => false);
  const table = await buildToolTable(declining, frontSpec, [], null);
  const saveTool = table.toolByName.get("website_save_draft_inquiry");
  const readTool = table.toolByName.get("website_get_board_state");

  const before = (await dispatchToolCall(declining, readTool, {}, null, [])).result;

  // Near-match edition 3 is refused with no dialog
  const badEd = AssistantMount.dialogContent({
    action: "save_draft_inquiry",
    origin: BASE,
    effect: "irreversible",
    arguments: { visitorLabel: "R.M.", title: "Computer Networks", edition: 3, expectedVersion: before.version },
  });
  assert.ok(badEd.refusal);

  // Declining valid args changes nothing
  const cancelled = await dispatchToolCall(
    declining,
    saveTool,
    { visitorLabel: "R.M.", title: "Computer Networks", edition: 4, expectedVersion: before.version },
    null,
    [],
  );
  assert.equal(cancelled.status, "cancelled");
  assert.equal((await dispatchToolCall(declining, readTool, {}, null, [])).result.version, before.version);

  // Confirming valid args succeeds
  document.provide("#ns-input", [new StubElement("textarea")]);
  const confirming = makeCtx(loaded, registry, new ScriptedModel([]), AssistantMount.review);
  const pending = dispatchToolCall(
    confirming,
    saveTool,
    { visitorLabel: "R.M.", title: "Computer Networks", edition: 4, note: "Desk A check", expectedVersion: before.version },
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
