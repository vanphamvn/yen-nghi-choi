// The season music goes on from page to page: node_modules/.bin/playwright test -c playwright.season-music.config.mjs
import { test, expect } from "@playwright/test";

test.use({ viewport: { width: 390, height: 780 } });
const top = page => page.frameLocator("iframe.season-page");
// not page.goBack(): that waits for the whole page to load, and here only the frame on top changes
const back = page => page.evaluate(() => { setTimeout(() => history.back()); });
const path = page => new URL(page.url()).pathname;
// how long the one player has been running; a second player, or a restart, would show here
const player = page => page.evaluate(() => window.made.map(ctx => [ctx.state, ctx.currentTime]));

test.beforeEach(async ({ page }) => {
  await page.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
  await page.addInitScript(() => { const Real = window.AudioContext; window.made = []; window.AudioContext = class extends Real { constructor(...all) { super(...all); window.made.push(this); } }; });
  page.problems = []; page.on("pageerror", error => page.problems.push(String(error)));
});
test.afterEach(({ page }) => { expect(page.problems).toEqual([]); });

test("the same music plays on over three pages, and back again", async ({ page }) => {
  await page.goto("/choi/?theme=noel");
  await page.locator(".season-music").click();
  await page.locator('a[href="/choi/chuyen-o-yen/"]').first().click();
  await expect(top(page).locator(".season-music")).toHaveText("Tắt nhạc");
  await expect.poll(() => path(page)).toBe("/choi/chuyen-o-yen/");
  await expect(page).toHaveTitle(/Chuyện ở Yên/);
  await top(page).locator(".top .back").click();
  await expect.poll(() => path(page)).toBe("/choi/");
  await top(page).locator('a[href="/choi/chua-ai-chi/"]').first().click();
  await expect.poll(() => path(page)).toBe("/choi/chua-ai-chi/");
  const [[state, time], ...more] = await player(page);
  expect([state, more]).toEqual(["running", []]);
  await page.waitForTimeout(300);
  expect((await player(page))[0][1]).toBeGreaterThan(time);
  for (const at of ["/choi/", "/choi/chuyen-o-yen/"]) { await back(page); await expect.poll(() => path(page)).toBe(at); await expect(top(page).locator(".season-music")).toHaveText("Tắt nhạc"); }
  await back(page);
  await expect(page.locator("iframe.season-page")).toHaveCount(0);
  await expect(page.locator(".season-music")).toHaveText("Tắt nhạc");
  await expect(page.locator("h1")).toBeVisible();
  await page.evaluate(() => history.forward());
  await expect(top(page).locator(".season-music")).toHaveText("Tắt nhạc");
  expect((await player(page)).map(([is]) => is)).toEqual(["running"]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length + document.cookie.length)).toBe(0);
});

test("turned off on a later page, it stops, and links go back to normal", async ({ page }) => {
  await page.goto("/choi/?theme=nam-moi");
  await page.locator(".season-music").click();
  await page.locator('a[href="/choi/chuyen-o-yen/"]').first().click();
  await top(page).locator(".season-music").click();
  await expect(top(page).locator(".season-music")).toHaveText("Bật nhạc");
  await expect.poll(async () => (await player(page))[0][0]).toBe("closed");
  await top(page).locator(".top .back").click();
  await expect(page).toHaveURL(/\/choi\/$/);
  await expect(page.locator("iframe.season-page")).toHaveCount(0);
  await expect(page.locator("h1")).toBeVisible();
});

test("reloading a page on top shows that page, and back still works", async ({ page }) => {
  await page.goto("/choi/?theme=noel");
  await page.locator(".season-music").click();
  await page.locator('a[href="/choi/chuyen-o-yen/"]').first().click();
  await expect.poll(() => path(page)).toBe("/choi/chuyen-o-yen/");
  await expect(page).toHaveTitle(/Chuyện ở Yên/);
  await page.reload();
  await expect(page.locator("iframe.season-page")).toHaveCount(0);
  await expect(page.locator("h1")).toHaveText("Chuyện ở Yên");
  await back(page);
  await expect.poll(() => path(page)).toBe("/choi/");
  await expect(page.locator("h1")).toHaveAttribute("aria-label", "Góc chơi");
});

test("the music rests during the invitation, and links work as before without music", async ({ page }) => {
  await page.goto("/choi/?theme=noel");
  await page.locator(".season-music").click();
  // no page links to the invitation since 2026-12-29, but its address still works: the test brings its own link
  await page.evaluate(() => { const a = document.createElement("a"); a.href = "/soon/"; a.textContent = "soon"; document.querySelector(".page > .top").append(a); });
  await page.locator('a[href="/soon/"]').click();
  await expect.poll(async () => (await player(page))[0][0], { timeout: 30_000 /* a 3 MB page */ }).toBe("suspended");
  await back(page);
  await expect.poll(async () => (await player(page))[0][0]).toBe("running");
  await page.locator(".season-music").click();
  await page.locator('a[href="/choi/chua-ai-chi/"]').first().click();
  await expect(page).toHaveURL(/chua-ai-chi/);
  await expect(page.locator("iframe.season-page")).toHaveCount(0);
});

test("the homepage has no switches: New Year is a morning, Noel an evening, and other days are plain", async ({ page }) => {
  for (const [at, day, look] of [["/?theme=nam-moi", "2026-12-29", "fest ny"], ["/", "2026-12-29", "fest ny"], ["/", "2026-12-20", "fest noel dusk"], ["/", "2027-01-10", ""]]) {
    await page.clock.setFixedTime(new Date(day + "T10:00:00"));
    await page.goto(at);
    expect(await page.evaluate(() => document.body.className)).toBe(look);
    await expect(page.locator("button")).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Đường tới quán" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Tới Yên Universilly" })).toBeInViewport();
  }
});

test("the way to the café stands next to the address, and the last button is clear of the ribbon, from the smallest phone up", async ({ page }) => {
  for (const [width, height] of [[320, 640], [360, 640], [360, 800], [390, 844], [412, 915], [430, 932], [520, 900], [768, 1024], [720, 600], [844, 390], [1024, 640], [1280, 585], [1366, 650], [1440, 765], [1536, 730], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/?theme=nam-moi");
    const seen = await page.evaluate(() => { const box = q => document.querySelector(q).getBoundingClientRect(), map = box(".map");
      // the real font is not loaded here, and the one in its place is wider: "MỞ CỬA" is 3.9em wide in Fraunces
      const word = box('#words').left + 3.9 * parseFloat(getComputedStyle(document.querySelector('#words')).fontSize), info = box('.info'), side = info.top < box('#words').bottom;
      return { free: side ? info.left - word : 99, beside: map.left - box('.place b').right, level: Math.abs(map.top + map.bottom - box('.place b').top - box('.place b').bottom) / 2, above: box('.tape').top - box('.play').bottom, tall: map.height, wide: document.documentElement.scrollWidth - innerWidth }; });
    expect(seen.free, width + "").toBeGreaterThanOrEqual(8);
    expect(seen.beside, width + "").toBeGreaterThanOrEqual(8); expect(seen.level, width + "").toBeLessThan(4); expect(seen.above, width + "").toBeGreaterThanOrEqual(8);
    expect(seen.tall).toBeGreaterThanOrEqual(44); expect(seen.wide).toBeLessThanOrEqual(0);
  }
});

test("a link to the homepage stops the music, because nothing there could", async ({ page }) => {
  await page.goto("/choi/?theme=nam-moi");
  await page.locator(".season-music").click();
  await page.locator('a[href="/choi/chuyen-o-yen/"]').first().click();
  await expect(top(page).locator(".season-music")).toHaveText("Tắt nhạc");
  await top(page).locator("body").evaluate(body => { const a = document.createElement("a"); a.href = "/"; a.id = "home-link"; a.textContent = "home"; a.style.cssText = "position:fixed;z-index:99;top:0;left:0"; body.append(a); });
  await top(page).locator("#home-link").click();
  await expect.poll(() => path(page)).toBe("/");
  await expect(page.locator("iframe.season-page")).toHaveCount(0);
  await expect(page.locator("#words")).toBeVisible();
});
