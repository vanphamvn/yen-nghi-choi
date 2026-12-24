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
    const settle = () => page.clock.runFor(450); // a new screen ignores taps for 400 ms
    const check = async what => { if (!seen.has(what)) { seen.add(what); expect(await fits(page), what).toEqual(good); } };
    await check("start"); await settle(); await page.tap(`[data-n="${n}"]`);
    for (let k = 1; k < 400 && !await page.locator("#van").count(); k++) {
      await settle();
      if (await page.locator("#lat").count()) {
        await check("turn"); await expect(page.locator('[data-noi="1"]')).toBeDisabled();
        const card = await hold(page); await expect(page.locator("#lat")).not.toContainText(String(card));
        await page.tap(`[data-noi="${Math.min(3, k % 2 ? Math.max(card, 1) : card + 1)}"]`); await check("claim"); await settle();
        if (k % 3 === 1) { await expect(page.locator("#tin")).toBeDisabled(); await page.clock.runFor(3200); await page.tap("#tin"); }
        else { await page.locator("[data-bat]").nth(k % (n - 1)).tap(); await check("card"); await settle(); await page.tap("#tiep"); }
      } else if (await page.locator("#co").count()) { await check("laugh"); await page.tap(k % 2 ? "#co" : "#khong"); }
      else if (await page.locator("#khoi").count()) { await check("swap"); await page.locator("[data-doi]").first().tap(); }
    }
    await expect(page.locator("#sk h2")).toContainText("Bánh này của tui!"); await check("end");
    await page.tap("#luat"); await check("rules"); await page.tap("#dong"); await settle(); await page.tap("#nghi"); await expect(page.locator("h1")).toBeVisible();
    expect(errors).toEqual([]); await context.close();
  });
}

test("music from the play corner can be switched off in the middle of a game", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 }); await page.clock.install({ time: new Date("2026-12-24T10:00:00") });
  await page.goto("/choi/"); await page.click(".season-music"); await page.click('a[href="/choi/xao/"]');
  const game = page.frameLocator(".season-page"); await expect(game.locator('[data-n="2"]')).toBeVisible(); await page.clock.runFor(450); await game.locator('[data-n="2"]').click();
  await expect(game.locator(".season-music")).toBeVisible(); await expect(game.locator(".season-btn")).toBeHidden(); await expect(game.locator(".season-lights")).toBeHidden();
  await game.locator(".season-music").click(); await expect(game.locator(".season-music")).toBeHidden();
});

// Puts player 0 on a square with a known card, says a number, and stops at the shout screen.
const say = async (page, square, card, number) => {
  await page.clock.install({ time: new Date("2026-12-24T10:00:00") }); await page.goto("/choi/xao/"); await page.clock.runFor(450); await page.click('[data-n="3"]');
  await page.evaluate(([k, c]) => { V.vt[0] = k; V.la = c; }, [square, card]);
  await page.clock.runFor(450); await hold(page); await page.click(`[data-noi="${number}"]`); await page.clock.runFor(450);
};
for (const [square, stays] of [[18, "#van"], [1, "#co"], [4, "#khoi"]]) test("a double tap does not press the next screen: " + stays, async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 }); await say(page, square, 3, 3); await page.clock.runFor(3200);
  const b = await page.locator("#tin").boundingBox();
  for (const x of [.2, .8]) await page.mouse.click(b.x + b.width * x, b.y + b.height / 2);
  await expect(page.locator(stays)).toBeVisible();
});
test("two people shouting at the same moment: the first finger counts", async ({ page }) => {
  await say(page, 0, 1, 3);
  await page.evaluate(() => { for (const b of [...document.querySelectorAll("[data-bat]")].reverse()) b.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true })); });
  await expect(page.locator("#sk h2")).toContainText("Bong bóng la"); expect(await page.evaluate(() => V.vt)).toEqual([0, 0, 3]);
});
test("the card can be read with a plain click, and hides itself again", async ({ page }) => {
  await page.clock.install(); await page.goto("/choi/xao/"); await page.clock.runFor(450); await page.click('[data-n="2"]');
  const card = String(await page.evaluate(() => V.la)); await page.evaluate(() => document.getElementById("lat").click());
  await expect(page.locator("#lat")).toHaveText(card); await expect(page.locator('[data-noi="1"]')).toBeEnabled();
  await page.clock.runFor(2100); await expect(page.locator("#lat")).not.toHaveText(card);
});
// With music on, the game is a frame on top of the play corner, and Back takes that frame away.
test("back asks before it ends a game while the music plays", async ({ page }) => {
  const back = () => page.evaluate(() => { setTimeout(() => history.back()); }), path = () => new URL(page.url()).pathname, asked = []; let answer = false;
  page.on("dialog", dialog => { asked.push(dialog.type()); return answer ? dialog.accept() : dialog.dismiss(); });
  await page.goto("/choi/?theme=noel"); await page.click(".season-music"); await page.click('a[href="/choi/xao/"]');
  const game = page.frameLocator(".season-page"), card = () => page.evaluate(() => document.querySelector(".season-page").contentWindow.eval("V.la + ':' + V.bai.length"));
  await expect(game.locator('[data-n="2"]')).toBeVisible(); await expect.poll(path).toBe("/choi/xao/"); await page.waitForTimeout(450);
  // nothing to lose yet: no question
  await back(); await expect(page.locator(".season-page")).toHaveCount(0); expect(asked).toEqual([]);
  await page.click('a[href="/choi/xao/"]'); await expect(game.locator('[data-n="2"]')).toBeVisible(); await expect.poll(path).toBe("/choi/xao/"); await page.waitForTimeout(450);
  await game.locator('[data-n="2"]').click(); const before = await card();
  // stay, twice: same game, same address, music still on
  for (const times of [1, 2]) {
    await back(); await expect.poll(() => asked.length).toBe(times); await expect.poll(path).toBe("/choi/xao/");
    expect(await card()).toBe(before); await expect(page).toHaveTitle(/Xạo!/); await expect(game.locator(".season-music")).toHaveText("Tắt nhạc");
  }
  answer = true; await back(); await expect(page.locator(".season-page")).toHaveCount(0);
  expect(asked).toEqual(["confirm", "confirm", "confirm"]); expect(path()).toBe("/choi/"); await expect(page.locator(".season-music")).toHaveText("Tắt nhạc");
});
// Music from the homepage: the play corner and the game share one frame, and the browser asks by itself.
test("back also asks when the music was started on the homepage", async ({ page }) => {
  const back = () => page.evaluate(() => { setTimeout(() => history.back()); }), path = () => new URL(page.url()).pathname; let asked = 0, answer = false;
  page.on("dialog", dialog => { asked++; return answer ? dialog.accept() : dialog.dismiss(); });
  await page.goto("/?theme=noel"); await page.click(".season-music"); await page.locator('a[href="/choi/"]').first().click();
  const game = page.frameLocator(".season-page"), card = () => page.evaluate(() => document.querySelector(".season-page").contentWindow.eval("V.la + ':' + V.bai.length"));
  await game.locator('a[href="/choi/xao/"]').click(); await expect(game.locator('[data-n="2"]')).toBeVisible(); await expect.poll(path).toBe("/choi/xao/"); await page.waitForTimeout(450);
  await game.locator('[data-n="2"]').click(); const before = await card();
  await back(); await expect.poll(() => asked).toBe(1); await expect.poll(path).toBe("/choi/xao/"); expect(await card()).toBe(before);
  answer = true; await back(); await expect.poll(() => asked).toBe(2); await expect.poll(path).not.toBe("/choi/xao/");
});
