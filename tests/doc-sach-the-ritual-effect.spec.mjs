// The Ritual Effect in a real browser: node_modules/.bin/playwright test -c playwright.doc-sach.config.mjs -g "Ritual"
import { test as base, expect } from "@playwright/test";

const PAGE = "/choi/doc-sach/the-ritual-effect/";
const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await use(context);
  }
});
const move = (page, words) => page.locator("#moves button", { hasText: words });
const ready = page => expect(page.locator("section:not([hidden]) [aria-disabled=true]")).toHaveCount(0);
const grey = page => page.locator("#tea .set").evaluate(node => Number(getComputedStyle(node).filter.match(/[\d.]+/)?.[0] ?? 0));

async function expectFits(page, width, where) {
  const report = await page.evaluate(limit => {
    const shown = [...document.querySelectorAll("a,button,summary,p,h1,h2,h3,li")].filter(node => node.offsetParent);
    const box = node => node.getBoundingClientRect(), name = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 24);
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => box(node).right > limit + .5 || box(node).left < 0 || node.scrollWidth > node.clientWidth + 1 && node.matches("button,p,h2")).map(name),
      small: shown.filter(node => node.matches("a,button,summary") && (box(node).width < 43.9 || box(node).height < 43.9)).map(name)
    };
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], small: [] });
}

for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1280, 720], [1440, 900]]) {
  test.describe("The Ritual Effect, " + width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
    test("grey tea, a silly routine, and Vịt learns it", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
      const press = async target => { await ready(page); await target.click(); };
      await page.goto(PAGE);
      await expectFits(page, width, "cover");
      await press(page.locator("#begin"));
      await expect.poll(() => grey(page)).toBe(1);
      await press(page.locator("#next"));
      await expect(page.locator("#words")).toHaveText("Ực. Xong.");
      await press(page.locator("#next"));

      await expect(page.locator("#count")).toHaveText("Sáng 2/4");
      for (const button of await page.locator("#moves button").all()) await expect(button).toBeInViewport({ ratio: .9 });
      await expectFits(page, width, "choose");
      await press(move(page, "Đội nắp"));
      await expect(move(page, "Đội nắp")).toHaveAttribute("aria-pressed", "true");
      // still readable with the mouse on it
      const [ink, paper] = await move(page, "Đội nắp").evaluate(node => [getComputedStyle(node).color, getComputedStyle(node).backgroundColor].map(color => color.match(/[\d.]+/g).slice(0, 3).reduce((sum, part) => sum + Number(part) / 3, 0)));
      expect(ink - paper).toBeGreaterThan(120);
      await expectFits(page, width, "second move");
      await press(move(page, "Gõ ly"));
      await press(page.locator("#next"));
      await expect.poll(() => grey(page)).toBe(.62);
      await expect(page.locator("#next")).toBeInViewport({ ratio: .99 });
      await press(page.locator("#next"));

      await expect(page.locator("#count")).toHaveText("Sáng 3/4");
      await press(move(page, "Gõ ly")); // the wrong order: Mèo tells you
      await expect(page.locator("#note")).toHaveText("Mèo: “Ủa, đội nắp trước chứ!”");
      await press(move(page, "Đội nắp"));
      await press(move(page, "Xoay ly"));
      await expect(page.locator("#note")).toHaveText("Mèo: “Khoan, còn gõ ly mà!”");
      await press(move(page, "Gõ ly"));
      await press(page.locator("#next"));
      await expect.poll(() => grey(page)).toBe(.28);
      await press(page.locator("#next"));

      await expect(page.locator("#words")).toHaveText("Vịt ghé chơi, cầm ly uống cái ực.");
      await expectFits(page, width, "Vịt");
      await press(move(page, "Chỉ Vịt"));
      await expect.poll(() => grey(page)).toBe(0);
      await press(page.locator("#next"));
      await expect(page.locator("#end-title")).toHaveText("Ly trà có màu rồi.");
      await expect(page.locator("#result")).toHaveText("Trò của bạn với Mèo: đội nắp, gõ ly, rồi mới uống. Giờ Vịt cũng biết.");
      await page.locator("summary").click();
      await expectFits(page, width, "end");
      await press(page.locator("#again"));
      await expect(page.locator("#count")).toHaveText("Sáng 1/4");
      await expect.poll(() => grey(page)).toBe(1);
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });
  });
}

test("The Ritual Effect with the keyboard and reduced motion, leaving Vịt alone", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const enter = async target => { await target.focus(); await page.keyboard.press("Enter"); };
  await page.goto(PAGE);
  await enter(page.locator("#begin"));
  await expect(page.locator("#words")).toBeFocused();
  await enter(page.locator("#next"));
  await expect(page.locator("#next")).toBeFocused();
  await page.keyboard.press("Enter");
  for (const morning of [2, 3]) {
    await expect(page.locator("#count")).toHaveText(`Sáng ${morning}/4`);
    await enter(move(page, "Cúi chào"));
    await page.keyboard.press("Enter"); // the same move twice counts once
    await expect(page.locator("#next")).toBeHidden();
    await expect(page.locator("#art .head")).toHaveCSS("animation-name", "none");
    await enter(move(page, "Xoay ly"));
    await expect(page.locator("#next")).toBeFocused();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Enter");
  }
  await enter(move(page, "Kệ"));
  await page.keyboard.press("Enter");
  await expect(page.locator("#end-title")).toHaveText("Uống trà thôi mà.");
  await expect(page.locator("#end-title")).toBeFocused();
  await expect(page.locator("#result")).toContainText("cúi chào, xoay ly, rồi mới uống. Bữa nào làm, bữa nào thôi, cũng được.");
});

test("The Ritual Effect: a double tap does one thing only", async ({ page }) => {
  await page.goto(PAGE);
  const twice = async target => { // two taps on the same spot, whatever is there by then
    await ready(page);
    await target.scrollIntoViewIfNeeded();
    const { x, y, width, height } = await target.boundingBox();
    await page.evaluate(async ([x, y]) => { // timed inside the page: on a busy computer two real clicks can end up a second apart
      const tap = detail => document.elementFromPoint(x, y).dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, detail }));
      tap(1);
      await new Promise(next => setTimeout(next, 120));
      tap(2);
    }, [x + width / 2, y + height / 2]);
  };
  await twice(page.locator("#begin"));
  await expect(page.locator("#words")).toHaveText("Trà nè. Rót, uống, xong.");
  await twice(page.locator("#next"));
  await expect(page.locator("#words")).toHaveText("Ực. Xong.");
  await twice(page.locator("#next"));
  await expect(page.locator("#count")).toHaveText("Sáng 2/4");
  await expect(page.locator("#moves [aria-pressed=true]")).toHaveCount(0);
  await twice(move(page, "Gõ ly"));
  await expect(page.locator("#words")).toHaveText("Rồi gì nữa? Thêm một trò.");
  await twice(move(page, "Xoay ly"));
  await expect(page.locator("#next")).toHaveText("Giờ mới uống");
});
