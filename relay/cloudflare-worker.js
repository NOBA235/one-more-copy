// Deployable Cloudflare Worker publisher-funded inference relay for One More Copy.
// Keeps browser-side orchestration intact; only adds a server-side secret key for fixed
// allowlisted upstream + models and enforces strict Origin + max_tokens limits.
//
// Required Worker secrets / vars:
//   UPSTREAM_API_KEY      (secret)
//   UPSTREAM_BASE_URL     (default: https://api.otari.ai/api/v1)
//   ALLOWED_ORIGIN        (e.g. https://town.one-more-copy.example)
//   ALLOWED_MODELS        (default: alibaba/qwen3.8-flash)

export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || "*";
    const origin = request.headers.get("Origin") || "";
    const corsHeaders = {
      "Access-Control-Allow-Origin": allowedOrigin === "*" ? "*" : origin === allowedOrigin ? origin : "",
      "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    const url = new URL(request.url);
    const allowedModels = String(env.ALLOWED_MODELS || "alibaba/qwen3.8-flash")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (url.pathname.endsWith("/models") && request.method === "GET") {
      return new Response(
        JSON.stringify({ object: "list", data: allowedModels.map((id) => ({ id, object: "model" })) }),
        { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    if (!url.pathname.endsWith("/chat/completions") || request.method !== "POST") {
      return new Response("Not found.", { status: 404, headers: corsHeaders });
    }

    if (allowedOrigin !== "*" && origin !== allowedOrigin) {
      return new Response("Origin not permitted by relay policy.", { status: 403, headers: corsHeaders });
    }

    if (request.headers.get("Authorization")) {
      return new Response("Do not send visitor keys to the site relay. Use BYOK settings instead.", {
        status: 400,
        headers: corsHeaders,
      });
    }

    if (!env.UPSTREAM_API_KEY) {
      return new Response("Relay upstream key not configured.", { status: 503, headers: corsHeaders });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return new Response("Invalid JSON.", { status: 400, headers: corsHeaders });
    }

    if (!allowedModels.includes(String(body?.model || ""))) {
      return new Response(`Model not allowed. Allowed: ${allowedModels.join(", ")}`, {
        status: 403,
        headers: corsHeaders,
      });
    }

    const upstreamUrl = `${String(env.UPSTREAM_BASE_URL || "https://api.otari.ai/api/v1").replace(/\/$/, "")}/chat/completions`;
    const upstreamResp = await fetch(upstreamUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.UPSTREAM_API_KEY}`,
      },
      body: JSON.stringify({
        model: body.model,
        messages: Array.isArray(body.messages) ? body.messages : [],
        ...(Array.isArray(body.tools) ? { tools: body.tools } : {}),
        ...(body.tool_choice !== undefined ? { tool_choice: body.tool_choice } : {}),
        stream: Boolean(body.stream),
        max_tokens: Math.min(Number(body.max_tokens) || 1024, 1024),
      }),
    });

    return new Response(upstreamResp.body, {
      status: upstreamResp.status,
      headers: {
        ...corsHeaders,
        "Content-Type": upstreamResp.headers.get("Content-Type") || "application/json",
        "Cache-Control": "no-store",
      },
    });
  },
};
