import { expect, test, type Page } from "@playwright/test";
import { company, films, filmCats, products, socialClients, stats } from "../lib/content";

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

test("loads with no console errors, failed requests or broken images", async ({ page }) => {
  const problems: string[] = [];
  page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
  page.on("console", (m) => m.type() === "error" && problems.push(`console: ${m.text()}`));
  page.on("response", (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
  page.on("requestfailed", (r) => {
    const err = r.failure()?.errorText ?? "";
    // media requests are aborted on purpose when a preview video is paused or replaced
    if (!/ERR_ABORTED/.test(err)) problems.push(`failed ${r.url()} ${err}`);
  });

  await page.goto("./", { waitUntil: "networkidle" });
  await expect(page).toHaveTitle(/Aakruti Branding/);
  await scrollThrough(page);
  // lazy images in the films grid and social wall: force them in, then check they decoded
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
  // an empty alt is only fine for decoration that is hidden from assistive tech or sits next to visible text
  const meaningfulWithoutAlt = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLImageElement>("#design img, #apps img, #about img[src*='umang']")]
      .filter((i) => !i.alt.trim())
      .map((i) => i.src),
  );
  expect(meaningfulWithoutAlt).toEqual([]);

  expect(problems).toEqual([]);
});

for (const width of [360, 768, 1440]) {
  test(`no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 860 });
    await page.goto("./", { waitUntil: "networkidle" });
    await scrollThrough(page, 500);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test("stats band counts up to the CLAUDE.md numbers", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });
  await scrollToEl(page, "section[aria-label='Aakruti in numbers']");
  await page.waitForTimeout(3000);
  const values = await page.locator("[data-count]").allTextContents();
  expect(values).toEqual(stats.map((s) => String(s.value)));
});

test("film filters, player dialog and scroll lock", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });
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
    await expect(video).toHaveAttribute("src", `films/f${first.id}.mp4`);
    await expect
      .poll(() => video.evaluate((v: HTMLVideoElement) => v.readyState >= 2 && !v.error), { message: `film loads (${how})` })
      .toBe(true);
    await close();
    await expect(dialog, `dialog closes via ${how}`).not.toHaveAttribute("open", "");
    expect(await canScroll(), `page scrolls again after closing via ${how}`).toBe(true);
  }
});

test("contact form blocks an empty name and builds the WhatsApp message", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });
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
  // fallback link for when pop-ups are blocked
  await expect(form.getByRole("link", { name: "Open WhatsApp" })).toHaveAttribute("href", opened[0]);
});

test("desktop nav lands each section under the header", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const label of ["About", "Services", "Process", "Work", "Clients", "Contact"]) {
    await nav.getByRole("link", { name: label, exact: true }).click();
    await page.waitForTimeout(2200);
    const top = await page.evaluate((l) => {
      const el = document.querySelector(`#${l.toLowerCase()}`)!;
      return el.getBoundingClientRect().top;
    }, label);
    // Lenis offsets anchors by the header height; pinned sections may sit at 0
    expect(top, `${label} top`).toBeGreaterThanOrEqual(-4);
    expect(top, `${label} top`).toBeLessThanOrEqual(130);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(400);
  }
});

test("mobile menu opens, navigates and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./", { waitUntil: "networkidle" });
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  const menu = page.locator("#mobile-nav");
  await expect(menu).toBeVisible();
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();

  await page.getByRole("button", { name: "Open menu" }).click();
  await menu.getByRole("link", { name: "Process" }).click();
  await expect(menu).toBeHidden();
  await page.waitForTimeout(2200);
  const top = await page.evaluate(() => document.querySelector("#process")!.getBoundingClientRect().top);
  expect(top).toBeGreaterThanOrEqual(-4);
  expect(top).toBeLessThanOrEqual(130);
});

test("skip link is the first stop and jumps to main", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

test("with reduced motion nothing is left hidden", async ({ browser, baseURL }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(baseURL!, { waitUntil: "networkidle" });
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

test("contact links, social handles and no prices or parked-domain links", async ({ page }) => {
  await page.goto("./", { waitUntil: "networkidle" });
  const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href")!));

  expect(hrefs.some((h) => h.startsWith("https://wa.me/919714846982"))).toBe(true);
  expect(hrefs.filter((h) => h.startsWith("https://wa.me/")).every((h) => h.startsWith("https://wa.me/919714846982"))).toBe(true);
  expect(hrefs).toContain(company.phoneHref);
  expect(hrefs).toContain(`mailto:${company.email}`);
  expect(hrefs).toContain(company.behance);
  for (const c of socialClients) expect(hrefs).toContain(`https://www.instagram.com/${c.handle}/`);
  for (const p of products) if (p.link) expect(hrefs).toContain(`https://${p.link}`);

  // CLAUDE.md rule 9: the parked domain is never a link (the email address is fine)
  expect(hrefs.filter((h) => /aakrutibranding\.com/.test(h) && !h.startsWith("mailto:"))).toEqual([]);
  // CLAUDE.md rule 1: no prices in the page text
  const body = await page.evaluate(() => document.body.innerText);
  expect(body).not.toMatch(/₹\s?\d|\bRs\.?\s?\d|\bINR\b|\$\s?\d/);
  // every external link opens safely in a new tab
  const unsafe = await page.$$eval("a[target=_blank]", (as) =>
    (as as HTMLAnchorElement[]).filter((a) => !/noopener/.test(a.rel)).map((a) => a.href),
  );
  expect(unsafe).toEqual([]);
});

test("SEO basics: meta, Open Graph, JSON-LD, robots and sitemap", async ({ page, request, baseURL }) => {
  await page.goto("./", { waitUntil: "domcontentloaded" });
  const desc = await page.getAttribute("meta[name=description]", "content");
  expect(desc?.length ?? 0).toBeGreaterThan(50);
  const og = await page.getAttribute("meta[property='og:image']", "content");
  expect(og).toMatch(/^https:\/\/.+\/og\.png$/);
  const site = process.env.E2E_SITE;
  if (site) expect(og!.startsWith(site)).toBe(true);
  const ld = await page.locator("script[type='application/ld+json']").first().textContent();
  const json = JSON.parse(ld!);
  expect(json.address?.addressLocality).toBe("Vadodara");
  for (const path of ["robots.txt", "sitemap.xml", "og.png"]) {
    const r = await request.get(new URL(path, baseURL).toString());
    expect(r.status(), path).toBe(200);
  }
});

test("every 'Visit live' product link responds", async ({ request }) => {
  test.skip(!!process.env.E2E_OFFLINE, "external network not available");
  for (const p of products) {
    if (!p.link) continue;
    const r = await request.get(`https://${p.link}`, { timeout: 30_000, maxRedirects: 5 });
    expect(r.status(), p.link).toBeLessThan(400);
  }
});

for (const width of [360, 1440]) {
  test(`Why card hover: the colour drop never covers text (${width}px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("./", { waitUntil: "networkidle" });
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
        // the part of the drop that is actually visible inside the card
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
  test(`every service card can be reached at ${width}px${reduce ? " with reduced motion" : ""}`, async ({ browser, baseURL }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: reduce ? "reduce" : "no-preference" });
    const page = await ctx.newPage();
    await page.goto(baseURL!, { waitUntil: "networkidle" });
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
      // native horizontal scroll: bring each card into view the way a keyboard or touch user would
      for (let i = 0; i < total; i++) {
        // like a swipe that snaps to the card's start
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
