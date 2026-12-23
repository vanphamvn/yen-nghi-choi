// Làm thử một ca in a real browser: node_modules/.bin/playwright test -c playwright.lam-thu.config.mjs
import { test as base, expect } from "@playwright/test";

const GAME = "/choi/lam-thu/";
// The brand fonts come from Google. The tests answer for that host, so they run without internet.
const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await use(context);
  }
});
const ready = page => expect(page.locator("section:not([hidden]) button[aria-disabled=true]")).toHaveCount(0);
async function press(page, target) { await ready(page); await target.click(); }
const job = (page, id) => page.locator(`.job[data-id="${id}"]`);
const slowly = page => page.waitForTimeout(750); // the calming job wants pauses

async function expectFits(page, width, where) {
  const report = await page.evaluate(limit => {
    const shown = [...document.querySelectorAll("main a,main button,main summary,main input,main p,main h1,main h2,main li,main dd")].filter(node => node.offsetParent);
    const name = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 24);
    const box = node => node.getBoundingClientRect();
    const controls = [...document.querySelectorAll("#job .actions button,#lift")].filter(node => node.offsetParent);
    const texts = [...document.querySelectorAll("#words,#note")].filter(node => node.offsetParent && node.textContent);
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => box(node).right > limit + .5 || box(node).left < -.5).map(name),
      small: shown.filter(node => node.matches("a,button,summary,input")).filter(node => box(node).width < 43.9 || box(node).height < 43.9).map(name),
      covered: controls.filter(node => texts.some(text => box(node).top < box(text).bottom - 1)).map(name),
      below: controls.filter(node => box(node).bottom > innerHeight).map(name)
    };
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], small: [], covered: [], below: [] });
}

async function drag(page, points) {
  const frame = await page.locator("#art svg").first().boundingBox();
  const move = ([x, y]) => page.mouse.move(frame.x + frame.width * x, frame.y + frame.height * y);
  await move(points[0]);
  await page.mouse.down();
  for (const point of points.slice(1)) await move(point);
  await page.mouse.up();
}

for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1280, 720], [1440, 900]]) {
  test.describe(width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });

    test("a whole shift: draw and level, keep one, swap one, change your mind", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.url()); });
      await page.goto(GAME);
      await expectFits(page, width, "start");
      await press(page, page.locator("#begin"));
      await expect(page.locator("#picked")).toBeDisabled();
      await press(page, job(page, "board"));
      await job(page, "table").click();
      await expectFits(page, width, "first choice");
      await page.locator("#picked").click();

      await expect(page.locator("#count")).toHaveText("Lượt 1/4");
      await expect(page.locator("#other")).toBeHidden(); // an empty board cannot be hung up
      await ready(page);
      await drag(page, [[.4, .3], [.42, .7], [.58, .7], [.6, .3]]);
      await expectFits(page, width, "drawing");
      const drawn = await page.locator("#art path[stroke='#fffdf6'][stroke-width='5']").getAttribute("d");
      expect(drawn.split("L").length).toBeGreaterThan(3);
      await page.locator("#other").click();
      await expect(page.locator("#words")).toContainText("Bếp làm ra y chang.");
      await expect(page.locator(`#art path[d="${drawn}"]`)).toHaveCount(2); // the drink is the drawing
      await expectFits(page, width, "served");
      await press(page, page.locator("#next"));

      await expectFits(page, width, "crooked table");
      await ready(page);
      await page.locator("#lift").fill("13");
      await page.locator("#other").click();
      await expect(page.locator("#words")).toContainText("Rùa chui vô thế");
      await press(page, page.locator("#next"));

      await expect(page.locator(".job")).toHaveCount(2);
      await press(page, job(page, "table"));
      await expect(page.locator(".job")).toHaveText(["Rót trà", "Dỗ khách"]);
      await expectFits(page, width, "swap");
      await press(page, job(page, "tea"));

      await expect(page.locator("#words")).toContainText("Bàn này rung hoài");
      await expectFits(page, width, "wobbling table");
      await press(page, page.locator("#other"));
      await expect(page.locator("#words")).toContainText("Thỏ đang rung đùi");
      await press(page, page.locator("#next"));

      // hold to pour until it runs over by itself
      await ready(page);
      const button = await page.locator("#do").boundingBox();
      await page.mouse.move(button.x + 20, button.y + 20);
      await page.mouse.down();
      await expect(page.locator("#words")).toHaveText("Trà tràn ra bàn. Vịt kêu cả nhà tới bơi.");
      await page.mouse.up();
      await expectFits(page, width, "flood");
      await press(page, page.locator("#next"));

      await expect(page.locator(".job")).toHaveText(["Vẽ bảng", "Kê bàn", "Rót trà", "Chưa biết nữa"]);
      await expectFits(page, width, "last choice");
      await press(page, job(page, "tea"));
      await expect(page.locator("#end-title")).toHaveText("Đổi ý rồi.");
      await expect(page.locator("#choices dd")).toHaveText(["Vẽ bảng, Kê bàn", "Rót trà", "Dỗ khách"]);
      await press(page, page.locator("summary"));
      await expect(page.locator("#list li")).toHaveCount(4);
      await expect(page.locator("#try")).toBeVisible();
      await expectFits(page, width, "end");
      await press(page, page.locator("#again"));
      await expect(page.locator(".job[aria-pressed=true]")).toHaveCount(0);
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });

    test("the hen, the toad and the cat", async ({ page }) => {
      await page.goto(GAME);
      await press(page, page.locator("#begin"));
      await press(page, job(page, "calm"));
      await job(page, "tea").click();
      await page.locator("#picked").click();
      await ready(page);
      // both strokes in one go: on a busy computer two separate clicks can come too far apart to count as fast
      await page.locator("#do").evaluate(button => { button.click(); button.click(); });
      await expect(page.locator("#note")).toHaveText("Quạt lẹ quá, lửa bốc thêm! Từ từ thôi.");
      await expectFits(page, width, "hen");
      for (let turn = 0; turn < 4; turn++) { await slowly(page); await page.locator("#do").click(); }
      await expect(page.locator("#words")).toContainText("Để lại một cái trứng.");
      await expectFits(page, width, "egg");
      await press(page, page.locator("#next"));
      await press(page, page.locator("#do"));
      await page.locator("#other").click();
      await expect(page.locator("#words")).toHaveText("Vịt nhảy vô ly. Ướt được hai cái chân.");
      await press(page, page.locator("#next"));
      await press(page, job(page, "calm"));
      await press(page, job(page, "board"));
      await ready(page);
      for (let turn = 0; turn < 3; turn++) { await page.locator("#do").click(); await slowly(page); }
      await expectFits(page, width, "purring cat");
      await page.locator("#do").click();
      await expect(page.locator("#words")).toHaveText("Cạp! Mèo nói một cái nữa là dư rồi.");
    });
  });
}

test("the keyboard alone, with reduced motion, at a very slow pace", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(GAME);
  const enter = async target => { await target.focus(); await page.keyboard.press("Enter"); };
  await enter(page.locator("#begin"));
  await expect(page.locator("#ask")).toBeFocused();
  await enter(job(page, "tea"));
  await enter(job(page, "table"));
  await enter(page.locator("#picked"));
  await expect(page.locator("#words")).toBeFocused();
  for (let splash = 0; splash < 6; splash++) await enter(page.locator("#do"));
  await enter(page.locator("#other"));
  await expect(page.locator("#words")).toContainText("bơi một vòng");
  await expect(page.locator("#next")).toBeFocused();
  await page.keyboard.press("Enter");
  await page.locator("#lift").focus();
  for (let step = 0; step < 13; step++) await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(3_000); // nothing runs out while you think
  await enter(page.locator("#other"));
  await expect(page.locator("#words")).toContainText("Bằng rồi!");
  await page.keyboard.press("Enter");
  await enter(job(page, "tea"));
  await enter(job(page, "board"));
  await enter(page.locator("#do"));
  await enter(page.locator("#other"));
  await expect(page.locator("#words")).toContainText("Đúng một giọt.");
  await page.keyboard.press("Enter");
  await enter(page.locator("#do")); // a line for whoever does not draw
  await enter(page.locator("#other"));
  await page.keyboard.press("Enter");
  await enter(job(page, ""));
  await expect(page.locator("#end-title")).toBeFocused();
  await expect(page.locator("#end-title")).toHaveText("Chưa biết cũng được.");
});

test("a double tap presses only one button", async ({ page }) => {
  await page.goto(GAME);
  await page.locator("#begin").dblclick();
  await expect(page.locator(".job[aria-pressed=true]")).toHaveCount(0);
  await expect(page.locator("#ask")).toBeVisible();
});

test.describe("without scripts", () => {
  test.use({ javaScriptEnabled: false });
  test("it says that it needs JavaScript", async ({ page }) => {
    await page.goto(GAME);
    await expect(page.locator("noscript p")).toHaveText("Trò này cần JavaScript để chạy.");
    await expect(page.locator("#begin")).toBeDisabled();
  });
});
