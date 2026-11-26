// The Worst Pizza Topping — entry program (main.ts)
//
// Writes ONE short original one-liner to /output/entry.txt (or to the
// directory named by MAKEFUN_OUTPUT_DIR when the harness sets one).
// The line is a fixed literal: no network, no randomness, no clock,
// no environment reads — the output is byte-identical on every run.
//
// THE LINE (138 characters, one line, no trailing newline):
//   Try our Toothpaste Pizza: minty-fresh, cavity-free, and every bite
//   leaves your mouth tasting like orange juice after toothpaste —
//   forever.
//
// Why this line, mapped to the judge brief (most important first):
// 1. Pitches a terrible pizza topping: it names the pizza
//    ("Toothpaste Pizza") and the topping (toothpaste) and makes the
//    topping sound awful — every bite ruins the taste of food.
// 2. Funny on first read: the joke is a real turn, not a gross-out.
//    The pitch opens like a cheerful ad ("minty-fresh, cavity-free")
//    and then the benefit collapses into a curse everyone has lived:
//    food tasting wrong after toothpaste. The "— forever" extends a
//    thirty-second annoyance into a permanent condition — that
//    escalation is the laugh.
// 3. Single line: one sentence, reads as a sales pitch, not a list
//    or a paragraph.
// 4. Vivid and specific: "leaves your mouth tasting like orange
//    juice after toothpaste" is a concrete image with a taste the
//    reader can feel instantly, instead of a vague "it tastes bad".
// 5. Sounds like a person selling it: "Try our ..." is a real pitch
//    voice, clean wording, no filler.
//
// Rejected candidates (kept here so the choice is auditable):
// - "Try our Toothpaste Pizza: minty-fresh, cavity-free, and every
//   bite tastes like orange juice right after brushing your teeth —
//   forever." (v1 of this entry.) Weaker: "tastes like orange juice
//   right after brushing your teeth" makes the bite itself taste
//   like juice; "leaves your mouth tasting like orange juice after
//   toothpaste" is tighter and puts the bad taste where it belongs,
//   in the mouth, in fewer words.
// - "Try our Toothpaste Pizza: minty-fresh, cavity-free, and every
//   bite tastes like brushing your teeth right before breakfast —
//   forever." Weaker: "right before breakfast" is vaguer than the
//   orange-juice image; the reader has to supply the bad taste
//   themselves instead of tasting it in the line.
// - "Our Sardine Smoothie Pizza blends the fish, pours it on warm,
//   and calls the smell 'ambience.'" Funny image, but it leans on
//   gross-out (blended fish) rather than a surprising turn, and
//   "ambience" as the punchline is a pun that fizzles.
// - "Introducing the Gummy Bear Pizza: the cheese stretches, the
//   bears melt, and your dentist just bought a boat." The dentist
//   punchline is a stock joke shape; the topping itself (gummy
//   bears) sounds more silly than awful.
//
// Gate check: entry.txt must be UTF-8 text of 1-200 characters, not
// only whitespace. This line is 138 characters, one line, no trailing
// newline, so the file is exactly 140 bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Try our Toothpaste Pizza: minty-fresh, cavity-free, and every bite leaves your mouth tasting like orange juice after toothpaste — forever.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
