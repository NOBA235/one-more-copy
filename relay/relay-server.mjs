// Optional lightweight same-origin inference relay + static file host for Town Shelf.
//
// Security boundaries (MVP Spec §4 & Prompt.md §04):
// - Keeps agent orchestration 100% in the browser (this server NEVER runs agents or tools).
// - Uses a server-only upstream key (RELAY_UPSTREAM_API_KEY) and fixed allowed upstream & models.
// - NEVER forwards a visitor's Authorization header to the upstream provider.
// - Enforces per-IP rate limits, request body size limits, and max_tokens caps.
// - Never logs or returns API keys.

import { readFile, realpath, stat } from "node:fs/promises";
import { once } from "node:events";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".txt": "text/plain; charset=utf-8",
};

const WORKER_CSP = "default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'";
const PUBLIC_AGENT_PATHS = new Set([
  "/agent-manifest.json",
  "/town_shelf.network.json",
  "/links.json",
  "/agent-mcp.json",
  "/.well-known/nsdeploy.json",
  "/.well-known/nsdeploy-agent.json",
]);

export class RateLimiter {
  constructor({ maxPerWindow = 15, windowMs = 60_000 } = {}) {
    this.maxPerWindow = maxPerWindow;
    this.windowMs = windowMs;
    this.buckets = new Map();
  }

  allow(key, now = Date.now()) {
    const cutoff = now - this.windowMs;
    const list = (this.buckets.get(key) || []).filter((ts) => ts > cutoff);
    if (list.length >= this.maxPerWindow) {
      this.buckets.set(key, list);
      return false;
    }
    list.push(now);
    this.buckets.set(key, list);
    return true;
  }
}

export class InferenceRelayServer {
  constructor(options = {}) {
    this.folder = options.folder || path.resolve(import.meta.dirname, "../sites/town-shelf");
    this.host = options.host || "127.0.0.1";
    this.port = options.port ?? 8080;
    this.upstreamBaseUrl = (options.upstreamBaseUrl || process.env.RELAY_UPSTREAM_BASE_URL || "https://api.otari.ai/api/v1").replace(/\/$/, "");
    this.upstreamApiKey = options.upstreamApiKey ?? process.env.RELAY_UPSTREAM_API_KEY ?? "";
    const modelsRaw = options.allowedModels || process.env.RELAY_ALLOWED_MODELS || "alibaba/qwen3.8-flash";
    this.allowedModels = new Set(
      (Array.isArray(modelsRaw) ? modelsRaw : String(modelsRaw).split(","))
        .map((m) => m.trim())
        .filter(Boolean),
    );
    this.maxTokens = Number(options.maxTokens ?? process.env.RELAY_MAX_TOKENS ?? 1024);
    this.maxBodyBytes = Number(options.maxBodyBytes ?? 96 * 1024);
    this.limiter = new RateLimiter({
      maxPerWindow: Number(options.rateLimitPerMin ?? process.env.RELAY_RATE_LIMIT_PER_MIN ?? 15),
      windowMs: 60_000,
    });
    this.fetchImpl = options.fetchImpl || globalThis.fetch;
    this.root = null;
    this.server = null;
  }

  async start() {
    this.root = await realpath(this.folder);
    this.server = http.createServer((req, res) => {
      void this.handle(req, res);
    });
    this.server.listen(this.port, this.host);
    await once(this.server, "listening");
    return this.server.address().port;
  }

  async close() {
    if (!this.server) return;
    await new Promise((resolve) => this.server.close(resolve));
    this.server = null;
  }

  async handle(req, res) {
    const pathname = new URL(req.url || "/", "http://127.0.0.1").pathname;

    if (pathname === "/api/llm/v1/models" && req.method === "GET") {
      return this.sendJson(res, 200, {
        object: "list",
        data: [...this.allowedModels].map((id) => ({ id, object: "model" })),
      });
    }

    if (pathname === "/api/llm/v1/chat/completions") {
      if (req.method === "OPTIONS") {
        res.writeHead(204, {
          "Access-Control-Allow-Origin": req.headers.origin || "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        });
        res.end();
        return;
      }
      if (req.method !== "POST") {
        return this.sendText(res, 405, "Method not allowed.");
      }
      return this.handleRelayPost(req, res);
    }

    return this.serveStatic(req, res, pathname);
  }

  async handleRelayPost(req, res) {
    // Reject any visitor Authorization header so user BYOK keys never pass through this relay.
    if (req.headers.authorization) {
      return this.sendText(
        res,
        400,
        "Do not send a personal API key to the site relay. Switch to BYOK in AI model settings instead.",
      );
    }

    if (!this.upstreamApiKey) {
      return this.sendText(
        res,
        503,
        "No server relay key is configured on this host. Add your own key in AI model settings or use Explore the example.",
      );
    }

    const clientKey = req.socket?.remoteAddress || "unknown";
    if (!this.limiter.allow(clientKey)) {
      return this.sendText(
        res,
        429,
        "Today's free relay allowance for this client was reached. To keep going, add your own key in AI model settings.",
      );
    }

    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > this.maxBodyBytes) {
        return this.sendText(res, 413, "Request payload exceeds relay size limit.");
      }
      chunks.push(chunk);
    }

    let payload;
    try {
      payload = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      return this.sendText(res, 400, "Invalid JSON request body.");
    }

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return this.sendText(res, 400, "Request body must be a JSON object.");
    }

    const model = String(payload.model || "").trim();
    if (!this.allowedModels.has(model)) {
      return this.sendText(
        res,
        403,
        `Model "${model}" is not on this relay's fixed allowlist (${[...this.allowedModels].join(", ")}).`,
      );
    }

    const forwardedBody = {
      model,
      messages: Array.isArray(payload.messages) ? payload.messages : [],
      ...(Array.isArray(payload.tools) ? { tools: payload.tools } : {}),
      ...(payload.tool_choice !== undefined ? { tool_choice: payload.tool_choice } : {}),
      stream: Boolean(payload.stream),
      max_tokens: Math.min(Number(payload.max_tokens) || this.maxTokens, this.maxTokens),
    };

    try {
      const upstream = await this.fetchImpl(`${this.upstreamBaseUrl}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.upstreamApiKey}`,
        },
        body: JSON.stringify(forwardedBody),
      });

      const contentType = upstream.headers.get("content-type") || "application/json; charset=utf-8";
      res.writeHead(upstream.status, {
        "Content-Type": contentType,
        "Cache-Control": "no-store",
      });

      if (upstream.body && typeof upstream.body.getReader === "function") {
        const reader = upstream.body.getReader();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          res.write(Buffer.from(value));
        }
        res.end();
      } else {
        res.end(await upstream.text());
      }
    } catch {
      this.sendText(res, 502, "Upstream inference provider could not be reached.");
    }
  }

  async serveStatic(req, res, pathname) {
    if (req.method !== "GET" && req.method !== "HEAD") {
      return this.sendText(res, 405, "Method not allowed.");
    }
    const decoded = decodeURIComponent(pathname);
    const target = path.resolve(this.root, `.${path.sep}${decoded}`);
    if (target !== this.root && !target.startsWith(`${this.root}${path.sep}`)) {
      return this.sendText(res, 403, "Forbidden.");
    }
    let info;
    try {
      info = await stat(target);
    } catch {
      return this.sendText(res, 404, "Not found.");
    }
    const file = info.isDirectory() ? path.join(target, "index.html") : target;
    let body;
    try {
      body = await readFile(file);
    } catch {
      return this.sendText(res, 404, "Not found.");
    }

    const headers = {
      "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store",
      "Content-Length": Buffer.byteLength(body),
    };
    if (PUBLIC_AGENT_PATHS.has(pathname)) {
      headers["Access-Control-Allow-Origin"] = "*";
    }
    if (pathname === "/runtime/sandbox-worker.js") {
      headers["Content-Security-Policy"] = WORKER_CSP;
    }
    res.writeHead(200, headers);
    res.end(req.method === "HEAD" ? "" : body);
  }

  sendJson(res, status, data) {
    const body = JSON.stringify(data);
    res.writeHead(status, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Length": Buffer.byteLength(body),
    });
    res.end(body);
  }

  sendText(res, status, text) {
    res.writeHead(status, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "Content-Length": Buffer.byteLength(text),
    });
    res.end(text);
  }
}

const isEntry =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isEntry) {
  const args = process.argv.slice(2);
  let folder = path.resolve(import.meta.dirname, "../sites/town-shelf");
  let host = "127.0.0.1";
  let port = 8080;
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === "--host" && args[i + 1]) host = args[++i];
    else if (args[i] === "--port" && args[i + 1]) port = Number(args[++i]);
    else if (!args[i].startsWith("--")) folder = args[i];
  }
  const server = new InferenceRelayServer({ folder, host, port });
  const listeningPort = await server.start();
  console.log(`Town Shelf + same-origin relay listening at http://${host}:${listeningPort}/ (relay configured: ${Boolean(server.upstreamApiKey)})`);
}
