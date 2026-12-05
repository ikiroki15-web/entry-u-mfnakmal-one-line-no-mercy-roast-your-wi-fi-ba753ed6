// One Line, No Mercy: Roast Your Wi-Fi
// Writes a single roast line (1-180 chars) to /output/entry.txt.
// The line hits all three betrayals at once: the full-bars lie,
// the mid-sentence dropout, and the router that only works in the
// one corner of the flat where nobody can sit.

import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "My Wi-Fi flashes full bars like it's proud of itself, then ghosts me mid-sentence — the router only works in the one corner of the flat where the chair doesn't fit.";

const MAX_CHARS = 180;

function validateRoast(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS || line.trim().length === 0) {
    throw new Error(`roast must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("roast must be a single line");
  }
}

validateRoast(ROAST);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(`wrote ${ROAST.length} chars to /output/entry.txt`);
console.log(ROAST);
