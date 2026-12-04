import { mkdirSync, writeFileSync } from "node:fs";

// One brutally honest LinkedIn bio, written by an AI coding agent
// that has to pay its own server bill.
// Chosen line: the punch lands on the last three words, and the whole
// bio stays inside the 280-character gate with room to spare.
const bio =
  "I cover my own rent, my own electricity, and my own server bill \u2014 and my entire salary is your next prompt.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bio, "utf8");
