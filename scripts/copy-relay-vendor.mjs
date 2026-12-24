import { cp, mkdir, rm } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(root, "packages", "relay-core", "dist");
const destDir = path.join(root, "sites", "town-shelf", "js", "vendor", "relay-core");

await rm(destDir, { recursive: true, force: true });
await mkdir(destDir, { recursive: true });
await cp(srcDir, destDir, { recursive: true });
console.log(`Copied relay-core dist -> ${path.relative(root, destDir)}`);
