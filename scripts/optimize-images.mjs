// Resizes generated art into src/assets/img (inlined by the single-file build)
import sharp from "sharp";
import { readdirSync } from "fs";
for (const f of readdirSync("public/images")) {
  if (!f.endsWith(".jpg")) continue;
  await sharp(`public/images/${f}`).resize({ width: 1600, withoutEnlargement: true }).jpeg({ quality: 66, mozjpeg: true }).toFile(`src/assets/img/${f}`);
  console.log("optimized", f);
}
