// The alarm clock speaks for itself.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I did ring at seven — you slapped snooze nine times, so I assumed we were in a long-distance relationship and stopped calling.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
