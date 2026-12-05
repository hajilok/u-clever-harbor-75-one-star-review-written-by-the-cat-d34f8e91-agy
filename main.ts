import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = process.argv[2] ?? join(OUTPUT_DIR, "entry.txt");

// Champion review selected after two-round blind two-order pairwise judging (Gen-2 winner G2-5, 108 ASCII bytes).
const REVIEW =
  "1 star. His new standing desk abolished my lap mid-purr. I chewed the lift cord in protest; now it stays up.";

function writeEntry(targetPath: string, text: string): void {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 130) {
    throw new Error(`Entry length ${trimmed.length} outside 1..130 gate.`);
  }
  mkdirSync(dirname(targetPath), { recursive: true });
  writeFileSync(targetPath, trimmed, "utf8");
}

writeEntry(OUTPUT_PATH, REVIEW);
