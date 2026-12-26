// The menu in real browsers, with sample data: node_modules/.bin/playwright test -c playwright.thuc-don.config.mjs
// Pictures of the sample menu for a person to look at: add SHOTS=some/folder.
import { test as base, expect } from "@playwright/test";
import { readFileSync } from "node:fs";

const sample = readFileSync(new URL("./fixtures/thuc-don-mau.js", import.meta.url), "utf8");
const photo = readFileSync(new URL("../assets/quan/cong-quan.webp", import.meta.url)); // a real picture of the café, standing in for a drink
const SIZES = [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1440, 900]];
const test = base.extend({
  list: [sample, { option: true }],
  context: async ({ context, list }, use) => {
    await context.route(/^https:\/\/fonts\./, (route) => process.env.SHOTS ? route.continue() : route.fulfill({ contentType: "text/css", body: "" }));
    if (list) await context.route("**/thuc-don/drinks.js", (route) => route.fulfill({ contentType: "text/javascript; charset=utf-8", body: list }));
    await context.route("**/thuc-don/anh/mau.webp", (route) => route.fulfill({ contentType: "image/webp", body: photo }));
    await use(context);
  }
});
// the season follows the date, so every test names its day
const open = async (page, day = "2027-02-10T10:00:00") => { await page.clock.setFixedTime(new Date(day)); await page.goto("/thuc-don/"); };
const shot = async (page, info, name) => { if (process.env.SHOTS) { await page.evaluate(async () => { document.querySelectorAll('.photo').forEach((i) => { i.loading = 'eager'; }); await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); }); await page.screenshot({ path: `${process.env.SHOTS}/${name}-${info.project.name}.png`, fullPage: true }); } };

const problems = (page, width) => page.evaluate((limit) => {
  const seen = [...document.querySelectorAll(".page *")].filter((n) => n.offsetParent && !n.closest(".season-lights,.season-fall"));
  const label = (n) => n.tagName + "." + n.className + " " + n.textContent.slice(0, 30);
  return {
    page: document.documentElement.scrollWidth,
    outside: seen.filter((n) => { const b = n.getBoundingClientRect(); return b.right > limit + .5 || b.left < -.5; }).map(label),
    small: seen.filter((n) => n.matches("a,button")).filter((n) => { const b = n.getBoundingClientRect(); return b.width < 43.9 || b.height < 43.9; }).map(label),
    tiny: seen.filter((n) => n.matches("p,span,b,a,h2") && n.textContent.trim() && parseFloat(getComputedStyle(n).fontSize) < 14).map(label),
    overlap: [...document.querySelectorAll(".line")].filter((n) => n.querySelector(".name").getBoundingClientRect().right > n.querySelector(".price").getBoundingClientRect().left).map(label)
  };
}, width);
const fine = (width) => ({ page: width, outside: [], small: [], tiny: [], overlap: [] });

for (const [width, height] of SIZES) {
  for (const [season, day] of [["", "2027-02-10T10:00:00"], ["noel", "2026-12-23T10:00:00"]]) {
    test(`fits ${width}px ${season || "on an ordinary day"}`, async ({ page }, info) => {
      await page.setViewportSize({ width, height });
      await open(page, day);
      await expect(page.locator(".drink")).toHaveCount(11);
      if (season) await expect(page.locator(".top .season-btn")).toBeVisible();
      expect(await problems(page, width)).toEqual(fine(width));
      const lefts = await page.evaluate(() => ["h1", ".when", "#jump", "#sheet", "#caffeine", ".visit"].map((q) => Math.round(document.querySelector(q).getBoundingClientRect().left)));
      expect(new Set(lefts).size, "one left edge: " + lefts).toBe(1);
      if ([320, 390, 1440].includes(width)) await shot(page, info, `mau-${width}${season && "-" + season}`);
    });
  }
}

test("shows only confirmed drinks, their price, and the mark the owner confirmed", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await open(page);
  await expect(page.locator("#sheet h2")).toHaveText(["Nhóm mẫu A", "Nhóm mẫu B", "Nhóm mẫu C tên hơi dài", "Nhóm mẫu D"]);
  await expect(page.locator("#sheet")).not.toContainText("ẨN");
  const row = (name) => page.locator(".drink", { hasText: name });
  await expect(row("MẪU món thường").locator(".price")).toHaveText("11.000đ");
  await expect(page.locator(".mark")).toHaveCount(3);
  await expect(row("MẪU không caffeine").locator(".mark")).toHaveText("Không caffeine");
  for (const name of ["MẪU món thường", "MẪU chưa biết caffeine"]) await expect(row(name).locator(".mark")).toHaveCount(0);
  await expect(page.locator("#caffeine")).toBeVisible();
  await expect(row("dấu lạ").locator(".name")).toHaveText("MẪU <b>dấu lạ</b> & ký tự");
  await expect(page.locator("#empty")).toBeHidden();
  expect(errors).toEqual([]);
});

test("a photo shows, a broken one leaves no gap, and most drinks have none", async ({ page }) => {
  await open(page);
  await page.locator(".drink", { hasText: "MẪU hình bị lỗi" }).scrollIntoViewIfNeeded();
  await expect(page.locator(".drink img")).toHaveCount(1);
  expect(await page.locator(".drink img").evaluate(async (img) => { await img.decode(); return img.naturalWidth > 0; })).toBe(true);
});

test("a group link lands on its group, by keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await open(page);
  const link = page.getByRole("navigation", { name: "Các nhóm món" }).getByRole("link", { name: "Nhóm mẫu C tên hơi dài" });
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Nhóm mẫu C tên hơi dài" })).toBeInViewport();
});

test("opens inside the site's own frame, as the music does", async ({ page }) => {
  await page.goto("/choi/");
  await page.evaluate(() => { const f = document.createElement("iframe"); f.id = "in"; f.src = "/thuc-don/"; document.body.append(f); });
  await expect(page.frameLocator("#in").locator(".drink")).toHaveCount(11);
});

test("without JavaScript there is still a way to ask", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/thuc-don/");
  await expect(page.locator("noscript .empty, .empty:visible").first()).toBeVisible();
  await expect(page.locator(".call")).toBeVisible();
  await context.close();
});

const oneGroup = 'export const DRINKS = [{ group: "Nhóm mẫu", name: "MẪU một món", price: 20000, sold: true, caffeine: null, about: "", photo: "" }];';
for (const [name, list] of [["the list as it is in the repository", ""], ["an empty list", "export const DRINKS = [];"], ["only hidden drinks", oneGroup.replace("true", "false")], ["a typing mistake in the list", "export const DRINKS = [ { name: "]]) {
  test.describe(name, () => {
    test.use({ list });
    test("says to call instead", async ({ page }, info) => {
      const { DRINKS } = await import("../thuc-don/drinks.js");
      test.skip(!list && DRINKS.length > 0, "the live list has drinks now");
      for (const width of [320, 390, 1440]) {
        await page.setViewportSize({ width, height: 800 });
        await open(page);
        await expect(page.locator("#empty")).toBeVisible();
        for (const gone of ["#sheet", "#jump", "#caffeine"]) await expect(page.locator(gone)).toBeHidden();
        expect(await problems(page, width)).toEqual(fine(width));
        const left = (q) => page.locator(q).evaluate((n) => Math.round(n.getBoundingClientRect().left));
        expect(await left("#empty"), "the note lines up with the title").toBe(await left("h1"));
        if (!list) await shot(page, info, `trong-${width}`);
      }
    });
  });
}

test.describe("one group", () => {
  test.use({ list: oneGroup });
  test("needs no group links", async ({ page }) => {
    await open(page);
    await expect(page.locator(".drink")).toHaveCount(1);
    await expect(page.locator("#jump")).toBeHidden();
    await expect(page.locator("#caffeine")).toBeHidden();
  });
});
