// One-line Yelp review, written by the wallet itself.
//
// The premise: nobody has a closer seat to a person's spending than
// the wallet that gets emptied by it. So the wallet finally leaves
// the review it has been rehearsing for years — one star, because
// Yelp does not allow zero, and because the rent money survived
// exactly nine minutes before it became a drone, three free trials
// that will absolutely renew, and one quick dip in crypto.
//
// Output contract: $MAKEFUN_OUTPUT_DIR/entry.txt, UTF-8, a single
// English line of 1-199 characters. No network, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review is assembled from beats so each joke lands in order:
// the star rating, the nine-minute rent, the shopping list of
// regrets, and the closing refusal to be carried again.
const beats: string[] = [
  "★☆☆☆☆ I held his rent for nine whole minutes",
  "before he swapped it for a drone, three free trials,",
  "and 'one quick dip' in crypto.",
  "Would not be carried again.",
];

const review: string = beats.join(" ");

// Gate checks, mirroring the competition rules exactly. Failing
// loudly here is better than shipping an invalid entry quietly.
function assertGate(text: string): void {
  const characters = [...text].length;
  if (characters < 1 || characters > 199) {
    throw new Error(`entry must be 1-199 characters, got ${characters}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing space");
  }
  if (!text.startsWith("★☆☆☆☆")) {
    throw new Error("entry must open with the one-star rating");
  }
}

// The specifics are the joke, so guard them against careless edits:
// nine minutes, a drone, free trials, and the famous quick dip.
for (const specific of ["nine whole minutes", "drone", "free trials", "quick dip"]) {
  if (!review.includes(specific)) {
    throw new Error(`review lost a wallet specific: ${specific}`);
  }
}

assertGate(review);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), review + "\n", "utf8");
console.log(`entry.txt written: ${[...review].length} characters, one line`);
