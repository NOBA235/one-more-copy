import assert from "node:assert/strict";
import test from "node:test";
import { InferenceRelayServer } from "../relay-server.mjs";

test("InferenceRelayServer enforces fixed models, rejects visitor Authorization headers, rate limits, and never leaks server key", async () => {
  const captured = [];
  const fakeFetch = async (url, init) => {
    captured.push({ url, headers: init.headers, body: JSON.parse(init.body) });
    return new Response(
      JSON.stringify({
        id: "cmpl-test",
        choices: [{ message: { role: "assistant", content: "Relay ok" } }],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  };

  const server = new InferenceRelayServer({
    port: 0,
    upstreamBaseUrl: "https://upstream.invalid/v1",
    upstreamApiKey: "secret-server-key-never-return",
    allowedModels: ["alibaba/qwen3.8-flash"],
    maxTokens: 512,
    rateLimitPerMin: 3,
    fetchImpl: fakeFetch,
  });

  const port = await server.start();
  const base = `http://127.0.0.1:${port}`;

  try {
    // 1. Visitor Authorization header must be refused (never forwarded)
    const authResp = await fetch(`${base}/api/llm/v1/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer user-key-123" },
      body: JSON.stringify({ model: "alibaba/qwen3.8-flash", messages: [] }),
    });
    assert.equal(authResp.status, 400);
    assert.equal(captured.length, 0);

    // 2. Disallowed model must be refused
    const badModel = await fetch(`${base}/api/llm/v1/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "expensive-model-9000", messages: [] }),
    });
    assert.equal(badModel.status, 403);
    assert.equal(captured.length, 0);

    // 3. Allowed model succeeds with capped max_tokens and server-only key
    const ok1 = await fetch(`${base}/api/llm/v1/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "alibaba/qwen3.8-flash", messages: [{ role: "user", content: "hi" }], max_tokens: 9999 }),
    });
    assert.equal(ok1.status, 200);
    const body1 = await ok1.text();
    assert.ok(!body1.includes("secret-server-key"));
    assert.equal(captured[0].headers.Authorization, "Bearer secret-server-key-never-return");
    assert.equal(captured[0].body.max_tokens, 512);

    // 4. Rate limit kicks in on 3rd call (limit = 2/min)
    const ok2 = await fetch(`${base}/api/llm/v1/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "alibaba/qwen3.8-flash", messages: [] }),
    });
    assert.equal(ok2.status, 200);

    const limited = await fetch(`${base}/api/llm/v1/chat/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "alibaba/qwen3.8-flash", messages: [] }),
    });
    assert.equal(limited.status, 429);

    // 5. Public manifest served with Access-Control-Allow-Origin: *
    const manifestResp = await fetch(`${base}/agent-manifest.json`);
    assert.equal(manifestResp.status, 200);
    assert.equal(manifestResp.headers.get("access-control-allow-origin"), "*");
  } finally {
    await server.close();
  }
});
