import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Morning! Past you set me for 5 A.M. with the confidence of someone who's never met you.";

const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
