import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Written with no trailing newline so the 160-character gate counts only the line.
const EXCUSE =
  "The Roomba got googly eyes and a name, Kevin; after 1,900 loads you still call me 'the washer.' So at 7:58 I ate your left interview sock. Let Kevin find it.";

const target = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, EXCUSE, "utf8");
