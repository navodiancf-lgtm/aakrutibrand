import { expect, test, type Page } from "@playwright/test";
import { chapters, clients, company, films, filmCats, nav, products, projects, realEstateWork, socialClients, stats } from "../lib/content";
import { caseStudies } from "../lib/caseStudies";
import { guides } from "../lib/guides";
import { plainText } from "../lib/richText";
import { routes } from "../lib/seo";
import { realEstatePages, servicePages } from "../lib/servicePages";
import vercel from "../vercel.json" with { type: "json" };

// Scroll the whole page in steps so every scroll-triggered animation, lazy image and pin runs.
async function scrollThrough(page: Page, step = 700) {
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y <= total; y += step) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(60);
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(800);
}

async function scrollToEl(page: Page, selector: string) {
  await page.evaluate((sel) => {
    const el = document.querySelector(sel)!;
    window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 80);
  }, selector);
  await page.waitForTimeout(600);
}

function watchProblems(page: Page) {
  const problems: string[] = [];
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && problems.push(`console: ${m.text()}`));
  page.on("response", (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
  page.on("requestfailed", (r) => {
    const err = r.failure()?.errorText ?? "";
    // media requests are aborted on purpose when a preview video is paused, replaced or the page changes
    if (!/ERR_ABORTED/.test(err)) problems.push(`failed ${r.url()} ${err}`);
  });
  return problems;
}

const path = (r: string) => `.${r}`; // keep routes relative to baseURL

/* ---------------------------------------------------------------- every page */

for (const route of routes) {
  test(`${route}: loads clean, every image decodes, no horizontal scroll at 360/768/1440`, async ({ page }) => {
    const problems = watchProblems(page);
    await page.goto(path(route), { waitUntil: "networkidle" });
    await expect(page.locator("h1")).toHaveCount(1);
    await scrollThrough(page);
    await page.evaluate(async () => {
      const imgs = [...document.images];
      imgs.forEach((i) => (i.loading = "eager"));
      await Promise.all(
        imgs.map((i) =>
          i.complete
            ? null
            : new Promise((r) => {
                i.addEventListener("load", r, { once: true });
                i.addEventListener("error", r, { once: true });
                setTimeout(r, 8000);
              }),
        ),
      );
    });
    const broken = await page.evaluate(() =>
      [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.getAttribute("src")),
    );
    expect(broken, "images that failed to load").toEqual([]);
    const noAlt = await page.evaluate(() => [...document.images].filter((i) => !i.hasAttribute("alt")).map((i) => i.src));
    expect(noAlt, "every image needs an alt attribute").toEqual([]);
    // CLAUDE.md rule 9 and rule 1 on every page
    const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")!));
    // our own domain is linked in full only for the project sites it serves (vercel.json rewrites)
    const liveSites = projects.map((p) => `https://${p.live}`);
    expect(hrefs.filter((h) => /aakrutibranding\.com/.test(h) && !h.startsWith("mailto:") && !liveSites.includes(h))).toEqual([]);
    expect(await page.evaluate(() => document.body.innerText)).not.toMatch(/₹\s?\d|\bRs\.?\s?\d|\bINR\b|\$\s?\d/);
    expect(problems).toEqual([]);

    for (const width of [360, 768, 1440]) {
      await page.setViewportSize({ width, height: 860 });
      await page.goto(path(route), { waitUntil: "networkidle" });
      await scrollThrough(page, 600);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test("home keeps a budget: at most 10 screens at 1440x900", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });
  await scrollThrough(page);
  const screens = await page.evaluate(() => document.documentElement.scrollHeight / window.innerHeight);
  expect(screens).toBeLessThanOrEqual(10);
});

test("home: the real estate skyline says the ads are team work from before Aakruti", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });
  await expect(page.locator("[data-reel-credit]")).toContainText("created before Aakruti Branding");
});

test("home hub links to every chapter", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });
  const hub = page.locator("[data-explore-grid]");
  for (const c of chapters.filter((c) => c.href !== "/contact/")) {
    await expect(hub.locator(`a[href="${c.href}"]`)).toHaveCount(1);
  }
  await expect(page.locator('a[href="/contact/"]').first()).toBeVisible();
});

test("page titles fit a 360px phone", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const route of routes.filter((r) => r !== "/")) {
    await page.goto(path(route), { waitUntil: "load" });
    const right = await page.evaluate(async () => {
      await document.fonts.ready;
      const range = document.createRange();
      range.selectNodeContents(document.querySelector("h1")!);
      return range.getBoundingClientRect().right;
    });
    expect(right, route).toBeLessThanOrEqual(360);
  }
});

/* ---------------------------------------------------------------- search engines */

test("every page has its own title, description, canonical and breadcrumb", async ({ page }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const route of routes) {
    await page.goto(path(route), { waitUntil: "domcontentloaded" });
    const title = await page.title();
    const description = (await page.locator('meta[name="description"]').getAttribute("content"))!;
    expect(title.length, `${route} title length`).toBeLessThanOrEqual(65);
    expect(description.length, `${route} description length`).toBeLessThanOrEqual(160);
    titles.add(title);
    descriptions.add(description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://www.aakrutibranding.com${route}`);
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    const types = (await page.locator('script[type="application/ld+json"]').allTextContents())
      .map((t) => JSON.parse(t))
      .flatMap((b) => b["@graph"] ?? [b])
      .map((b) => b["@type"]);
    expect(types).toEqual(expect.arrayContaining(["ProfessionalService", "WebSite", ...(route === "/" ? [] : ["BreadcrumbList"])]));
  }
  expect(titles.size).toBe(routes.length);
  expect(descriptions.size).toBe(routes.length);
});

test("sitemap lists our own pages and the Gujarat Fire client site; demo sites and the hidden portfolio stay out of search", async ({ request }) => {
  const xml = await (await request.get("./sitemap.xml")).text();
  const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  expect(locs).toEqual([...routes, "/gujaratfire/"].map((r) => `https://www.aakrutibranding.com${r}`));
  // every page carries the day its content last changed, never a future one
  const dates = [...xml.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map((m) => m[1]);
  expect(dates).toHaveLength(locs.length);
  for (const d of dates) expect(Date.parse(d), d).toBeLessThanOrEqual(Date.now());
  const noindex = vercel.headers.filter((h) => h.headers.some((x) => x.key === "X-Robots-Tag" && x.value.includes("noindex"))).map((h) => h.source);
  for (const p of ["umangpatel", "onewaycab", "psm100au", "pizzabell", "justnature", "sahrova", "lumarah", "verandor"]) {
    expect(noindex).toContain(`/${p}/(.*)`);
    expect(xml).not.toContain(`.com/${p}/`);
  }
  expect(noindex).not.toContain("/gujaratfire/(.*)");
});

test("service pages: linked from the services rail and the footer, with answer, work and questions in the HTML", async ({ page, request }) => {
  await page.goto("./services/", { waitUntil: "domcontentloaded" });
  for (const p of servicePages) {
    const href = `/services/${p.slug}/`;
    await expect(page.locator(`#services a[href="${href}"]`)).toHaveCount(1);
    await expect(page.locator(`footer a[href="${href}"]`)).toHaveCount(1);
  }
  await page.goto("./real-estate/", { waitUntil: "domcontentloaded" });
  for (const p of realEstatePages) await expect(page.locator(`main a[href="${p.path}"]`)).toHaveCount(1);
  for (const p of [...servicePages, ...realEstatePages]) {
    await page.goto(path(p.path), { waitUntil: "domcontentloaded" });
    await expect(page).toHaveTitle(`${p.metaTitle} | Aakruti Branding`);
    for (const r of p.related) {
      expect(routes, `${p.path} links to a real page`).toContain(r);
      await expect(page.locator(`main a[href="${r}"]`).first()).toBeVisible();
    }
    if (p.guide) for (const g of p.guide.items) await expect(page.getByText(g.text, { exact: true })).toBeVisible();
    await expect(page.locator("[data-answer]")).toContainText("Vadodara, Gujarat");
    for (const f of p.faqs) await expect(page.getByText(f.a, { exact: true })).toBeVisible();
    const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t));
    expect(ld.find((b) => b["@type"] === "Service")?.name).toBe(p.title);
  }
  // what AI assistants read: every service page is there, and no price is
  const llms = await (await request.get("./llms.txt")).text();
  for (const p of [...servicePages, ...realEstatePages]) expect(llms).toContain(p.path);
  expect(llms).not.toMatch(/₹|\bRs\b|\bINR\b|\$\s?\d|umangpatel/i);
});

test("Dubai: the main pages say we can work there remotely, and never claim to already", async ({ page }) => {
  for (const r of ["/about/", "/clients/", ...realEstatePages.map((p) => p.path)]) {
    await page.goto(path(r), { waitUntil: "domcontentloaded" });
    const text = (await page.locator("main").innerText()).replace(/\s+/g, " ");
    expect(text, r).toMatch(/can( all)? (work with|be shared|manage)[^.]*/);
    expect(text, r).toMatch(/Dubai/);
    expect(text, r).not.toMatch(/\bAED\b|\+971|(our|clients in) Dubai (office|clients)|clients in Dubai/i);
  }
});

test("contact: the details list has no Dubai or portfolio block, and social icons link out", async ({ page }) => {
  await page.goto("./contact/", { waitUntil: "domcontentloaded" });
  const details = page.locator("main dl").first();
  await expect(details).toContainText("Studio hours");
  await expect(details).not.toContainText(/Dubai|UAE|Portfolio|behance/i);
  await expect(details.getByRole("link", { name: /^Instagram/ })).toHaveAttribute("href", company.instagram);
  await expect(details.getByRole("link", { name: "Facebook" })).toHaveAttribute("href", company.facebook);
});

test("guides and case studies: linked from their hubs, complete in the HTML, no prices", async ({ page }) => {
  await page.goto("./guides/", { waitUntil: "domcontentloaded" });
  for (const g of guides) await expect(page.locator(`main a[href="${g.path}"]`)).toHaveCount(1);
  await expect(page.locator('footer a[href="/guides/"]')).toHaveCount(1);
  await page.goto("./work/social/", { waitUntil: "domcontentloaded" });
  for (const c of caseStudies) await expect(page.locator(`main a[href="${c.path}"]`)).toHaveCount(1);
  for (const p of [...guides, ...caseStudies]) {
    await page.goto(path(p.path), { waitUntil: "domcontentloaded" });
    await expect(page).toHaveTitle(`${p.metaTitle} | Aakruti Branding`);
    await expect(page.locator("[data-answer]")).toHaveText(p.answer[0]);
    for (const r of p.related) {
      expect(routes, `${p.path} links to a real page`).toContain(r);
      await expect(page.locator(`main a[href="${r}"]`).first()).toBeVisible();
    }
    const items = "sections" in p ? p.sections.flatMap((s) => s.items) : [...p.posts, ...p.lessons];
    for (const i of items) await expect(page.getByText(plainText(i.text), { exact: true })).toBeVisible();
    expect(await page.locator("main").innerText()).not.toMatch(/₹|\bRs\b|\bINR\b|\$\s?\d/);
    const types = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t)["@type"]);
    expect(types).toContain("sections" in p ? "Article" : "CreativeWork");
    if ("sections" in p) await expect(page.locator("header.page-head")).toContainText("By Umang Patel");
  }
});

/* ---------------------------------------------------------------- navigation */

test("header nav: every chapter opens at the top with its own title, and Back/Forward work", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });
  const main = page.getByRole("navigation", { name: "Main" });
  for (const n of nav) {
    // start each hop from somewhere down the page, so "opens at the top" means something
    await page.mouse.wheel(0, 1200);
    await page.waitForTimeout(700);
    await main.getByRole("link", { name: n.label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${n.href}$`));
    await expect(page.locator("h1")).toContainText(n.label, { ignoreCase: true });
    await expect(main.getByRole("link", { name: n.label, exact: true })).toHaveAttribute("aria-current", "page");
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => window.scrollY), `${n.href} opens at the top`).toBeLessThan(5);
    const title = await page.title();
    expect(title.toLowerCase()).toContain(n.label.toLowerCase());
  }
  await page.goBack();
  await expect(page).toHaveURL(/\/clients\/$/);
  await expect(page.locator("h1")).toContainText("Clients");
  await page.goForward();
  await expect(page).toHaveURL(/\/contact\/$/);
  await expect(page.locator("h1")).toContainText("Contact");
});

test("Back from a chapter returns to the same spot on the home hub", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });
  const grid = page.locator("[data-explore-grid]");
  // scroll the way a person does (Lenis owns the scroll position)
  for (let i = 0; i < 20 && !(await grid.evaluate((g) => g.getBoundingClientRect().top < innerHeight * 0.5)); i++) {
    await page.mouse.wheel(0, 400);
    await page.waitForTimeout(150);
  }
  await page.waitForTimeout(800);
  const before = await page.evaluate(() => window.scrollY);
  expect(before, "scrolled down to the hub").toBeGreaterThan(400);

  await grid.locator('a[href="/about/"]').click();
  await expect(page).toHaveURL(/\/about\/$/);
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => window.scrollY), "a new page opens at the top").toBeLessThan(5);

  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 3000 }).toBeGreaterThan(before - 100);
  expect(Math.abs((await page.evaluate(() => window.scrollY)) - before), "Back lands where we left").toBeLessThan(100);
  await expect(grid).toBeInViewport();
});

test("next-chapter links walk the whole book", async ({ page }) => {
  const order = chapters.map((c) => c.href);
  await page.goto(path(order[0]), { waitUntil: "networkidle" });
  for (let i = 1; i < order.length; i++) {
    const next = page.getByRole("region", { name: /^Next chapter/ }).getByRole("link");
    await next.scrollIntoViewIfNeeded();
    await next.click();
    await expect(page).toHaveURL(new RegExp(`${order[i]}$`));
  }
});

test("work sub-navigation moves between the four kinds of work", async ({ page }) => {
  await page.goto("./work/", { waitUntil: "networkidle" });
  const sub = page.getByRole("navigation", { name: "Work categories" });
  for (const [label, href] of [
    ["Design", "/work/design/"],
    ["Films & motion", "/work/films/"],
    ["Social", "/work/social/"],
    ["Web & apps", "/work/apps/"],
    ["All work", "/work/"],
  ]) {
    await sub.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));
    await expect(sub.getByRole("link", { name: label, exact: true })).toHaveAttribute("aria-current", "page");
  }
});

test("after client-side navigation, headings still animate and the WhatsApp button still steps aside", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Clients", exact: true }).click();
  await expect(page).toHaveURL(/\/clients\/$/);
  await page.waitForTimeout(800);
  const h2 = page.locator("#clients h2.layer-type");
  const l = () => h2.evaluate((el) => parseFloat(getComputedStyle(el).getPropertyValue("--l")));
  // below the fold the layered copies are still folded in...
  expect(await l()).toBeLessThan(0.5);
  await h2.scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(1200);
  // ...and fan out once scrolled into view
  expect(await l()).toBeGreaterThan(0.5);

  const wa = page.getByRole("link", { name: "Chat with Aakruti on WhatsApp", includeHidden: true });
  // mid-page (past the first screen, before the footer) the button is there
  // scroll the way a visitor does (Lenis owns the scroll position)
  while ((await page.evaluate(() => window.scrollY)) < 900 * 1.2) {
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(250);
  }
  await page.waitForTimeout(900);
  await expect(wa).toHaveCSS("opacity", "1");
  for (let i = 0; i < 12; i++) await page.mouse.wheel(0, 400);
  await page.waitForTimeout(1500);
  await expect(wa).toHaveCSS("opacity", "0");
});

test("mobile menu: opens, closes with Escape, navigates and closes on route change", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./", { waitUntil: "networkidle" });
  const menu = page.locator("#mobile-nav");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();

  await page.getByRole("button", { name: "Open menu" }).click();
  await menu.getByRole("link", { name: /Services/ }).click();
  await expect(page).toHaveURL(/\/services\/$/);
  await expect(menu).toBeHidden();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("");
});

test("skip link is the first stop and jumps to main", async ({ page }) => {
  await page.goto("./about/", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

for (const route of ["/", "/real-estate/", "/about/", "/services/", "/work/films/", "/contact/"]) {
  test(`${route}: with reduced motion nothing is left hidden`, async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(new URL(path(route), baseURL).toString(), { waitUntil: "networkidle" });
    await scrollThrough(page);
    const hidden = await page.evaluate(() => {
      const out: string[] = [];
      const sel = "main h1, main h2, main h3, main h4, main p, main figure, main article, main li, footer p";
      for (const el of document.querySelectorAll<HTMLElement>(sel)) {
        if (el.closest("[aria-hidden='true'], dialog, .sr-only, [role='region'][id^='faq-']")) continue;
        let o = 1;
        for (let n: HTMLElement | null = el; n; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity);
        const r = el.getBoundingClientRect();
        if (o < 0.5 || r.width === 0) out.push(`${el.tagName} "${el.textContent?.trim().slice(0, 40)}" opacity=${o.toFixed(2)}`);
      }
      return out;
    });
    expect(hidden).toEqual([]);
    await ctx.close();
  });
}

/* ---------------------------------------------------------------- features */

test("stats band counts up to the CLAUDE.md numbers", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });
  await scrollToEl(page, "section[aria-label='Aakruti in numbers']");
  await page.waitForTimeout(3000);
  const values = await page.locator("[data-count]").allTextContents();
  expect(values).toEqual(stats.map((s) => String(s.value)));
});

test("films: filters, player dialog and scroll lock", async ({ page }) => {
  await page.goto("./work/films/", { waitUntil: "networkidle" });
  await scrollToEl(page, "#films");

  const group = page.getByRole("group", { name: "Filter films" });
  const chips = [{ id: "all", label: "All", n: films.length }, ...filmCats.map((c) => ({ ...c, n: films.filter((f) => f.cat === c.id).length }))];
  for (const c of chips) {
    const chip = group.getByRole("button", { name: new RegExp(`^${c.label} ${c.n}$`) });
    await chip.click();
    await expect(chip).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("[data-film]")).toHaveCount(c.n);
  }
  await group.getByRole("button", { name: /^All / }).click();

  const dialog = page.locator("dialog");
  const canScroll = async () => {
    const before = await page.evaluate(() => window.scrollY);
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(900);
    const after = await page.evaluate(() => window.scrollY);
    await page.mouse.wheel(0, -600);
    await page.waitForTimeout(600);
    return after !== before;
  };
  const ways: [string, () => Promise<void>][] = [
    ["Close button", () => dialog.getByRole("button", { name: "Close" }).click()],
    ["Escape", () => page.keyboard.press("Escape")],
    ["backdrop", () => page.mouse.click(8, 8)],
  ];
  for (const [how, close] of ways) {
    await scrollToEl(page, "[data-film-grid]");
    const first = films[0];
    await page.getByRole("button", { name: new RegExp(`^Play ${first.title}`) }).click();
    await expect(dialog).toHaveAttribute("open", "");
    const video = dialog.locator("video");
    await expect(video).toHaveAttribute("src", `/films/f${first.id}.mp4`);
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState >= 2 && !v.error), { message: `film loads (${how})` })
      .toBe(true);
    await close();
    await expect(dialog, `dialog closes via ${how}`).not.toHaveAttribute("open", "");
    expect(await canScroll(), `page scrolls again after closing via ${how}`).toBe(true);
  }
});

test("contact form blocks an empty name and builds the WhatsApp message", async ({ page }) => {
  await page.goto("./contact/", { waitUntil: "networkidle" });
  await page.evaluate(() => {
    (window as unknown as { __opened: string[] }).__opened = [];
    window.open = ((u: string) => {
      (window as unknown as { __opened: string[] }).__opened.push(u);
      return null;
    }) as typeof window.open;
  });
  await scrollToEl(page, "#contact");
  const form = page.locator("form[data-form]");
  await form.getByRole("button", { name: /Send on WhatsApp/ }).click();
  expect(await form.evaluate((f: HTMLFormElement) => f.checkValidity())).toBe(false);
  expect(await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened.length)).toBe(0);

  await form.getByLabel("Your name").fill("Test Person");
  await form.getByLabel("Business").fill("Test Co & Sons");
  await form.getByLabel("What do you need?").selectOption("Brand Identity");
  await form.getByLabel("About the project").fill("A new logo, please.");
  await form.getByRole("button", { name: /Send on WhatsApp/ }).click();

  const opened = await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened);
  expect(opened).toHaveLength(1);
  const url = new URL(opened[0]);
  expect(url.origin + url.pathname).toBe("https://wa.me/919714846982");
  const text = url.searchParams.get("text") ?? "";
  expect(text).toContain("Name: Test Person");
  expect(text).toContain("Business: Test Co & Sons");
  expect(text).toContain("Looking for: Brand Identity");
  expect(text).toContain("About the project: A new logo, please.");
  await expect(form.getByRole("link", { name: "Open WhatsApp" })).toHaveAttribute("href", opened[0]);
});

test("contact page: WhatsApp, call, email, address, hours and socials; FAQ toggles", async ({ page }) => {
  await page.goto("./contact/", { waitUntil: "networkidle" });
  const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")!));
  expect(hrefs.some((h) => h.startsWith("https://wa.me/919714846982"))).toBe(true);
  expect(hrefs.filter((h) => h.startsWith("https://wa.me/")).every((h) => h.startsWith("https://wa.me/919714846982"))).toBe(true);
  expect(hrefs).toContain(company.phoneHref);
  expect(hrefs).toContain(`mailto:${company.email}`);
  expect(hrefs).toContain(company.behance);
  expect(hrefs).toContain(company.instagram);
  expect(hrefs).toContain(company.facebook);
  expect(hrefs).toContain(company.maps);
  await expect(page.locator("#contact address")).toContainText("Waghodia Road");
  await expect(page.locator("#contact")).toContainText(company.hours);
  const footer = page.locator("footer");
  await expect(footer.locator("address")).toContainText("390025");
  await expect(footer).toContainText(company.hours);
  for (const name of ["Instagram", "Facebook", "Behance"]) await expect(footer.getByRole("link", { name, exact: true })).toHaveCount(1);
  const blocks = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t));
  const ld = blocks.flatMap((b) => b["@graph"] ?? [b]).find((b) => b["@type"] === "ProfessionalService");
  expect(ld.address.postalCode).toBe("390025");
  expect(ld.sameAs).toEqual(expect.arrayContaining([company.instagram, company.facebook]));
  expect(ld.openingHoursSpecification[0]).toMatchObject({ opens: "09:00", closes: "18:00" });
  const q = page.getByRole("button", { name: /Do you only work with businesses in Vadodara/ });
  await q.scrollIntoViewIfNeeded();
  await q.click();
  await expect(q).toHaveAttribute("aria-expanded", "true");
  const unsafe = await page.$$eval("a[target=_blank]", (as) =>
    (as as HTMLAnchorElement[]).filter((a) => !/noopener/.test(a.rel)).map((a) => a.href),
  );
  expect(unsafe).toEqual([]);
});

test("social page lists every Instagram handle; apps page links every live product", async ({ page }) => {
  await page.goto("./work/social/", { waitUntil: "networkidle" });
  let hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")!));
  for (const c of socialClients) expect(hrefs).toContain(`https://www.instagram.com/${c.handle}/`);
  await page.goto("./work/apps/", { waitUntil: "networkidle" });
  hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")!));
  for (const p of products) if (p.link) expect(hrefs).toContain(`https://${p.link}`);
});

for (const width of [360, 1440]) {
  test(`about: Why card hover never puts the colour drop over text (${width}px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./about/", { waitUntil: "networkidle" });
    await scrollToEl(page, "#why-title");
    const cards = page.locator("[data-why]");
    const n = await cards.count();
    expect(n).toBeGreaterThan(0);
    for (let i = 0; i < n; i++) {
      const card = cards.nth(i);
      await card.scrollIntoViewIfNeeded();
      await card.hover();
      await page.waitForTimeout(900);
      const hit = await card.evaluate((c) => {
        const cr = c.getBoundingClientRect();
        const d = c.querySelector("[data-why-drop]")!.getBoundingClientRect();
        const vis = { l: Math.max(d.left, cr.left), r: Math.min(d.right, cr.right), t: Math.max(d.top, cr.top), b: Math.min(d.bottom, cr.bottom) };
        return [...c.querySelectorAll("h3, p")].some((el) => {
          const r = el.getBoundingClientRect();
          return r.left < vis.r && r.right > vis.l && r.top < vis.b && r.bottom > vis.t;
        });
      });
      expect(hit, `card ${i + 1}`).toBe(false);
    }
  });
}

for (const [width, reduce] of [
  [768, false],
  [1024, false],
  [768, true],
  [1440, true],
] as const) {
  test(`services: every card can be reached at ${width}px${reduce ? " with reduced motion" : ""}`, async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: reduce ? "reduce" : "no-preference" });
    const page = await ctx.newPage();
    await page.goto(new URL("./services/", baseURL).toString(), { waitUntil: "networkidle" });
    const total = await page.locator("[data-svc]").count();
    const seen = new Set<number>();
    const record = async () => {
      const ids = await page.$$eval("[data-svc]", (cards) =>
        cards.map((c, i) => {
          const r = c.getBoundingClientRect();
          return r.left >= -1 && r.right <= window.innerWidth + 1 ? i : -1;
        }),
      );
      ids.filter((i) => i >= 0).forEach((i) => seen.add(i));
    };
    if (reduce) {
      for (let i = 0; i < total; i++) {
        await page.locator("[data-svc]").nth(i).evaluate((c) => c.scrollIntoView({ inline: "start", block: "center" }));
        await page.waitForTimeout(250);
        await record();
      }
    } else {
      const start = await page.evaluate(() => document.querySelector("#services")!.getBoundingClientRect().top + window.scrollY);
      const pin = await page.evaluate(() => document.querySelector("#services")!.parentElement!.getBoundingClientRect().height);
      for (let y = start; y <= start + pin; y += 150) {
        await page.evaluate((v) => window.scrollTo(0, v), y);
        await page.waitForTimeout(120);
        await record();
      }
      await page.waitForTimeout(1200);
      await record();
    }
    expect([...seen].sort((a, b) => a - b)).toEqual([...Array(total).keys()]);
    await ctx.close();
  });
}

/* ---------------------------------------------------------------- SEO */

test("SEO: each page has its own title, description and canonical; sitemap lists them all", async ({ page, request, baseURL }) => {
  const site = process.env.E2E_SITE;
  const titles = new Set<string>();
  for (const route of routes) {
    await page.goto(path(route), { waitUntil: "domcontentloaded" });
    const title = await page.title();
    expect(title).toMatch(/Aakruti Branding/);
    titles.add(title);
    const desc = await page.getAttribute("meta[name=description]", "content");
    expect(desc?.length ?? 0, `${route} description`).toBeGreaterThan(50);
    const canonical = await page.getAttribute("link[rel=canonical]", "href");
    expect(canonical, `${route} canonical`).toMatch(new RegExp(`${route.replace(/\//g, "\\/")}$`));
    if (site) expect(canonical!.startsWith(site)).toBe(true);
    const og = await page.getAttribute("meta[property='og:image']", "content");
    expect(og).toMatch(/^https:\/\/.+\/og\.png$/);
  }
  expect(titles.size, "titles are unique").toBe(routes.length);

  const blocks = (await page.locator("script[type='application/ld+json']").allTextContents()).map((t) => JSON.parse(t));
  const ld = blocks.flatMap((b) => b["@graph"] ?? [b]).find((b) => b["@type"] === "ProfessionalService");
  expect(ld.address?.addressLocality).toBe("Vadodara");
  const sitemap = await (await request.get(new URL("sitemap.xml", baseURL).toString())).text();
  for (const r of routes) expect(sitemap, `sitemap has ${r}`).toContain(`${r}</loc>`);
  for (const p of ["robots.txt", "og.png"]) expect((await request.get(new URL(p, baseURL).toString())).status(), p).toBe(200);
  // a link typed without the trailing slash still lands on the page
  const r = await request.get(new URL("about", baseURL).toString());
  expect(r.status()).toBe(200);
  expect(await r.text()).toContain(`Chapter ${chapters.find((c) => c.href === "/about/")!.num}`);
});

test("every 'Visit live' product link responds", async ({ request }) => {
  test.skip(!!process.env.E2E_OFFLINE, "external network not available");
  for (const p of products) {
    if (!p.link) continue;
    const r = await request.get(`https://${p.link}`, { timeout: 30_000, maxRedirects: 5 });
    expect(r.status(), p.link).toBeLessThan(400);
  }
});

test("official logo: header and footer use the SVG at 120px or wider; favicon and schema logo are set", async ({ page }) => {
  for (const width of [360, 1440]) {
    await page.setViewportSize({ width, height: 860 });
    await page.goto("./", { waitUntil: "networkidle" });
    for (const [sel, file] of [["header img", "/brand/aakruti-logo.svg"], ["footer img[alt='Aakruti Branding']", "/brand/aakruti-logo-white.svg"]]) {
      const img = page.locator(sel).first();
      await expect(img).toHaveAttribute("src", file);
      const [w, natural] = await img.evaluate((i: HTMLImageElement) => [i.getBoundingClientRect().width, i.naturalWidth]);
      expect(natural, `${file} loaded`).toBeGreaterThan(0);
      expect(w, `${sel} at ${width}px`).toBeGreaterThanOrEqual(120);
    }
  }
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", /icon\.svg/);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);
  const blocks = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t));
  const ld = blocks.flatMap((b) => b["@graph"] ?? [b]).find((b) => b["@type"] === "ProfessionalService");
  expect(ld.logo).toMatch(/\/brand\/aakruti-logo\.png$/);
  expect((await page.request.get(new URL(ld.logo).pathname)).ok()).toBe(true);
});

/* ---------------------------------------------------------------- real estate */

test("real estate: gallery filters by project, opens a lightbox and says whose work it is", async ({ page }) => {
  await page.goto("./real-estate/", { waitUntil: "networkidle" });
  const gallery = page.locator("#re-work");
  await expect(gallery).toContainText("created before Aakruti Branding");
  const total = realEstateWork.reduce((n, p) => n + p.creatives.length, 0);
  await expect(gallery.locator("[data-re-tile]")).toHaveCount(total);
  const p = realEstateWork[1];
  await gallery.getByRole("button", { name: p.name, exact: true }).click();
  await expect(gallery.locator("[data-re-tile]")).toHaveCount(p.creatives.length);
  // no rupee prices in any alt text
  for (const alt of await gallery.locator("img").evaluateAll((im) => im.map((i) => (i as HTMLImageElement).alt))) {
    expect(alt).not.toMatch(/₹|lacs?|lakh|crore|AED/i);
  }
  await gallery.locator("[data-re-tile] button").first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText(p.name);
  const first = await dialog.locator("img").getAttribute("src");
  await page.keyboard.press("ArrowRight");
  await expect(dialog.locator("img")).not.toHaveAttribute("src", first!);
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
  // these developers are team history, not Aakruti clients
  for (const proj of realEstateWork) expect(clients).not.toContain(proj.name);
});

test("real estate: Dubai band shows both clocks and a WhatsApp link with a developer message", async ({ page }) => {
  await page.goto("./real-estate/", { waitUntil: "networkidle" });
  const band = page.getByRole("region", { name: /From Vadodara to Dubai/i });
  await expect(band).toContainText("Dubai · GST");
  await expect(band.locator("text=/^\\d{2}:\\d{2}$/")).toHaveCount(2);
  const href = await band.getByRole("link", { name: /Talk about your project/ }).getAttribute("href");
  expect(href).toContain("https://wa.me/919714846982?text=");
  expect(decodeURIComponent(href!.split("text=")[1])).toContain("real estate developer");
});
