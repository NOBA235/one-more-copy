// Lightweight dependency-free Chrome DevTools Protocol helper using Node 24 native WebSocket.
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

export function findChromeExecutable() {
  const candidates = [
    process.env.CHROME,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);

  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error("Chrome/Chromium executable not found. Set CHROME environment variable.");
}

export class CdpBrowser {
  constructor(child, port, userDataDir) {
    this.child = child;
    this.port = port;
    this.userDataDir = userDataDir;
    this.ws = null;
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
    this.consoleErrors = [];
    this.pageErrors = [];
  }

  static async launch({ width = 1440, height = 900 } = {}) {
    const chrome = findChromeExecutable();
    const userDataDir = await mkdtemp(path.join(os.tmpdir(), "omc-chrome-"));
    const child = spawn(
      chrome,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        "--no-default-browser-check",
        "--remote-debugging-port=0",
        `--window-size=${width},${height}`,
        `--user-data-dir=${userDataDir}`,
        "about:blank",
      ],
      { stdio: ["ignore", "pipe", "pipe"] },
    );

    const port = await new Promise((resolve, reject) => {
      let stderr = "";
      const timer = setTimeout(() => reject(new Error(`Timed out waiting for Chrome DevTools port. Stderr: ${stderr}`)), 15000);
      child.stderr.on("data", (chunk) => {
        stderr += String(chunk);
        const match = stderr.match(/DevTools listening on ws:\/\/(?:127\.0\.0\.1|\[::1\]):(\d+)\//);
        if (match) {
          clearTimeout(timer);
          resolve(Number(match[1]));
        }
      });
      child.on("exit", (code) => {
        clearTimeout(timer);
        reject(new Error(`Chrome exited prematurely (${code}). Stderr: ${stderr}`));
      });
    });

    const browser = new CdpBrowser(child, port, userDataDir);
    await browser.attachFirstPage();
    return browser;
  }

  async attachFirstPage() {
    let target = null;
    for (let i = 0; i < 30; i += 1) {
      const resp = await fetch(`http://127.0.0.1:${this.port}/json/list`);
      const list = await resp.json();
      target = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (target) break;
      await new Promise((r) => setTimeout(r, 150));
    }
    if (!target) throw new Error("No Chrome page target found.");

    this.ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });

    this.ws.addEventListener("message", (event) => {
      const msg = JSON.parse(String(event.data));
      if (msg.id) {
        const entry = this.pending.get(msg.id);
        if (entry) {
          this.pending.delete(msg.id);
          if (msg.error) entry.reject(new Error(msg.error.message || JSON.stringify(msg.error)));
          else entry.resolve(msg.result);
        }
      } else if (msg.method) {
        this.events.push(msg);
        if (msg.method === "Runtime.exceptionThrown") {
          this.pageErrors.push(msg.params?.exceptionDetails?.exception?.description || msg.params?.exceptionDetails?.text || "Exception");
        }
        if (msg.method === "Runtime.consoleAPICalled" && msg.params?.type === "error") {
          const text = (msg.params.args || []).map((a) => a.value ?? a.description ?? "").join(" ");
          this.consoleErrors.push(text);
        }
      }
    });

    await this.send("Page.enable");
    await this.send("Runtime.enable");
    await this.send("Network.enable");
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`CDP timeout on ${method}`));
      }, 30000);
      this.pending.set(id, {
        resolve: (val) => {
          clearTimeout(timer);
          resolve(val);
        },
        reject: (err) => {
          clearTimeout(timer);
          reject(err);
        },
      });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async setViewport(width, height, deviceScaleFactor = 1) {
    await this.send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor,
      mobile: width <= 480,
    });
  }

  async goto(url, waitMs = 1200) {
    this.consoleErrors = [];
    this.pageErrors = [];
    await this.send("Page.navigate", { url });
    await this.waitFor(() => this.eval("document.readyState === 'complete'"), 15000);
    if (waitMs > 0) {
      await new Promise((r) => setTimeout(r, waitMs));
    }
  }

  async eval(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text || "Evaluation error");
    }
    return res.result?.value;
  }

  async waitFor(fn, timeoutMs = 15000, pollMs = 150) {
    const deadline = Date.now() + timeoutMs;
    let lastError = null;
    while (Date.now() < deadline) {
      try {
        const val = await fn();
        if (val) return val;
      } catch (err) {
        lastError = err;
      }
      await new Promise((r) => setTimeout(r, pollMs));
    }
    throw lastError || new Error(`Timed out after ${timeoutMs}ms waiting for condition.`);
  }

  async screenshot(filePath, { fullPage = false } = {}) {
    const params = { format: "png" };
    if (fullPage) {
      params.captureBeyondViewport = true;
      const metrics = await this.send("Page.getLayoutMetrics");
      const contentSize = metrics.cssContentSize || metrics.contentSize;
      params.clip = {
        x: 0,
        y: 0,
        width: contentSize.width,
        height: Math.min(contentSize.height, 4200),
        scale: 1,
      };
    }
    const { data } = await this.send("Page.captureScreenshot", params);
    const { writeFile } = await import("node:fs/promises");
    await writeFile(filePath, Buffer.from(data, "base64"));
  }

  async close() {
    try {
      this.ws?.close();
    } catch {
      // ignore
    }
    try {
      this.child.kill("SIGTERM");
    } catch {
      // ignore
    }
    for (let i = 0; i < 10; i += 1) {
      try {
        await rm(this.userDataDir, { recursive: true, force: true });
        break;
      } catch {
        await new Promise((r) => setTimeout(r, 300));
      }
    }
  }
}

export async function startThreeSitesWithLogs(rootDir, logDir) {
  const serveScript = path.join(rootDir, "skills", "agentify-website", "scripts", "serve_site.mjs");
  const townLog = path.join(logDir, "town.jsonl");
  const hillLog = path.join(logDir, "hill.jsonl");
  const riverLog = path.join(logDir, "river.jsonl");

  const specs = [
    {
      name: "town",
      url: "http://127.0.0.1:8080/agent-manifest.json",
      args: [path.join(rootDir, "sites", "town-shelf"), "--host", "127.0.0.1", "--port", "8080", "--open-as", "127.0.0.1", "--log", townLog],
    },
    {
      name: "hill",
      url: "http://localhost:8081/agent-manifest.json",
      args: [path.join(rootDir, "sites", "hill-book-bank"), "--host", "127.0.0.1", "--port", "8081", "--open-as", "localhost", "--log", hillLog],
    },
    {
      name: "river",
      url: "http://[::1]:8083/agent-manifest.json",
      args: [path.join(rootDir, "sites", "river-exchange"), "--host", "::1", "--port", "8083", "--log", riverLog],
    },
  ];

  const children = specs.map((s) =>
    spawn(process.execPath, [serveScript, ...s.args], { cwd: rootDir, stdio: "ignore" }),
  );

  for (const spec of specs) {
    let up = false;
    for (let i = 0; i < 40; i += 1) {
      try {
        const res = await fetch(spec.url);
        if (res.ok) {
          up = true;
          break;
        }
      } catch {
        // retry
      }
      await new Promise((r) => setTimeout(r, 150));
    }
    if (!up) {
      for (const c of children) c.kill("SIGTERM");
      throw new Error(`Failed to start ${spec.name} server (${spec.url}).`);
    }
  }

  // Clear readiness probe requests so logs capture only browser activity.
  await Promise.all([
    writeFile(townLog, ""),
    writeFile(hillLog, ""),
    writeFile(riverLog, ""),
  ]);

  return {
    townLog,
    hillLog,
    riverLog,
    stop() {
      for (const c of children) {
        try {
          c.kill("SIGTERM");
        } catch {
          // ignore
        }
      }
    },
  };
}
