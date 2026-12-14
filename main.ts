import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Mum's roast potatoes: parboil, shake till the edges fluff, then roast in smoking goose fat till golden shards crackle louder than Dad opening his second beer; salt while they hiss.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
