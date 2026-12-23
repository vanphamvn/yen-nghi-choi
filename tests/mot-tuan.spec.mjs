// Một tuần 200.000đ in a real browser: node_modules/.bin/playwright test -c playwright.mot-tuan.config.mjs
import { test as base, expect } from "@playwright/test";

const GAME = "/choi/mot-tuan/";
// The brand fonts come from Google. The tests answer for that host, so they run without internet.
const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await use(context);
  }
});
const amount = text => Number(text.match(/(\d+)\.000đ/)?.[1] ?? 0);

async function press(page, target) {
  await expect(page.locator("section:not([hidden]) button[aria-disabled=true]")).toHaveCount(0);
  await target.click();
}

async function expectFits(page, width, where) {
  const report = await page.evaluate(limit => {
    const shown = [...document.querySelectorAll("a,button,summary,input,output,p,h1,h2,li,.price,.notes i")].filter(node => node.offsetParent);
    const name = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 24);
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => node.getBoundingClientRect().right > limit || node.getBoundingClientRect().left < 0).map(name),
      small: shown.filter(node => node.matches("a,button,summary,input")).filter(node => { const box = node.getBoundingClientRect(); return box.width < 43.9 || box.height < 43.9; }).map(name)
    };
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], small: [] });
}

// Play a week; pick("cheap" or "dear"). Returns what was really spent and whether the money ran out.
async function week(page, pick, check = async () => {}) {
  let spent = 0;
  for (let turn = 1; turn <= 10; turn++) {
    await expect(page.locator("#count")).toHaveText(`Chuyện ${turn}/10`);
    const prices = (await page.locator(".price").allTextContents()).map(amount);
    const at = prices.indexOf(pick === "dear" ? Math.max(...prices) : Math.min(...prices));
    await check("scene " + turn);
    await press(page, page.locator(".option").nth(at));
    if (prices[at] > 200 - spent) return { spent, stuck: true, price: prices[at] };
    spent += prices[at];
    await expect(page.locator(".gone")).toHaveText(prices[at] ? `−${prices[at]}.000đ` : "Khỏi tốn đồng nào");
    await check("paid " + turn);
    await press(page, page.locator("#next"));
  }
  return { spent, stuck: false };
}

for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1440, 900]]) {
  test.describe(width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });

    for (const pick of ["cheap", "dear"]) test("a " + pick + " week adds up and fits", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
      await page.goto(GAME);
      await expectFits(page, width, "start");
      await press(page, page.locator("#begin"));
      const { spent, stuck, price } = await week(page, pick, async where => {
        await expectFits(page, width, where);
        const action = page.locator(where.startsWith("paid") ? "#next" : ".option >> nth=1");
        await expect(action, where + " in view").toBeInViewport({ ratio: 1 });
      });
      const real = 200 - spent;
      if (stuck) {
        await expect(page.locator("#score")).toHaveText(/^Kẹt tiền (thứ|Chủ)/);
        await expect(page.locator("#line")).toContainText(`tới ${price}.000đ`);
      } else {
        await expectFits(page, width, "guess");
        await expect(page.locator("#open")).toBeInViewport({ ratio: 1 });
        await page.locator("#amount").fill(String(real));
        await expect(page.locator("#amount-out")).toHaveText(real ? real + ".000đ" : "0đ");
        await press(page, page.locator("#open"));
        await expect(page.locator("#line")).toHaveText("Trúng phóc. Có lén đếm không đó?");
        await expect(page.locator("#score")).toHaveText(real ? `Còn ${real}.000đ` : "Còn cái ví");
      }
      const notes = await page.locator("#notes i").allTextContents();
      expect(notes.reduce((sum, value) => sum + Number(value), 0)).toBe(real);
      await page.locator("summary").click();
      const paid = (await page.locator("#list b").allTextContents()).map(amount);
      expect(paid.reduce((sum, value) => sum + value, 0)).toBe(spent);
      await page.waitForTimeout(900);
      await expectFits(page, width, "end");
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });
  });
}

test("the balance is never shown during the week", async ({ page }) => {
  await page.goto(GAME);
  await press(page, page.locator("#begin"));
  await week(page, "cheap", async where => {
    if (where.startsWith("paid")) expect(await page.locator("#play").innerText(), where).not.toMatch(/ví|còn \d/i);
  });
});

test("a double tap buys one thing only, and another week starts clean", async ({ page }) => {
  await page.goto(GAME);
  await press(page, page.locator("#begin"));
  await expect(page.locator("#play button[aria-disabled=true]")).toHaveCount(0);
  const box = await page.locator(".option").first().boundingBox();
  await page.mouse.dblclick(box.x + 30, box.y + 20);
  await expect(page.locator("#count")).toHaveText("Chuyện 1/10");
  await expect(page.locator("#next")).toBeVisible();
  await page.goto(GAME);
  await press(page, page.locator("#begin"));
  await week(page, "cheap");
  await press(page, page.locator("#open"));
  await press(page, page.locator("#again"));
  await expect(page.locator("#count")).toHaveText("Chuyện 1/10");
  await expect(page.locator("#paid")).toBeEmpty();
});

test("keyboard only, with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(GAME);
  await page.locator("#begin").focus();
  await page.keyboard.press("Enter");
  for (let turn = 0; turn < 10; turn++) {
    await expect(page.locator("#ask")).toBeFocused();
    const prices = (await page.locator(".price").allTextContents()).map(amount);
    await page.locator(".option").nth(prices[0] < prices[1] ? 0 : 1).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#next")).toBeFocused();
    await page.keyboard.press("Enter");
  }
  await expect(page.locator("#guess-title")).toBeFocused();
  await page.locator("#amount").focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#amount")).toHaveAttribute("aria-valuetext", "105.000đ");
  await page.locator("#open").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#score")).toBeFocused();
});

test.describe("scripts off", () => {
  test.use({ javaScriptEnabled: false });
  test("the visitor is told why nothing starts", async ({ page }) => {
    await page.goto(GAME);
    await expect(page.locator("noscript p")).toBeVisible();
    await expect(page.locator("#begin")).toBeDisabled();
  });
});
