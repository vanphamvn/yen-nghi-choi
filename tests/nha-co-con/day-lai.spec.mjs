// Để con dạy lại in real browsers; runs with the other family pages: playwright.nha-co-con.config.mjs
// Widths, keyboard, sounds and no JavaScript are checked for every tool in chung.spec.mjs. Here: the lessons to the end, and the blackboard.
import { test as base, expect } from "@playwright/test";

const PAGE = "/nha-co-con/day-lai/";
const test = base.extend({
  context: async ({ context }, use) => { if (!process.env.NHA_CO_CON_FONTS) await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" })); await use(context); },
  page: async ({ page }, use) => {
    const errors = [];
    page.on("pageerror", error => errors.push(String(error)));
    await use(page);
    expect(errors).toEqual([]);
  }
});
const step = (page, name) => page.locator(".steps label").filter({ hasText: name }).click();
const press = (page, name) => page.locator("#play").getByRole("button", { name, exact: true }).click();
const tap = (page, name) => page.locator("#board").getByRole("button", { name, exact: true }).click();
const pupil = page => page.locator("#bubble");
const says = page => page.locator("#line");
const asked = page => page.locator("#asked");

test("all four steps can be played to the end", async ({ page }) => {
  await page.goto(PAGE);
  await expect(says(page).locator("p")).toHaveText(["8 + 5 = ?", "5 là 2 với 3", "8 + 2 = 10", "10 + 3 = 13"]);
  await press(page, "Con dạy được rồi");
  await expect(pupil(page)).toHaveText("Khúc này là sao cô?");
  await expect(says(page).locator("mark")).toHaveText("5 là 2 với 3");
  await press(page, "Con bí");
  await expect(says(page)).toContainText("8 thiếu 2 là tròn 10.");
  await press(page, "Câu kế");
  await expect(pupil(page)).toHaveText("Cho ví dụ đi.");
  await press(page, "Con dạy rồi");
  await expect(pupil(page)).toHaveText("Đổi số này thì sao?");
  await press(page, "Con dạy rồi");
  await expect(says(page)).toHaveText("Tùng tùng tùng. Tan học!");

  await step(page, "Bí rồi");
  await expect(page.locator("#sheet")).toHaveText("");
  await press(page, "Con nói rồi");
  await expect(page.locator("#sheet")).toHaveText("Cô ơi, sao bảng đen mà màu xanh vậy cô?");

  await step(page, "Ra đề");
  await press(page, "Viết xong rồi");
  await expect(page.locator("#sheet p")).toHaveText(["9 + 4 = ?", "9 + 1 = 10", "10 + 4 = 14"]);
  await press(page, "Coi một cách chỉ");
  await expect(says(page)).toContainText("10 thêm 3 là 13.");
  await press(page, "Đề khác");
  await expect(page.locator("#sheet p")).toHaveText("Đặt một câu có chữ “ngăn nắp”.");

  await step(page, "Tiếng Anh");
  await page.locator("#words .pick").filter({ hasText: "Cơm" }).click();
  await expect(says(page).locator("[lang=en]")).toHaveText("“Repeat after me: rice.”");
  await press(page, "Con nói rồi");
  await expect(pupil(page)).toHaveText("Rice.");
});

test("each lesson asks its own third question, and thầy is called thầy everywhere but at school", async ({ page }) => {
  await page.goto(PAGE);
  await press(page, "Thầy");
  await expect(page.locator("#first")).toHaveText("Khúc này là sao thầy?");
  for (const [name, third] of [["Ngăn nắp", "Đổi chữ này thì sao?"], ["Tô nổi", "Không có cái này thì sao?"]]) {
    await page.locator("#lessons .pick").filter({ hasText: name }).click();
    await press(page, "Con dạy được rồi");
    await expect(pupil(page)).toHaveText("Khúc này là sao thầy?");
    await press(page, "Con dạy rồi");
    await press(page, "Con dạy rồi");
    await expect(pupil(page)).toHaveText(third);
  }
  await step(page, "Bí rồi");
  await expect(says(page)).toHaveText("“Thầy chưa biết. Mai thầy hỏi, rồi dạy tiếp.”");
  await press(page, "Con nói rồi");
  await expect(page.locator("#sheet")).toHaveText("Cô ơi, sao bảng đen mà màu xanh vậy cô?");
});

test("the sound comes after a tap", async ({ page }) => {
  const sounds = [];
  page.on("request", request => /\.m4a/.test(request.url()) && sounds.push(new URL(request.url()).pathname));
  await page.goto(PAGE);
  await step(page, "Tiếng Anh");
  expect(sounds).toEqual([]);
  await press(page, "Nghe");
  await expect.poll(() => sounds[0]).toBe(PAGE + "tieng/to.m4a");
});

test("the second evening: a saved link opens the first question at once", async ({ page }) => {
  await page.goto(PAGE);
  await expect(page.locator("#board")).toBeHidden();
  await press(page, "Thầy");
  await page.locator("#ask-now").click();
  await expect(asked(page)).toHaveText("Khúc này là sao thầy?");
  await expect(page).toHaveURL(/#hoi=thay$/);
  await page.reload();
  await expect(page.locator("#board")).toBeVisible();
  await expect(asked(page)).toHaveText("Khúc này là sao thầy?");
  await tap(page, "Đóng");
  await expect(page.locator("#board")).toBeHidden();
  await expect(page.locator("#names [aria-pressed=true]")).toHaveText("Thầy");
});

test("the blackboard: three questions, stuck with a line to write, and back", async ({ page }) => {
  await page.goto(PAGE);
  await page.locator("#ask").focus(); // Safari gives a clicked button no focus, so there is none to come back to
  await page.keyboard.press("Enter");
  await tap(page, "Con bí");
  await expect(asked(page)).toHaveText("Mai hỏi cô, rồi dạy tiếp.");
  await expect(page.locator(".note")).toHaveText("Cô ơi, khúc ………… là sao vậy cô?");
  await tap(page, "Quay lại");
  await tap(page, "Câu kế");
  await expect(asked(page)).toHaveText("Cho ví dụ đi.");
  await tap(page, "Câu kế");
  await tap(page, "Bài khác");
  await expect(asked(page)).toHaveText("Không có cái này thì sao?");
  await expect(page.locator("#board").getByRole("button", { name: "Bài khác" })).toBeFocused();
  await tap(page, "Câu 1");
  await expect(asked(page)).toHaveText("Khúc này là sao cô?");
  await tap(page, "Câu 3");
  await tap(page, "Hết bài");
  await expect(asked(page)).toHaveText("Tùng tùng tùng. Tan học!");
  await page.locator("#next").getByRole("button", { name: "Đóng" }).click();
  await expect(page.locator("#board")).toBeHidden();
  await expect(page.locator("#ask")).toBeFocused();
});

for (const [width, height] of [[320, 568], [360, 740], [740, 360], [768, 1024], [1440, 900]]) {
  test(`the blackboard and the longest lessons fit at ${width} x ${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(PAGE);
    await page.evaluate(() => document.fonts.ready);
    const check = async (where, root) => expect(await page.evaluate(root => {
      const box = node => node.getBoundingClientRect(), all = document.querySelector(root), shown = [...all.querySelectorAll("p,button,mark")].filter(node => node.getClientRects().length && node.textContent);
      const bubble = box(document.querySelector("#bubble")), wall = box(document.querySelector("#stage"));
      return {
        // the table runs to both edges of the screen, past #play; only the blackboard scrolls by itself
        wide: Math.max(0, all.matches("dialog") ? all.scrollWidth - all.clientWidth : 0, document.documentElement.scrollWidth - innerWidth),
        cut: shown.filter(node => box(node).left < -.5 || box(node).right > innerWidth + .5 || getComputedStyle(node).display !== "inline" && node.scrollWidth > node.clientWidth + 1).map(node => node.textContent),
        small: shown.filter(node => node.matches("button") && (box(node).width < 43.5 || box(node).height < 43.5)).map(node => node.textContent),
        bubble: bubble.top >= wall.top && bubble.bottom <= wall.bottom && bubble.right <= wall.right
      };
    }, root), where).toEqual({ wide: 0, cut: [], small: [], bubble: true });
    await press(page, "Thầy");
    for (const name of ["Ngăn nắp", "Tô nổi"]) {
      await page.locator("#lessons .pick").filter({ hasText: name }).click();
      await press(page, "Con dạy được rồi");
      for (let i = 0; i < 3; i++) { await check(`${name}, question ${i + 1}`, "#play"); await press(page, "Con bí"); await check(`${name}, way ${i + 1}`, "#play"); await press(page, "Câu kế"); }
    }
    await step(page, "Bí rồi");
    for (let i = 0; i < 3; i++) { await check("riddle " + i, "#play"); await press(page, "Con nói rồi"); await check("written down " + i, "#play"); await press(page, "Câu khác"); }
    await step(page, "Ra đề");
    for (let i = 0; i < 3; i++) { await press(page, "Viết xong rồi"); await check("task " + i, "#play"); await press(page, "Coi một cách chỉ"); await check("fix " + i, "#play"); await press(page, "Đề khác"); }
    await page.locator("#ask").click();
    for (let i = 1; i < 4; i++) {
      await tap(page, "Câu " + i);
      await check("blackboard " + i, "#board");
      if (height > 500) expect(await asked(page).evaluate(node => parseFloat(getComputedStyle(node).fontSize)), "readable across a table").toBeGreaterThanOrEqual(50);
      await tap(page, "Con bí");
      await check("stuck " + i, "#board");
    }
    await tap(page, "Câu 3");
    for (const name of ["Bài về chữ", "Bài khác"]) { await tap(page, name); await check(name, "#board"); }
    // the way on is in sight without scrolling, except on a phone lying on its side
    if (height > 500) await expect(page.locator("#next .go")).toBeInViewport({ ratio: 1 });
  });
}
