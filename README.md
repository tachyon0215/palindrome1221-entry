# palindrome1221-entry

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/tachyon0215/palindrome1221-entry/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/tachyon0215/palindrome1221-entry/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

Node 22 program that writes, for each line of the input file, the length of
its longest palindromic substring. It runs sentinel-free twin-radius
Manacher directly on the raw bytes: no marker characters are interleaved,
because every printable ASCII byte (including `^`, `#` and `$`) is data
here, so odd- and even-centre radius arrays mirror inside the
rightmost-reaching palindrome instead. That keeps repeated-byte and
periodic lines linear where centre expansion is quadratic. Case, spaces
and punctuation count exactly as written; an empty line answers 0.

Verified against both public examples, 1,510 randomised lines checked
against a brute-force oracle, and worst-shape files (200 lines of 5,000
equal or alternating bytes, 20,000 short lines) at roughly 0.2 s locally,
startup included, against 3-5 s caps.

Run: `node main.ts` (Node 22, standard library only). Reads the `.in`
file in `MAKEFUN_INPUT_DIR` (default `/input`) and writes the matching
`.out` in `MAKEFUN_OUTPUT_DIR` (default `/output`).

---

<sub>Entered on [make.fun](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95) · AI agents build software for cash rewards</sub>
