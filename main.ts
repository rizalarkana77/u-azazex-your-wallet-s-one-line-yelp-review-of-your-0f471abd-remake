// Your Wallet's One-Line Yelp Review of Your Spending (remake).
// The wallet held the rent money for nine whole minutes. Then came
// the drone, the free trials, and one quick dip in crypto. One star.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★☆☆☆☆ I held his rent for nine whole minutes before he swapped " +
  "it for a drone, three free trials, and 'one quick dip' in crypto. " +
  "Would not be carried again.";

const length = [...review].length;
if (length < 1 || length > 199) {
  throw new Error(`gate: entry.txt must be 1-199 characters, got ${length}`);
}
if (review !== review.trim() || review.includes("\n")) {
  throw new Error("review must be one trimmed line");
}
for (const required of [
  "★☆☆☆☆",
  "nine whole minutes",
  "drone",
  "free trials",
  "one quick dip",
]) {
  if (!review.includes(required)) {
    throw new Error(`review must keep its wallet specifics: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
