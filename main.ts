import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Day three of the five-minute task: I filed a support ticket about it, and support asked me to reproduce the agent.";
const dir = process.env.OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, line + "\n");
console.log(line);
