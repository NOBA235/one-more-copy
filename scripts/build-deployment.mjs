// Builds production static hosting roots for all three One More Copy HTTPS origins.
// Rewrites local loopback origins to production HTTPS origins, rebuilds each site's
// .network.json, discovery files, and action bridge using the official build_network.mjs,
// and emits _headers (Netlify/Cloudflare Pages), .htaccess (Apache), netlify.toml, and vercel.json.
//
// Usage:
//   TOWN_ORIGIN=https://town.example HILL_ORIGIN=https://hill.example RIVER_ORIGIN=https://river.example \
//   node scripts/build-deployment.mjs deploy-out

import { execFileSync } from "node:child_process";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const builder = path.join(root, "skills", "agentify-website", "scripts", "build_network.mjs");

const TOWN_ORIGIN = (process.env.TOWN_ORIGIN || "https://town.one-more-copy.example").replace(/\/$/, "");
const HILL_ORIGIN = (process.env.HILL_ORIGIN || "https://hill.one-more-copy.example").replace(/\/$/, "");
const RIVER_ORIGIN = (process.env.RIVER_ORIGIN || "https://river.one-more-copy.example").replace(/\/$/, "");
const PRODUCTION_RELAY_BASE_URL = (process.env.PRODUCTION_RELAY_BASE_URL || "").replace(/\/$/, "");

const originMap = [
  { local: "http://127.0.0.1:8080", prod: TOWN_ORIGIN },
  { local: "http://localhost:8081", prod: HILL_ORIGIN },
  { local: "http://[::1]:8083", prod: RIVER_ORIGIN },
];

const sites = [
  {
    id: "town-shelf",
    source: path.join(root, "sites", "town-shelf"),
    network: "town_shelf",
    origin: TOWN_ORIGIN,
    rewriteFiles: [
      "index.html",
      "agent-manifest.json",
      "town_shelf.hocon",
      "js/town-board.js",
      "js/evidence-store.js",
      "js/town-page.js",
      "bridge/bridge-actions.js",
    ],
  },
  {
    id: "hill-book-bank",
    source: path.join(root, "sites", "hill-book-bank"),
    network: "hill_book_bank",
    origin: HILL_ORIGIN,
    rewriteFiles: [
      "index.html",
      "agent-manifest.json",
      "hill_book_bank.hocon",
      "js/hill-board.js",
      "js/hill-page.js",
      "bridge/bridge-actions.js",
    ],
  },
  {
    id: "river-exchange",
    source: path.join(root, "sites", "river-exchange"),
    network: "river_exchange",
    origin: RIVER_ORIGIN,
    rewriteFiles: [
      "index.html",
      "agent-manifest.json",
      "river_exchange.hocon",
      "js/river-board.js",
      "js/river-page.js",
      "bridge/bridge-actions.js",
    ],
  },
];

function publicAgentFiles(network) {
  return [
    "/agent-manifest.json",
    `/${network}.network.json`,
    "/links.json",
    "/agent-mcp.json",
    "/.well-known/nsdeploy.json",
    "/.well-known/nsdeploy-agent.json",
  ];
}

function makeNetlifyHeaders(network) {
  const workerCsp = "default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'";
  return (
    publicAgentFiles(network)
      .map((p) => `${p}\n  Access-Control-Allow-Origin: *\n`)
      .join("") +
    `/runtime/sandbox-worker.js\n  Content-Security-Policy: ${workerCsp}\n`
  );
}

function makeHtaccess(network) {
  const escaped = network.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return `<IfModule mod_headers.c>
  <FilesMatch "^(agent-manifest\\.json|${escaped}\\.network\\.json|links\\.json|agent-mcp\\.json|nsdeploy\\.json|nsdeploy-agent\\.json)$">
    Header always set Access-Control-Allow-Origin "*"
  </FilesMatch>
  <Files "sandbox-worker.js">
    Header always set Content-Security-Policy "default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'"
  </Files>
</IfModule>
`;
}

function makeVercelJson(network) {
  const headers = publicAgentFiles(network).map((source) => ({
    source,
    headers: [{ key: "Access-Control-Allow-Origin", value: "*" }],
  }));
  headers.push({
    source: "/runtime/sandbox-worker.js",
    headers: [
      {
        key: "Content-Security-Policy",
        value: "default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'",
      },
    ],
  });
  return `${JSON.stringify({ headers }, null, 2)}\n`;
}

function makeNetlifyToml(network) {
  const blocks = publicAgentFiles(network).map(
    (p) => `[[headers]]\n  for = "${p}"\n  [headers.values]\n    Access-Control-Allow-Origin = "*"\n`,
  );
  blocks.push(
    `[[headers]]\n  for = "/runtime/sandbox-worker.js"\n  [headers.values]\n    Content-Security-Policy = "default-src 'none'; script-src blob:; connect-src 'none'; worker-src 'none'"\n`,
  );
  return blocks.join("\n");
}

const destArg = process.argv[2] || "deploy-out";
const outputRoot = path.resolve(root, destArg);
await rm(outputRoot, { recursive: true, force: true });
await mkdir(outputRoot, { recursive: true });

for (const site of sites) {
  const target = path.join(outputRoot, site.id);
  await cp(site.source, target, {
    recursive: true,
    filter: (src) => !src.includes(`${path.sep}tests`),
  });

  for (const rel of site.rewriteFiles) {
    const filePath = path.join(target, rel);
    let content = await readFile(filePath, "utf8");
    for (const pair of originMap) {
      content = content.replaceAll(pair.local, pair.prod);
    }
    await writeFile(filePath, content);
  }

  if (site.id === "town-shelf" && PRODUCTION_RELAY_BASE_URL) {
    const manifestPath = path.join(target, "agent-manifest.json");
    const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
    manifest.llm_router = {
      base_url: PRODUCTION_RELAY_BASE_URL,
      publisher_funded: true,
      mock: false,
      byok_router: "https://api.otari.ai/api/v1",
    };
    await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  }

  const hoconPath = path.join(target, `${site.network}.hocon`);
  const manifestPath = path.join(target, "agent-manifest.json");
  execFileSync(process.execPath, [builder, hoconPath, "--manifest", manifestPath], {
    stdio: "inherit",
    cwd: root,
  });
  execFileSync(process.execPath, [builder, hoconPath, "--manifest", manifestPath, "--check"], {
    stdio: "inherit",
    cwd: root,
  });

  await writeFile(path.join(target, "_headers"), makeNetlifyHeaders(site.network));
  await writeFile(path.join(target, ".htaccess"), makeHtaccess(site.network));
  await writeFile(path.join(target, "vercel.json"), makeVercelJson(site.network));
  await writeFile(path.join(target, "netlify.toml"), makeNetlifyToml(site.network));
}

console.log(`\nProduction three-origin static bundles written to: ${outputRoot}`);
console.log(`  - town-shelf      -> ${TOWN_ORIGIN}`);
console.log(`  - hill-book-bank  -> ${HILL_ORIGIN}`);
console.log(`  - river-exchange  -> ${RIVER_ORIGIN}`);
