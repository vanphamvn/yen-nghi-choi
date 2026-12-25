// Để con giữ lì xì in real browsers; runs with the other family pages: playwright.nha-co-con.config.mjs
// Widths, keyboard, sounds and no JavaScript are checked for every tool in chung.spec.mjs. Here: playing it to the end.
import { test as base, expect } from "@playwright/test";

const PAGE = "/nha-co-con/li-xi/";
const test = base.extend({
  context: async ({ context }, use) => { if (!process.env.NHA_CO_CON_FONTS) await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: ":root{--sans:Verdana,'DejaVu Sans',sans-serif!important}" })); await use(context); },
  page: async ({ page }, use) => {
    const errors = [];
    page.on("pageerror", error => errors.push(String(error)));
    await use(page);
    expect(errors).toEqual([]);
  }
});
const step = (page, name) => page.locator(".steps label").filter({ hasText: name }).click();
const press = (page, name) => page.getByRole("button", { name, exact: true }).click();
const bag = (page, name) => page.locator(".bag").filter({ hasText: name }).click();
const thing = (page, name) => page.locator(".thing").filter({ hasText: name }).click();
const says = page => page.locator("#line");
const mother = page => page.locator("#bubble");

test("all five steps can be played", async ({ page }) => {
  await page.goto(PAGE);
  await page.locator("button.token").first().click();
  await expect(page.locator("button.token").first()).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#play .paper")).not.toContainText("50.000"); // counting gives nothing away
  await press(page, "Coi đáp số");
  await expect(says(page).locator("li").last()).toHaveText("Hết thảy50.000đ");

  await step(page, "Chia ba bao");
  await expect(says(page)).toHaveText("Thẻ 10.000đ bỏ bao nào?");
  await bag(page, "Xài");
  await bag(page, "Quà");
  await press(page, "Lấy lại thẻ vừa rồi");
  await expect(says(page)).toHaveText("Thẻ 20.000đ bỏ bao nào?");
  for (let i = 0; i < 3; i++) await bag(page, "Để dành");
  await expect(mother(page)).toHaveText("Ừ. Tiền của con mà.");
  await expect(says(page)).toHaveText("“Con xài 10.000đ, để dành 40.000đ.”");
  await expect(page.locator(".bag small")).toHaveText(["10.000đ", "40.000đ", "0đ"]);
  await press(page, "Chia lại");
  await expect(page.locator(".bag small")).toHaveText(["trống", "trống", "trống"]);

  await step(page, "Mấy tháng");
  await press(page, "Coi đáp số");
  await expect(mother(page)).toHaveText("3 tháng nữa. Chừng đó còn thích không ta?");
  await expect(says(page).locator(".months li")).toHaveText(["Bây giờ30.000", "Tháng 160.000", "Tháng 290.000", "Tháng 3120.000"]);
  await thing(page, "Hộp màu vẽ"); // a sum that does not come out even
  await press(page, "Coi đáp số");
  await expect(says(page)).toContainText("Mua 130.000đ, còn dư 20.000đ.");

  await step(page, "Viết ra giấy");
  await expect(page.locator("#who")).toContainText("Hộp màu vẽ"); // the same wish goes along
  await press(page, "Coi đáp số");
  await expect(page.locator(".sum")).toHaveText("130.000− 30.000100.000");
  await expect(page.locator(".divide")).toHaveText("100.000 : 40.000 = 2 dư 20.000");
  await expect(says(page)).toContainText("Còn dư, nên thêm một tháng: 3 tháng.");

  await step(page, "Tiếng Anh");
  await expect(says(page).locator("[lang=en]")).toHaveText("“I'm saving for a paint set.”");
  await press(page, "Con nói rồi");
  await expect(mother(page)).toHaveText("Shall I keep it for you?");
  await expect(says(page).locator("[lang=en]")).toHaveText("“No, thank you. I'll keep it.”");
});

test("English starts with the bike, and the sound comes after a tap", async ({ page }) => {
  const sounds = [];
  page.on("request", request => /\.m4a/.test(request.url()) && sounds.push(new URL(request.url()).pathname));
  await page.goto(PAGE);
  await step(page, "Tiếng Anh");
  await expect(says(page).locator("[lang=en]")).toHaveText("“I'm saving for a bike.”");
  expect(sounds).toEqual([]);
  await press(page, "Nghe");
  await expect.poll(() => sounds[0]).toBe("/nha-co-con/li-xi/tieng/xe.m4a");
});

test("splitting works with the keyboard, and the focus is never lost", async ({ page }) => {
  await page.goto(PAGE);
  await step(page, "Chia ba bao");
  await page.locator(".bag").nth(1).focus();
  for (let i = 0; i < 4; i++) await page.keyboard.press("Enter");
  await expect(says(page)).toHaveText("“Con để dành hết 50.000đ.”");
  await expect(page.getByRole("button", { name: "Chia lại" })).toBeFocused();
});

test("before Tết, after Tết and in spring the page says the right thing", async ({ page }) => {
  for (const [day, words] of [["2027-01-20", /^Sắp Tết rồi/], ["2027-02-15", /^Mới Tết xong/], ["2027-03-20", /^Lì xì, tiền tiêu vặt/]]) {
    await page.clock.setFixedTime(new Date(day + "T10:00:00"));
    await page.goto(PAGE);
    await expect(page.locator("#season")).toHaveText(words);
  }
});

for (const [width, height] of [[320, 640], [360, 740], [768, 1024], [1440, 900]]) {
  test(`the longest answers fit at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(PAGE);
    await page.evaluate(() => document.fonts.ready);
    const check = async where => expect(await page.evaluate(() => {
      const box = node => node.getBoundingClientRect(), table = box(document.querySelector("#stage")), bubble = box(document.querySelector("#bubble")), wall = box(document.querySelector("#stage"));
      const shown = [...document.querySelectorAll("#stage button,#stage .token,#stage b,#stage small,#stage span,#line *,#actions button")].filter(node => node.getClientRects().length);
      return {
        wide: document.documentElement.scrollWidth - innerWidth,
        cut: shown.filter(node => !node.closest("svg") && node.scrollWidth > node.clientWidth + 1 && getComputedStyle(node).display !== "inline").map(node => node.textContent),
        offTable: shown.filter(node => node.closest("#stage") && (box(node).left < table.left || box(node).right > table.right)).map(node => node.textContent),
        bubble: bubble.top >= wall.top && bubble.bottom <= wall.bottom && bubble.right <= wall.right
      };
    }), where).toEqual({ wide: 0, cut: [], offTable: [], bubble: true });
    for (let i = 0; i < 4; i++) { await press(page, "Tiền khác"); await check("pile " + i); }
    await step(page, "Chia ba bao");
    await check("all tokens waiting");
    for (const name of ["Xài", "Để dành", "Quà", "Để dành", "Để dành"]) await bag(page, name);
    await check("split");
    await step(page, "Mấy tháng");
    await thing(page, "Xe đạp");
    await press(page, "Coi đáp số");
    await expect(page.locator(".months li")).toHaveCount(13);
    await check("twelve months");
    await step(page, "Viết ra giấy");
    await press(page, "Coi đáp số");
    await check("the longest sum");
  });
}
