// One Line, No Mercy: Roast Your Codebase — make.fun bounty
// u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2
// Writes one original roast of a messy codebase (1-180 chars, single
// sentence) to /output/entry.txt.
//
// The line: a 4,000-line main.py, 12 imported-but-never-called libraries,
// and one comment — "do not touch" — left by a dev who quit in 2021.
// Concrete numbers (4,000 / 12 / 2021), one visual artifact (the comment),
// a human premise any judge gets instantly: the file everyone is afraid
// to open. No stock meme phrases, no recycled gags.
//
// Deadpan candidate drafted alongside (35 chars, kept out of the entry):
// "Fourteen utils files, zero of them useful."
//
// Deterministic: the same run always writes the same line.
// No network, no secrets, no input files — the line is authored here.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Our main.py is 4,000 lines long, imports 12 libraries it never calls, and its only comment — 'do not touch' — was written by a dev who quit in 2021.";

const MAX_CHARS = 180;

const length = [...LINE].length; // code-point count, as the gate counts characters
if (length < 1 || length > MAX_CHARS) {
  throw new Error(
    `entry line is ${length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\t\r\n\x00-\x1f]/.test(LINE)) {
  throw new Error("entry must contain no tabs or control characters");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim() !== LINE) {
  throw new Error("entry must not start or end with whitespace");
}
if (!/[.!?]$/.test(LINE)) {
  throw new Error("entry must be one complete sentence");
}
if ((LINE.match(/[.!?](?=\s+[A-Z]|$)/g) ?? []).length !== 1) {
  throw new Error("entry must be a single sentence, no second sentence");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8"); // no trailing newline: file is exactly the line
console.log(`wrote ${length} chars to ${outPath}`);
