// One line, spoken by the suitcase once the trip is over.
import { mkdirSync, writeFileSync } from "node:fs";

const closingWeight = "23.4 kilos";
const daysByTheDoor = "nine days";

const verdict = "I'm not luggage anymore. I'm evidence.";

const line =
  `You sat on me to close me at ${closingWeight}, dragged me home on three wheels, ` +
  `then left me by the door for ${daysByTheDoor}. ${verdict}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`characters: ${[...line].length}`);
