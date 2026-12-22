import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

// public/onewaycab/ is a copied build; scripts/patch-onewaycab.mjs must run after every copy.
test("onewaycab: no placeholder addresses, dead social links or borrowed icon", () => {
  for (const f of readdirSync("public/onewaycab", { recursive: true, withFileTypes: true })) {
    if (!f.isFile() || !/\.(html|txt|xml|js)$/.test(f.name)) continue;
    const file = join(f.parentPath, f.name);
    const text = readFileSync(file, "utf8");
    expect(text, file).not.toContain("https://example.com");
    expect(text, file).not.toMatch(/["']\/icon\.svg/);
    if (f.name.endsWith(".html")) expect(text, file).not.toContain('href="#"');
  }
});

test("onewaycab: pickup date starts today, and a search opens the fares", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.clock.setFixedTime(new Date("2027-03-10T12:00:00"));
  await page.goto("./onewaycab/", { waitUntil: "networkidle" });
  const date = page.locator("#bw-date");
  await expect(date).toHaveAttribute("min", "2027-03-10");
  await page.locator("#bw-from").fill("Ahmedabad");
  await page.locator("#bw-to").fill("Surat");
  await date.fill("2027-03-12");
  await page.getByRole("button", { name: /Find a cab/ }).click();
  await expect(page).toHaveURL(/\/onewaycab\/book\/\?.*date=2027-03-12/);
  await expect(page.getByText("Choose a car")).toBeVisible();
  expect(errors).toEqual([]);
});
