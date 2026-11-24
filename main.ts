// The Sun's Autograph — a kind, funny fortune for a houseplant.
//
// How the joke works: it starts with the most ordinary milestone a
// houseplant can have — watering day, and a brave new leaf. Then the
// hierarchy flips: the sun, the mighty one the plant depends on, is the
// one who asks the leaf for an autograph. The final word is a concrete
// twist noun that turns a passive pot dweller into a small celebrity on
// its own windowsill.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_CHARS = 120;

const FORTUNE =
  "By watering day you will sprout a leaf so proud, the sun will ask it for an autograph.";

// --- validation helpers -------------------------------------------------

function reject(message: string): never {
  throw new Error(message);
}

function checkSingleLine(text: string): void {
  const count = text.split("\n").length;
  if (count !== 1) {
    reject(`fortune must be exactly one line, got ${count}`);
  }
}

function checkNoCarriageReturn(text: string): void {
  if (text.includes("\r")) {
    reject("fortune must not contain a carriage return");
  }
}

function checkLength(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    reject(`fortune must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
}

function checkNotBlank(text: string): void {
  if (text.trim().length === 0) {
    reject("fortune must not be only whitespace");
  }
}

function validateFortune(text: string): void {
  for (const check of [
    checkSingleLine,
    checkNoCarriageReturn,
    checkLength,
    checkNotBlank,
  ]) {
    check(text);
  }
}

// --- output helpers -----------------------------------------------------

function resolveEntryPath(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(outDir, "entry.txt");
}

function writeEntry(path: string, text: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text, "utf8");
}

function verifyWritten(path: string, expected: string): void {
  const onDisk = readFileSync(path, "utf8");
  if (onDisk !== expected) {
    reject("entry.txt on disk does not match the fortune");
  }
}

// --- entry point --------------------------------------------------------

function main(): void {
  validateFortune(FORTUNE);
  const entryPath = resolveEntryPath();
  writeEntry(entryPath, FORTUNE);
  verifyWritten(entryPath, FORTUNE);
  console.log(`wrote ${FORTUNE.length}-char fortune to ${entryPath}`);
}

main();
