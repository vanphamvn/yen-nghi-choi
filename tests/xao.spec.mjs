// Xạo! in a real browser, whole games by touch: node_modules/.bin/playwright test -c playwright.xao.config.mjs
import { test as base, expect } from "@playwright/test";
import { offline } from "../tools/offline.mjs";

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
  test.skip(offline("/choi/xao/"), "the play corner has no card for it now: docs/OFFLINE.md");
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
// Back during a game. An iPhone never shows the browser's own "leave this page?", so the game asks by itself.
// silent: a browser like that one. The page's leave handler is kept from running at all.
const silent = page => page.addInitScript(() => addEventListener("beforeunload", e => e.stopImmediatePropagation(), true));
const goBack = page => page.evaluate(() => { setTimeout(() => history.back()); });
const pathOf = page => new URL(page.url()).pathname;
for (const [from, how] of [["/choi/", "no music"], ["/choi/", "music"], ["/", "music"]]) {
  test(`back asks before it ends a game: from ${from}, ${how}`, async ({ page }) => {
    test.skip(offline("/choi/xao/"), "the play corner has no card for it now: docs/OFFLINE.md");
    const music = how === "music", native = []; page.on("dialog", d => { native.push(d.type()); return d.accept(); });
    await silent(page); await page.goto(from + "?theme=noel"); if (music) await page.click(".season-music");
    const game = music ? page.frameLocator(".season-page") : page, inside = code => music ? page.evaluate(c => document.querySelector(".season-page").contentWindow.eval(c), code) : page.evaluate(code);
    if (from === "/") { await page.locator('a[href="/choi/"]').first().click(); await game.locator('a[href="/choi/xao/"]').click(); } else await page.click('a[href="/choi/xao/"]');
    await expect(game.locator('[data-n="2"]')).toBeVisible(); await expect.poll(() => pathOf(page)).toBe("/choi/xao/"); await page.waitForTimeout(450);
    await game.locator('[data-n="2"]').click(); const card = await inside("V.la + ':' + V.bai.length");
    // stay, three times in a row: the same game every time
    for (let k = 0; k < 3; k++) {
      await goBack(page); await expect(game.locator("#bo")).toBeVisible(); await page.waitForTimeout(150); await game.locator("#choitiep").click(); await expect(game.locator("#bo")).toBeHidden();
      expect(await inside("V.la + ':' + V.bai.length")).toBe(card); expect(pathOf(page)).toBe("/choi/xao/"); if (music) await expect(game.locator(".season-music")).toHaveText("Tắt nhạc");
    }
    // give up: the first screen, and one more Back leaves without a question
    await goBack(page); await game.locator("#bovan").click(); await expect(game.locator("h1")).toBeVisible(); await expect(game.locator("#sk")).toBeHidden(); await page.waitForTimeout(450);
    // a second game asks too, and "Nghỉ" at the end leaves no extra step behind
    await game.locator('[data-n="2"]').click(); await goBack(page); await expect(game.locator("#bo")).toBeVisible(); await page.waitForTimeout(150); await game.locator("#choitiep").click();
    await inside("V.thang = 0, het()"); await page.waitForTimeout(450); await game.locator("#nghi").click(); await expect(game.locator("h1")).toBeVisible(); await page.waitForTimeout(200);
    // Safari's engine puts the address right only when the framed page has loaded its last picture
    await goBack(page); await expect.poll(() => pathOf(page), { timeout: 20_000 }).toBe("/choi/"); expect(native).toEqual([]);
  });
}
test("back from the win screen goes to the first screen without a question, and a reload does not break it", async ({ page }) => {
  test.skip(offline("/choi/xao/"), "the play corner has no card for it now: docs/OFFLINE.md");
  page.on("dialog", d => d.accept()); await page.goto("/choi/"); await page.click('a[href="/choi/xao/"]'); await page.waitForTimeout(450); await page.click('[data-n="2"]');
  await page.evaluate("V.thang = 0, het()"); await goBack(page); await expect(page.locator("h1")).toBeVisible(); await expect(page.locator("#bo")).toBeHidden(); await page.waitForTimeout(450);
  await page.click('[data-n="2"]'); await page.reload(); await expect(page.locator("h1")).toBeVisible(); await page.waitForTimeout(450); await page.click('[data-n="2"]');
  await goBack(page); await expect(page.locator("#bo")).toBeVisible();
});
// The shared music code asks for any other page that has something to lose.
test("with music on, a page in the frame can still ask before back closes it", async ({ page }) => {
  test.skip(offline("/choi/keo-tuan/"), "the play corner has no card for it now: docs/OFFLINE.md");
  let answer = false, asked = 0; page.on("dialog", d => { asked++; return answer ? d.accept() : d.dismiss(); });
  await page.goto("/choi/?theme=noel"); await page.click(".season-music"); await page.locator('a[href="/choi/keo-tuan/"]').click(); await expect.poll(() => pathOf(page)).toBe("/choi/keo-tuan/");
  await expect(page.frameLocator(".season-page").locator(".season-music")).toBeVisible();
  await page.evaluate(() => document.querySelector(".season-page").contentWindow.addEventListener("beforeunload", e => e.preventDefault()));
  await goBack(page); await expect.poll(() => asked).toBe(1); await expect.poll(() => pathOf(page)).toBe("/choi/keo-tuan/"); await expect(page.locator(".season-page")).toHaveCount(1);
  answer = true; await goBack(page); await expect(page.locator(".season-page")).toHaveCount(0); expect(pathOf(page)).toBe("/choi/");
});
test("a double tap on “Chơi tiếp” does not shout “Xạo!” underneath", async ({ page }) => {
  await say(page, 0, 1, 3); await goBack(page); await expect(page.locator("#bo")).toBeVisible();
  const press = () => page.evaluate(() => { document.querySelector("[data-bat]").dispatchEvent(new PointerEvent("pointerdown", { bubbles: true })); return !!document.querySelector("[data-bat]"); });
  await page.locator("#choitiep").click(); expect(await press(), "still waiting for a shout").toBe(true);
  await page.clock.runFor(450); expect(await press(), "a later press counts").toBe(false);
});
