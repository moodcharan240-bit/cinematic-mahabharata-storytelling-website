// Resize original artwork from art-source/ into src/assets/img/ for the single-file build.
import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const sourceDir = path.join(root, "art-source");
const outputDir = path.join(root, "src/assets/img");
const files = (await readdir(sourceDir)).filter((file) => /\.jpe?g$/i.test(file));

if (!files.length) {
  throw new Error(`No JPEG artwork found in ${path.relative(root, sourceDir)}`);
}

await mkdir(outputDir, { recursive: true });
for (const file of files) {
  await sharp(path.join(sourceDir, file))
    .resize({ width: 1600, withoutEnlargement: true })
    .jpeg({ quality: 66, mozjpeg: true })
    .toFile(path.join(outputDir, file));
  console.log("optimized", file);
}
