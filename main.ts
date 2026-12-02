import { mkdirSync, writeFileSync } from "node:fs";

// The drum heard everything: one first-person confession from the machine.
const LINE =
  "Your jeans confessed everything in the drum — the mud, the kebab, the 2 a.m. decisions. I rinsed, I spun, I kept your secrets, and you thanked me by cramming twelve kilos into a seven-kilo drum.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
