// Shared by the browser tests of the four tools.
import { test as base, expect } from "@playwright/test";
export { expect };
export const SIZES = [[320, 640], [360, 740], [390, 844], [768, 1024], [1440, 900]];

// Every page error and console error fails the test. XIN_FONTS=1 measures with the real, wider fonts (needs the internet).
export const test = base.extend({
  context: async ({ context }, use) => { if (!process.env.XIN_FONTS) await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" })); await use(context); },
  page: async ({ page }, use) => {
    const errors = [];
    page.on("pageerror", error => errors.push(String(error)));
    page.on("console", message => message.type() === "error" && errors.push(message.text()));
    await use(page);
    expect(errors).toEqual([]);
  }
});

// What a visitor sees now: inside the screen, big enough to read and to tap. Call fits(page) after every step of your tool.
export async function fits(page, where = "") {
  const seen = await page.evaluate(() => {
    const limit = document.documentElement.clientWidth, box = node => node.getBoundingClientRect(), name = node => node.tagName + " " + node.textContent.trim().slice(0, 30);
    const shown = [...document.querySelectorAll("main a,main button,main p,main li,main label,main b,main small,main legend,main dt,main dd,main fieldset span:not(.art),h1,h2,h3")].filter(node => node.getClientRects().length);
    const worded = shown.filter(node => node.textContent.trim());
    return {
      wide: Math.max(0, document.documentElement.scrollWidth - limit),
      outside: worded.filter(node => box(node).right > limit + .5 || box(node).left < -.5 || node.scrollWidth > node.clientWidth + 1 && getComputedStyle(node).display !== "inline").map(name),
      small: shown.filter(node => node.matches("a,button,label") && (box(node).width < 43.5 || box(node).height < 43.5)).map(name),
      tiny: worded.filter(node => parseFloat(getComputedStyle(node).fontSize) < 14).map(name)
    };
  });
  expect(seen, where).toEqual({ wide: 0, outside: [], small: [], tiny: [] });
}
// the buttons ignore taps for a moment after a new screen opens
export const settle = page => page.waitForTimeout(400);
