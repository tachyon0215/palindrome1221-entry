// Longest palindromic substring length, one answer per input line.
//
// Technique: sentinel-free twin-radius Manacher over the raw file bytes.
// The classic textbook form interleaves the string with marker characters
// (often ^, # and $), but here every printable ASCII byte -- markers
// included -- is ordinary data, so no byte is safe to reserve. Instead two
// radius arrays run directly on the bytes: odd[i] counts the palindromes
// centred on byte i, even[i] counts those centred between i-1 and i.
// Mirroring inside the rightmost-reaching palindrome found so far keeps
// the total expansion work linear, which matters on the repeated-byte and
// periodic lines where centre expansion is quadratic. Case, spaces and
// punctuation are compared exactly as written; an empty line answers 0.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Radius buffers, grown once to the longest line seen and then reused for
// every line, so 20,000 short lines allocate nothing per line.
let odd = new Int32Array(1024);
let even = new Int32Array(1024);

function longestPalindrome(buf: Buffer, start: number, end: number): number {
  const n = end - start;
  if (n <= 1) return n;
  if (n > odd.length) {
    odd = new Int32Array(n);
    even = new Int32Array(n);
  }

  let best = 1;

  // Odd lengths: odd[i] = radius count, palindrome length 2*odd[i] - 1.
  let left = 0;
  let right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(odd[left + right - i], right - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      buf[start + i - k] === buf[start + i + k]
    ) {
      k++;
    }
    odd[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > right) {
      left = i - k + 1;
      right = i + k - 1;
    }
  }

  if (best === n) return best; // whole line is the palindrome

  // Even lengths: even[i] = radius, palindrome length 2*even[i].
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    // The radius cannot exceed the distance to the nearer edge; capping
    // expansion at that ceiling replaces two bounds checks per step.
    const ceiling = Math.min(i, n - i);
    let k = i > right ? 0 : Math.min(even[left + right - i + 1], right - i + 1);
    while (k < ceiling && buf[start + i - k - 1] === buf[start + i + k]) {
      k++;
    }
    even[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > right) {
      left = i - k;
      right = i + k - 1;
    }
  }

  return best;
}

const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
if (!inputName) throw new Error("no .in file in input directory");
const data = readFileSync(join(inputDir, inputName));

const answers: string[] = [];
let lineStart = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === 10) {
    // LF ends a line; the piece after the final LF is not a line.
    answers.push(String(longestPalindrome(data, lineStart, i)));
    lineStart = i + 1;
  }
}
if (lineStart < data.length) {
  answers.push(String(longestPalindrome(data, lineStart, data.length)));
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, inputName.replace(/\.in$/, ".out")),
  answers.length ? answers.join("\n") + "\n" : "",
);
