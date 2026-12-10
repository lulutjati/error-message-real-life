// Funniest Error Message for Real Life Wins — make.fun entry.
// Writes one single-sentence error message to entry.txt in the output dir.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Error 429 Too Many Requests: fifth fridge check in one hour rejected — inventory unchanged, no new food has spawned.";

// Gate guard: one sentence, at most 25 words, 1-180 characters, single line.
const words = line.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${line.length}`);
}
if (words > 25) {
  throw new Error(`entry must be at most 25 words, got ${words}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote entry.txt (${line.length} chars)`);
