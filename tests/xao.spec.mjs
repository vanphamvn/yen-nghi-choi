// Xạo! in a real browser, whole games by touch: node_modules/.bin/playwright test -c playwright.xao.config.mjs
import { test as base, expect } from "@playwright/test";

const test = base.extend({
  context: async ({ context }, use) => { await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" })); await use(context); }
});
const fits = page => page.evaluate(() => {
  const shown = [...document.querySelectorAll("button,a")].filter(e => e.offsetParent && (!document.querySelector("dialog[open]") || e.closest("dialog")));
  const name = e => (e.id || e.className || e.tagName) + " " + e.textContent.trim().slice(0, 14);
  return {
    wide: document.documentElement.scrollWidth > innerWidth,
    small: shown.filter(e => { const b = e.getBoundingClientRect(); return b.width < 43.5 || b.height < 43.5; }).map(name),
    outside: shown.filter(e => { const b = e.getBoundingClientRect(); return b.left < -1 || b.right > innerWidth + 1 || (!e.closest("dialog") && b.bottom > innerHeight + 1); }).map(name),
    cut: [...document.querySelectorAll("#sk,#sk h2,#sk .cap,.giua")].filter(e => e.offsetParent && (e.scrollWidth > e.clientWidth + 3 || e.scrollHeight > e.clientHeight + 4)).map(name)
  };
});
const good = { wide: false, small: [], outside: [], cut: [] };
const hold = async (page) => { const b = await page.locator("#lat").boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); const n = await page.locator("#lat").textContent(); await page.mouse.up(); return Number(n); };

for (const [width, height, n] of [[320, 568, 6], [360, 640, 5], [390, 844, 3], [768, 1024, 4], [844, 390, 6], [1440, 900, 2]]) {
  test(`a whole game with ${n} players fits ${width}×${height}`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, viewport: { width, height }, hasTouch: true });
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    const page = await context.newPage(), errors = [], seen = new Set();
    page.on("pageerror", e => errors.push(e.message));
    await page.clock.install({ time: new Date("2026-12-24T10:00:00") });
    await page.goto("/choi/xao/", { waitUntil: "domcontentloaded" });
    await expect(page.locator(".season-btn")).toBeVisible();
    const check = async what => { if (!seen.has(what)) { seen.add(what); expect(await fits(page), what).toEqual(good); } };
    await check("start"); await page.tap(`[data-n="${n}"]`);
    for (let k = 1; k < 400 && !await page.locator("#van").count(); k++) {
      if (await page.locator("#lat").count()) {
        await check("turn"); await expect(page.locator('[data-noi="1"]')).toBeDisabled();
        const card = await hold(page); await expect(page.locator("#lat")).not.toContainText(String(card));
        await page.tap(`[data-noi="${Math.min(3, k % 2 ? Math.max(card, 1) : card + 1)}"]`); await check("claim");
        if (k % 3 === 1) { await expect(page.locator("#tin")).toBeDisabled(); await page.clock.runFor(3200); await page.tap("#tin"); }
        else { await page.locator("[data-bat]").nth(k % (n - 1)).tap(); await check("card"); await page.tap("#tiep"); }
      } else if (await page.locator("#co").count()) { await check("laugh"); await page.tap(k % 2 ? "#co" : "#khong"); }
      else if (await page.locator("#khoi").count()) { await check("swap"); await page.locator("[data-doi]").first().tap(); }
    }
    await expect(page.locator("#sk h2")).toContainText("Bánh này của tui!"); await check("end");
    await page.tap("#luat"); await check("rules"); await page.tap("#dong"); await page.tap("#nghi"); await expect(page.locator("h1")).toBeVisible();
    expect(errors).toEqual([]); await context.close();
  });
}

test("music from the play corner can be switched off in the middle of a game", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 }); await page.clock.install({ time: new Date("2026-12-24T10:00:00") });
  await page.goto("/choi/"); await page.click(".season-music"); await page.click('a[href="/choi/xao/"]');
  const game = page.frameLocator(".season-page"); await game.locator('[data-n="2"]').click();
  await expect(game.locator(".season-music")).toBeVisible(); await expect(game.locator(".season-btn")).toBeHidden(); await expect(game.locator(".season-lights")).toBeHidden();
  await game.locator(".season-music").click(); await expect(game.locator(".season-music")).toBeHidden();
});
