import { mkdirSync, writeFileSync } from "node:fs";

// One line, in the cat's own voice: the human's life choices, reviewed
// by the only manager who matters. Gate: 1-199 chars, single line.
const entry = "He works late, eats sad noodles, then wonders why I'm the only one with a plan. I'm the plan.";

if (entry.length < 1 || entry.length > 199) {
  throw new Error(`entry must be 1-199 chars, got ${entry.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
