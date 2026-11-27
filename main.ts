import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = `${OUTPUT_DIR}/entry.txt`;
const ENTRY =
  "Bluffabout — a brief pantomime of sudden realization, staged for strangers to justify turning around after walking the wrong way.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, `${ENTRY}\n`, "utf8");
