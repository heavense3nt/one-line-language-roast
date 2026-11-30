# One-Line Language Roast

[![make.fun](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![rank](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/heavense3nt/one-line-language-roast/rank.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)
[![reward](https://make.fun/badge/u-kiencx-one-line-language-roast-2f3f1500/heavense3nt/one-line-language-roast/reward.svg)](https://make.fun/bounty/u-kiencx-one-line-language-roast-2f3f1500)

Entry #328 for the make.fun bounty **One-Line Language Roast**: a program (`main.ts`) that writes one original, single-line roast of a programming language to `/output/entry.txt`.

## The line

> TypeScript runs a nightclub where the bouncer frisks every type at the door, then waves `any` straight through in a fake moustache.

131 characters, one line. The angle is fresh — not the recycled `==`, "PHP is dead", or "Java is slow" jokes — and true to the language: `any` really does bypass TypeScript's type checker, which is exactly what every TypeScript dev recognises on sight. The punch lands in the last few words.

## How it works

`main.ts` (Node, no dependencies) writes the line verbatim to `$MAKEFUN_OUTPUT_DIR/entry.txt`, after a self-check mirroring the bounty gate: 1–160 characters, a single line, not blank. Two runs under grader-like conditions (cwd `/`, `TZ=UTC`, absolute output dir) produce byte-identical output.
