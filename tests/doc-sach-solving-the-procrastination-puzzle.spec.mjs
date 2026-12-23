// Solving the Procrastination Puzzle in a real browser: node_modules/.bin/playwright test -c playwright.doc-sach.config.mjs -g "under the blanket"
import { test as base, expect } from "@playwright/test";

const BOOK = "/choi/doc-sach/solving-the-procrastination-puzzle/";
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
    const shown = [...document.querySelectorAll("a,button,summary,p,h1,h2,h3,li,.art,.pair")].filter(node => node.offsetParent);
    const name = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 24);
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => node.getBoundingClientRect().right > limit || node.getBoundingClientRect().left < 0).map(name),
      small: shown.filter(node => node.matches("a,button,summary")).filter(node => { const box = node.getBoundingClientRect(); return box.width < 43.5 || box.height < 43.5; }).map(name)
    };
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], small: [] });
}

for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1280, 720], [1440, 900]]) {
  test.describe("under the blanket, " + width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
    test("put it off three times, then pull four times", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
      const inView = async (where, ...ids) => {
        for (const id of ids) await expect(page.locator(id), where + " " + id).toBeInViewport({ ratio: .99 });
        await expectFits(page, width, where);
      };
      await page.goto(BOOK);
      await inView("cover", "#begin");
      await press(page, page.locator("#begin"));
      const sizes = [];
      for (const [night, day] of ["Hai", "Ba", "Tư", "Năm"].entries()) {
        await expect(page.locator("#day")).toHaveText("Tối thứ " + day);
        await inView(day, "#art", "#words", "#pull");
        sizes.push(await page.locator("#art .lump").evaluate(node => Number(node.style.getPropertyValue("--k"))));
        if (night < 3) { await expect(page.locator("#later")).toBeInViewport({ ratio: .99 }); await press(page, page.locator("#later")); }
      }
      expect(sizes).toEqual([1, 2, 3, 4]);
      await expect(page.locator("#later")).toBeHidden();
      for (const words of [/^Răng là cái lược/, /^Đuôi là dây sạc/, /^Sừng là hai cây bút chì/, /Một tờ thôi\.$/, /^Có tên rồi/]) {
        await press(page, page.locator("#pull"));
        await expect(page.locator("#words")).toHaveText(words);
        await inView(String(words), "#art", "#words", "#pull");
      }
      await expect(page.locator("#art .lump")).toHaveCount(0);
      await press(page, page.locator("#pull"));
      await expect(page.locator("#end-title")).toHaveText("Bạn nuôi nó thêm 3 bữa.");
      await expect(page.locator("#result")).toHaveText("Nó mọc thêm sừng, đuôi, răng. Còn tờ giấy thì y như bữa thứ Hai.");
      await page.locator("summary").click();
      await expectFits(page, width, "end");
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });
  });
}

test("under the blanket: starting on Monday, by keyboard, with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(BOOK);
  await page.locator("#begin").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#day")).toBeFocused();
  expect(await page.locator("#art .lump").evaluate(node => getComputedStyle(node).animationName)).toBe("none");
  await page.locator("#pull").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#words")).toHaveText(/^Mắt là hai cái nút áo\. Hết mền rồi/);
  await page.keyboard.press("Enter");
  await page.keyboard.press("Enter");
  await expect(page.locator("#end-title")).toBeFocused();
  await expect(page.locator("#end-title")).toHaveText("Nó chưa kịp mọc sừng.");
  // again, putting it off until the button is gone: the keyboard lands on the one that is left
  await page.locator("#again").focus();
  await page.keyboard.press("Enter");
  await page.locator("#later").focus();
  for (let night = 0; night < 3; night++) await page.keyboard.press("Enter");
  await expect(page.locator("#day")).toHaveText("Tối thứ Năm");
  await expect(page.locator("#pull")).toBeFocused();
});

test("under the blanket: a double tap counts once", async ({ page }) => {
  await page.goto(BOOK);
  await press(page, page.locator("#begin"));
  await expect(page.locator("#room button[aria-disabled=true]")).toHaveCount(0);
  await page.locator("#later").dblclick();
  await expect(page.locator("#day")).toHaveText("Tối thứ Ba");
  await expect(page.locator("#room button[aria-disabled=true]")).toHaveCount(0);
  await page.locator("#pull").dblclick();
  await expect(page.locator("#words")).toHaveText("Sừng là hai cây bút chì.");
});

test.describe("under the blanket, without scripts", () => {
  test.use({ javaScriptEnabled: false });
  test("the visitor is told why nothing starts", async ({ page }) => {
    await page.goto(BOOK);
    await expect(page.locator("noscript p")).toBeVisible();
    await expect(page.locator("#begin")).toBeDisabled();
  });
});

test("under the blanket: the game leads here", async ({ page }) => {
  await page.goto("/choi/con-som-chan/");
  await expect(page.locator("#try")).toHaveAttribute("href", BOOK);
});
