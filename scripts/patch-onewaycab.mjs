// public/onewaycab/ is a static export copied from the cab-booking-website repo.
// Run after every copy: node scripts/patch-onewaycab.mjs (safe to run twice)
//  - canonicals, share images, JSON-LD and sitemap: example.com -> our domain
//  - tab icon: the cab site's own icon, not ours at /icon.svg
//  - footer: drop the Instagram/Facebook/YouTube links, they only point to "#"
//  - pickup date: the export freezes `min` at build day, so set it again in the browser
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../public/onewaycab", import.meta.url).pathname;
const site = "https://www.aakrutibranding.com/onewaycab";
const cls = "mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm";

// The same footer row as HTML, and as React data (plain in .txt, escaped inside .html)
const footerHtml = new RegExp(`<p class="${cls}">(?:<a href="#"[^>]*>\\w+</a>)+</p>`, "g");
const footerData = (q) => {
  const s = q.replace("\\", "\\\\");
  const link = `\\[${s}\\$${s},${s}a${s},${s}\\w+${s},\\{${s}href${s}:${s}#${s}[^}]*\\}\\]`;
  return new RegExp(`\\[${s}\\$${s},${s}p${s},null,\\{${s}className${s}:${s}${cls}${s},${s}children${s}:\\[${link}(?:,${link})*\\]\\}\\]`, "g");
};

let changed = 0;
for (const f of readdirSync(root, { recursive: true, withFileTypes: true })) {
  if (!f.isFile() || !/\.(html|txt|xml|js)$/.test(f.name)) continue;
  const file = join(f.parentPath, f.name);
  const before = readFileSync(file, "utf8");
  const after = before
    .replaceAll("https://example.com/onewaycab", site)
    .replaceAll("https://example.com", site)
    .replace(/(["'])\/icon\.svg/g, "$1/onewaycab/icon.svg")
    .replace(footerHtml, "")
    .replace(footerData('"'), "null")
    .replace(footerData('\\"'), "null")
    .replace('id:"bw-date",type:"date",min:c(),className', 'id:"bw-date",type:"date",min:c(),ref:e=>{e&&(e.min=c())},className');
  if (after !== before) {
    writeFileSync(file, after);
    changed++;
  }
}
console.log(`patched ${changed} files`);
