// Góc chơi in a real browser: GOC_CHOI_PORT=4893 npx playwright test -c playwright.goc-choi.config.mjs
// Only the videos are online since 2026-12-27. The tests for the four groups of games are in Git: docs/OFFLINE.md
import { test, expect } from "@playwright/test";

const HUB = "/choi/", NAME = "Coi gì đây", CARDS = ["/choi/chuyen-o-yen/", "/choi/chua-ai-chi/", "/choi/yen-universilly/"];
// the letters are wider without the web font: the harder case
test.beforeEach(({ page }) => page.route(/fonts\.(googleapis|gstatic)\.com/, route => route.abort()));

for (const [width, height] of [[320, 640], [375, 812], [768, 1024], [844, 390], [900, 800], [1440, 900]]) {
  test(`${width}px: nothing is cut off, the row is full`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(HUB);
    await expect(page.locator(".games li:visible")).toHaveCount(CARDS.length);
    const found = await page.evaluate(() => {
      const wrong = [], title1 = document.querySelector("h1").getBoundingClientRect();
      if (title1.right > innerWidth || [...document.querySelectorAll("h1 > *")].some((n, k, all) => k && n.getBoundingClientRect().left < all[k - 1].getBoundingClientRect().right - 2)) wrong.push("title");
      const round = Math.round, box = node => node.getBoundingClientRect();
      if (document.documentElement.scrollWidth > innerWidth) wrong.push("page scrolls sideways");
      for (const list of document.querySelectorAll(".games")) {
        const rows = new Map();
        for (const item of list.children) rows.set(round(box(item).top), [...(rows.get(round(box(item).top)) ?? []), item]);
        for (const row of rows.values()) if (Math.abs(box(row[0]).left - box(list).left) > 1.5 || Math.abs(box(row.at(-1)).right - box(list).right) > 1.5) wrong.push("row " + row[0].textContent);
      }
      for (const card of document.querySelectorAll(".card")) {
        const title = box(card.querySelector("b")), words = box(card.querySelector("b + span")), whole = box(card);
        if (words.bottom > whole.bottom || words.right > whole.right || title.top < whole.top || title.bottom > words.top) wrong.push("words " + card.textContent);
      }
      return wrong;
    });
    expect(found).toEqual([]);
  });
}

test("a screen reader gets the title, one named group and a list", async ({ page }) => {
  await page.goto(HUB);
  const group = page.getByRole("region", { name: NAME, exact: true });
  await expect(page.getByRole("heading", { level: 1, name: "Góc Yên chơi", exact: true })).toBeVisible();
  const sign = await page.getByRole("link", { name: "Yên Coffee & Tea, về trang chủ" }).boundingBox();
  expect(Math.min(sign.width, sign.height)).toBeGreaterThanOrEqual(44);
  await expect(group.getByRole("list").getByRole("link")).toHaveCount(CARDS.length);
});

test.describe("without scripts", () => {
  test.use({ javaScriptEnabled: false });
  test("the cards are there, and the links work", async ({ page }) => {
    for (const card of CARDS) {
      await page.goto(HUB);
      await page.locator(`.card[href="${card}"]`).click();
      await expect(page).toHaveURL(new RegExp(card + "$"));
    }
  });
});
