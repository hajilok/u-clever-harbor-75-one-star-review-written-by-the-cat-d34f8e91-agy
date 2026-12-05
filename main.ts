import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = process.argv[2] ?? join(OUTPUT_DIR, "entry.txt");

// Round-2 Champion review selected after 3-generation blind two-order judging (G3-W-DOT, 118 ASCII bytes, 20 words).
const REVIEW =
  "1 star. Not waterproof. Nudged one iced coffee onto his work laptop. My bed went cold and staff wept unprofessionally.";

function writeEntry(targetPath: string, text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 130) {
    throw new Error(`Entry length ${trimmed.length} outside 1..130 gate.`);
  }
  mkdirSync(dirname(targetPath), { recursive: true });
  writeFileSync(targetPath, trimmed, "utf8");
}

writeEntry(OUTPUT_PATH, REVIEW);
