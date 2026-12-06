// Smoke test for the three concept sites. Run after `npm run build`:
//   node smoke.mjs              (serves dist/ itself)
//   node smoke.mjs https://x/                          (deployed copies under https://x/<slug>/)
//   node smoke.mjs "https://{slug}-concept.vercel.app/"  (one deployment per concept)
// Uses the Playwright that the main site already installs (resolved from the repo root).
import { chromium } from "@playwright/test";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const SLUGS = ["sahrova", "lumarah", "verandor"];
const VIEWPORTS = [
  [360, 740],
  [768, 1024],
  [1440, 900],
];
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".woff2": "font/woff2", ".mp4": "video/mp4", ".webm": "video/webm", ".svg": "image/svg+xml" };

let base = process.argv[2];
let server;
if (!base) {
  const root = new URL("./dist/", import.meta.url).pathname;
  server = createServer(async (req, res) => {
    let p = normalize(join(root, decodeURIComponent(new URL(req.url, "http://x").pathname)));
    if (!p.startsWith(root)) return res.writeHead(403).end();
    try {
      if ((await stat(p)).isDirectory()) p = join(p, "index.html");
      res.writeHead(200, { "content-type": TYPES[extname(p)] || "application/octet-stream" }).end(await readFile(p));
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((r) => server.listen(4455, "127.0.0.1", r));
  base = "http://127.0.0.1:4455/";
}

const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const fails = [];
const check = (ok, msg) => (ok ? null : fails.push(msg));

for (const slug of SLUGS) {
  for (const motion of ["no-preference", "reduce"]) {
    for (const [w, h] of motion === "reduce" ? [[1440, 900]] : VIEWPORTS) {
      const tag = `${slug} ${w}x${h}${motion === "reduce" ? " reduced" : ""}`;
      const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: motion });
      const errors = [];
      const frameRequests = [];
      page.on("request", (q) => /\/frames\//.test(q.url()) && frameRequests.push(q.url()));
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      page.on("response", (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
      await page.goto(base.includes("{slug}") ? base.replace("{slug}", slug) : `${base}${slug}/`, { waitUntil: "networkidle" });
      await page.waitForTimeout(2500);
      // Sahrova: the film must move with the scroll inside its pin (a frame well past the first one)
      let filmMid = null;
      if (slug === "sahrova" && motion === "no-preference") {
        for (let i = 0; i < 4; i++) {
          await page.mouse.wheel(0, 500);
          await page.waitForTimeout(250);
        }
        await page.waitForTimeout(900);
        filmMid = await page.evaluate(() => {
          const c = document.querySelector("[data-film-canvas]");
          return { frame: +(c?.dataset.frame ?? -1), live: !!c?.classList.contains("is-live"), pinned: scrollY < innerHeight * 3 };
        });
      }
      // scroll through the whole page with the wheel (smooth scroll listens to it), then check again
      for (let i = 0; i < 80; i++) {
        const done = await page.evaluate(() => innerHeight + scrollY >= document.documentElement.scrollHeight - 4);
        if (done) break;
        await page.mouse.wheel(0, 700);
        await page.waitForTimeout(60);
      }
      await page.waitForTimeout(1200);

      const r = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - innerWidth,
        robots: document.querySelector('meta[name="robots"]')?.content,
        badge: document.querySelector(".concept-badge")?.textContent || "",
        wa: document.querySelector("[data-wa]")?.getAttribute("href") || "",
        noAlt: [...document.images].filter((i) => !i.hasAttribute("alt")).length,
        text: document.body.innerText,
        enquireVisible: (() => {
          const el = document.querySelector("#enquire h2");
          if (!el) return false;
          const s = getComputedStyle(el);
          return s.visibility !== "hidden" && +s.opacity > 0.9;
        })(),
        frond: document.querySelector("[data-frond]")?.className ?? null,
        filmEnd: +(document.querySelector("[data-film-canvas]")?.dataset.frame ?? -1),
      }));
      check(!errors.length, `${tag}: errors ${errors.slice(0, 3).join(" | ")}`);
      check(r.overflow <= 0, `${tag}: horizontal overflow ${r.overflow}px`);
      check(/noindex/.test(r.robots || ""), `${tag}: missing noindex`);
      check(/Aakruti Branding/.test(r.badge) && /not a real project/.test(r.badge), `${tag}: concept badge missing`);
      check(r.wa.startsWith("https://wa.me/919714846982?text="), `${tag}: WhatsApp link wrong (${r.wa})`);
      check(r.noAlt === 0, `${tag}: ${r.noAlt} images without alt`);
      check(!/AED|₹|\bRs\.?\s?\d|\$\s?\d|price[sd]? (from|start)/i.test(r.text), `${tag}: price-like text on page`);
      check(r.enquireVisible, `${tag}: enquiry heading not visible at the end`);
      if (slug === "lumarah" && motion === "no-preference") check(/is-live/.test(r.frond || ""), `${tag}: palm frond video not drawing (${r.frond})`);
      if (slug === "sahrova" && motion === "no-preference") {
        check(filmMid?.live && filmMid.pinned && filmMid.frame >= 8, `${tag}: flythrough not scrubbing inside its pin (${JSON.stringify(filmMid)})`);
        check(r.filmEnd >= 100, `${tag}: flythrough did not reach the crown (frame ${r.filmEnd})`);
      }
      if (slug === "sahrova" && motion === "reduce") check(frameRequests.length === 0, `${tag}: reduced motion fetched ${frameRequests.length} film frames`);
      console.log(`${fails.length ? "…" : "ok"} ${tag}`);
      await page.close();
    }
  }
}
await browser.close();
server?.close();
if (fails.length) {
  console.error(`\n${fails.length} problem(s):\n- ` + fails.join("\n- "));
  process.exit(1);
}
console.log("\nAll concept checks passed.");
