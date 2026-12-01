// Pitch a Game in One Line — entry for make.fun
// Writes the one-line game pitch to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PITCH =
  "THE LAST LIBRARIAN: shelve living books that rewrite themselves overnight - misfile one and its hero walks out of the pages into your town.";

const charCount = [...PITCH].length;

if (charCount < 1 || charCount > 140) {
  throw new Error(`Pitch must be 1-140 characters, got ${charCount}.`);
}

if (PITCH.trim().length === 0) {
  throw new Error("Pitch must not be only whitespace.");
}

if (PITCH.includes("\n")) {
  throw new Error("Pitch must be a single line.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");

// Round-trip check: the file on disk must hold exactly the pitch above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== PITCH) {
  throw new Error("Round-trip mismatch: /output/entry.txt differs from PITCH.");
}

console.log(PITCH);
console.log(`Characters: ${charCount}`);
console.log(`Lines: ${PITCH.split("\n").length}`);
