import { existsSync, mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const sourceDir = join(process.cwd(), "public", "generated");
const outputDir = join(sourceDir, "thumbs");
const size = Number.parseInt(process.env.THUMB_SIZE ?? "480", 10);
const quality = Number.parseInt(process.env.THUMB_QUALITY ?? "70", 10);
const force = process.argv.includes("--force");

mkdirSync(outputDir, { recursive: true });

const files = readdirSync(sourceDir)
  .filter((file) => file.endsWith(".webp"))
  .sort();

let generated = 0;
let skipped = 0;

async function main() {
  for (const file of files) {
    const sourcePath = join(sourceDir, file);
    const outputPath = join(outputDir, file);

    if (existsSync(outputPath) && !force) {
      skipped += 1;
      continue;
    }

    await sharp(sourcePath)
      .resize({ width: size, height: size, fit: "cover" })
      .webp({ quality })
      .toFile(outputPath);

    generated += 1;
  }

  console.log(`Generated ${generated} thumbnails, skipped ${skipped}.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
