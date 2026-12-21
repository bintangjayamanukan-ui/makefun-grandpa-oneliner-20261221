// Grandpa's Funniest One-Liner — entry program.
// Writes exactly one line of text to /output/entry.txt (the file the
// make.fun gate reads), creating the output directory first when it
// does not exist yet. When /output cannot be created (for example a
// local test run without permission at the filesystem root), the line
// is written to ./output/entry.txt instead so the program still runs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself: one text message, kept under the 200-character
// gate limit. Final revision: the graduation draft was warm but its
// laugh arrived slowly, so this version trades it for a tighter
// loop — a week of chirping, a battery finally changed, and the
// reward is hearing Grandma's reminder in perfect clarity. The
// repeated phrase is the punchline, so it stays word for word.
const line =
  "After a week of chirping, I finally changed the smoke alarm battery. Now I can clearly hear your grandma reminding me to change the smoke alarm battery.";

function writeEntry(): string {
  const candidates = ["/output", join(process.cwd(), "output")];
  let lastError: unknown = null;
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      const target = join(dir, "entry.txt");
      writeFileSync(target, line + "\n", "utf8");
      return target;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

const written = writeEntry();
console.log(`Wrote ${line.length} characters to ${written}`);
console.log(line);
