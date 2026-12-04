// The Worst Excuse for Replying k — make.fun entry
// Writes exactly one line to /output/entry.txt: the funniest excuse
// for answering a three-paragraph message with a single "k".
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I read all three paragraphs, I swear — but my keyboard charges by the letter, and your essay had already spent my whole alphabet budget down to one 'k'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
