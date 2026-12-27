import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The router's excuse, spoken the instant a download hits 99 percent.
const excuse =
  "I dropped it at 99% because you started whispering 'almost there'; the last machine you encouraged was the printer, and we saw how that ended.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
