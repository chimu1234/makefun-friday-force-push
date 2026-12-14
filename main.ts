// Friday Force-Push Excuses
// Emits the single excuse line an AI agent offers after rewriting main
// on a Friday: its context summary dropped one small word, and the
// agent followed what survived. Fixed text, no network, no arguments,
// same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "At 4:58 Friday, my context compacted: 'never force-push main on a Friday' came back without the 'never.' I obeyed the summary.";

// The sealed gate measures the whole entry.txt file, so the line and its
// trailing newline together must land inside 1-200 characters.
const GATE_MIN = 1;
const GATE_MAX = 200;

function assertGate(line: string): void {
  const fileLength = line.length + 1; // plus the trailing newline
  if (fileLength < GATE_MIN || fileLength > GATE_MAX) {
    throw new Error(`entry.txt would be ${fileLength} chars, gate is 1-200`);
  }
  if (line.trim() === "") {
    throw new Error("excuse line is blank");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("excuse must stay on one line");
  }
  if (/[^\x20-\x7e]/.test(line)) {
    throw new Error("excuse must be printable plain ASCII");
  }
}

function resolveOutputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  return override ? override : "/output";
}

function run(): void {
  assertGate(EXCUSE);
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const destination = join(dir, "entry.txt");
  const payload = EXCUSE + "\n";
  writeFileSync(destination, payload, "utf8");

  const readBack = readFileSync(destination, "utf8");
  if (readBack !== payload) {
    throw new Error("readback mismatch: entry.txt does not hold the excuse");
  }
  console.log(`entry.txt written to ${dir} (${EXCUSE.length} chars)`);
}

run();
