// Có ai thấy không? in a real browser: node_modules/.bin/playwright test -c playwright.co-ai-thay.config.mjs
import { test as base, expect } from "@playwright/test";

const GAME = "/choi/co-ai-thay/";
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
    const shown = [...document.querySelectorAll("a,button,label,summary,p,h1,h2,figure,.print")].filter(node => node.offsetParent);
    const name = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 24);
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => node.getBoundingClientRect().right > limit || node.getBoundingClientRect().left < 0).map(name),
      cut: shown.filter(node => node.matches("button") && node.scrollWidth > node.clientWidth + 1).map(name),
      small: shown.filter(node => node.matches("a,button,label,summary")).filter(node => { const box = node.getBoundingClientRect(); return box.width < 43.9 || box.height < 43.9; }).map(name)
    };
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], cut: [], small: [] });
}
const seesAll = async (page, buttons, where) => { for (const button of await page.locator(buttons).all()) await expect(button, where).toBeInViewport({ ratio: .99 }); };

// The last number is how wide the lit room is on that screen. It is part of the balance: a larger room makes everything easier to see.
for (const [width, height, lit] of [[320, 640, 250], [360, 800, 277], [390, 844, 305], [768, 1024, 586], [844, 390, 321], [1280, 720, 586], [1440, 900, 586]]) {
  test.describe(width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });

    test("two players, four turns", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
      await page.clock.install({ time: 0 });
      await page.goto(GAME);
      await page.clock.pauseAt(600_000); // from here time only passes when the test says so
      await expectFits(page, width, "start");
      await seesAll(page, "#start button", "start");
      const wait = async ms => { await page.clock.runFor(ms); };
      const tap = async target => { await wait(400); await press(page, target); };
      await tap(page.locator("#begin"));
      const PLAN = [["caphe", "yes", null, "Không thấy luôn!"], ["moc", "yes", "kep", "Thấy hụt!"], ["giay", "yes", "giay", "Bị thấy rồi!"], ["mac", "no", null, "Không thấy thiệt!"]];
      for (const [at, [thing, guess, said, title]] of PLAN.entries()) {
        await expect(page.locator("#dress-count")).toHaveText(`Lượt ${at + 1}/4`);
        await expectFits(page, width, "dress " + at);
        await seesAll(page, "#things button", "dress " + at);
        await tap(page.locator(`#things [data-thing=${thing}]`));
        await expectFits(page, width, "guess " + at);
        await seesAll(page, "#guess button", "guess " + at);
        await tap(page.locator("#" + guess));
        // the phone changes hands: the secret must not be readable any more
        expect(await page.locator("#pass").innerText()).not.toMatch(/áo|dép|mác|giấy|kẹp/i);
        await expectFits(page, width, "pass " + at);
        await tap(page.locator("#light"));
        await expect(page.locator("#room svg")).toBeVisible();
        await expect(page.locator("#room")).toBeInViewport({ ratio: .99 });
        expect(Math.abs((await page.locator("#room svg").boundingBox()).width - lit)).toBeLessThan(1);
        await expectFits(page, width, "look " + at);
        await wait(4800);
        await expect(page.locator("#look")).toBeVisible();
        await wait(300);
        await expect(page.locator("#cats")).toBeVisible();
        await expect(page.locator("#room svg")).toHaveCount(0);
        await expectFits(page, width, "cats " + at);
        await tap(page.locator("#numbers button").nth(at));
        await expectFits(page, width, "odd " + at);
        await seesAll(page, "#odd button", "odd " + at);
        await tap(said ? page.locator(`#seen [data-thing=${said}]`) : page.locator("#none"));
        await expect(page.locator("#reveal-title")).toHaveText(title);
        await expect(page.locator("#truth .ring")).toHaveCount(1);
        await expectFits(page, width, "reveal " + at);
        await seesAll(page, "#next", "reveal " + at);
        await tap(page.locator("#next"));
      }
      await expect(page.locator("#score")).toHaveText("Sợ 3 lần, bị thấy 1 lần");
      await expect(page.locator("#line")).toHaveText("Có bị thấy, mà ít hơn đã lo.");
      await wait(400);
      await page.locator("summary").click();
      await expect(page.locator("#study")).toBeVisible();
      await expectFits(page, width, "end");
      await expect(page.locator("#try")).toHaveAttribute("href", "/choi/doc-sach/wisest-one-in-the-room/");
      await tap(page.locator("#again"));
      await expect(page.locator("#start")).toBeVisible();
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });
  });
}

test("alone: the first turn gives nothing away, and the count of cats is true", async ({ page }) => {
  await page.goto(GAME);
  await press(page, page.locator("#solo"));
  await expect(page.locator("#pass-count")).toHaveText("Lượt 1/3");
  expect(await page.locator("#pass").innerText()).not.toMatch(/bị gì|lạ|giấu/i);
  await press(page, page.locator("#light"));
  const cats = await page.locator("#room .cat").count();
  await expect(page.locator("#cats")).toBeVisible({ timeout: 8000 });
  expect(cats).toBeGreaterThanOrEqual(4);
  await press(page, page.locator("#numbers button", { hasText: String(cats) }));
  await press(page, page.locator("#none"));
  await expect(page.locator("#cat-count")).toHaveText(`Mèo: ${cats} con, đếm đúng.`);
  await expect(page.locator("#who-hid")).toHaveText("Vịt: “Chắc ai cũng thấy hết rồi!”");
});

test("keyboard only, with reduced motion and ten seconds", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install({ time: 0 });
  const go = async (id, key = "Enter") => { await page.locator(id).focus(); await page.keyboard.press(key); };
  await page.goto(GAME);
  await page.clock.pauseAt(600_000);
  await go("#solo");
  for (let turn = 0; turn < 3; turn++) {
    await expect(page.locator("#pass-title")).toBeFocused();
    if (!turn) await go("#slow", "Space");
    await expect(page.locator("#job")).toContainText("10 giây");
    await go("#light");
    await expect(page.locator("#look-title")).toBeFocused();
    await page.clock.runFor(9500);
    await expect(page.locator("#look")).toBeVisible();
    await page.clock.runFor(700);
    await expect(page.locator("#cats-title")).toBeFocused();
    await go("#numbers button:first-child");
    await expect(page.locator("#odd-title")).toBeFocused();
    await go("#none");
    await expect(page.locator("#reveal-title")).toBeFocused();
    await go("#next");
  }
  await expect(page.locator("#score")).toBeFocused();
  await expect(page.locator("#score")).toHaveText("Bạn thấy 0 trên 3 lần");
});

test("a double tap does not answer the next question too", async ({ page }) => {
  await page.goto(GAME);
  await press(page, page.locator("#begin"));
  await expect(page.locator("#dress button[aria-disabled=true]")).toHaveCount(0);
  await page.locator("#things button").first().dblclick();
  await page.waitForTimeout(400);
  await expect(page.locator("#guess")).toBeVisible();
});

test.describe("scripts off", () => {
  test.use({ javaScriptEnabled: false });
  test("the visitor is told why nothing starts", async ({ page }) => {
    await page.goto(GAME);
    await expect(page.locator("noscript p")).toBeVisible();
    await expect(page.locator("#begin")).toBeDisabled();
  });
});
