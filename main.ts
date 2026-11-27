import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The most shameless lie: one line, five words, no more, no less.
const ENTRY = "I never read the terms.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });

const target = join(outputDir, "entry.txt");
const temp = join(outputDir, `.entry.txt.tmp-${process.pid}`);
writeFileSync(temp, ENTRY + "\n", "utf8");
renameSync(temp, target);

// Verify the published file holds exactly the entry: a partial or
// stray write must fail loudly instead of shipping a wrong line.
if (readFileSync(target, "utf8") !== ENTRY + "\n") {
  throw new Error("entry.txt verification failed: content mismatch");
}
