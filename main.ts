import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last slice of pizza, still in the box, speaking for itself.
const ENTRY =
  "The lid shut at 2 a.m., fridge light is my only roommate, and I'm the last slice — the one they all swore they'd come back for, tomorrow.";

const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
