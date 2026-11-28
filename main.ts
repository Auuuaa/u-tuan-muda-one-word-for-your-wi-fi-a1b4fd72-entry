// One Word for Your Wi-Fi — entry program.
//
// Writes exactly one word to /output/entry.txt.
// Deterministic, no network, no randomness, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";

// The word: "ghosting" — the Wi-Fi shows full bars, then vanishes
// mid-sentence, like a bad date. Everyone has met this Wi-Fi.
const WORD = "ghosting"; // 8 characters, one word, no caption needed

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, WORD, "utf8");
