// Để con đi chợ in real browsers; runs with the other family pages: playwright.nha-co-con.config.mjs
import { test as base, expect } from "@playwright/test";

const PAGE = "/nha-co-con/di-cho/";
const test = base.extend({
  context: async ({ context }, use) => { await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" })); await use(context); },
  page: async ({ page }, use) => {
    const errors = [];
    page.on("pageerror", error => errors.push(String(error)));
    page.on("console", message => message.type() === "error" && errors.push(message.text()));
    await use(page);
    expect(errors).toEqual([]);
  }
});
const step = (page, name) => page.locator(".steps label").filter({ hasText: name }).click();
const press = (page, name) => page.getByRole("button", { name, exact: true }).click();
const tap = (page, name) => page.locator("#goods .pick").filter({ hasText: name }).click();
const says = page => page.locator("#line");
const seller = page => page.locator("#bubble");

test("all six steps can be played", async ({ page }) => {
  await page.goto(PAGE);
  await expect(seller(page)).toHaveText("Trứng đâu ta?");
  await tap(page, "Cà chua");
  await expect(seller(page)).toHaveText("Cái đó là cà chua. Trứng đâu ta?");
  await tap(page, "Trứng");
  await expect(says(page)).toHaveText("“Trứng đây!”");

  await step(page, "Nhớ ba món");
  await expect(says(page).locator("li")).toHaveCount(3);
  await press(page, "Nhớ rồi");
  await expect(says(page).locator("li")).toHaveCount(0); // now from memory
  await tap(page, "Hành lá");
  await expect(says(page)).toHaveText("Ba món gì ta?"); // tapping gives nothing away
  await press(page, "Coi lại");
  await expect(says(page)).toContainText("“Mua trứng, cà chua với hành lá.”");

  await step(page, "Hỏi giá");
  await tap(page, "Cá");
  await expect(says(page)).toHaveText("“Dạ, con cá này nhiêu vậy cô?”");
  await press(page, "Con hỏi rồi");
  await expect(seller(page)).toHaveText("50.000đ nha con.");

  await step(page, "Tiếng Anh");
  await expect(says(page).locator("[lang=en]")).toHaveText("“How much is this?”");
  await press(page, "Con nói rồi");
  await expect(seller(page)).toHaveText("Here you are.");
});

test("too little money: put something back, then write the same sum on paper", async ({ page }) => {
  await page.goto(PAGE);
  await step(page, "Đủ tiền không");
  for (const name of ["Trứng", "Cà chua", "Cá"]) await tap(page, name);
  await expect(seller(page)).toHaveText("Con đủ tiền không?"); // the child counts first
  await press(page, "Coi đủ không");
  await expect(seller(page)).toContainText("Thiếu 10.000đ.");
  await tap(page, "Trứng");
  await expect(seller(page)).toContainText("Còn dư 25.000đ.");
  await step(page, "Viết ra giấy");
  await expect(says(page).locator("li")).toHaveCount(2);
  await expect(page.locator("#play")).not.toContainText("75.000");
  await press(page, "Coi đáp số");
  await expect(page.locator(".sum").first()).toHaveText("25.000+ 50.00075.000");
  await expect(page.locator(".sum").last()).toHaveText("100.000− 75.00025.000");
  await press(page, "Câu khác");
  await expect(says(page).locator("li")).toHaveCount(3);
});

test("the list to carry: three at most, bought things crossed out, still there after a reload", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-01-20T09:00:00+07:00"));
  await page.goto(PAGE);
  const choose = name => page.locator(".choice").filter({ hasText: name }).click();
  await expect(page.locator("#open")).toBeDisabled();
  for (const name of ["Dưa hấu", "Trứng", "Cà rốt"]) await choose(name);
  await choose("Xoài");
  await expect(page.locator("#full")).toHaveText("Ba món thôi. Bỏ bớt một món đã.");
  await press(page, "Mở danh sách");
  const rows = page.locator("#carry button");
  await expect(rows).toHaveCount(3);
  await rows.nth(1).click();
  await expect(rows.nth(1)).toHaveAttribute("aria-pressed", "true");
  await expect(rows.nth(1)).toContainText("Mua rồi");
  await page.reload();
  await expect(rows).toHaveCount(3);
  await expect(page.locator("#sheet")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#sheet")).toBeHidden();
});

test("after Tết its things are gone, the rest of the list stays", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2027-02-07T09:00:00+07:00"));
  await page.goto(PAGE + "#lo=dua-hau.ca");
  await expect(page.locator("#carry button")).toHaveCount(1);
  await press(page, "Đóng");
  await expect(page.getByText("Sắp Tết")).toBeHidden();
});

test("English sounds load only after a tap and really play", async ({ page, browserName }) => {
  const sounds = [];
  page.on("request", request => /\.m4a/.test(request.url()) && sounds.push(new URL(request.url()).pathname));
  await page.addInitScript(() => { const play = HTMLMediaElement.prototype.play; window.heard = [];
    HTMLMediaElement.prototype.play = function () { return play.call(this).then(() => { window.heard.push(this.duration); }); }; });
  await page.goto(PAGE);
  await step(page, "Tiếng Anh");
  expect(sounds).toEqual([]);
  await press(page, "Nghe");
  await expect.poll(() => sounds[0]).toBe(PAGE + "tieng/bao-nhieu.m4a");
  if (browserName === "webkit") await expect.poll(() => page.evaluate(() => window.heard[0] || 0)).toBeGreaterThan(1); // Playwright's Chromium cannot decode this format
});

test("works with the keyboard, and the focus is never lost", async ({ page }) => {
  await page.goto(PAGE);
  await page.locator("[name=step]").first().focus();
  await page.keyboard.press("ArrowRight");
  await page.getByRole("button", { name: "Nhớ rồi" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Coi lại" })).toBeFocused();
});

test("without JavaScript the words to practise and the market advice are still there", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  await context.route(/^https:\/\/fonts\./, route => route.abort());
  const page = await context.newPage();
  await page.goto(PAGE);
  await expect(page.locator("noscript .line").first()).toHaveText("“Dạ, bó rau này nhiêu vậy cô?”");
  await expect(page.getByText("Ba mẹ canh xe máy.")).toBeVisible();
  await expect(page.locator("#play")).toBeHidden();
  await expect(page.locator("#make-list")).toBeHidden();
  await context.close();
});

for (const [width, height] of [[320, 640], [360, 740], [390, 844], [768, 1024], [1440, 900]]) {
  test(`fits at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(PAGE);
    const check = async where => {
      const report = await page.evaluate(limit => {
        const box = node => node.getBoundingClientRect(), name = node => node.tagName + " " + node.textContent.trim().slice(0, 30);
        const shown = [...document.querySelectorAll("main a,main button,main p,main li,h1,h2,h3,.steps span,.price,.name")].filter(node => node.getClientRects().length && node.textContent.trim());
        const bubble = box(document.querySelector("#bubble")), wall = box(document.querySelector(".behind"));
        return {
          page: document.documentElement.scrollWidth,
          outside: shown.filter(node => box(node).right > limit + .5 || box(node).left < -.5 || node.scrollWidth > node.clientWidth + 1 && getComputedStyle(node).display !== "inline").map(name),
          spills: shown.filter(node => node.matches(".price,.name") && box(node).width > box(node.parentNode).width).map(name),
          small: shown.filter(node => node.matches("a,button,.steps span") && !node.matches(".fine a") && (box(node).width < 43.5 || box(node).height < 43.5)).map(name),
          tiny: shown.filter(node => parseFloat(getComputedStyle(node).fontSize) < 14).map(name),
          bubble: bubble.top >= wall.top && bubble.bottom <= wall.bottom && bubble.right <= wall.right
        };
      }, width);
      expect(report, where).toEqual({ page: width, outside: [], spills: [], small: [], tiny: [], bubble: true });
    };
    for (const [name, act] of [["Tìm món", () => tap(page, "Cà chua")], ["Nhớ ba món", () => press(page, "Nhớ rồi")], ["Hỏi giá", () => press(page, "Con hỏi rồi")],
      ["Đủ tiền không", async () => { for (const thing of ["Trứng", "Cà chua", "Cá"]) await tap(page, thing); await press(page, "Coi đủ không"); }], ["Viết ra giấy", () => press(page, "Coi đáp số")], ["Tiếng Anh", () => press(page, "Con nói rồi")]]) {
      await step(page, name);
      await check(name);
      await act();
      await check(name + ", after");
    }
    for (const n of [0, 1, 2]) await page.locator("#list-goods .choice").nth(n).click();
    await press(page, "Mở danh sách");
    await check("list");
  });
}
