// Copies ./out to ./artifact-out with every /_next/ reference made relative,
// so the static site works when served under a sub-path (e.g. a claude.ai review link).
// The artifact host reserves names starting with "_", so _next/ is renamed to nx/.
// Usage: npm run build && node scripts/make-artifact.mjs
import { cp, readdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const src = "out";
const dst = "artifact-out";
await rm(dst, { recursive: true, force: true });
await cp(src, dst, { recursive: true });

const skip = new Set(["404.html"]);
async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "_not-found") await rm(p, { recursive: true, force: true });
      else await walk(p);
      continue;
    }
    if (skip.has(e.name) || /^(__next\.|index\.txt|_)/.test(e.name)) {
      await rm(p);
      continue;
    }
    if (!/\.(html|js|css)$/.test(e.name)) continue;
    const before = await readFile(p, "utf8");
    const after = before
      .replaceAll('"/_next/', '"./nx/')
      .replaceAll('\\"/_next/', '\\"./nx/')
      .replaceAll("'/_next/", "'./nx/")
      .replaceAll("(/_next/", "(./nx/")
      .replaceAll("/_next/", "/nx/");
    if (after !== before) await writeFile(p, after);
  }
}
await walk(dst);
await rename(path.join(dst, "_next"), path.join(dst, "nx"));
console.log("artifact-out ready");
