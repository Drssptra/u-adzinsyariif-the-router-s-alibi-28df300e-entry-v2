import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I heard 'just one quick question' and dropped the call — quick questions take forty minutes, and one of us had to leave first.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line);
chmodSync(outPath, 0o644);
process.stdout.write(line + "\n");
