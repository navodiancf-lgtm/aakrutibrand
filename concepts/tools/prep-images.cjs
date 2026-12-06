// Turns the owner's generated images into the files the concept sites use.
//   NODE_PATH=../node_modules node tools/prep-images.cjs <folder with the originals>
// Originals are matched by their file name without extension (see MAP), any of .webp .png .jpg .jpeg.
//
// - Full size: a WebP file that is already 2560px wide or less is copied byte for byte (no second lossy encode).
//   Anything bigger is scaled to 2560px wide; PNG/JPG are encoded once at high quality.
// - "-sm": 900px wide, for phones and small slots.
// Cut-outs (villa, palm) are made by hand from transparent PNGs and are not handled here.
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const MAP = {
  sahrova: { 25: "crown", 26: "dune", 27: "sky-loft", 28: "dusk", 29: "lounge", 30: "mist" },
  lumarah: { 23: "sky", 14: "villa-shore", 13: "villa-garden", 12: "villa-sky", 21: "lifestyle", 11: "interior" },
  verandor: { 24: "hero", 20: "interior", 19: "terrace", 18: "stone", 17: "oak", 16: "brass" },
};
const MAX = 2560;

const src = process.argv[2];
if (!src) throw new Error("usage: node tools/prep-images.cjs <originals folder>");
const find = (base) => {
  for (const ext of [".webp", ".png", ".jpg", ".jpeg"]) {
    const f = path.join(src, base + ext);
    if (fs.existsSync(f)) return f;
  }
  return null;
};

(async () => {
  // files whose names are not in MAP are listed, so they can be matched by eye and added
  const known = new Set(Object.values(MAP).flatMap((m) => Object.keys(m)));
  const extra = fs.readdirSync(src).filter((f) => /\.(webp|png|jpe?g)$/i.test(f) && !known.has(path.parse(f).name));
  if (extra.length) console.log(`not in MAP (add them to MAP to use them):\n  ${extra.join("\n  ")}`);
  for (const [site, files] of Object.entries(MAP)) {
    const out = path.join(__dirname, "..", site, "public", "img");
    for (const [base, name] of Object.entries(files)) {
      const f = find(base);
      if (!f) continue;
      const meta = await sharp(f).metadata();
      const full = path.join(out, name + ".webp");
      if (meta.format === "webp" && meta.width <= MAX) fs.copyFileSync(f, full);
      else await sharp(f).resize({ width: Math.min(MAX, meta.width) }).webp({ quality: 86 }).toFile(full);
      await sharp(f).resize({ width: Math.min(900, meta.width) }).webp({ quality: 80 }).toFile(path.join(out, name + "-sm.webp"));
      const done = await sharp(full).metadata();
      console.log(`${site}/${name}: ${meta.width}x${meta.height} ${meta.format} -> ${done.width}x${done.height}`);
    }
  }
})();
