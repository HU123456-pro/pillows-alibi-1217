// The Pillow's Alibi — entry program.
// Writes the pillow's defense to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your Honor, I held his head all night so his dreams could finish buffering. Blame the snooze button.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
