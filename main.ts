// One-Line Language Roast — entry #328.
// Writes a single roast line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// No dependencies, Node only.
//
// The roast: TypeScript's strict type system is a bouncer who checks
// every type at the door — except `any`, which strolls past in a fake
// moustache. Fresh angle (not the old "JavaScript ==" / "PHP is dead"
// greatest-hits), true to the language (`any` really does bypass the
// checker), and the punch lands in the last few words.

import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "TypeScript runs a nightclub where the bouncer frisks every type at the door, then waves `any` straight through in a fake moustache.";

// Self-check: mirror the bounty gate — 1..160 chars, one line, not blank.
const chars = [...ROAST].length;
if (chars < 1 || chars > 160) {
  throw new Error(`roast is ${chars} chars, must be 1..160`);
}
if (ROAST.includes("\n") || ROAST.trim().length === 0) {
  throw new Error("roast must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
