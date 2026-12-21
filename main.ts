// Funniest One-Line Excuse for Hitting Snooze — make.fun entry.
// Pure Node: writes the line to entry.txt in MAKEFUN_OUTPUT_DIR and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I didn't oversleep — I was just giving my dream a five-minute extension because the plot was finally getting good.";

function emit(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), `${text}\n`, "utf8");
  process.stdout.write(`${text}\n`);
}

emit(line);
