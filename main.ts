// The Router's Alibi — writes one funny line to /output/entry.txt.
// Node 22, stdlib only. No network, no clock, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry - I saw your boss's name on the call and panicked. I have anxiety too, you know.";

// Fail loudly if the line ever breaks the gate (UTF-8, 1-140 chars).
if ([...LINE].length < 1 || [...LINE].length > 140) {
  throw new Error(`entry line must be 1-140 chars, got ${[...LINE].length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
