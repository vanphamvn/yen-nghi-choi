// The English page in real browsers; it runs with the config of Chuyện ở Yên.
import { test as base, expect } from "@playwright/test";

const PAGE = "/choi/chuyen-o-yen-english/";
const test = base.extend({ context: async ({ context }, use) => {
  await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
  await use(context);
} });
const film = page => page.locator("#film");
const plays = page => expect.poll(() => film(page).evaluate(v => !v.paused && v.currentTime > .3 && v.videoWidth === 720 && v.videoHeight === 1280), { timeout: 15_000 }).toBe(true);
const card = (page, id) => page.locator(`[data-goi="${id}"]:visible`).first();

for (const [width, height] of [[320, 640], [390, 844], [768, 1024], [1440, 900]]) test(`${width}x${height}: rows and player fit`, async ({ page }) => {
  await page.setViewportSize({ width, height });
  await page.goto(PAGE);
  const wide = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  expect(await wide()).toBe(0);
  await card(page, "im-at-the-gate").click();
  await plays(page);
  expect(await wide()).toBe(0);
  for (const id of ["#film", "#close", "#next"]) { const b = await page.locator(id).boundingBox(); expect(b.y, id).toBeGreaterThanOrEqual(0); expect(b.y + b.height, id).toBeLessThanOrEqual(height); }
  await page.locator("summary").click();
  await expect(page.locator("#words")).toContainText("I'm coming!");
  await expect(page.locator("#words")).toContainText("tao qua!");
});

test("every film plays", async ({ page }) => {
  test.setTimeout(400_000);
  await page.clock.setFixedTime(new Date("2027-01-04T08:00:00+07:00"));
  await page.goto(PAGE);
  const ids = await page.locator("[data-video]").evaluateAll(all => all.map(one => one.dataset.video));
  expect(ids.length).toBe(83);
  for (const id of ids) { await page.goto(PAGE + "#" + id); await page.reload(); await film(page).evaluate(v => { v.muted = true; return v.play(); }); await plays(page); }
});

test("a story is sent with the address of this page, and the address opens it", async ({ page }) => {
  await page.addInitScript(() => { navigator.share = async data => { window.sent = data; }; });
  await page.goto(PAGE);
  await card(page, "act-natural").click();
  await page.locator("#gui").click();
  expect((await page.evaluate(() => window.sent)).url).toBe("https://yencafeday.com/choi/chuyen-o-yen-english/#act-natural");
  await page.goto(PAGE + "#act-natural"); await page.reload();
  await expect(page.locator("#ten")).toHaveText("Act Natural");
});

for (const [when, count] of [["2027-01-03T23:59:00+07:00", 72], ["2027-01-04T00:01:00+07:00", 83]]) test(`at ${when} the page has ${count} films`, async ({ page }) => {
  await page.clock.setFixedTime(new Date(when));
  await page.goto(PAGE);
  await expect(page.locator("[data-video]")).toHaveCount(count);
});
