// Re-encode original artwork as compact AVIF for the single-file build.
import sharp from "sharp";
import { mkdir, readdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const sourceDir = path.join(root, "art-source");
const outputDir = path.join(root, "src/assets/img");
const files = (await readdir(sourceDir)).filter((file) => /\.(jpe?g|png)$/i.test(file));

if (!files.length) {
  throw new Error(`No JPEG or PNG artwork found in ${path.relative(root, sourceDir)}`);
}

await mkdir(outputDir, { recursive: true });
for (const file of files) {
  const stem = path.parse(file).name;
  const isPortrait = stem.startsWith("portrait-");
  await sharp(path.join(sourceDir, file))
    .resize({ width: isPortrait ? 900 : 1600, withoutEnlargement: true })
    .avif({ quality: 50, effort: 5 })
    .toFile(path.join(outputDir, `${stem}.avif`));
  // Remove the prior inlined JPEG derivative when regenerating the AVIF.
  await rm(path.join(outputDir, file), { force: true });
  console.log("optimized", `${stem}.avif`);
}
