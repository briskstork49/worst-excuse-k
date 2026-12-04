// The Worst Excuse for Replying k — make.fun entry
// Writes exactly one line to /output/entry.txt: the funniest excuse
// for answering a three-paragraph message with a single "k".
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I read all three paragraphs — but my keyboard charges by the letter, and after your essay, 'k' was the only reply I could still afford.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
