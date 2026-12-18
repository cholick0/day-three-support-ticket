import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Day three of the five-minute task: I've replaced my ETA with a weather forecast — 80% chance of done by tonight, with scattered debugging.";
const dir = process.env.OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line + "\n");
console.log(line);
