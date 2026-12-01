// The Funniest Deadline Excuse — make.fun bounty
// u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
//
// Writes exactly one line — the funniest excuse a human gives for
// missing a deadline — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic, no trailing newline, 1–120 characters (ASCII).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My cat sat on the keyboard and emailed my boss the draft titled FINAL_final_REAL_final_v9.docx";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
