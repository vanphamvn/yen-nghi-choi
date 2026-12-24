// Tin hay xạo? in a real browser: node_modules/.bin/playwright test -c playwright.tin-hay-xao.config.mjs
import { test as base, expect } from "@playwright/test";
import numbers from "../choi/tin-hay-xao/topics/con-so.js";
import sources from "../choi/tin-hay-xao/topics/ai-noi.js";
import tricks from "../choi/tin-hay-xao/topics/chieu-tro.js";

const GAME = "/choi/tin-hay-xao/";
const TOPICS = [numbers, sources, tricks].map(topic => topic.default ?? topic); // Playwright wraps default exports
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

async function expectFits(page, width, where) {
  const report = await page.evaluate(limit => {
    const shown = [...document.querySelectorAll("a,button,summary,p,h1,h2,li,.tt-panel,.stamp,.tt-stamp,.name")].filter(node => node.offsetParent);
    const name = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 24);
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => node.getBoundingClientRect().right > limit || node.getBoundingClientRect().left < 0).map(name),
      small: shown.filter(node => node.matches("a,button,summary")).filter(node => { const box = node.getBoundingClientRect(); return box.width < 43.9 || box.height < 43.9; }).map(name)
    };
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], small: [] });
}

for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1440, 900]]) {
  test.describe(width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });

    TOPICS.forEach((topic, at) => test("every sheet unfolds and fits: " + topic.name, async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
      await page.goto(GAME);
      await page.locator(".pack").nth(at).click();
      await expectFits(page, width, "start");
      await press(page, page.locator("#begin"));
      for (const round of topic.rounds) {
        await expect(page.locator("#claim")).toHaveText(round.claim);
        await expect(page.locator("#post")).not.toHaveClass(/open/);
        await expect(page.locator("#told")).toBeEmpty();
        await expectFits(page, width, round.id);
        await press(page, page.locator("#real"));
        await expect(page.locator("#post")).toHaveClass(/open/);
        await expect(page.locator("#view")).toBeVisible();
        await expect(page.locator("#stamp")).toHaveText(round.real ? "Tin" : "Xạo");
        await expect(page.locator(".punch")).toHaveText((round.real ? "Trúng. " : "Trật. ") + round.line);
        await page.waitForTimeout(650); // the paper has settled
        await expectFits(page, width, round.id + " open");
        if (height >= 800) await expect(page.locator("#next"), round.id).toBeInViewport({ ratio: 1 });
        await press(page, page.locator("#next"));
      }
      await expect(page.locator("#score")).toHaveText("Trúng 3 trên 6 tin");
      await expect(page.locator("#trick")).toHaveText(`Chiêu gạt được bạn: ${topic.rounds.find(round => !round.real).trick}.`);
      await expect(page.locator("#book")).toHaveText(topic.book);
      await expect(page.locator("#try")).toHaveAttribute("href", `/choi/doc-sach/${topic.shelf}/`);
      await page.locator("summary").click();
      await expect(page.locator("#list li")).toHaveCount(6);
      await expectFits(page, width, "end");
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    }));
  });
}

test("the hidden half gives nothing away before the guess", async ({ page }) => {
  await page.goto(GAME);
  await press(page, page.locator("#begin"));
  expect(await page.locator("#play").innerText()).not.toMatch(/98|100|Cắt chân cột/);
});

test("skipping everything ends kindly, and playing again starts clean", async ({ page }) => {
  await page.goto(GAME);
  await press(page, page.locator("#begin"));
  for (let turn = 0; turn < 6; turn++) {
    await press(page, page.locator("#skip"));
    await expect(page.locator(".punch")).toHaveText(/^(Tin thiệt|Xạo)\. /);
    await press(page, page.locator("#next"));
  }
  await expect(page.locator("#line")).toHaveText("Chưa đoán tờ nào hết. Chơi lại không?");
  await expect(page.locator("#trick")).toBeHidden();
  await press(page, page.locator("#again"));
  await expect(page.locator("#count")).toHaveText("Tin 1/6");
  await expect(page.locator("#verdicts")).toBeVisible();
});

test("a double tap answers one round only", async ({ page }) => {
  await page.goto(GAME);
  await press(page, page.locator("#begin"));
  await expect(page.locator("#play button[aria-disabled=true]")).toHaveCount(0);
  const box = await page.locator("#fake").boundingBox();
  await page.mouse.dblclick(box.x + 20, box.y + 20);
  await expect(page.locator("#count")).toHaveText("Tin 1/6");
  await expect(page.locator("#next")).toBeVisible();
});

test("keyboard only, with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(GAME);
  await page.locator("[name=topic]").first().focus();
  await page.keyboard.press("ArrowRight");
  await page.locator("#begin").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#claim")).toBeFocused();
  await expect(page.locator("#claim")).toHaveText(TOPICS[1].rounds[0].claim);
  for (let turn = 0; turn < 6; turn++) {
    await page.locator("#fake").focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#next")).toBeFocused();
    await page.keyboard.press("Enter");
  }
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

test("the end screen opens its book, but never through a double tap", async ({ page }) => {
  await page.goto(GAME);
  await page.locator(".pack").nth(2).click();
  await press(page, page.locator("#begin"));
  // the second tap of a double tap, on the link that has just appeared
  await page.evaluate(() => document.getElementById("next").addEventListener("click", () => setTimeout(() => document.getElementById("try").dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, detail: 2 })))));
  for (let turn = 0; turn < 6; turn++) {
    await press(page, page.locator("#fake"));
    await press(page, page.locator("#next"));
  }
  await expect(page.locator("#end")).toBeVisible();
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(/tin-hay-xao/);
  await page.locator("#try").click();
  await expect(page).toHaveURL(/doc-sach\/foolproof\/$/);
  await expect(page.locator("h1")).toHaveText("Foolproof");
});
