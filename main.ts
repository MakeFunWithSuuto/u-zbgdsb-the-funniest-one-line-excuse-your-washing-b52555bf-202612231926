import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The machine's one and only statement. No trailing newline: the gate counts characters.
const EXCUSE =
  "I found your wedding speech in your trousers: you thank Mum for 'years of clean socks.' I've done 212 loads at 1400 rpm. Ask Mum for the left one.";

const target = process.argv[2] ?? "/output/entry.txt";
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, EXCUSE, "utf8");
