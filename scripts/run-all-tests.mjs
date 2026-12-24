// Runs the complete One More Copy automated test suite with one command (`npm test`).
import { execFileSync } from "node:child_process";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");

const steps = [
  { label: "1. relay-core exact solver & schema unit tests (15 tests)", args: ["--test", "packages/relay-core/tests/*.test.mjs"] },
  { label: "2. Official build_network.mjs --check across all 3 sites", args: ["scripts/build-networks.mjs", "--check"] },
  { label: "3. Hill Book Bank, River Exchange & Town Shelf Node action tests", args: ["--test", "sites/hill-book-bank/tests/*.test.mjs", "sites/river-exchange/tests/*.test.mjs", "sites/town-shelf/tests/*.test.mjs"] },
  { label: "4. Same-origin inference relay security & rate-limit tests", args: ["--test", "relay/tests/*.test.mjs"] },
  { label: "5. Real three-origin Chrome E2E verification", args: ["--test", "e2e/browser-three-origin.test.mjs"] },
];

for (const step of steps) {
  console.log(`\n=== ${step.label} ===`);
  execFileSync(process.execPath, step.args, { cwd: ROOT, stdio: "inherit" });
}

console.log("\nALL ONE MORE COPY AUTOMATED TESTS PASSED.");
