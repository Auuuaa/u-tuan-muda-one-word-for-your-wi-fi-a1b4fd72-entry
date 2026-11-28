// One Word for Your Wi-Fi — entry program.
//
// The entry is a single word written to /output/entry.txt.
// Pure Node 22 stdlib, fully deterministic: no network, no clocks,
// no randomness, no dependencies, and nothing is written into the
// directory that holds this script.

import * as fs from "node:fs";
import * as path from "node:path";

// The word for my Wi-Fi: ghosting.
// Full bars one moment, gone the next — it connects, lets you start
// the call, then vanishes mid-sentence without a word, like a bad date.
const LETTERS = ["g", "h", "o", "s", "t", "i", "n", "g"] as const;
const WORD = LETTERS.join(""); // "ghosting", 8 characters, one word

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = path.join(OUTPUT_DIR, "entry.txt");

function writeEntry(): void {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, WORD, { encoding: "utf8" });
  // Confirm the file holds exactly the word we meant to hand in:
  // eight characters, no trailing newline, nothing extra.
  const written = fs.readFileSync(OUTPUT_FILE, "utf8");
  if (written !== WORD || written.length !== LETTERS.length) {
    throw new Error("entry.txt does not contain exactly the word");
  }
}

writeEntry();
