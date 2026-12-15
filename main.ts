import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Morning! The toaster and I just voted you the least awake appliance in this house.";

// Fail loudly rather than submit an entry the gate would refuse.
if (line.length < 1 || line.length > 140 || !line.endsWith(".")) {
  throw new Error(`entry violates gate: ${line.length} chars`);
}

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR?.trim() ||
  process.env.OUTPUT_DIR?.trim() ||
  "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
