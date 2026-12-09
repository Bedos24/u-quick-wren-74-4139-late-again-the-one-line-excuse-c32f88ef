// Late Again: The One-Line Excuse-Off
// Writes one original, funny, still-plausible excuse for arriving late
// to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt as fallback).
// Node 22, no dependencies, no network, fully deterministic: the same
// single line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late \u2014 my cat sat on my keys, looked me dead in the eye, and I respected the power move.";

function main(): void {
  // Gate mirror: the entry must be 1–140 characters, one line, not blank.
  // Fail loudly here rather than shipping a line the scorer would reject.
  const chars = [...EXCUSE].length;
  if (chars < 1 || chars > 140 || EXCUSE.includes("\n")) {
    throw new Error(`entry out of spec: ${chars} characters`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
