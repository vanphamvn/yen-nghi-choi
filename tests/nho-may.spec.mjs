// Nhờ máy làm giùm in a real browser: node_modules/.bin/playwright test -c playwright.nho-may.config.mjs
import { test as base, expect } from "@playwright/test";

const GAME = "/choi/nho-may/";
const STEPS = { suada: ["sua", "phin", "nuoc", "da"], tratac: ["duong", "tra", "nuoc", "da", "tac"], cacao: ["cacao", "nuoc", "sua", "da"] };
const DAY = ["suada", "tratac", "cacao"], NIGHT = ["tratac", "suada", "cacao"];
// The brand fonts come from Google. The tests answer for that host, so they run without internet.
const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await use(context);
  }
});

const calm = page => expect(page.locator("section:not([hidden]) button[aria-disabled=true]")).toHaveCount(0);
async function press(page, target) { await calm(page); await page.locator(target).click(); }
const thing = item => `[data-item=${item}]`;

async function drag(page, item, to = "#glass") {
  const from = await page.locator(thing(item)).boundingBox();
  const goal = await page.locator(to).boundingBox();
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(goal.x + goal.width / 2, goal.y + goal.height / 2, { steps: 5 });
  await page.mouse.up();
}

async function expectFits(page, width, where) {
  const report = await page.evaluate(limit => {
    const shown = [...document.querySelectorAll("a,button,summary,p,h1,h2,li,.counter")].filter(node => node.offsetParent && !node.matches(".spoken"));
    const name = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 24);
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => node.getBoundingClientRect().right > limit || node.getBoundingClientRect().left < 0).map(name),
      small: shown.filter(node => node.matches("button,summary,.actions a,.top a")).filter(node => { const box = node.getBoundingClientRect(); return box.width < 43.9 || box.height < 43.9; }).map(name),
      cut: [...document.querySelectorAll(".tray span,.helps button")].filter(node => node.offsetParent && node.scrollWidth > (node.closest(".tray button") || node).clientWidth + 1).map(name)
    };
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], small: [], cut: [] });
}
async function expectReachable(page, where) {
  for (const button of await page.locator("#play button:visible").all()) await expect(button, where).toBeInViewport({ ratio: .98 });
}

for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1280, 720], [1440, 900]]) {
  test.describe(width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
    test("hint, own hands and machine by day, then the dark", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
      await page.goto(GAME);
      await expectFits(page, width, "start");
      await press(page, "#begin");
      // a hint, then the drink by dragging
      await expect(page.locator("#order")).toHaveText("Vịt: Cho mình ly cà phê sữa đá.");
      await calm(page);
      await expectReachable(page, "first order");
      await drag(page, "phin");
      await expect(page.locator("#note")).toHaveText("Phin đậy kín miệng ly rồi. Sữa vô đường nào?");
      await page.locator("#hint").click();
      await expect(page.locator("#note")).toContainText("Vậy thứ gì phải vô trước?");
      await expectFits(page, width, "hint");
      await expectReachable(page, "hint");
      for (const item of STEPS.suada) await drag(page, item);
      await expect(page.locator("#note")).toHaveText("Vịt: Nghe máy nhắc hoài. Mà ngon.");
      await press(page, "#next");
      // by tapping, without help
      await calm(page);
      for (const item of STEPS.tratac) await page.locator(thing(item)).click();
      await expect(page.locator("#note")).toHaveText("Mèo: Vừa chua vừa ngọt. Duyệt.");
      await expect(page.locator("#next")).toBeInViewport({ ratio: 1 });
      await press(page, "#next");
      // the machine
      await press(page, "#make");
      await expect(page.locator("#note")).toHaveText("Gà: Máy giỏi ghê. Xin một cái về nhà.");
      await press(page, "#next");
      await expect(page.locator("#cut-title")).toHaveText("Phụt. Cúp điện!");
      await expectFits(page, width, "power cut");
      await press(page, "#light");
      for (const [at, id] of NIGHT.entries()) {
        await expect(page.locator("#count")).toHaveText(`Khách ${at + 1}/3`);
        await expect(page.locator("#helps")).toBeHidden();
        await expect(page.locator("#water")).toBeHidden();
        await calm(page);
        if (id === "cacao") {
          await page.locator(thing("da")).click();
          await expect(page.locator("#note")).toHaveText("Bột mà gặp lạnh là vón cục liền.");
          await expectFits(page, width, "slip in the dark");
          await expectReachable(page, "slip in the dark");
        }
        for (const item of STEPS[id]) await page.locator(thing(item)).click();
        await press(page, "#next");
      }
      await expect(page.locator("#score")).toHaveText("Trong tối, bạn pha trúng ngay 2 trên 3 ly");
      await expect(page.locator("#list li")).toContainText(["Có điện: xin gợi ýCúp điện: trúng ngay", "Có điện: tự phaCúp điện: trúng ngay", "Có điện: máy làmCúp điện: lộn 1 lần"]);
      await expect(page.locator("#line")).toHaveText(/biết mình chưa biết\.$/);
      await expect(page.locator("#page")).not.toHaveClass(/dark/);
      await page.locator("summary").click();
      await expectFits(page, width, "end");
      await press(page, "#again");
      await expect(page.locator("#count")).toHaveText("Khách 1/3");
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });
  });
}

test("a drag that misses puts the thing back, and nothing goes in twice", async ({ page }) => {
  await page.goto(GAME);
  await press(page, "#begin");
  await calm(page);
  await drag(page, "sua", "#order");
  await expect(page.locator("#inside")).toHaveText("Ly đang trống.");
  await drag(page, "sua");
  await drag(page, "sua");
  await page.locator(thing("sua")).click();
  await expect(page.locator("#inside")).toHaveText("Trong ly: Sữa đặc.");
  await expect(page.locator(thing("sua"))).toHaveCSS("transform", "none");
});

test("tapping the machine twice makes one drink, and its drink counts as its own even halfway", async ({ page }) => {
  await page.goto(GAME);
  await press(page, "#begin");
  await calm(page);
  await page.locator(thing("sua")).click();
  await page.locator("#make").dblclick();
  await page.locator(thing("phin")).click();
  await expect(page.locator("#note")).toHaveText("Vịt: Nhanh dữ! Chưa kịp ngồi.");
  await expect(page.locator("#count")).toHaveText("Khách 1/3");
});

test("keyboard only, with reduced motion: machine for all, water for all", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const enter = async target => { await page.locator(target).focus(); await page.keyboard.press("Enter"); };
  await page.goto(GAME);
  await enter("#begin");
  for (let turn = 0; turn < 3; turn++) {
    await expect(page.locator("#order")).toBeFocused();
    await enter("#make");
    await expect(page.locator("#next")).toBeFocused();
    await page.keyboard.press("Enter");
  }
  await expect(page.locator("#cut-title")).toBeFocused();
  await enter("#light");
  await expect(page.locator("#order")).toBeFocused();
  for (const item of STEPS.tratac) await enter(thing(item));
  await expect(page.locator("#note")).toHaveText("Cóc: Tối thui mà pha trúng phóc.");
  await expect(page.locator("#next")).toBeFocused();
  await page.keyboard.press("Enter");
  for (let turn = 0; turn < 2; turn++) {
    await page.locator(thing("tac")).focus();
    await page.keyboard.press("Space");
    await enter("#water");
    await expect(page.locator("#next")).toBeFocused();
    await page.keyboard.press("Enter");
  }
  await expect(page.locator("#score")).toBeFocused();
  await expect(page.locator("#score")).toContainText("1 trên 3");
  await expect(page.locator("#list")).toContainText("mời nước lọc");
});

test("the fairy lights go out with the power", async ({ page }) => {
  await page.goto(GAME);
  await press(page, "#begin");
  for (const _ of DAY) { await press(page, "#make"); await press(page, "#next"); }
  await expect(page.locator("#cut")).toBeVisible();
  await expect(page.locator(".season-lights i:visible")).toHaveCount(0);
});

test.describe("scripts off", () => {
  test.use({ javaScriptEnabled: false });
  test("the visitor is told why nothing starts", async ({ page }) => {
    await page.goto(GAME);
    await expect(page.locator("noscript p")).toBeVisible();
    await expect(page.locator("#begin")).toBeDisabled();
  });
});
