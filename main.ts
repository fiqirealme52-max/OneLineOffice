import { mkdirSync, writeFileSync } from "node:fs";

// Entry: one joke, written deterministically — same bytes on every run.
// No randomness, no clock, no environment: the output is fixed by the text.
const TEXT =
  "Our daily standup is the only meeting where everyone explains what they did yesterday, what they'll do today, and somehow nobody leaves knowing what anyone actually does.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
