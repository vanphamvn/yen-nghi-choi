// "Ai làm gì?" in a real browser: node_modules/.bin/playwright test -c playwright.ai-lam-gi.config.mjs
// SHOTS=<folder> also saves a picture of every screen.
import { test, expect } from "@playwright/test";

const URL_ = "/choi/ai-lam-gi/", SHOTS = process.env.SHOTS;
const settle = page => page.waitForTimeout(430); // a new screen ignores taps for 400 ms
const noFonts = target => target.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
// Headings: width only. The tail of a bubble and tall accents reach outside their box, and are not cut there.
const fits = page => page.evaluate(() => {
  for (const paper of document.querySelectorAll(".paper")) for (const move of paper.getAnimations()) move.finish(); // a slip that is still turning over is narrow
  const asking = document.querySelector("dialog[open]"), shown = [...document.querySelectorAll("button,a,input")].filter(e => e.offsetParent && (!asking || asking.contains(e)));
  const name = e => (e.id || e.className || e.tagName) + " " + e.textContent.trim().slice(0, 20), box = e => e.getBoundingClientRect();
  return {
    wide: document.documentElement.scrollWidth > innerWidth || !!asking && asking.scrollWidth > asking.clientWidth,
    small: shown.filter(e => box(e).width < 43.5 || box(e).height < 43.5).map(name),
    outside: shown.filter(e => box(e).left < -1 || box(e).right > innerWidth + 1).map(name),
    cut: [...document.querySelectorAll("button,h1,h2,.slip,.bill p,.cups b,.who,.lede")].filter(e => e.offsetParent && (e.scrollWidth > e.clientWidth + 2 || !/^H[12]$/.test(e.tagName) && e.scrollHeight > e.clientHeight + 3) && getComputedStyle(e).display !== "inline").map(name)
  };
});
const good = { wide: false, small: [], outside: [], cut: [] };
const ticked = page => page.locator("#ticks [aria-pressed=true]").allTextContents();
const table = page => page.evaluate(() => [...document.querySelectorAll("#rows li")].map(row => [...row.querySelectorAll(".job span")].map(job => job.textContent)));
/** Opens the page and goes to the drawing table with this many people and jobs. */
async function start(page, people, count) {
  await page.goto(URL_, { waitUntil: "load" }); await settle(page);
  await page.locator(".number", { hasText: String(people) }).click(); await settle(page);
  for (let now = await ticked(page); now.length > count; now = await ticked(page)) await page.locator("#ticks [aria-pressed=true]").first().click();
  for (let now = await ticked(page); now.length < Math.min(count, 10); now = await ticked(page)) await page.locator("#ticks [aria-pressed=false]").first().click();
  for (let k = (await ticked(page)).length; k < count; k++) { await page.fill("#own", ["Thuyết minh phần mở đầu bài", "Mua giấy bìa"][k - 10]); await page.press("#own", "Enter"); }
  return ticked(page);
}
async function toDraw(page) { await page.click("#to-cups"); await settle(page); await page.click("#to-draw"); await settle(page); }
async function toPlan(page) { await toDraw(page); await page.getByRole("button", { name: "Mở hết luôn" }).click(); await settle(page); await page.getByRole("button", { name: "Coi ai làm gì" }).click(); await settle(page); }

const CASES = [[320, 568, 3, 2], [320, 640, 6, 2], [1440, 900, 4, 3], [320, 640, 6, 12], [320, 640, 5, 4], [375, 667, 4, 5], [375, 812, 6, 5], [375, 667, 3, 7], [390, 844, 5, 8], [768, 1024, 6, 10], [844, 390, 6, 12], [844, 390, 3, 5], [1440, 900, 4, 5], [1440, 900, 6, 12]];
for (const [width, height, people, count] of CASES) {
  test(`${people} people, ${count} jobs, from start to list on ${width}×${height}`, async ({ browser, baseURL, browserName }) => {
    const context = await browser.newContext({ baseURL, viewport: { width, height }, hasTouch: true }); if (!process.env.FONTS) await noFonts(context);
    const page = await context.newPage(), errors = [], asked = new Set(); let shot = 0;
    page.on("pageerror", e => errors.push(e.message)); page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
    page.on("request", r => { const at = new URL(r.url()); if (at.origin !== new URL(baseURL).origin && !/^(blob|data):/.test(r.url())) asked.add(at.hostname); if (r.method() !== "GET") asked.add(r.method()); });
    const check = async (what, inView) => {
      expect(await fits(page), what).toEqual(good);
      if (inView) expect((await page.locator(inView).last().boundingBox()).y + (await page.locator(inView).last().boundingBox()).height, what + ": the next step is in view").toBeLessThanOrEqual(height + 1);
      if (SHOTS && browserName === "chromium") await page.screenshot({ path: `${SHOTS}/${width}x${height}-${people}-${count}-${++shot}-${what}.png`, fullPage: what !== "ask" && what !== "agree" });
    };
    await page.goto(URL_); await check("start", ".number");
    const jobs = await start(page, people, count); expect(jobs).toHaveLength(count); await check("jobs");
    await page.click("#to-cups"); await expect(page.locator("#cup-list li")).toHaveCount(people); await check("cups"); await settle(page);
    await page.click("#to-draw"); await settle(page); await expect(page.locator(".paper")).toHaveCount(Math.max(people, count)); await check("draw");
    for (let k = 0; k < Math.max(people, count); k++) {
      const name = (await page.locator("#turn").textContent()).replace(" bốc đi!", ""), paper = page.locator(".paper:not(.open)").last(); await paper.click();
      await expect(page.locator("#got")).toContainText(k < Math.max(people, count) - 1 ? name + ": " : "Không ưng");
      if (k === 1) await check("drawing");
    }
    await check("drawn"); await settle(page); await page.getByRole("button", { name: "Coi ai làm gì" }).click(); await check("plan"); await settle(page);
    const plan = await table(page), sizes = plan.map(mine => mine.length);
    expect(plan).toHaveLength(people); for (const job of jobs) expect(plan.flat(), job).toContain(job);
    expect(Math.max(...sizes) - Math.min(...sizes)).toBeLessThanOrEqual(1); expect(Math.min(...sizes)).toBeGreaterThan(0);
    await page.locator(".job").first().click(); await check("ask"); await settle(page); await page.locator(".choice").first().click(); await check("agree"); await settle(page);
    await page.getByRole("button", { name: "Thôi, để như cũ" }).click(); await settle(page); expect(await table(page)).toEqual(plan);
    await page.click("#to-end"); await check("end");
    const text = await page.locator("#words p").allTextContents(); expect(text).toHaveLength(people + 1); for (const job of jobs) expect(text.join("\n")).toContain(job);
    expect(errors).toEqual([]);
    expect([...asked].filter(host => !/^fonts\.(googleapis|gstatic)\.com$/.test(host)), "nothing goes anywhere").toEqual([]);
    expect(await page.evaluate(async () => [localStorage.length, sessionStorage.length, document.cookie, (await indexedDB.databases()).length, location.search + location.hash])).toEqual([0, 0, "", 0, ""]);
    expect(await context.cookies()).toEqual([]); await context.close();
  });
}

test("a swap needs both cups, and can be taken back", async ({ page }) => {
  await noFonts(page); await page.setViewportSize({ width: 375, height: 667 }); await start(page, 4, 5); await toPlan(page);
  const plan = await table(page), who = plan.findIndex(mine => mine.includes("Đứng nói"));
  await page.locator(".job", { hasText: "Đứng nói" }).click(); await settle(page); await page.locator(".choices").nth(1).locator(".choice").first().click(); await settle(page);
  await page.locator(".choice").nth(1).click(); expect(await table(page)).toEqual(plan); await expect(page.locator("#ask")).toBeVisible();
  await page.locator(".choice").nth(1).click(); await page.locator(".choice").nth(0).click(); await expect(page.locator("#ask"), "changed their mind: still open").toBeVisible();
  await page.locator(".choice").nth(1).click(); await expect(page.locator("#ask")).toBeHidden(); await expect(page.locator("#changed")).toHaveText("Đổi xong.");
  const after = await table(page); expect(after[who]).not.toContain("Đứng nói"); expect(after.map(x => x.length)).toEqual(plan.map(x => x.length)); expect(after.flat().sort()).toEqual(plan.flat().sort());
  await settle(page); await page.click("#undo"); expect(await table(page)).toEqual(plan); await expect(page.locator("#undo")).toBeHidden();
});
test("two people can speak together, and so can the whole group", async ({ page }) => {
  await noFonts(page); await page.setViewportSize({ width: 320, height: 640 }); await start(page, 3, 5); await toPlan(page);
  const speak = page.locator(".job", { hasText: "Đứng nói" });
  await speak.click(); await settle(page); await page.locator(".choices").first().locator(".choice").first().click(); await settle(page); await page.locator(".choice").click(); await settle(page);
  await expect(speak).toHaveCount(2); await expect(speak.first()).toContainText("chung với");
  await page.click("#undo"); await expect(speak).toHaveCount(1);
  await speak.click(); await settle(page); await page.locator(".choice.all").click(); await settle(page); for (const at of [0, 1]) await page.locator(".choice").nth(at).click(); await settle(page);
  await expect(speak).toHaveCount(3); await page.click("#to-end"); await expect(page.locator("#words")).toContainText("Đứng nói (cả nhóm)"); expect(await fits(page)).toEqual(good);
});
test("a double tap never presses what appears next, and never agrees to a swap", async ({ page }) => {
  await noFonts(page); await page.setViewportSize({ width: 375, height: 667 }); await start(page, 6, 5); await toDraw(page);
  await page.getByRole("button", { name: "Mở hết luôn" }).dblclick(); await expect(page.locator("#draw")).toBeVisible(); await settle(page);
  await page.getByRole("button", { name: "Coi ai làm gì" }).dblclick(); await expect(page.locator("#plan")).toBeVisible(); await expect(page.locator("#ask")).toBeHidden(); await settle(page);
  await page.locator(".job").first().click(); await settle(page); await page.locator(".choices").nth(1).locator(".choice").first().dblclick(); await expect(page.locator("#ask-title")).toHaveText("Chịu không?"); await expect(page.locator(".choice[aria-pressed=true]")).toHaveCount(0);
});
test("typed jobs: tidy, never twice, never code, not lost, and with a limit", async ({ page }) => {
  await noFonts(page); await start(page, 3, 5);
  await page.fill("#own", "  đứng   NÓI "); await page.click("#add"); expect(await ticked(page)).toHaveLength(5);
  await page.fill("#own", "<img src=x onerror=a()>"); await page.click("#add"); await expect(page.locator("#ticks img")).toHaveCount(0); expect(await ticked(page)).toContain("<img src=x onerror=a()>");
  await page.fill("#own", "Mua đồ"); await page.click("#to-cups"); await expect(page.locator("#rule")).toContainText("7 việc"); await settle(page); await page.click("#to-jobs"); await settle(page);
  while ((await ticked(page)).length > 1) await page.locator("#ticks [aria-pressed=true]").first().click();
  await page.click("#to-cups"); await expect(page.locator("#note")).toHaveText("Chọn ít nhất hai việc đã.");
  for (let k = 0; k < 11; k++) await page.locator("#ticks [aria-pressed=false]").first().click();
  await page.fill("#own", "Thêm nữa"); await page.click("#to-cups"); await expect(page.locator("#note")).toContainText("12 việc là nhiều lắm rồi"); await expect(page.locator("#jobs")).toBeVisible();
});
test("the list can be copied; when the browser says no, the words are selected; the share sheet gets the same words", async ({ page }) => {
  await noFonts(page); await page.addInitScript(() => { window.out = []; Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async t => { if (window.no) throw new Error("no"); out.push(t); } } }); Object.defineProperty(navigator, "share", { configurable: true, value: async d => { out.push(d.text); } }); });
  await start(page, 3, 5); await toPlan(page); await page.click("#to-end"); await settle(page);
  await page.getByRole("button", { name: "Chép" }).click(); await expect(page.locator("#sent")).toContainText("Chép rồi"); await page.getByRole("button", { name: "Gửi", exact: true }).click();
  const out = await page.evaluate(() => window.out); expect(out).toHaveLength(2); expect(out[0]).toBe(out[1]); expect(out[0].split("\n")).toEqual(await page.locator("#words p").allTextContents());
  await page.evaluate(() => { window.no = true; }); await page.getByRole("button", { name: "Chép" }).click(); await expect(page.locator("#sent")).toContainText("chọn sẵn"); expect(await page.evaluate(() => String(getSelection()))).toContain("Ly đỏ (___)");
});
test("keyboard only and without motion", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari only tabs to buttons when its own setting is on");
  await noFonts(page); await page.emulateMedia({ reducedMotion: "reduce" }); await page.goto(URL_);
  await page.locator(".number").nth(1).focus(); await page.keyboard.press("Enter"); await expect(page.locator("#jobs h2")).toBeFocused();
  await page.keyboard.press("Tab"); await page.keyboard.press("Space"); expect(await ticked(page)).toHaveLength(4); await page.keyboard.press("Space");
  await page.focus("#to-cups"); await page.keyboard.press("Enter"); await expect(page.locator("#cups h2")).toBeFocused(); await page.keyboard.press("Tab"); await page.keyboard.press("Enter"); await expect(page.locator("#turn")).toBeFocused();
  for (let k = 0; k < 5; k++) { await page.keyboard.press("Tab"); await page.keyboard.press("Enter"); }
  await expect(page.locator("#turn")).toHaveText("Hết thăm rồi!"); await page.keyboard.press("Tab"); await page.keyboard.press("Enter"); await expect(page.locator("#plan h2")).toBeFocused();
  await page.keyboard.press("Tab"); await page.keyboard.press("Enter"); await expect(page.locator("#ask-title")).toBeFocused(); await page.keyboard.press("Escape"); await expect(page.locator("#ask")).toBeHidden();
});
