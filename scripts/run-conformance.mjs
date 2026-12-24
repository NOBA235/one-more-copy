// Runs official upstream check_partner.mjs and conformance/check_site.mjs (--local-site)
// against all three live One More Copy origins, saving reports to conformance-reports/.

import { execFile } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { findChromeExecutable, startThreeSitesWithLogs } from "../e2e/cdp-helper.mjs";

const execFileAsync = promisify(execFile);
const ROOT = path.resolve(import.meta.dirname, "..");
const REPORT_DIR = path.join(ROOT, "conformance-reports");
const CHECK_PARTNER = path.join(ROOT, "skills", "agentify-website", "scripts", "check_partner.mjs");
const CHECK_SITE = path.join(ROOT, "conformance", "check_site.mjs");

await mkdir(REPORT_DIR, { recursive: true });
const logDir = await mkdtemp(path.join(os.tmpdir(), "omc-conf-logs-"));
const chromePath = findChromeExecutable();
const servers = await startThreeSitesWithLogs(ROOT, logDir);

async function runCmd(label, args) {
  console.log(`\n--- ${label} ---`);
  try {
    const { stdout, stderr } = await execFileAsync(process.execPath, args, {
      cwd: ROOT,
      maxBuffer: 10 * 1024 * 1024,
      env: process.env,
    });
    if (stderr) console.error(stderr.trim());
    return { code: 0, stdout, stderr };
  } catch (err) {
    if (err.stderr) console.error(String(err.stderr).trim());
    return { code: err.code ?? 1, stdout: String(err.stdout || ""), stderr: String(err.stderr || "") };
  }
}

let anyFailure = false;

try {
  // 1. Upstream check_partner.mjs with true calling origins
  const partnerChecks = [
    {
      name: "check_partner_hill_from_town",
      args: [CHECK_PARTNER, "http://localhost:8081/hill_book_bank", "--origin", "http://127.0.0.1:8080"],
    },
    {
      name: "check_partner_river_from_town",
      args: [CHECK_PARTNER, "http://[::1]:8083/river_exchange", "--origin", "http://127.0.0.1:8080"],
    },
    {
      name: "check_partner_town_public",
      args: [CHECK_PARTNER, "http://127.0.0.1:8080/town_shelf"],
    },
  ];

  for (const check of partnerChecks) {
    const res = await runCmd(check.name, check.args);
    await writeFile(path.join(REPORT_DIR, `${check.name}.txt`), res.stdout);
    console.log(res.stdout.trim().split("\n").slice(-5).join("\n"));
    if (res.code !== 0) {
      anyFailure = true;
      console.error(`FAILED: ${check.name} (exit ${res.code})`);
    }
  }

  // 2. Official conformance/check_site.mjs --local-site on all 3 origins (text + json)
  const siteChecks = [
    { name: "town-shelf", url: "http://127.0.0.1:8080/" },
    { name: "hill-book-bank", url: "http://localhost:8081/" },
    { name: "river-exchange", url: "http://[::1]:8083/" },
  ];

  for (const site of siteChecks) {
    const jsonRes = await runCmd(`conformance JSON (${site.name})`, [
      CHECK_SITE,
      site.url,
      "--local-site",
      "--chrome",
      chromePath,
      "--json",
    ]);
    await writeFile(path.join(REPORT_DIR, `conformance-${site.name}.json`), jsonRes.stdout);

    let parsed = null;
    try {
      parsed = JSON.parse(jsonRes.stdout);
      console.log(`[${site.name}] ${parsed.summary}`);
      for (const ch of parsed.checks || []) {
        if (ch.status !== "pass" && ch.status !== "info") {
          console.log(`  ${ch.status.toUpperCase()} ${ch.code} ${ch.id}: ${ch.findings.map((f) => f.message).join(" | ")}`);
        }
      }
    } catch {
      console.log(jsonRes.stdout);
    }

    if (jsonRes.code !== 0 || parsed?.result !== "PASS") {
      anyFailure = true;
      console.error(`CONFORMANCE FAILED for ${site.name} (exit ${jsonRes.code})`);
    }
  }
} finally {
  servers.stop();
  await rm(logDir, { recursive: true, force: true });
}

if (anyFailure) {
  process.exitCode = 1;
} else {
  console.log("\nALL THREE ORIGINS PASSED check_partner.mjs AND official conformance/check_site.mjs!");
}
