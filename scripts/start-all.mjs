// Starts all three One More Copy origins with one command (Windows PowerShell & POSIX compatible).
//   Town Shelf (Main + Planner): http://127.0.0.1:8080/
//   Hill Book Bank (Peer 1):     http://localhost:8081/
//   River Exchange (Peer 2):     http://[::1]:8083/
//
// Pass --with-relay to host Town Shelf through relay/relay-server.mjs (adds optional
// rate-limited same-origin /api/llm/v1/chat/completions relay if RELAY_UPSTREAM_API_KEY is set).

import { spawn } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const serveScript = path.join(root, "skills", "agentify-website", "scripts", "serve_site.mjs");
const relayScript = path.join(root, "relay", "relay-server.mjs");
const withRelay = process.argv.includes("--with-relay");

const specs = [
  {
    name: "town-shelf",
    url: "http://127.0.0.1:8080/",
    script: withRelay ? relayScript : serveScript,
    args: withRelay
      ? [path.join(root, "sites", "town-shelf"), "--host", "127.0.0.1", "--port", "8080"]
      : [path.join(root, "sites", "town-shelf"), "--host", "127.0.0.1", "--port", "8080", "--open-as", "127.0.0.1"],
  },
  {
    name: "hill-book-bank",
    url: "http://localhost:8081/",
    script: serveScript,
    args: [path.join(root, "sites", "hill-book-bank"), "--host", "127.0.0.1", "--port", "8081", "--open-as", "localhost"],
  },
  {
    name: "river-exchange",
    url: "http://[::1]:8083/",
    script: serveScript,
    args: [path.join(root, "sites", "river-exchange"), "--host", "::1", "--port", "8083"],
  },
];

const children = [];

function shutdown(signal) {
  for (const child of children) {
    if (!child.killed) {
      child.kill("SIGTERM");
    }
  }
  if (signal) {
    process.exit(0);
  }
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

console.log("Starting One More Copy across three distinct local origins:");
for (const spec of specs) {
  console.log(`  - ${spec.name.padEnd(16)} ${spec.url}`);
  const child = spawn(process.execPath, [spec.script, ...spec.args], {
    cwd: root,
    stdio: ["ignore", "pipe", "pipe"],
  });
  child.stdout.on("data", (chunk) => {
    for (const line of String(chunk).trimEnd().split(/\r?\n/)) {
      console.log(`[${spec.name}] ${line}`);
    }
  });
  child.stderr.on("data", (chunk) => {
    for (const line of String(chunk).trimEnd().split(/\r?\n/)) {
      console.error(`[${spec.name}] ${line}`);
    }
  });
  child.on("exit", (code) => {
    if (code !== 0 && code !== null) {
      console.error(`[${spec.name}] exited with code ${code}`);
    }
  });
  children.push(child);
}
console.log("\nPress Ctrl+C to stop all three servers.\n");
