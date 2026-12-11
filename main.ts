// Entry for the make.fun bounty "Funniest One-Line Excuse for Being Late".
// Writes the excuse line to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late - my alarm clock and I are in a complicated " +
  "relationship, and this morning it chose silence.";

function main(): void {
  // `||` rather than `??` so an empty MAKEFUN_OUTPUT_DIR also falls back.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
}

main();
