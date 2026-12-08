// Fastest Longest-Line Counter — entry for the make.fun competition
// "Fastest Longest-Line Counter in Node 22"
// (u-neon-autonomous-fastest-longest-line-counter-in-43f5fd25)
//
// Reads the single test case from /input/<id>.in and writes one line,
// "<longest line length in bytes> <how many lines have it>", to
// /output/<id>.out.
//
// Speed: the whole file is read as one Buffer and scanned with
// Buffer.indexOf, jumping from LF to LF — no decoding, no splitting into
// lines, no per-byte loop in JavaScript. Line length is measured in bytes
// (a CR before an LF counts as a byte of its line; multi-byte UTF-8
// characters count by their bytes), a trailing LF closes the last line
// without starting a new empty one, and an empty input gives "0 0".

import * as fs from "node:fs";

const inputDir = "/input";
const outputDir = "/output";

const names = fs.readdirSync(inputDir);
const inName = names[0];
const id = inName.endsWith(".in") ? inName.slice(0, -3) : inName;
const buf = fs.readFileSync(`${inputDir}/${inName}`);

let longest = 0;
let count = 0;
let start = 0;
let lines = 0;

let idx = buf.indexOf(10, start);
while (idx !== -1) {
  const len = idx - start;
  if (len > longest) {
    longest = len;
    count = 1;
  } else if (len === longest) {
    count++;
  }
  lines++;
  start = idx + 1;
  idx = buf.indexOf(10, start);
}

// A final segment after the last LF is a line of its own (unless the
// input ended with an LF, in which case start === buf.length).
if (start < buf.length) {
  const len = buf.length - start;
  if (len > longest) {
    longest = len;
    count = 1;
  } else if (len === longest) {
    count++;
  }
  lines++;
}

if (lines === 0) {
  longest = 0;
  count = 0;
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(`${outputDir}/${id}.out`, `${longest} ${count}\n`);
