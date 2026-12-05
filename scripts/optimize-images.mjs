// One-off: converts source JPGs to WebP for /public. Usage: node scripts/optimize-images.mjs <srcDir>
import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";

const src = process.argv[2];
for (const f of await readdir(src)) {
  if (!/^p\d+\.jpg$/.test(f)) continue;
  const out = path.join("public/work", f.replace(".jpg", ".webp"));
  await sharp(path.join(src, f)).resize({ width: 808 }).webp({ quality: 78 }).toFile(out);
  console.log(out);
}
