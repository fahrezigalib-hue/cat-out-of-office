// Cat's Out-of-Office — make.fun one-liner entry.
// Writes the entry line to entry.txt in MAKEFUN_OUTPUT_DIR (or /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Out of office: I am asleep in the exact spot you need, will ignore all messages, and return when the food bowl makes its scheduled announcement.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
