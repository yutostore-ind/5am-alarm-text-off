// The 5 A.M. Alarm Clock Text-Off — Make.fun bounty entry.
// One line an alarm clock would text its owner at 5 A.M. The joke is
// appliance collusion: the alarm has already gossiped to the coffee
// maker, so the owner wakes up outnumbered by two smug machines
// who have formed an opinion about them before they are even vertical.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Good morning, it's 5 a.m.! I told your coffee maker you're awake, so now two of us are disappointed in you.";

// Gate: 1-140 characters of UTF-8, not only whitespace, one line.
const MAX_ENTRY_CHARS = 140;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must stay one line");
}
// The brief asks for one text message ending with a period, with no
// stray padding a half-asleep reader would have to look past.
if (!line.endsWith(".")) {
  throw new Error("entry line must end with a period");
}
if (line !== line.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
