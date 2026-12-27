// What every family tool must do in a real browser, published or draft. A new folder is covered without changing this file.
import { test as base, expect } from "@playwright/test";
import { tools } from "../../tools/nha-co-con.mjs";

const live = process.env.NHA_CO_CON_BASE_URL; // a live site has only the published tools
const test = base.extend({
  // real fonts are wider than the fallback: NHA_CO_CON_FONTS=1 measures with them (needs the internet)
  context: async ({ context }, use) => { if (!process.env.NHA_CO_CON_FONTS) await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: ":root{--sans:Verdana,'DejaVu Sans',sans-serif!important}" })); await use(context); },
  page: async ({ page }, use) => {
    const errors = [];
    page.on("pageerror", error => errors.push(String(error)));
    page.on("console", message => message.type() === "error" && errors.push(message.text()));
    await use(page);
    expect(errors).toEqual([]);
  }
});

// everything a visitor sees now: inside the screen, big enough to read and to tap
const report = page => page.evaluate(() => {
  const limit = document.documentElement.clientWidth, box = node => node.getBoundingClientRect(), name = node => node.tagName + " " + node.textContent.trim().slice(0, 30);
  const shown = [...document.querySelectorAll("main a,main button,main input,main select,main p,main li,main label,main b,h1,h2,h3")].filter(node => node.getClientRects().length && getComputedStyle(node).opacity !== "0");
  const worded = shown.filter(node => node.textContent.trim());
  const taps = [...shown.filter(node => node.matches("a,button,select,input:not([type=radio],[type=checkbox])")), ...document.querySelectorAll(".steps span")].filter(node => node.getClientRects().length && getComputedStyle(node).display !== "inline");
  const bubble = document.querySelector("#bubble"), wall = document.querySelector(".stage");
  const inside = !bubble || !wall || !bubble.getClientRects().length || box(bubble).top >= box(wall).top && box(bubble).bottom <= box(wall).bottom && box(bubble).right <= box(wall).right;
  return {
    wide: document.documentElement.scrollWidth - innerWidth,
    outside: worded.filter(node => box(node).right > limit + .5 || box(node).left < -.5 || node.scrollWidth > node.clientWidth + 1 && getComputedStyle(node).display !== "inline").map(name),
    small: taps.filter(node => box(node).width < 43.5 || box(node).height < 43.5).map(name),
    tiny: worded.filter(node => parseFloat(getComputedStyle(node).fontSize) < 14).map(name),
    bubble: inside
  };
});
const fine = { wide: 0, outside: [], small: [], tiny: [], bubble: true };

for (const it of tools().filter(it => !live || !it.draft && !it.offline)) {
  const path = "/" + it.folder;
  for (const [width, height] of [[320, 640], [360, 740], [390, 844], [768, 1024], [1440, 900]]) {
    test(`${it.title} fits at ${width}, in every step`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      await page.evaluate(() => document.fonts.ready);
      expect(await report(page), "first look").toEqual(fine);
      const steps = page.locator(".steps label");
      for (let i = 0; i < await steps.count(); i++) {
        await steps.nth(i).click();
        // go on as a family would: always the first button under the words
        for (let tap = 0; tap < 4; tap++) {
          expect(await report(page), `step ${i + 1}, after ${tap} taps`).toEqual(fine);
          const next = page.locator("#actions .go").first();
          if (!await next.count()) break;
          await page.mouse.move(0, 0); // a finger does not hover: at its edge a lifted button would flicker for ever
          await next.click();
        }
      }
    });
  }

  test(`${it.title}: the keyboard reaches every step and keeps its place`, async ({ page }) => {
    await page.goto(path);
    const steps = page.locator("[name=step]"), many = await steps.count();
    if (many) await steps.first().focus();
    for (let i = 0; i < many; i++) {
      await expect(steps.nth(i)).toBeChecked();
      const next = page.locator("#actions .go").first();
      if (await next.count()) {
        await next.focus();
        await page.keyboard.press("Enter");
        expect(await page.evaluate(() => document.activeElement !== document.body), `step ${i + 1} lost the focus`).toBe(true);
        await steps.nth(i).focus();
      }
      if (i < many - 1) await page.keyboard.press("ArrowRight");
    }
  });

  test(`${it.title}: asks no other site for anything but the fonts, and no sound before a tap`, async ({ page, baseURL }) => {
    const asked = [];
    page.on("request", request => asked.push(request.url()));
    await page.goto(path, { waitUntil: "networkidle" });
    const steps = page.locator(".steps label");
    for (let i = 0; i < await steps.count(); i++) await steps.nth(i).click();
    expect(asked.filter(url => /\/tieng\//.test(url) || !url.startsWith(baseURL) && !/^(https:\/\/fonts\.|data:|blob:)/.test(url))).toEqual([]);
  });

  test(`${it.title}: still useful without JavaScript`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 740 } });
    await context.route(/^https:\/\/fonts\./, route => route.abort());
    const page = await context.newPage();
    await page.goto(path);
    await expect(page.locator("noscript .line, noscript li").first()).toBeVisible();
    await expect(page.locator("main button:visible")).toHaveCount(0);
    await context.close();
  });
}
