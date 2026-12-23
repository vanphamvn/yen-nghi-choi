// Còn sớm chán in a real browser: node_modules/.bin/playwright test -c playwright.con-som-chan.config.mjs
import { test as base, expect } from "@playwright/test";

const GAME = "/choi/con-som-chan/";
const CAT = ["meo", "meo", "meo", "cap", "tap"];
const REST = ["sach", "goi", "non", "dep", "binh", "binh", "ao", "ao", "ao"];
const ZIP = ["cap", "cap"];
const DAY1 = [...CAT, ...REST, ...ZIP];
const DAY2 = ["mau", "mau", "mau", ...CAT, "mau", ...REST, ...ZIP];
// The brand fonts come from Google. The tests answer for that host, so they run without internet.
const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await use(context);
  }
});

async function press(page, target) {
  await expect(page.locator("section:not([hidden]) button[aria-disabled=true]")).toHaveCount(0);
  await target.click();
}
const ticket = (page, id, words) => page.locator(`#${id} button`, { hasText: new RegExp(`^${words}$`) });

async function expectFits(page, width, where) {
  await page.waitForTimeout(30);
  const report = await page.evaluate(limit => {
    const shown = [...document.querySelectorAll("a,button,summary,p,h1,h2,h3,li,.room,.print")].filter(node => node.offsetParent && getComputedStyle(node).position !== "fixed");
    const name = node => node.tagName + "#" + node.id + "." + node.className + " " + node.textContent.slice(0, 24);
    const room = document.querySelector("#room").getBoundingClientRect();
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => node.getBoundingClientRect().right > limit || node.getBoundingClientRect().left < 0).map(name),
      small: shown.filter(node => node.matches("button,summary,.takeaway a")).filter(node => { const box = node.getBoundingClientRect(); return box.width < 43.5 || box.height < 43.5; }).map(name),
      cutThings: shown.filter(node => node.matches(".thing")).filter(node => { const box = node.getBoundingClientRect(); return box.left < room.left || box.right > room.right || box.top < room.top || box.bottom > room.bottom; }).map(name)
    };
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], small: [], cutThings: [] });
}

for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1280, 720], [1440, 900]]) {
  test.describe(width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
    test("guess, pack, see the steps, guess again, compare", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
      await page.clock.install();
      await page.goto(GAME);
      await expectFits(page, width, "start");
      await press(page, page.locator("#begin"));
      await expectFits(page, width, "guess");
      await expect(ticket(page, "tickets-1", "3 phút")).toBeInViewport({ ratio: .99 });
      await press(page, ticket(page, "tickets-1", "10 giây"));
      await expect(page.locator("#words")).toHaveText("Bạn vừa đoán xong thì mèo leo lên tập nằm.");
      await expectFits(page, width, "room");
      await expect(page.locator(".thing.cap")).toBeInViewport({ ratio: .99 });
      await page.clock.fastForward(40_000);
      for (const [at, thing] of DAY1.entries()) {
        await page.locator("." + thing).click();
        if (at === 7 || at === 13) await expectFits(page, width, "packing " + at);
      }
      await expect(page.locator("#result-title")).toHaveText(/^Mất (4\d|5\d) giây\.$|^Mất 1 phút/);
      await expect(page.locator("#joke")).toHaveText("Bạn tưởng nhanh lắm.");
      await expect(page.locator("#cheat")).toContainText("con mèo ăn gian");
      await expectFits(page, width, "result");
      await expect(page.locator("#tomorrow")).toBeInViewport({ ratio: .99 });
      await press(page, page.locator("#tomorrow"));
      await expect(page.locator("#steps li")).toHaveCount(7);
      await expect(page.locator("#steps li", { hasText: "Lượm bút màu" })).toContainText("chưa biết");
      await expect(page.locator("#steps li", { hasText: "Dỗ mèo" })).toContainText(/\d/);
      await expectFits(page, width, "steps");
      await expect(ticket(page, "tickets-2", "3 phút")).toBeInViewport({ ratio: .99 });
      await press(page, ticket(page, "tickets-2", "3 phút"));
      for (const thing of DAY2) await page.locator("." + thing).click();
      // An instant second time after a guess of three minutes: worse, and the page says so.
      await expect(page.locator("#score")).toHaveText(/^Lần hai còn lệch hơn .+\. Mèo vui lắm\.$/);
      await expect(page.locator("#honest")).toHaveText("Biết trước từng bước mà vẫn lệch. Chuyện đó cũng thường.");
      await page.locator("summary").click();
      await expect(page.locator("#receipt li")).toHaveCount(8);
      await expectFits(page, width, "end");
      await press(page, page.locator("#again"));
      await expect(page.locator("#guess-title")).toBeVisible();
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });
  });
}

test("a slow keyboard player with reduced motion loses nothing", async ({ page }) => {
  await page.clock.install();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(GAME);
  const enter = async target => { await target.focus(); await page.keyboard.press("Enter"); };
  await enter(page.locator("#begin"));
  await expect(page.locator("#guess-title")).toBeFocused();
  await enter(ticket(page, "tickets-1", "1 phút"));
  await expect(page.locator("#play-title")).toBeFocused();
  await page.clock.fastForward(400_000);
  for (const thing of DAY1) {
    await enter(page.locator("." + thing));
    // the thing may be in the bag now, but the keyboard is never dropped
    expect(await page.evaluate(() => document.activeElement !== document.body && document.activeElement.offsetParent !== null)).toBe(true);
  }
  await expect(page.locator("#result-title")).toBeFocused();
  await expect(page.locator("#result-title")).toHaveText(/^Mất [67] phút/);
  await enter(page.locator("#tomorrow"));
  await expect(page.locator("#steps li").last()).toBeVisible();
  await enter(ticket(page, "tickets-2", "7 phút"));
  await page.clock.fastForward(400_000);
  for (const thing of DAY2) await enter(page.locator("." + thing));
  await expect(page.locator("#score")).toHaveText(/^Lần hai đoán sát hơn 5 phút|^Lần hai đoán sát hơn 6 phút/);
  await expect(page.locator("#honest")).toHaveText("Lần hai dễ đoán hơn, một phần vì bạn soạn rồi.");
});

test("time stops while the page is hidden", async ({ page }) => {
  await page.clock.install();
  await page.goto(GAME);
  await press(page, page.locator("#begin"));
  await press(page, ticket(page, "tickets-1", "10 giây"));
  const hide = hidden => page.evaluate(value => { Object.defineProperty(document, "hidden", { value, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); }, hidden);
  await hide(true);
  await page.clock.fastForward(600_000);
  await hide(false);
  for (const thing of DAY1) await page.locator("." + thing).click();
  await expect(page.locator("#result-title")).toHaveText(/^Mất \d+ giây\.$/);
});

test("a double tap on a ticket does not touch the room, and the cat guards the bag", async ({ page }) => {
  await page.goto(GAME);
  await press(page, page.locator("#begin"));
  await expect(page.locator("#guess button[aria-disabled=true]")).toHaveCount(0);
  await ticket(page, "tickets-1", "10 giây").dblclick();
  await expect(page.locator("#words")).toHaveText("Bạn vừa đoán xong thì mèo leo lên tập nằm.");
  await press(page, page.locator(".cap"));
  await expect(page.locator("#words")).toHaveText("Còn thiếu: sách, tập, bút, bình nước, áo mưa.");
  for (const thing of ["meo", "meo", "meo", "sach"]) await page.locator("." + thing).click();
  await expect(page.locator("#words")).toHaveText("Cặp đang có mèo. Bế nó ra đã.");
  await expect(page.locator("#need .in")).toHaveCount(0);
});

test.describe("without scripts", () => {
  test.use({ javaScriptEnabled: false });
  test("the page explains itself", async ({ page }) => {
    await page.goto(GAME);
    await expect(page.locator("noscript p")).toBeVisible();
    await expect(page.locator("#cover")).toBeHidden(); // no empty paper where the drawing would be
    await expect(page.locator("#begin")).toBeDisabled();
  });
});
