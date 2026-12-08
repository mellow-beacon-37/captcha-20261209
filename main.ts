// Funniest CAPTCHA One-Liner — u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
// Writes one line, spoken in the CAPTCHA's own voice, to $MAKEFUN_OUTPUT_DIR/entry.txt
// and prints it to stdout. Deterministic: same output on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Thank you so much for clicking 'I'm not a robot.' How brave. Now select every traffic light — slowly — while I decide whether you get to exist today.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
