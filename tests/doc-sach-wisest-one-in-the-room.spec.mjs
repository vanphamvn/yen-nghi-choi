// The Wisest One in the Room, a playable book: node_modules/.bin/playwright test -c playwright.co-ai-thay.config.mjs wisest
import { test as base, expect } from "@playwright/test";

const BOOK = "/choi/doc-sach/wisest-one-in-the-room/";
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
    const shown = [...document.querySelectorAll("a,button,input,summary,p,h1,h2,h3,li,.tagged,.street,.hero")].filter(node => node.offsetParent);
    const name = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 24);
    const box = node => node.getBoundingClientRect();
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => box(node).right > limit || box(node).left < 0).map(name),
      cut: shown.filter(node => node.matches("button,.tagged") && node.scrollWidth > node.clientWidth + 1).map(name),
      covered: [...document.querySelectorAll(".lane")].filter(lane => lane.offsetParent && box(lane.querySelector(".rider")).right > box(lane.querySelector(".tagged")).left + 6).map(name),
      small: shown.filter(node => node.matches("a,button,input,summary") && (box(node).width < 43.9 || box(node).height < 43.9)).map(name)
    };
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], cut: [], covered: [], small: [] });
}
const sees = async (page, buttons, where) => { for (const button of await page.locator(buttons).all()) if (await button.isVisible()) await expect(button, where).toBeInViewport({ ratio: .99 }); };
const tags = page => page.locator(".tagged").allTextContents();

for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1280, 720], [1440, 900]]) {
  test.describe(width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
    test("name the others, then hear what they call you", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
      await page.goto(BOOK);
      await expectFits(page, width, "cover");
      await sees(page, "#begin", "cover");
      await press(page, page.locator("#begin"));
      await expect(page.locator("#kmh")).toHaveText("15");
      await expectFits(page, width, "speed");
      await sees(page, "#ride", "speed");
      await press(page, page.locator("#ride"));
      for (const [at, [words, label]] of [["Bạn qua mặt Rùa.", "Rề rề!"], ["Thỏ vượt bạn cái vèo.", "Chạy ẩu!"], ["Bạn qua mặt Cóc.", "Vừa nè!"], ["Gà vượt bạn cái vèo.", "Chạy ẩu!"]].entries()) {
        await expect(page.locator("#count")).toHaveText(`Gặp ${at + 1}/4`);
        await expect(page.locator("#passing")).toHaveText(words);
        await expectFits(page, width, "meeting " + at);
        await sees(page, "#labels button", "meeting " + at);
        await press(page, page.getByRole("button", { name: label }));
      }
      // first your own words, slowest rider first
      expect(await tags(page)).toEqual(["Rề rề!", "Vừa nè!", "Vừa nè!", "Chạy ẩu!", "Chạy ẩu!"]);
      await expectFits(page, width, "your saddle");
      await sees(page, ".lane", "your saddle");
      await press(page, page.locator("[data-rider=rabbit]"));
      expect(await tags(page)).toEqual(["Rề rề!", "Rề rề!", "Rề rề!", "Rề rề!", "Vừa nè!"]);
      await expect(page.locator("#heard")).toHaveText("Thỏ nói bạn: “Rề rề!”");
      await expect(page.locator("#done")).toBeHidden();
      await page.locator("[data-rider=turtle]").click();
      expect(await tags(page)).toEqual(["Vừa nè!", "Chạy ẩu!", "Chạy ẩu!", "Chạy ẩu!", "Chạy ẩu!"]);
      await expect(page.locator("#heard")).toHaveText("Rùa nói bạn: “Chạy ẩu!”");
      await expectFits(page, width, "their saddle");
      await sees(page, "#done", "their saddle");
      await press(page, page.locator("#done"));
      await expect(page.locator("#result")).toContainText("Bạn vẫn chạy 15 km/h");
      await page.locator("summary").click();
      await expectFits(page, width, "end");
      await press(page, page.locator("#again"));
      await expect(page.locator("#pace")).toBeVisible();
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });
  });
}

test("at every speed Rùa and Thỏ disagree about you, and an equal speed is called right", async ({ page }) => {
  await page.goto(BOOK);
  for (const speed of [8, 12, 18, 24]) {
    await press(page, page.locator(speed === 8 ? "#begin" : "#again"));
    await page.locator("#speed").fill(String(speed));
    await press(page, page.locator("#ride"));
    for (let at = 0; at < 4; at++) await press(page, page.locator("#labels button").first());
    for (const [rider, words] of [["turtle", "Chạy ẩu!"], ["rabbit", "Rề rề!"], ["toad", speed < 12 ? "Rề rề!" : speed === 12 ? "Vừa nè!" : "Chạy ẩu!"], ["hen", speed < 18 ? "Rề rề!" : speed === 18 ? "Vừa nè!" : "Chạy ẩu!"]]) {
      await page.locator(`[data-rider=${rider}]`).click();
      await expect(page.locator("#heard"), `${rider} at ${speed}`).toContainText(words);
    }
    await press(page, page.locator("#done"));
    await expect(page.locator("#result")).toContainText(`${speed} km/h`);
  }
});

test("keyboard only, with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const go = async (id, key = "Enter") => { await page.locator(id).focus(); await page.keyboard.press(key); };
  await page.goto(BOOK);
  await go("#begin");
  await expect(page.locator("#pace-title")).toBeFocused();
  await go("#speed", "ArrowRight");
  await expect(page.locator("#kmh")).toHaveText("16");
  await go("#ride");
  for (let at = 0; at < 4; at++) {
    await expect(page.locator("#passing")).toBeFocused();
    await go("#labels button:last-child");
  }
  await expect(page.locator("#seat-title")).toBeFocused();
  await go("[data-rider=toad]");
  await expect(page.locator("[data-rider=toad]")).toBeFocused();
  await expect(page.locator("[data-rider=toad]")).toHaveAttribute("aria-pressed", "true");
  await go("[data-rider=hen]");
  await go("#done");
  await expect(page.locator("#end-title")).toBeFocused();
});

test("a double tap names one rider only", async ({ page }) => {
  await page.goto(BOOK);
  await press(page, page.locator("#begin"));
  await press(page, page.locator("#ride"));
  await expect(page.locator("#meet button[aria-disabled=true]")).toHaveCount(0);
  await page.locator("#labels button").first().dblclick();
  await page.waitForTimeout(400);
  await expect(page.locator("#count")).toHaveText("Gặp 2/4");
});

test.describe("scripts off", () => {
  test.use({ javaScriptEnabled: false });
  test("the visitor is told why nothing starts", async ({ page }) => {
    await page.goto(BOOK);
    await expect(page.locator("noscript p")).toBeVisible();
    await expect(page.locator("#begin")).toBeDisabled();
  });
});
