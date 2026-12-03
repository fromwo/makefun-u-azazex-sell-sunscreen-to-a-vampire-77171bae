// Sell Sunscreen to a Vampire — make.fun one-liner entry.
//
// Final line (144 characters):
//   Vampire, you've dodged stakes for 400 years — don't let a sunny Saturday
//   at your kid's soccer game be what finally gets you. Buy this sunscreen.
//
// Writing process (5 candidates, distinct angles, no standard tropes):
//   1. Longevity: "Vampire, you've survived centuries of stakes and silver —
//      don't let a Tuesday in July be the thing that finally gets you. Buy the sunscreen."
//   2. Weakness-as-permission: "Vampire, this sunscreen is the only thing that
//      turns your one fatal weakness into a lunch break in the sun."
//   3. Sunrise-watching: "Vampire, you've waited 400 years for a sunrise you could
//      actually watch — this sunscreen is your front-row ticket."
//   4. Soccer dad: "Vampire dad, sunscreen is how you make your kid's Saturday soccer
//      game without bursting into flames in front of the other parents."
//   5. Reclaiming noon: "Vampire, stop planning your whole life around sunset —
//      one bottle of sunscreen and noon is yours again."
//
// Revision round 1: merged the two strongest twists (1 and 4) — kept the
//   longevity hook, dropped "silver" (near-cliche), and replaced the generic
//   "Tuesday in July" with the specific "sunny Saturday at your kid's soccer
//   game": a concrete reason to buy and a funnier picture than a calendar date.
// Revision round 2: tightened "survived centuries of" to "dodged ... for
//   400 years" and ended on the explicit imperative "Buy this sunscreen", so
//   the line sells rather than only amusing; both "vampire" and "sunscreen"
//   stay unmistakable, and every word earns its place.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Vampire, you've dodged stakes for 400 years — don't let a sunny Saturday at your kid's soccer game be what finally gets you. Buy this sunscreen.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

// Gate self-check: 1–199 characters of non-blank UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry must be 1-199 non-blank characters, got ${ENTRY.length}`,
  );
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
