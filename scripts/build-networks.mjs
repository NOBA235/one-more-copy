import { execFileSync } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const builder = path.join(root, "skills", "agentify-website", "scripts", "build_network.mjs");
const checkFlag = process.argv.includes("--check") ? ["--check"] : [];

const sites = [
  { dir: "sites/hill-book-bank", hocon: "hill_book_bank.hocon" },
  { dir: "sites/river-exchange", hocon: "river_exchange.hocon" },
  { dir: "sites/town-shelf", hocon: "town_shelf.hocon" },
];

for (const site of sites) {
  const hoconPath = path.join(root, site.dir, site.hocon);
  const manifestPath = path.join(root, site.dir, "agent-manifest.json");
  console.log(`\n=== ${site.dir} (${checkFlag.length ? "check" : "build"}) ===`);
  execFileSync(process.execPath, [builder, hoconPath, "--manifest", manifestPath, ...checkFlag], {
    stdio: "inherit",
    cwd: root,
  });
}
