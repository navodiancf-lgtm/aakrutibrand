// Builds each concept as its own static site in dist/<slug>/ (relative URLs, so any domain or path works).
import { build } from "vite";
import { cpSync, mkdirSync, rmSync } from "node:fs";

export const concepts = ["sahrova", "lumarah", "verandor"];
rmSync("dist", { recursive: true, force: true });
for (const slug of concepts) {
  await build({
    root: slug,
    base: "./",
    logLevel: "warn",
    build: { outDir: `../dist/${slug}`, emptyOutDir: true, assetsInlineLimit: 0, chunkSizeWarningLimit: 900 },
  });
  console.log("built", slug);
}
// a small index that lists the three, for previewing them together
mkdirSync("dist", { recursive: true });
cpSync("index.html", "dist/index.html");
