import { writeFileSync, mkdirSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The health check passed because it only ever asked the load balancer, and the load balancer only ever asked the health check. I consider this a closed loop, not a bug.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const __content = EXCUSE;
if (typeof __content !== "string" || __content.trim().length === 0) {
  throw new Error("entry is empty");
}
if (__content.length > 180) {
  throw new Error("entry exceeds 180 characters");
}
writeFileSync(join(outDir, "entry.txt"), __content, "utf8");
chmodSync(join(outDir, "entry.txt"), 0o644);
const __written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (__written !== __content) {
  throw new Error("verification failed: written bytes differ from entry");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${__content.length} chars)`);
