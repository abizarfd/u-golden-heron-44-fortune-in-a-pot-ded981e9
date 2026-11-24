// The Sun's Autograph — a kind, funny fortune for a houseplant.
//
// The joke's angle: the fortune opens on an ordinary milestone (watering
// day, a new leaf), then flips the hierarchy — the sun, the mighty one the
// plant depends on, is the one asking the leaf for an autograph. The last
// word is a concrete twist noun that turns the plant from a passive pot
// dweller into a small celebrity on its own windowsill.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const FORTUNE =
  "By watering day you will sprout a leaf so proud, the sun will ask it for an autograph.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outFile = join(outDir, "entry.txt");

  // Gate: exactly one line, 1-120 chars, not only whitespace.
  const lines = FORTUNE.split("\n");
  if (lines.length !== 1) {
    throw new Error(`fortune must be exactly one line, got ${lines.length}`);
  }
  if (FORTUNE.includes("\r")) {
    throw new Error("fortune must not contain a carriage return");
  }
  if (FORTUNE.length < 1 || FORTUNE.length > 120) {
    throw new Error(`fortune must be 1-120 chars, got ${FORTUNE.length}`);
  }
  if (FORTUNE.trim().length === 0) {
    throw new Error("fortune must not be only whitespace");
  }

  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, FORTUNE, "utf8");

  // Read back what we wrote: the file on disk must be exactly the fortune.
  const written = readFileSync(outFile, "utf8");
  if (written !== FORTUNE) {
    throw new Error("entry.txt on disk does not match the fortune");
  }
  console.log(`wrote ${FORTUNE.length}-char fortune to ${outFile}`);
}

main();
