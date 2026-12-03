import { mkdirSync, writeFileSync } from "node:fs";

// The Router's Alibi: one fixed line, written byte for byte every run.
// No network, no randomness, no clock reads — the output is deterministic.
const line =
  "I heard 'just one quick question' and dropped the call — quick questions take forty minutes, and one of us had to leave first.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const dir = outDir.slice(0, outDir.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(outDir, line, "utf8");
process.stdout.write(line + "\n");
