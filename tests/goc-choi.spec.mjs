// The four groups of Góc chơi in a real browser: GOC_CHOI_PORT=4893 npx playwright test -c playwright.goc-choi.config.mjs
import { test, expect } from "@playwright/test";

const HUB = "/choi/";
const NAMES = ["Cả đám", "Hai đứa", "Lười, coi thôi", "Đi một mình"];
const COUNTS = [2, 2, 2, 11]; // on show; "Hôm nay đọc gì?" waits for its books
const openShelf = page => page.route("**/doc-gi/sach.js", async route => {
  const response = await route.fetch();
  await route.fulfill({ response, body: (await response.text()).replace("YEN_SACH_AN = true", "YEN_SACH_AN = false") });
});
// the letters are wider without the web font: the harder case
test.beforeEach(({ page }) => page.route(/fonts\.(googleapis|gstatic)\.com/, route => route.abort()));

for (const [width, height] of [[320, 640], [375, 812], [768, 1024], [844, 390], [900, 800], [1440, 900]]) for (const shelf of [false, true]) {
  test(`${width}px${shelf ? ", with the book shelf open" : ""}: nothing is cut off, rows are full`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    if (shelf) await openShelf(page);
    await page.goto(HUB);
    await expect(page.locator(".games li:visible")).toHaveCount(shelf ? 18 : 17);
    const found = await page.evaluate(() => {
      const wrong = [], round = Math.round, box = node => node.getBoundingClientRect();
      if (document.documentElement.scrollWidth > innerWidth) wrong.push("page scrolls sideways");
      for (const link of document.querySelectorAll(".jump a")) { if (box(link).height < 44 || link.scrollWidth > link.clientWidth) wrong.push("link " + link.textContent); }
      for (const list of document.querySelectorAll(".games")) {
        const rows = new Map();
        for (const item of list.children) if (!item.hidden) rows.set(round(box(item).top), [...(rows.get(round(box(item).top)) ?? []), item]);
        for (const row of rows.values()) if (Math.abs(box(row[0]).left - box(list).left) > 1.5 || Math.abs(box(row.at(-1)).right - box(list).right) > 1.5) wrong.push("row " + row[0].textContent);
      }
      for (const card of document.querySelectorAll(".card")) {
        if (!card.offsetParent) continue;
        const title = box(card.querySelector("b")), words = box(card.querySelector("b + span")), whole = box(card);
        if (words.bottom > whole.bottom || words.right > whole.right || title.top < whole.top || title.bottom > words.top) wrong.push("words " + card.textContent);
      }
      return wrong;
    });
    expect(found).toEqual([]);
  });
}

test("the four names are on the first screen of a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto(HUB);
  for (const name of NAMES) await expect(page.locator(".jump a", { hasText: name })).toBeInViewport({ ratio: 1 });
});

test("a screen reader gets four named groups, each a heading and a list", async ({ page }) => {
  await page.goto(HUB);
  for (const [at, name] of NAMES.entries()) {
    const group = page.getByRole("region", { name, exact: true });
    await expect(group.getByRole("heading", { level: 2, name, exact: true })).toBeVisible();
    await expect(group.getByRole("list").getByRole("link")).toHaveCount(COUNTS[at]);
  }
  await expect(page.getByRole("navigation").getByRole("link")).toHaveText(NAMES);
});

test("with the keyboard: a group link brings you to its group, and Tab goes on to its first card", async ({ page, browserName }) => {
  const tab = browserName === "webkit" ? "Alt+Tab" : "Tab"; // Safari reaches links with Option+Tab
  await page.goto(HUB);
  for (const [at, first] of ["/choi/keo-tuan/", "/choi/hieu-nhau/", "/choi/chuyen-o-yen/", "/choi/xin/"].entries()) {
    await page.locator(".jump a").nth(at).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".group h2").nth(at)).toBeFocused();
    await expect(page.locator(".group h2").nth(at)).toBeInViewport({ ratio: 1 });
    await page.keyboard.press(tab);
    await expect(page.locator(`.card[href="${first}"]`)).toBeFocused();
  }
});

test("a group link also works while the music plays, and back stays in Góc chơi", async ({ page }) => {
  await page.goto(HUB);
  await page.locator(".season-music").click();
  await page.locator(".jump a").nth(3).click();
  await expect(page).toHaveURL(/\/choi\/#mot-minh$/);
  await expect(page.locator("iframe.season-page")).toHaveCount(0);
  await page.goBack();
  await expect(page).toHaveURL(/\/choi\/$/);
  await expect(page.locator("iframe.season-page")).toHaveCount(0);
  await expect(page.locator(".season-music")).toHaveAttribute("aria-pressed", "true");
});

test.describe("without scripts", () => {
  test.use({ javaScriptEnabled: false });
  test("all groups and cards are there, and the links work", async ({ page }) => {
    await page.goto(HUB);
    for (const [at, count] of COUNTS.entries()) await expect(page.locator(".group").nth(at).locator(".card:visible")).toHaveCount(count);
    await page.locator(".jump a").nth(3).click();
    await expect(page.locator("#mot-minh")).toBeInViewport({ ratio: 1 });
    await page.locator('.card[href="/ve-mai/"]').click();
    await expect(page).toHaveURL(/\/ve-mai\/$/);
  });
});
