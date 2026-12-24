// Checks that requestConsent treats only the documented hook answers as permission
// (issue #284). An unknown answer, including "deny" and a missing value, declines
// the call, and a declined turn never contacts the partner origin.
// Run from the repository root: node --test "tests/**/*.test.mjs"
// The sites, the router and the key are fakes behind a stub fetch. No model is called.
import assert from "node:assert/strict";
import test from "node:test";
import { Engine } from "../../../../skills/agentify-website/runtime/engine.js";
import { FakeSites } from "./fake_sites.mjs";

/**
 * Asks requestConsent with a stub hook, and runs a partner turn whose hook gives
 * one answer.
 */
class ConsentAnswerTest {
  /**
   * The partner the consent question names.
   */
  static INFO = {
    kind: "network",
    peerOrigin: "https://partner.example",
    peerLabel: "Partner",
  };

  /**
   * Hook answers that are not "allow", "always" or "decline".
   */
  static INVALID = ["deny", "no", "yes", "ALLOW", "Allow", "", null, undefined, 0, false, true, {}, []];

  /**
   * Ask once with the given hook answer.
   *
   * :param answer: The value the hook resolves.
   * :return: The engine's decision, and how many times the hook ran.
   */
  static async ask(answer) {
    const engine = new Engine({ originUrl: "https://caller.example" });
    let asked = 0;
    engine.onConsent = async () => {
      asked += 1;
      return answer;
    };
    const decision = await engine.requestConsent(ConsentAnswerTest.INFO);
    return { decision, asked, engine };
  }

  /**
   * Build sites where the caller's front agent calls the partner once, then answers.
   *
   * :return: The fake sites.
   */
  static sites() {
    const caller = FakeSites.network({}, [
      FakeSites.agent("caller_front", [FakeSites.PARTNER_URL], {}),
    ]);
    const partner = FakeSites.network({}, [
      FakeSites.agent("partner_front", [], {}),
    ]);
    return new FakeSites(caller, partner, {
      caller_front: [FakeSites.PARTNER_TOOL],
    });
  }

  /**
   * Run one visitor turn. Record every URL the runtime fetches.
   *
   * :param answer: The consent hook's answer.
   * :return: The fetched URLs, the fake sites, and the turn result.
   */
  static async turn(answer) {
    const sites = ConsentAnswerTest.sites();
    const fetched = [];
    const serve = sites.fetch.bind(sites);
    sites.fetch = (input, init = {}) => {
      fetched.push(new URL(String(input)).href);
      return serve(input, init);
    };
    sites.install();
    try {
      const engine = new Engine({
        originUrl: FakeSites.CALLER,
        byokKey: FakeSites.KEY,
        modelOverride: "visitor-model",
      });
      const consents = [];
      engine.onConsent = async (info) => {
        consents.push(info);
        return answer;
      };
      const result = await engine.runTurn(FakeSites.REQUEST);
      return { fetched, sites, consents, result };
    } finally {
      sites.restore();
    }
  }

  /**
   * URLs fetched from the partner origin.
   *
   * :param fetched: Every URL the turn fetched.
   * :return: The partner URLs.
   */
  static partnerFetches(fetched) {
    return fetched.filter((url) => url.startsWith(`${FakeSites.PARTNER}/`));
  }
}

test("no consent hook still allows the call", async () => {
  const engine = new Engine({ originUrl: "https://caller.example" });
  assert.equal(await engine.requestConsent(ConsentAnswerTest.INFO), "allow");
});

test("allow and decline pass through", async () => {
  assert.equal((await ConsentAnswerTest.ask("allow")).decision, "allow");
  assert.equal((await ConsentAnswerTest.ask("decline")).decision, "decline");
});

test("always allows this call and later calls to the same origin", async () => {
  const first = await ConsentAnswerTest.ask("always");
  assert.equal(first.decision, "allow");
  assert.equal(first.asked, 1);
  first.engine.onConsent = async () => {
    throw new Error("always should skip the hook");
  };
  assert.equal(await first.engine.requestConsent(ConsentAnswerTest.INFO), "allow");
});

test("an unknown hook answer declines the call", async () => {
  for (const answer of ConsentAnswerTest.INVALID) {
    const result = await ConsentAnswerTest.ask(answer);
    assert.equal(result.decision, "decline", `expected decline for ${JSON.stringify(answer)}`);
  }
});

test("an allowed turn contacts the partner origin", async () => {
  const run = await ConsentAnswerTest.turn("allow");
  assert.equal(run.consents.length, 1, "The allowed turn never asked for consent.");
  assert.ok(ConsentAnswerTest.partnerFetches(run.fetched).length > 0, "The allowed turn never contacted the partner.");
  assert.equal(run.sites.calls("partner_front"), 1);
});

test("an unknown hook answer never contacts the partner origin", async () => {
  for (const answer of ConsentAnswerTest.INVALID) {
    const run = await ConsentAnswerTest.turn(answer);
    assert.equal(run.consents.length, 1, `consent was not asked for ${JSON.stringify(answer)}`);
    assert.deepEqual(
      ConsentAnswerTest.partnerFetches(run.fetched),
      [],
      `partner origin was contacted after ${JSON.stringify(answer)}`,
    );
    assert.equal(run.sites.calls("partner_front"), 0, `partner ran after ${JSON.stringify(answer)}`);
  }
});
