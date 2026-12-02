// u-hamsyh-the-dinner-table-argument-line-7ea9b9b1: The Dinner Table Argument Line — make.fun entry (program/v1, Node 22).
// One sharp, funny sentence stating an unpopular food opinion that could spark an argument at any dinner table.
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "The guest who says 'I'm not hungry' then eats half your plate is the real criminal at this table.";

// Gate: the entry must be 1-180 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 180) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-180 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
