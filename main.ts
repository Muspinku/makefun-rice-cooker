// What Your Rice Cooker Has Been Waiting to Say
// make.fun bounty: u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143
// The program writes one line — the rice cooker's voice — to /output/entry.txt.
// Gate: UTF-8 text, 1 to 140 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

// v3 (final): strongest laugh. Dry machine voice, one small specific detail
// a cooker really would notice (left on warm overnight), and the turn is
// saved for the last four words — "unionising with the kettle" ambushes
// instead of announcing the joke. 136 chars, one line, no padding.
const LINE =
  "I've steamed ten thousand bowls for you and never complained — but leave me on warm overnight again, and I'm unionising with the kettle.";

mkdirSync("/output", { recursive: true });
// Fail loudly rather than submit an invalid entry: the gate is 1–140 chars.
if (LINE.length < 1 || LINE.length > 140 || !LINE.trim()) {
  throw new Error(`entry is ${LINE.length} chars; gate requires 1–140`);
}
writeFileSync("/output/entry.txt", LINE, "utf8");
