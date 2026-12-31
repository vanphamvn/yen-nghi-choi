// Yên Universilly in real browsers: node_modules/.bin/playwright test -c playwright.yen-universilly.config.mjs
import { test, expect } from "@playwright/test";
import { LECTURES, OFFICE, LETTER } from "../tools/yen-universilly/lectures.mjs";

const PAGE = "/choi/yen-universilly/";
const open = page => page.locator(".bai[open]");

for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1440, 900]]) {
  test(`${width}x${height}: the page and every open lecture fit, and can be read`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(PAGE);
    await page.evaluate(() => document.fonts.ready);
    const found = await page.evaluate(() => {
      for (const d of document.querySelectorAll("details")) { d.removeAttribute("name"); d.open = true; }
      const shown = [...document.querySelectorAll("a,button,summary,h1,h2,h3,p,small,b,dt,dd,figcaption,.ma")].filter(n => n.offsetParent && n.textContent.trim());
      const box = n => n.getBoundingClientRect(), name = n => n.tagName + " " + n.textContent.trim().slice(0, 30);
      const light = c => { const [r, g, b] = c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
      const rgb = s => s.match(/[\d.]+/g).map(Number);
      const back = n => { for (; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c.length < 4 || c[3] === 1) return c.slice(0, 3); } };
      const contrast = n => { const [a, b] = [light(rgb(getComputedStyle(n).color).slice(0, 3)), light(back(n))].sort((x, y) => y - x); return (a + .05) / (b + .05); };
      return {
        wide: document.documentElement.scrollWidth - innerWidth,
        outside: shown.filter(n => box(n).left < -1 || box(n).right > innerWidth + 1).map(name),
        small: shown.filter(n => n.matches("a,button,summary") && (box(n).height < 43.5 || box(n).width < 43.5)).map(name),
        tiny: shown.filter(n => parseFloat(getComputedStyle(n).fontSize) < 14).map(name),
        pale: [...shown, ...document.querySelectorAll(".bang-den :is(i,s,u,em)")].filter(n => contrast(n) < 4.5).map(name)
      };
    });
    expect(found).toEqual({ wide: 0, outside: [], small: [], tiny: [], pale: [] });
  });
}

test("the button opens a lecture, never the one that is open, and Back returns", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" }); // six smooth scrolls in a row take too long on a busy computer
  await page.goto(PAGE);
  let before = "";
  for (let k = 0; k < 6; k++) {
    await page.locator("#bat-ky").click();
    await expect(open(page)).toHaveCount(1);
    const id = await open(page).getAttribute("id");
    expect(id).not.toBe(before);
    expect(new URL(page.url()).hash).toBe("#" + id);
    await expect(open(page).locator("summary")).toBeInViewport();
    await expect(open(page).locator("summary")).toBeFocused();
    if (k === 5) { await page.goBack(); await expect(open(page)).toHaveAttribute("id", before); }
    before = id;
  }
});

test("a lecture has its own address, and the last one leads to the first", async ({ page }) => {
  await page.goto(PAGE + "#grd001");
  await expect(open(page)).toHaveAttribute("id", "grd001");
  await open(page).locator(".ke").click();
  await expect(open(page)).toHaveAttribute("id", "eng101");
  await expect(open(page).locator("summary")).toBeInViewport();
  await open(page).locator("summary").click();
  await expect(open(page)).toHaveCount(0);
  expect(new URL(page.url()).hash).toBe("");
});

test("choosing a faculty shows only its lectures, and a link to another one brings all back", async ({ page }) => {
  await page.goto(PAGE);
  const chip = name => page.getByRole("button", { name, exact: true });
  await chip("Triết học không cần thiết").click();
  await expect(page.locator(".bai:visible")).toHaveCount(4);
  await expect(page.locator("#gioi-thieu")).toContainText("Unnecessary Philosophy.");
  await expect(page.locator(".hoc-ky:visible")).toHaveCount(1);
  await page.locator("#phi104 summary").click();
  await page.locator("#phi104 .ke").click();
  await expect(open(page)).toHaveAttribute("id", "mat101");
  await expect(page.locator(".bai:visible")).toHaveCount(34);
  await expect(chip("Cả tám khoa")).toHaveAttribute("aria-pressed", "true");
});

test("the keyboard opens a lecture", async ({ page }) => {
  await page.goto(PAGE);
  await page.locator("#eng102 summary").focus();
  await page.keyboard.press("Enter");
  await expect(open(page)).toHaveAttribute("id", "eng102");
  await expect(page).toHaveURL(/#eng102$/);
});

for (const [width, height] of [[390, 844], [768, 1024], [1440, 900]]) test(`${width}x${height}: a lecture opened low on the screen comes to the top of it`, async ({ page }) => {
  await page.setViewportSize({ width, height });
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);
  for (const id of ["eng102", "eng103", "eng104", "eng105", "phi102", "sci102"]) { // each opens while the one before is open
    const summary = page.locator(`#${id} summary`);
    await summary.evaluate(n => scrollTo({ top: scrollY + n.getBoundingClientRect().top - innerHeight * .7, behavior: "instant" }));
    await summary.click({ position: { x: 40, y: 40 } });
    await expect(open(page)).toHaveAttribute("id", id);
    const top = () => page.locator("#" + id).evaluate(n => n.getBoundingClientRect().top);
    await expect.poll(top, id).toBeGreaterThanOrEqual(0);
    await expect.poll(top, id).toBeLessThan(60);
  }
});

test("without scripts every lecture still opens, and no button is dead", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL + PAGE);
  await expect(page.locator("button:visible")).toHaveCount(0);
  await page.locator("#eng105 summary").click();
  await expect(page.locator("#eng105 .chot")).toBeVisible();
  await context.close();
});

for (const theme of ["noel", "nam-moi"]) for (const width of [320, 390, 1440]) test(`${theme} at ${width}: the season stays in the header and covers nothing`, async ({ page }) => {
  await page.setViewportSize({ width, height: 800 });
  await page.goto(PAGE + "?theme=" + theme);
  await expect(page.locator(".season-lights")).toBeVisible();
  await expect(page.locator(".season-btn,.season-music")).toHaveCount(0); // owner, 29 December 2026
  await page.waitForLoadState("networkidle");
  const found = await page.evaluate(() => {
    const box = n => n.getBoundingClientRect(), parts = [...document.querySelectorAll(".top > *")].filter(n => n.offsetParent).map(box).sort((a, b) => a.left - b.left);
    return { loose: document.querySelectorAll("body > :is(.season-btn,.season-music,.season-lights)").length, wide: document.documentElement.scrollWidth - innerWidth, touching: parts.slice(1).filter((b, k) => b.left < parts[k].right).length, over: box(document.querySelector(".top")).bottom > box(document.querySelector(".huy")).top + 1 };
  });
  expect(found).toEqual({ loose: 0, wide: 0, touching: 0, over: false });
});

test("a cover loads when its lecture opens, a video only when somebody presses play", async ({ page }) => {
  const asked = [];
  page.on("request", q => /\/(video|hinh)\//.test(q.url()) && asked.push(q.url().split("/").pop()));
  await page.goto(PAGE, { waitUntil: "networkidle" });
  expect(asked).toEqual([]);
  await page.locator("#eng102 summary").click();
  await expect.poll(() => asked).toEqual(["eng102.jpg"]);
  await page.waitForLoadState("networkidle");
  expect(asked).toEqual(["eng102.jpg"]);
});

const FILMS = [...LECTURES, ...OFFICE].filter(l => l.video || l.talk).map(l => [l.code.toLowerCase(), l.video || l.talk]);
for (const part of [0, 1, 2]) test(`every video plays, one at a time, and stops when its lecture closes (${part + 1} of 3)`, async ({ page }) => {
  test.setTimeout(90_000); // up to twelve films, each starting over the network
  await page.goto(PAGE);
  for (const [id, seconds] of FILMS.filter((_, k) => k % 3 === part)) {
    await page.locator(`#${id} summary`).click();
    const film = page.locator(`#${id} video`);
    await film.evaluate(v => { v.muted = true; return v.play(); });
    await expect.poll(() => film.evaluate(v => v.currentTime)).toBeGreaterThan(.3);
    expect(await film.evaluate((v, s) => [v.videoWidth / v.videoHeight, Math.abs(v.duration - s) < 1.5], seconds)).toEqual([9 / 16, true]);
    await page.locator(`#${id} summary`).click();
    await expect.poll(() => film.evaluate(v => v.paused)).toBe(true);
  }
});

for (const [width, height, shape] of [[390, 844, "doc"], [844, 390, "doc"], [768, 1024, "ngang"], [1440, 900, "ngang"]]) test(`trailer at ${width}x${height}: one player, the right shape, and it plays`, async ({ page }) => {
  const asked = [];
  page.on("request", r => /\.mp4/.test(r.url()) && asked.push(r.url()));
  await page.setViewportSize({ width, height });
  await page.goto(PAGE, { waitUntil: "networkidle" });
  expect(asked, "nothing loads before play").toEqual([]);
  const film = page.locator(".phim video:visible");
  await expect(film).toHaveCount(1);
  await expect(film).toHaveClass(shape);
  await film.scrollIntoViewIfNeeded();
  await film.evaluate(v => { v.muted = true; return v.play(); });
  await expect.poll(() => film.evaluate(v => v.currentTime)).toBeGreaterThan(.5);
  const size = await film.evaluate(v => ({ w: v.videoWidth, h: v.videoHeight, s: Math.round(v.duration) }));
  expect(size).toEqual(shape === "doc" ? { w: 720, h: 1280, s: 55 } : { w: 1920, h: 1080, s: 55 });
  expect(asked.every(url => url.includes("-" + shape))).toBe(true);
});

test("turning a tablet carries the trailer over", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto(PAGE + "?theme=nam-moi");
  await page.locator(".phim .ngang").evaluate(async v => { for (const f of document.querySelectorAll(".phim video")) f.muted = true; await v.play(); });
  await expect.poll(() => page.locator(".phim .ngang").evaluate(v => v.currentTime)).toBeGreaterThan(1);
  await page.setViewportSize({ width: 600, height: 960 });
  await expect.poll(() => page.locator(".phim .doc").evaluate(v => !v.paused && v.currentTime > 1)).toBe(true);
  expect(await page.locator(".phim .ngang").evaluate(v => v.paused)).toBe(true);
  await page.locator(".phim .doc").evaluate(v => v.pause());
});

test("the trailer and a lecture never play together", async ({ page }) => {
  await page.goto(PAGE);
  await page.locator("#eng102 summary").click();
  const lecture = page.locator("#eng102 video"), trailer = page.locator(".phim video:visible"), play = v => { v.muted = true; return v.play(); };
  await trailer.evaluate(play);
  await lecture.evaluate(play);
  await expect.poll(() => trailer.evaluate(v => v.paused)).toBe(true);
  await trailer.evaluate(play);
  await expect.poll(() => lecture.evaluate(v => v.paused)).toBe(true);
});

for (const [width, height] of [[390, 844], [1440, 900]]) test(`${width}x${height}: the film beside the letter shows its cover near it, plays, and gives way to the trailer`, async ({ page }) => {
  const asked = [];
  page.on("request", q => /thu-ngo/.test(q.url()) && asked.push(q.url().split("/").pop()));
  await page.setViewportSize({ width, height });
  await page.goto(PAGE, { waitUntil: "networkidle" });
  expect(asked).toEqual([]);
  const film = page.locator(".thu video"), play = v => { v.muted = true; return v.play(); };
  await film.scrollIntoViewIfNeeded();
  await expect.poll(() => asked).toEqual(["thu-ngo.jpg"]);
  await film.evaluate(play);
  await expect.poll(() => film.evaluate(v => v.currentTime)).toBeGreaterThan(.3);
  expect(await film.evaluate((v, s) => [v.videoWidth / v.videoHeight, Math.abs(v.duration - s) < 1.5], LETTER.talk)).toEqual([9 / 16, true]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.locator(".phim video:visible").evaluate(play);
  await expect.poll(() => film.evaluate(v => v.paused)).toBe(true);
});

test("no error and no missing file", async ({ page }) => {
  const wrong = [];
  page.on("console", m => m.type() === "error" && wrong.push(m.text()));
  page.on("pageerror", e => wrong.push(e.message));
  page.on("response", r => r.status() >= 400 && wrong.push(r.url()));
  await page.goto(PAGE, { waitUntil: "networkidle" });
  expect(wrong).toEqual([]);
});

for (const [width, height] of [[390, 844], [844, 390], [1440, 900]]) test(`${width}x${height}: a play button in the middle starts the trailer, then the browser's controls take over`, async ({ page }) => {
  await page.setViewportSize({ width, height });
  await page.goto(PAGE);
  const film = page.locator(".phim video:visible"), button = page.locator(".phim .nut-coi:visible");
  await expect(button).toHaveCount(1);
  expect(await film.evaluate(v => v.controls), "never two play buttons").toBe(false);
  const [f, b] = [await film.boundingBox(), await button.boundingBox()];
  expect(Math.abs(f.x + f.width / 2 - b.x - b.width / 2)).toBeLessThan(3); expect(Math.abs(f.y + f.height / 2 - b.y - b.height / 2)).toBeLessThan(3);
  expect(b.width).toBeGreaterThan(65);
  await button.click();
  await expect.poll(() => film.evaluate(v => v.currentTime)).toBeGreaterThan(.2);
  await expect(button).toHaveCount(0);
  expect(await film.evaluate(v => v.controls)).toBe(true);
  await film.evaluate(v => { v.pause(); v.currentTime = 5; });
  await page.waitForTimeout(600);
  await expect(button, "in the middle of a film the controls are enough").toHaveCount(0);
});

test("a lecture has the play button too, and the keyboard can press it", async ({ page }) => {
  await page.goto(PAGE + "#eng102");
  const button = page.locator("#eng102 .nut-coi");
  await expect(button).toHaveAccessibleName(/^Coi Video: The Waiter Paradox/);
  await button.focus(); await page.keyboard.press("Enter");
  await expect.poll(() => page.locator("#eng102 video").evaluate(v => v.currentTime)).toBeGreaterThan(.2);
  await expect(button).toBeHidden();
});
