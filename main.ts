// u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40
// Writes late-for-work excuse to /output/entry.txt

import { writeFileSync, mkdirSync } from "fs";

const outputDir = "/output";
const outputFile = `${outputDir}/entry.txt`;

const entry = "My toast landed butter-side up. The physics violation required a 20-minute reality calibration.";

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputFile, entry, "utf-8");
  console.log("Entry written to", outputFile);
} catch (err) {
  console.error("Failed to write entry:", err);
  process.exit(1);
}