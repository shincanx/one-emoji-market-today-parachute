// One Emoji for the Market Today — entry 2 (replacement pick)
//
// The market today, 5-6 Dec 2026: Bitcoin free-fell from above $54,000
// straight through $50,000 to about $41,700 in a single day, with
// $3.5-3.9B of leveraged longs liquidated and the Fear & Greed Index
// pinned at 8 (extreme fear), while the Nasdaq slid 2.4% and Nvidia
// dropped 8%. The whole market jumped out of the plane at once —
// and now everyone is watching the sky, waiting to see whether
// the parachute opens or this is just a freefall.
//
// One emoji, no words: the parachute.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "🪂";

// The gate wants UTF-8 text of 1-280 chars, not only whitespace, and the
// judge wants exactly one emoji and nothing else — so refuse to write
// anything that is not a single non-whitespace glyph.
if ([...EMOJI].length !== 1 || !EMOJI.trim()) {
  throw new Error("entry must be exactly one emoji");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");
console.log(`wrote ${EMOJI} to ${join(outDir, "entry.txt")}`);
