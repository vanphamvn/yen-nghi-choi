// The playable book Range in a real browser: node_modules/.bin/playwright test -c playwright.lam-thu.config.mjs
import { test as base, expect } from "@playwright/test";

const BOOK = "/choi/doc-sach/range/";
// The brand fonts come from Google. The tests answer for that host, so they run without internet.
const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await use(context);
  }
});
const ready = page => expect(page.locator("section:not([hidden]) button[aria-disabled=true]")).toHaveCount(0);
async function press(page, target) { await ready(page); await target.click(); }

async function expectFits(page, width, where) {
  const report = await page.evaluate(limit => {
    const shown = [...document.querySelectorAll("main a,main button,main summary,main p,main h1,main h2,main h3,main li")].filter(node => node.offsetParent);
    const name = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 24);
    const box = node => node.getBoundingClientRect();
    const buttons = [...document.querySelectorAll("#place .actions button")].filter(node => node.offsetParent);
    const texts = [...document.querySelectorAll("#words,#tip")].filter(node => node.offsetParent && node.textContent);
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => box(node).right > limit + .5 || box(node).left < -.5).map(name),
      cut: buttons.filter(node => node.scrollWidth > node.clientWidth + 1).map(name),
      small: shown.filter(node => node.matches("a,button,summary")).filter(node => box(node).width < 43.9 || box(node).height < 43.9).map(name),
      covered: buttons.filter(node => texts.some(text => box(node).top < box(text).bottom - 1)).map(name),
      below: buttons.filter(node => box(node).bottom > innerHeight).map(name)
    };
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], cut: [], small: [], covered: [], below: [] });
}

// Rock with the mouse or a finger, without letting go. The page stops listening when the thing comes loose.
async function rock(page, turns) {
  await ready(page);
  const frame = await page.locator("#art").boundingBox();
  const middle = frame.x + frame.width / 2, y = frame.y + frame.height / 2;
  await page.mouse.move(middle, y);
  await page.mouse.down();
  for (let turn = 0; turn < turns; turn++) await page.mouse.move(middle + (turn % 2 ? 45 : -45), y, { steps: 4 });
  await page.mouse.up();
}

for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1280, 720], [1440, 900]]) {
  test.describe("Range, " + width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });

    test("rock the hammock, then free three stuck things the same way", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.url()); });
      await page.goto(BOOK);
      await expectFits(page, width, "cover");
      await press(page, page.locator("#begin"));
      await expect(page.locator("#pull")).toBeHidden();
      await expect(page.locator("#tip")).toHaveText("Đưa võng qua trái, rồi qua phải.");
      await rock(page, 6);
      await expect(page.locator("#words")).toContainText("Vịt con ngủ rồi.");
      await expectFits(page, width, "asleep");
      await press(page, page.locator("#next"));

      // a straight pull, by button and by finger, frees nothing
      await press(page, page.locator("#pull"));
      await expect(page.locator("#tip")).toHaveText("Kéo thẳng: củ cải kéo ngược lại.");
      await expectFits(page, width, "radish");
      const frame = await page.locator("#art").boundingBox();
      await page.mouse.move(frame.x + frame.width / 2, frame.y + frame.height - 8);
      await page.mouse.down();
      await page.mouse.move(frame.x + frame.width / 2, frame.y + 8, { steps: 6 });
      await page.mouse.up();
      await expect(page.locator("#words")).toHaveText("Thỏ nhổ hoài không lên.");
      await rock(page, 6);
      await expect(page.locator("#words")).toContainText("Lên rồi!");
      await press(page, page.locator("#next"));

      await rock(page, 4);
      await expect(page.locator("#tip")).toHaveText("Bánh xe leo lên một nửa rồi!");
      await expectFits(page, width, "cart");
      await rock(page, 2);
      await expect(page.locator("#words")).toContainText("Xe vọt lên");
      await press(page, page.locator("#next"));
      await rock(page, 6);
      await expect(page.locator("#words")).toContainText("hai mươi cái muỗng");
      await expectFits(page, width, "drawer");
      await press(page, page.locator("#next"));
      await expect(page.locator("#result")).toContainText("đổi qua lắc như đưa võng");
      await press(page, page.locator("summary"));
      await expectFits(page, width, "end");
      await press(page, page.locator("#again"));
      await expect(page.locator("#count")).toHaveText("Chỗ 1/4");
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });
  });
}

test("Range: the keyboard, reduced motion, and the honest endings", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(BOOK);
  const enter = async target => { await target.focus(); await page.keyboard.press("Enter"); };
  await enter(page.locator("#begin"));
  for (const pulls of [0, 3]) {
    for (let place = 0; place < 4; place++) {
      await expect(page.locator("#words")).toBeFocused();
      if (place === 1) for (let turn = 0; turn < pulls; turn++) await enter(page.locator("#pull"));
      if (place === 1 && pulls) await expect(page.locator("#tip")).toContainText("Nhớ cái võng hông?");
      await enter(page.locator("#left"));
      await page.keyboard.press("Enter"); // the same side twice does not count
      for (let turn = 1; turn < 6; turn++) {
        await expect(page.locator("#next")).toBeHidden();
        await enter(page.locator(turn % 2 ? "#right" : "#left"));
      }
      await expect(page.locator("#next")).toBeFocused();
      await page.keyboard.press("Enter");
    }
    await expect(page.locator("#end-title")).toBeFocused();
    await expect(page.locator("#result")).toContainText(pulls ? "phải nhắc cái võng" : "mang chiêu đưa võng qua xài luôn");
    await enter(page.locator("#again"));
  }
});

test("Range: a double tap presses only one button", async ({ page }) => {
  await page.goto(BOOK);
  await page.locator("#begin").dblclick();
  await expect(page.locator("#tip")).toHaveText("Đưa võng qua trái, rồi qua phải.");
});

test("Range: the game leads to it, and without scripts it says so", async ({ page, browser, baseURL }) => {
  await page.goto("/choi/lam-thu/");
  await expect(page.locator("#try")).toHaveAttribute("href", BOOK);
  const plain = await browser.newPage({ javaScriptEnabled: false });
  await plain.goto(baseURL + BOOK);
  await expect(plain.locator("noscript p")).toHaveText("Trang này cần JavaScript để chạy.");
  await expect(plain.locator("#begin")).toBeDisabled();
  await plain.close();
});
