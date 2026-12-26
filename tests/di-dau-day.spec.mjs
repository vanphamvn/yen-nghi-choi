// Đi đâu đây? in a real browser, whole games: node_modules/.bin/playwright test -c playwright.di-dau-day.config.mjs
import { test as base, expect } from "@playwright/test";
import * as R from "../choi/di-dau-day/rules.js";
import { PLACE } from "../choi/di-dau-day/words.js";

const noFonts = context => context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
const test = base.extend({ context: async ({ context }, use) => { await noFonts(context); await use(context); } });
const HOME = "/choi/di-dau-day/", CODE = `(seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; })`;
const seeded = (0, eval)(CODE);
const fits = page => page.evaluate(() => {
  const box = document.querySelector("dialog[open]"), end = document.querySelector("#page").dataset.luc === "ket";
  const shown = [...document.querySelectorAll("button,a")].filter(e => e.offsetParent && (!box || box.contains(e))), name = e => (e.id || e.className || e.tagName) + " " + (e.getAttribute("aria-label") || e.textContent).trim().slice(0, 22);
  return {
    wide: document.documentElement.scrollWidth > innerWidth, long: !box && !end && document.documentElement.scrollHeight > innerHeight + 1,
    small: shown.filter(e => { const b = e.getBoundingClientRect(); return b.width < 43.5 || b.height < 43.5; }).map(name),
    outside: shown.filter(e => { const b = e.getBoundingClientRect(); return b.left < -1 || b.right > innerWidth + 1 || (!box && b.bottom > innerHeight + 1); }).map(name),
    cut: [...document.querySelectorAll("#loi,#loi p,#loi h2,#kin,#kin h2,#bia,.chot,.nghi,.ten-lon,.go")].filter(e => e.offsetParent && !e.matches(".tt-bubble") && (e.scrollWidth > e.clientWidth + 4 || e.scrollHeight > e.clientHeight + 5)).map(name),
    words: [...document.querySelectorAll(".noi,#bung,.tt-bubble,.noi-do b,.nguoi")].filter(e => e.getClientRects().length).filter(e => { // a bubble's tail hangs out on purpose, so here only the words count; names and helmets on the map stay in its frame
      const range = document.createRange(), box = (e.closest("#map") || e).getBoundingClientRect(); range.selectNodeContents(e); const t = e.closest("#map") ? e.getBoundingClientRect() : range.getBoundingClientRect(); return t.width && e.id !== "bung" && (t.left < box.left - 1 || t.right > box.right + 1 || t.top < box.top - 1 || t.bottom > box.bottom + 1);
    }).map(name),
    cloud: [...document.querySelectorAll("#bung > span")].filter(e => { const t = e.getBoundingClientRect(), c = e.parentElement.getBoundingClientRect(); return t.top < c.top + c.height * .12 || t.bottom > c.bottom - c.height * .12; }).map(name)
  };
});
const good = { wide: false, long: false, small: [], outside: [], cut: [], words: [], cloud: [] };
const names = Object.values(PLACE).map(([, wish]) => wish);
/** What somebody wants must not stand anywhere on the page, also not in a label or in the line for screen readers. */
const hidden = async page => expect(await page.evaluate(names => names.filter(wish => document.body.outerHTML.includes(wish)), names)).toEqual([]);
/** Holds the cloud and gives back what it said. Nothing of it may be on the page before or after. */
async function peek(page, during) {
  await hidden(page);
  const b = await page.locator("#bung").boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down();
  await expect(page.locator("#bung b")).toBeVisible(); const words = await page.locator("#bung b").textContent(); await during?.(); await page.mouse.up();
  await hidden(page); return words;
}

for (const [width, height, players] of [[320, 568, 5], [320, 640, 4], [390, 844, 3], [390, 844, 5], [844, 390, 4], [844, 390, 5], [768, 1024, 4], [1440, 900, 3], [1440, 900, 5]]) {
  test(`a whole game with ${players} players fits ${width}×${height}`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, viewport: { width, height }, hasTouch: true }); await noFonts(context);
    const page = await context.newPage(), errors = [], seen = new Set(); page.on("pageerror", e => errors.push(e.message)); page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
    await page.clock.install({ time: new Date("2026-12-24T10:00:00") }); await page.goto(HOME, { waitUntil: "domcontentloaded" }); await expect(page.locator(".season-btn")).toBeVisible();
    const settle = () => page.clock.runFor(450), check = async (what, once = true) => { if (once && seen.has(what)) return; seen.add(what); expect.soft(await fits(page), what).toEqual(good); }; // a new screen ignores taps for 400 ms
    await check("start"); await settle(); await page.tap(`[data-n="${players}"]`);
    const wants = [];
    for (let k = 0; k < players; k++) { await settle(); await check("secret"); await expect(page.locator("#nho")).toBeDisabled(); wants.push(await peek(page, () => check("cloud " + k))); await page.tap("#nho"); }
    expect(new Set(wants).size).toBe(players);
    let turns = 0;
    while (await page.locator(".di").count()) {
      await settle(); await hidden(page); await check("turn " + (turns < 3 ? turns : "later"), false); const dots = page.locator(".di"), many = await dots.count();
      await dots.nth(turns * 5 % many).tap(); turns++; expect(turns).toBeLessThan(36);
    }
    expect(turns).toBeGreaterThanOrEqual(players * 2); await check("stuck"); await hidden(page); await settle();
    const arrived = await page.locator(".toi-noi b").count() ? await page.locator(".toi-noi b").textContent() : null; // now and then the line reaches no place
    await page.tap("#hoi"); await expect(page.locator(".doan")).toHaveCount(8);
    for (let k = 0; k < players; k++) { await settle(); await check("guess"); await hidden(page); await page.locator(".doan").nth(k).tap(); }
    await check("guessed"); await hidden(page); await settle(); await page.tap("#thiet"); await check("end");
    const text = await page.locator("#ket").innerText(), winner = wants.findIndex(wish => arrived && wish.endsWith(Object.values(PLACE).find(([name]) => name === arrived)[1]));
    expect(await page.locator("#bungai li").count()).toBe(players); for (const [who, wish] of wants.entries()) await expect(page.locator("#bungai li").nth(who)).toContainText(wish.replace("Muốn ", ""));
    if (winner < 0) expect(text).toMatch(/hổng ai muốn|ngồi lại Yên/); else { await expect(page.locator(".thang")).toHaveCount(1); await expect(page.locator("#bungai li").nth(winner)).toHaveClass("thang"); }
    await page.tap("#luat"); await check("rules"); await page.tap("#dong"); await settle(); await page.tap("#nghi"); await expect(page.locator("h1")).toBeVisible();
    expect(errors).toEqual([]); await context.close();
  });
}

for (const theme of ["noel", "nam-moi"]) test(`the first screen and the rules fit a small phone in the season "${theme}"`, async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 320, height: 568 } }); await noFonts(context); const page = await context.newPage();
  await page.goto(HOME + "?theme=" + theme); await expect(page.locator(".season-btn")).toBeVisible(); expect(await fits(page)).toEqual(good);
  await begin(page); await expect(page.locator(".season-btn")).toBeHidden(); expect(await fits(page)).toEqual(good); await page.click("#luat"); await expect(page.locator("#hop")).toBeVisible(); expect(await fits(page)).toEqual(good); await context.close();
});

test("a whole game with the keyboard only, with reduced motion", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" }); await noFonts(context); const page = await context.newPage();
  await page.goto(HOME); await page.locator('[data-n="3"]').focus(); await page.keyboard.press("Enter");
  for (let k = 0; k < 3; k++) {
    await expect(page.locator("#nhin h2")).toBeFocused(); await page.locator("#bung").focus();
    await page.keyboard.down("Space"); await expect(page.locator("#bung b")).toBeVisible(); await page.keyboard.up("Space"); await expect(page.locator("#bung b")).toHaveCount(0);
    await page.locator("#nho").focus(); await page.keyboard.press("Enter");
  }
  await page.locator(".di").first().focus(); const from = await page.evaluate(() => document.activeElement.dataset.dot); await page.keyboard.press("ArrowDown"); expect(await page.evaluate(() => document.activeElement.dataset.dot)).not.toBe(from);
  expect(await page.evaluate(() => getComputedStyle(document.querySelector(".di i")).animationName)).toBe("none");
  let turns = 0; while (await page.locator(".di").count()) { expect(await page.evaluate(() => document.activeElement.matches(".di")), "the next dot has the focus").toBe(true); await page.keyboard.press("Enter"); expect(++turns).toBeLessThan(36); }
  await page.locator("#hoi").focus(); await page.keyboard.press("Enter"); await page.locator(".doan").first().focus();
  for (let k = 0; k < 3; k++) { await page.locator(".doan").nth(k).focus(); await page.keyboard.press("Enter"); }
  await expect(page.locator("#thiet")).toBeFocused(); await page.keyboard.press("Enter"); await expect(page.locator("#bungai li")).toHaveCount(3);
  await page.locator("#van").focus(); await page.keyboard.press("Enter"); await expect(page.locator("#nhin h2")).toContainText("Nón vàng"); await context.close();
});

const begin = async (page, players = 3) => { await page.waitForTimeout(450); await page.click(`[data-n="${players}"]`); };
const pass = async (page, players = 3) => { for (let k = 0; k < players; k++) { await page.evaluate(() => document.getElementById("bung").click()); await page.waitForTimeout(420); await page.click("#nho"); } };
test("the secret hides when the page loses the focus, and by itself after a plain click", async ({ page }) => {
  await page.goto(HOME); await begin(page);
  const b = await page.locator("#bung").boundingBox(); await page.waitForTimeout(450); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down(); await expect(page.locator("#bung b")).toBeVisible();
  await page.evaluate(() => dispatchEvent(new Event("blur"))); await expect(page.locator("#bung b")).toHaveCount(0); await page.mouse.up();
  await page.evaluate(() => document.getElementById("bung").click()); await expect(page.locator("#bung b")).toBeVisible(); await expect(page.locator("#bung b")).toHaveCount(0, { timeout: 4000 });
});
test("a double tap on “Nhớ rồi” does not open the next player's secret", async ({ page }) => {
  await page.goto(HOME); await begin(page); await page.evaluate(() => document.getElementById("bung").click()); await page.waitForTimeout(420);
  await page.click("#nho"); const b = await page.locator("#bung").boundingBox(); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2); await page.mouse.down();
  await expect(page.locator("#nhin h2")).toContainText("Nón vàng"); await expect(page.locator("#bung b")).toHaveCount(0); await page.mouse.up(); await expect(page.locator("#nho")).toBeDisabled();
});
test("a double tap does not draw for the next player; a slipped finger and a forgotten place can be put right", async ({ page }) => {
  await page.goto(HOME); await begin(page); await pass(page); await page.waitForTimeout(450);
  const dot = page.locator(".di").first(), b = await dot.boundingBox(); for (let k = 0; k < 2; k++) await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
  for (const other of await page.locator(".di").all()) { const o = await other.boundingBox(); await page.mouse.click(o.x + o.width / 2, o.y + o.height / 2); break; }
  await expect(page.locator("#loi h2")).toContainText("Nón vàng"); await page.waitForTimeout(450);
  await page.click("#quen"); await expect(page.locator("#nhin h2")).toContainText("Nón vàng"); await page.waitForTimeout(450); await peek(page); await page.click("#nho"); await expect(page.locator("#loi h2")).toContainText("Nón vàng");
  await page.waitForTimeout(450); await page.click("#lo"); await expect(page.locator("#loi h2")).toContainText("Nón đỏ"); await expect(page.locator("#lo")).toHaveCount(0); await expect(page.locator(".di")).toHaveCount(8);
});
test("a line that reaches no place leaves everybody at Yên", async ({ page }) => {
  let seed = 0, path; while (!path) { seed++; const start = R.deal(3, 0, seeded(seed)), random = seeded(seed + 5000); for (let k = 0; k < 60 && !path; k++) { const game = { ...start, path: [R.START] }; while (!R.stuck(game)) { const may = R.moves(game).filter(dot => !game.places[dot]); if (!may.length) break; game.path.push(may[Math.floor(random() * may.length)]); } if (R.stuck(game)) path = game.path.slice(1); } }
  await page.addInitScript(`Math.random = ${CODE}(${seed})`); await page.goto(HOME); await begin(page); await pass(page);
  for (const dot of path) { await page.waitForTimeout(410); await page.click(`[data-dot="${dot}"]`); }
  await expect(page.locator("#loi")).toContainText("Ngồi lại Yên."); await page.waitForTimeout(410); await page.click("#hoi"); await page.waitForTimeout(410); await page.click("#thiet");
  await expect(page.locator("#chot")).toHaveText("Bàn một hồi, ngồi lại Yên."); await expect(page.locator(".thang")).toHaveCount(0); await expect(page.locator("#bungai small")).toHaveCount(0);
});
test("a guess can be taken back, and two helmets never stand on one place", async ({ page }) => {
  await page.goto(HOME); await begin(page); await pass(page); while (await page.locator(".di").count()) { await page.waitForTimeout(410); await page.locator(".di").first().click(); }
  await page.waitForTimeout(410); await page.click("#hoi"); const tap = async k => { await page.waitForTimeout(410); await page.locator(".doan").nth(k).click(); };
  await tap(0); await tap(1); await tap(0); await expect(page.locator("#loi h2")).toContainText("Nón đỏ"); await expect(page.locator(".nguoi")).toHaveCount(2); // blue took red's place, so red is asked again
  await tap(2); await expect(page.locator(".nguoi")).toHaveCount(3); await tap(5); await expect(page.locator(".nguoi")).toHaveCount(3); await tap(2); await expect(page.locator(".nguoi")).toHaveCount(2); await expect(page.locator("#loi h2")).toContainText("Nón đỏ");
});

const ONLINE = false; // offline since 26/12/2026, so the play corner has no card to come from. See docs/teen-corner/di-dau-day.md
// Back during a game. An iPhone never shows the browser's own "leave this page?", so the game asks by itself, as "Xạo!" does.
// silent: a browser like that one. The page's leave handler is kept from running at all.
const silent = page => page.addInitScript(() => addEventListener("beforeunload", e => e.stopImmediatePropagation(), true));
const goBack = page => page.evaluate(() => { setTimeout(() => history.back()); }), pathOf = page => new URL(page.url()).pathname;
for (const [from, music] of [["/choi/", false], ["/choi/", true], ["/", true]]) test(`back asks before it ends a game: from ${from}, ${music ? "with" : "no"} music`, async ({ page }) => {
  test.skip(!ONLINE, "the game is offline: no card in the play corner");
  const native = []; page.on("dialog", d => { native.push(d.type()); return d.accept(); });
  await silent(page); await page.goto(from + "?theme=noel"); if (music) await page.click(".season-music");
  const game = music ? page.frameLocator(".season-page") : page, link = 'a[href="/choi/di-dau-day/"]';
  if (from === "/") { await page.locator('a[href="/choi/"]').first().click(); await game.locator(link).click(); } else await page.click(link);
  await expect(game.locator('[data-n="3"]')).toBeVisible(); await expect.poll(() => pathOf(page)).toBe(HOME); await page.waitForTimeout(450);
  await game.locator('[data-n="3"]').click();
  for (let k = 0; k < 3; k++) { await game.locator("#bung").evaluate(e => e.click()); await page.waitForTimeout(420); await game.locator("#nho").click(); }
  await page.waitForTimeout(420); await game.locator(".di").first().click(); const dots = await game.locator(".di").count();
  if (music) { await expect(game.locator(".season-music")).toBeVisible(); await expect(game.locator(".season-btn")).toBeHidden(); }
  for (let k = 0; k < 3; k++) { // stay, three times in a row: the same game every time
    await goBack(page); await expect(game.locator("#bo")).toBeVisible(); await page.waitForTimeout(150); await game.locator("#ditiep").click(); await expect(game.locator("#bo")).toBeHidden();
    await expect(game.locator("#loi h2")).toContainText("Nón vàng"); await expect(game.locator(".di")).toHaveCount(dots); expect(pathOf(page)).toBe(HOME);
  }
  await goBack(page); await game.locator("#bochuyen").click(); await expect(game.locator("h1")).toBeVisible(); await expect(game.locator("#ve")).toBeHidden(); await page.waitForTimeout(450);
  // a second game asks too, also while somebody holds the secret; then one more Back leaves without a question
  await game.locator('[data-n="4"]').click(); await goBack(page); await expect(game.locator("#bo")).toBeVisible(); await page.waitForTimeout(150); await game.locator("#bochuyen").click(); await expect(game.locator("h1")).toBeVisible(); await page.waitForTimeout(200);
  await goBack(page); await expect.poll(() => pathOf(page), { timeout: 20_000 }).toBe("/choi/"); expect(native).toEqual([]);
});
test("back from the end goes to the first screen without a question, and a reload does not break it", async ({ page }) => {
  page.on("dialog", d => d.accept()); await page.goto("/choi/"); await page.goto(HOME); await begin(page); await pass(page);
  while (await page.locator(".di").count()) { await page.waitForTimeout(410); await page.locator(".di").last().click(); } await page.waitForTimeout(410); await page.click("#hoi"); await page.waitForTimeout(410); await page.click("#thiet");
  await goBack(page); await expect(page.locator("h1")).toBeVisible(); await expect(page.locator("#bo")).toBeHidden();
  await begin(page); await page.reload(); await expect(page.locator("h1")).toBeVisible(); await begin(page); await goBack(page); await expect(page.locator("#bo")).toBeVisible();
});
