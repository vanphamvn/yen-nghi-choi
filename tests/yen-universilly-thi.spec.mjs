// The final exam and the joke certificate in real browsers: node_modules/.bin/playwright test -c playwright.yen-universilly-thi.config.mjs
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { QUESTIONS, IMPOSSIBLE } from "../tools/yen-universilly-thi/questions.mjs";

const THI = "/choi/yen-universilly/thi/", BANG = "/choi/yen-universilly/bang/";
const cau = (page, k) => page.locator(".cau").nth(k), pick = (page, k, n) => cau(page, k).locator(".chon button").nth(n);
const rights = [...QUESTIONS.map(q => q.right), IMPOSSIBLE.right];
// a small copy of the certificate, to see whether the drawing changed
const picture = page => page.locator("#bang").evaluate(c => { const s = document.createElement("canvas"); s.width = 175; s.height = 248; s.getContext("2d").drawImage(c, 0, 0, 175, 248); return s.toDataURL(); });
const drawn = page => expect(page.locator("#bang")).toHaveAttribute("aria-label", /trao cho/);

for (const path of [THI, BANG]) for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1440, 900]]) {
  test(`${path.split("/").at(-2)} ${width}x${height}: everything fits and can be read`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width, height });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    if (path === THI) { for (const k of [0, 1, 10]) await pick(page, k, 0).click(); await page.locator("#nop").click(); }
    const found = await page.evaluate(() => {
      const shown = [...document.querySelectorAll("a,button,input,label,summary,h1,h2,h3,p,small,figcaption,.dau-hieu,.chu")].filter(n => n.offsetParent && (n.textContent.trim() || n.matches("input")));
      const box = n => n.getBoundingClientRect(), name = n => n.tagName + " " + n.textContent.trim().slice(0, 30);
      const light = c => { const [r, g, b] = c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
      const rgb = s => s.match(/[\d.]+/g).map(Number);
      const back = n => { for (; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c.length < 4 || c[3] === 1) return c.slice(0, 3); } };
      // the big yellow title stands on a picture and carries its own ink edge
      const contrast = n => { if (n.matches("h1")) return getComputedStyle(n).textShadow === "none" ? 1 : 21; const [a, b] = [light(rgb(getComputedStyle(n).color).slice(0, 3)), light(back(n))].sort((x, y) => y - x); return (a + .05) / (b + .05); };
      return {
        wide: document.documentElement.scrollWidth - innerWidth,
        outside: shown.filter(n => box(n).left < -1 || box(n).right > innerWidth + 1).map(name),
        small: shown.filter(n => n.matches("a,button,input,summary") && (box(n).height < 43.5 || box(n).width < 43.5)).map(name),
        tiny: shown.filter(n => parseFloat(getComputedStyle(n).fontSize) < 14).map(name),
        pale: shown.filter(n => contrast(n) < 4.5).map(name)
      };
    });
    expect(found).toEqual({ wide: 0, outside: [], small: [], tiny: [], pale: [] });
  });
}

test("a wrong answer shows the right one, the reply and the explanation, and cannot be changed", async ({ page }) => {
  await page.goto(THI);
  await pick(page, 0, 0).click();
  await expect(pick(page, 0, 0)).toContainText("Bạn chọn");
  await expect(pick(page, 0, 1)).toContainText("Đáp án");
  await expect(cau(page, 0).locator(".loi-phe")).toHaveText(QUESTIONS[0].say[0][1]);
  await expect(cau(page, 0).locator(".giai")).toHaveAttribute("open", "");
  await pick(page, 0, 1).click({ force: true }); // locked, but still there for the keyboard
  await expect(cau(page, 0).locator(".dau-hieu")).toHaveCount(2);
  await expect(cau(page, 1).locator(".dau-hieu")).toHaveCount(0);
});

test("all right, all blank, and once more: everybody passes", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(THI);
  await page.locator("#nop").click();
  await expect(page.locator("#ket")).toBeFocused();
  await expect(page.locator("#dau")).toBeInViewport();
  await expect(page.locator("#diem")).toHaveText("Phần một: đúng 0 trên 10 câu, bỏ trống 10.");
  await page.locator("#lai").click();
  await expect(page.locator("#ket")).toBeHidden();
  await expect(pick(page, 0, 0)).toBeFocused();
  for (const [k, n] of rights.entries()) await pick(page, k, n).click();
  await expect(page.locator(".sai")).toHaveCount(0);
  await page.locator("#nop").click();
  await expect(page.locator("#diem")).toHaveText("Phần một: đúng 10 trên 10 câu.");
  await expect(page.locator("#phe-2")).toContainText("trọn điểm");
  await page.locator("#lai").click();
  await expect(page.locator(".dau-hieu")).toHaveCount(0);
  await expect(page.locator(".giai[open]")).toHaveCount(0);
});

test("the exam works with the keyboard alone, and leads to the certificate", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(THI);
  await pick(page, 0, 1).focus();
  await page.keyboard.press("Enter");
  await expect(pick(page, 0, 1)).toContainText("Đúng");
  await expect(pick(page, 0, 1)).toBeFocused();
  await page.locator("#nop").focus();
  await page.keyboard.press("Space");
  await expect(page.locator("#ket")).toBeFocused();
  await page.locator("#ket a").focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(BANG + "$"));
});

test("without scripts the exam is a paper with answers, and nothing is dead", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false }), page = await context.newPage();
  await page.goto(baseURL + THI);
  await expect(page.locator("button:visible")).toHaveCount(0);
  await cau(page, 2).locator("summary").click();
  await expect(cau(page, 2).locator(".giai p").last()).toBeVisible();
  await page.goto(baseURL + BANG);
  await expect(page.locator("button:visible, input:visible")).toHaveCount(0);
  await expect(page.locator("noscript p")).toBeVisible();
  await context.close();
});

test("the campus page leads to both pages, and both lead back", async ({ page }) => {
  for (const [name, path] of [["Thi cuối kỳ", THI], ["Bằng Cử nhân Vô tri", BANG]]) {
    await page.goto("/choi/yen-universilly/");
    await page.getByRole("link", { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(path + "$"));
    await page.getByRole("link", { name: "Về trường" }).click();
    await expect(page).toHaveURL(/\/choi\/yen-universilly\/$/);
  }
});

test("the certificate shows the name, short or long, and goes back to nobody", async ({ page }) => {
  await page.goto(BANG);
  await drawn(page);
  const nobody = await picture(page);
  await page.locator("#ten").fill("Nguyễn Thị Ánh Tuyết");
  await expect(page.locator("#bang")).toHaveAttribute("aria-label", /Nguyễn Thị Ánh Tuyết/);
  expect(await picture(page)).not.toBe(nobody);
  await page.locator("#ten").fill("W".repeat(60));
  await expect(page.locator("#ten")).toHaveValue(/^W{40,60}$/);
  await expect(page.locator("#bang")).toHaveAttribute("aria-label", /WWW/);
  // the paper just inside the frame stays empty on both sides of the longest name
  const dark = await page.locator("#bang").evaluate(c => [90, c.width - 160].map(x => { const d = c.getContext("2d").getImageData(x, 1040, 70, 130).data; let n = 0; for (let k = 0; k < d.length; k += 4) if (d[k] < 120) n++; return n; }));
  expect(dark).toEqual([0, 0]);
  await page.locator("#ten").fill("   ");
  await expect(page.locator("#bang")).toHaveAttribute("aria-label", /Một ai đó/);
});

test("saving gives a full-size picture, and the name is not in the file name or the address", async ({ page }) => {
  const asked = [];
  await page.goto(BANG, { waitUntil: "networkidle" });
  page.on("request", r => asked.push(r.url() + (r.postData() || "")));
  await page.locator("#ten").fill("Bà Zyxw");
  const wait = page.waitForEvent("download");
  await page.locator("#luu").click();
  const file = await wait;
  expect(file.suggestedFilename()).toBe("cu-nhan-vo-tri.png");
  const png = readFileSync(await file.path());
  expect([png.toString("latin1", 1, 4), png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual(["PNG", 1748, 2480]);
  await expect(page.locator("#bao")).not.toBeEmpty();
  expect(asked.filter(u => /zyxw/i.test(decodeURIComponent(u)))).toEqual([]);
  expect(page.url()).not.toMatch(/zyxw/i);
  await page.reload();
  await expect(page.locator("#ten")).toHaveValue("");
});

test("on paper there is only the certificate, on one page", async ({ page, browserName }) => {
  await page.goto(BANG);
  await drawn(page);
  await page.emulateMedia({ media: "print" });
  for (const part of ["header", "footer", ".dien", "figcaption"]) await expect(page.locator(part).first()).toBeHidden();
  await expect(page.locator("#bang")).toBeVisible();
  if (browserName !== "chromium") return; // only Chrome can write a PDF here
  for (const landscape of [false, true]) {
    const pdf = (await page.pdf({ format: "A4", landscape, preferCSSPageSize: false })).toString("latin1");
    expect(pdf.match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
  }
});

test("the print button prints", async ({ page }) => {
  await page.addInitScript(() => { window.printed = 0; window.print = () => window.printed++; });
  await page.goto(BANG);
  await page.locator("#in").click();
  await expect.poll(() => page.evaluate(() => window.printed)).toBe(1);
});

for (const path of [THI, BANG]) for (const theme of ["noel", "nam-moi"]) test(`${path.split("/").at(-2)}, ${theme}: the season stays in the header`, async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(path + "?theme=" + theme);
  await expect(page.locator(".season-btn")).toBeVisible();
  await page.waitForLoadState("networkidle");
  const found = await page.evaluate(() => {
    const box = n => n.getBoundingClientRect(), parts = [...document.querySelectorAll(".top > *")].filter(n => n.offsetParent).map(box).sort((a, b) => a.left - b.left);
    return { loose: document.querySelectorAll("body > :is(.season-btn,.season-music,.season-lights,.season-fall)").length, wide: document.documentElement.scrollWidth - innerWidth, touching: parts.slice(1).filter((b, k) => b.left < parts[k].right).length };
  });
  expect(found).toEqual({ loose: 0, wide: 0, touching: 0 });
});

for (const path of [THI, BANG]) test(`${path.split("/").at(-2)}: no error and no missing file`, async ({ page }) => {
  const wrong = [];
  page.on("console", m => m.type() === "error" && wrong.push(m.text()));
  page.on("pageerror", e => wrong.push(e.message));
  page.on("response", r => r.status() >= 400 && wrong.push(r.url()));
  await page.goto(path, { waitUntil: "networkidle" });
  expect(wrong).toEqual([]);
});
