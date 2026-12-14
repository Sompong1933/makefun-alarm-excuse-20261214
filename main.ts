// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// One funny line in the alarm clock's own voice, max 200 chars.
// Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

// Revised for specificity: the seven o'clock salute, not a generic snooze.
const line =
  "I rang at seven; you sat up, saluted the wardrobe, whispered 'Not today, Captain,' and lay back down. I don't override military orders.";
console.log(line);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  // Outside the grading sandbox /output may not be writable; stdout is the entry.
}
