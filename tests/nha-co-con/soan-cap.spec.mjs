// Để con soạn cặp in real browsers; runs with the other family pages: playwright.nha-co-con.config.mjs
import { test as base, expect } from "@playwright/test";

const PAGE = "/nha-co-con/soan-cap/", TUESDAY = new Date("2027-03-02T19:30:00+07:00");
const test = base.extend({
  // real fonts (NHA_CO_CON_FONTS=1) only where widths are measured: the other tests must not depend on the internet
  context: async ({ context }, use, info) => { if (!process.env.NHA_CO_CON_FONTS || !info.title.includes("fits at")) await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" })); await use(context); },
  page: async ({ page }, use) => {
    const errors = [];
    page.on("pageerror", error => errors.push(String(error)));
    page.on("console", message => message.type() === "error" && errors.push(message.text()));
    await page.clock.setFixedTime(TUESDAY);
    await use(page);
    expect(errors).toEqual([]);
  }
});
test.use({ timezoneId: "Asia/Ho_Chi_Minh" });
const step = (page, name) => page.locator(".steps label").filter({ hasText: name }).click();
const press = (page, name) => page.getByRole("button", { name, exact: true }).click();
const tap = async (page, ...ids) => { for (const id of ids) await page.locator(`#table [data-id=${id}]`).click(); };
const pick = async (page, ...ids) => { for (const id of ids) await page.locator(`.chip[data-id=${id}]`).click(); };
const says = page => page.locator("#line"), parent = page => page.locator("#bubble"), rows = page => page.locator("#carry button");

test("find a thing, pack a day, spot what is missing", async ({ page }) => {
  await page.goto(PAGE);
  await expect(parent(page)).toHaveText("Mai có thể dục. Mang gì ta?");
  await tap(page, "banh");
  await expect(parent(page)).toHaveText("Cái đó là trái banh. Mai có thể dục mà.");
  await tap(page, "giay");
  await expect(says(page)).toHaveText("“Đôi giày đây!”");

  await step(page, "Soạn cặp");
  await tap(page, "banh");
  await expect(parent(page)).toHaveText("Mai đâu cần trái banh.");
  await tap(page, "banh", "sach", "viet", "thuoc", "mau");
  await expect(says(page).locator(".in")).toHaveCount(4);
  await tap(page, "giay");
  await expect(says(page)).toContainText("“Con soạn xong rồi!”");
  await tap(page, "giay"); // and out again
  await expect(says(page).locator(".in")).toHaveCount(4);

  await step(page, "Thiếu gì");
  await expect(page.locator("#table [aria-pressed=true]")).toHaveCount(4);
  await tap(page, "mau");
  await expect(parent(page)).toHaveText("Hộp màu có trong cặp rồi.");
  await tap(page, "sao");
  await expect(parent(page)).toHaveText("Mai đâu cần cây sáo.");
  await tap(page, "giay");
  await expect(says(page)).toContainText("“Thiếu đôi giày!”");
  await press(page, "Cặp khác");
  await expect(parent(page)).toHaveText("Cặp này thiếu một món.");
});

test("the parent asks one question, says nothing else, and a forgotten thing has a sentence for the morning", async ({ page }) => {
  await page.goto(PAGE);
  await step(page, "Hỏi một câu");
  await tap(page, "sach", "viet", "thuoc", "giay");
  await press(page, "Con soạn xong");
  await expect(parent(page)).toHaveText("Còn thiếu gì không con?");
  await expect(page.locator(".paper").first()).not.toContainText(/hộp màu/i); // gives nothing away
  await press(page, "Dạ, đủ rồi");
  await expect(parent(page)).toHaveText("Thiếu hộp màu.");
  await expect(says(page)).toHaveText("“Thưa cô, con quên đem hộp màu.”");
  await press(page, "Bỏ vô thêm");
  await tap(page, "mau");
  await press(page, "Con soạn xong");
  await press(page, "Dạ, đủ rồi");
  await expect(parent(page)).toHaveText("Ừ, đủ hết.");
});

test("on paper the child writes first, the example comes after", async ({ page }) => {
  await page.goto(PAGE);
  await step(page, "Viết ra giấy");
  await expect(says(page)).not.toContainText(/toán/i);
  await press(page, "Coi mẫu");
  await expect(says(page)).toContainText("Mang: sách với tập, hộp viết, cây thước, hộp màu, đôi giày");
});

test("tomorrow's real list: subjects, own changes, ticks, then the one question", async ({ page }) => {
  await page.goto(PAGE);
  await press(page, "Soạn cho ngày mai luôn");
  await expect(page.locator("#days [aria-pressed=true]")).toBeFocused();
  await expect(page.locator("#days [aria-pressed=true]")).toHaveText("Thứ Tư");
  await expect(page.locator("#open")).toBeDisabled();
  await pick(page, "toan", "the-duc");
  await page.locator("#things [data-id=giay]").click(); // this class needs no shoes
  await page.locator("#things [data-id=nuoc]").click();
  await press(page, "Mở danh sách");
  await expect(page.locator("#sheet-title")).toHaveText("Mai thứ Tư");
  await expect(rows(page).locator("b")).toHaveText(["Sách với tập", "Hộp viết", "Cây thước", "Chai nước", "Coi lại lời cô dặn"]);
  for (let i = 0; i < 5; i++) {
    await expect(page.locator("#ask")).not.toContainText("Còn thiếu gì");
    await rows(page).nth(i).click();
  }
  await expect(page.locator("#ask")).toContainText("“Còn thiếu gì không con?”");
  await expect(page.locator("#close")).toBeInViewport();
  await rows(page).nth(1).click();
  await expect(page.locator("#ask")).not.toContainText("Còn thiếu gì");
});

test("the saved link opens tomorrow's list by itself, or the place to fill it in", async ({ page }) => {
  await page.goto(PAGE);
  await pick(page, "toan");
  await pick(page, "nam", "am-nhac");
  expect(new URL(page.url()).hash).toBe("#tu=toan&nam=am-nhac");
  await page.reload();
  await expect(page.locator("#sheet-title")).toHaveText("Mai thứ Tư");
  await page.keyboard.press("Escape");
  await expect(page.locator("#sheet")).toBeHidden();
  await page.clock.setFixedTime(new Date("2027-03-03T19:30:00+07:00")); // one evening later
  await page.reload();
  await expect(rows(page).locator("b")).toHaveText(["Sách với tập", "Hộp viết", "Cây sáo", "Coi lại lời cô dặn"]);
  await page.clock.setFixedTime(new Date("2027-03-04T19:30:00+07:00")); // Friday is still empty
  await page.reload();
  await expect(page.locator("#sheet")).toBeHidden();
  await expect(page.locator("#which-subjects")).toBeInViewport();
  await expect(page.locator("#which-subjects")).toHaveText("Thứ Sáu có môn gì?");
});

test("the link for other families does not carry this child's week, the link to keep does", async ({ page }) => {
  await page.addInitScript(() => { window.shared = []; Object.defineProperty(navigator, "share", { configurable: true, value: async it => { window.shared.push(it.url); } }); });
  await page.goto(PAGE);
  await expect(page.locator("#keep")).toBeHidden();
  await pick(page, "toan");
  await press(page, "Cất link này");
  await press(page, "Gửi cho nhà khác");
  const [kept, sent] = await page.evaluate(() => window.shared);
  expect(kept).toContain("#tu=toan");
  expect(sent).toBe("https://yencafeday.com/nha-co-con/soan-cap/");
});

test("English: the real tomorrow, then any thing on the table; sound only after a tap", async ({ page, browserName }) => {
  const sounds = [];
  page.on("request", request => /\.m4a/.test(request.url()) && sounds.push(new URL(request.url()).pathname));
  await page.addInitScript(() => { const play = HTMLMediaElement.prototype.play; window.heard = [];
    HTMLMediaElement.prototype.play = function () { return play.call(this).then(() => { window.heard.push(this.duration); }); }; });
  await page.goto(PAGE);
  await step(page, "Tiếng Anh");
  await expect(says(page).locator("[lang=en]")).toHaveText("“Tomorrow is Wednesday.”");
  await press(page, "Ngày khác");
  await expect(says(page).locator("[lang=en]")).toHaveText("“Tomorrow is Thursday.”");
  await tap(page, "sao");
  await expect(says(page)).toHaveText("“I have my recorder.”Con có cây sáo rồi.");
  expect(sounds).toEqual([]);
  await press(page, "Nghe");
  await expect.poll(() => sounds[0]).toBe(PAGE + "tieng/sao.m4a");
  if (browserName === "webkit") await expect.poll(() => page.evaluate(() => window.heard[0] || 0)).toBeGreaterThan(1); // Playwright's Chromium cannot decode this format
});

for (const [width, height] of [[320, 640], [360, 740], [768, 1024], [1440, 900]]) {
  test(`the real list fits at ${width}, with every subject and every thing`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(PAGE);
    await page.evaluate(() => document.fonts.ready);
    const report = () => page.evaluate(() => {
      const box = node => node.getBoundingClientRect(), shown = [...document.querySelectorAll("#make-list *,#sheet *,.thing span")].filter(node => node.getClientRects().length && node.textContent.trim());
      return {
        page: document.documentElement.scrollWidth - innerWidth,
        cut: shown.filter(node => { const up = node.closest("button,section,dialog"); return node !== up && (box(node).right > box(up).right + .5 || box(node).left < box(up).left - .5); }).map(node => node.textContent.slice(0, 30)),
        small: shown.filter(node => node.matches("button") && (box(node).height < 43.5 || box(node).width < 43.5)).map(node => node.textContent)
      };
    });
    await page.evaluate(() => { for (const node of document.querySelectorAll("#subjects .chip,#older .chip")) node.click(); for (const node of document.querySelectorAll("#things [aria-pressed=false]")) node.click(); });
    expect(await report()).toEqual({ page: 0, cut: [], small: [] });
    await press(page, "Mở danh sách");
    await expect(rows(page)).toHaveCount(15);
    for (const row of await rows(page).all()) await row.click();
    expect(await report()).toEqual({ page: 0, cut: [], small: [] });
  });
}

// chung.spec.mjs follows only the first button; these states come from tapping the table
for (const [width, height] of [[320, 640], [360, 740], [1440, 900]]) {
  test(`the table fits at ${width}, whatever the child taps`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(PAGE);
    await page.evaluate(() => document.fonts.ready);
    const wrong = await page.evaluate(() => {
      const found = [], box = node => node.getBoundingClientRect(), $ = id => document.getElementById(id);
      const look = where => {
        const words = box($("bubble")), wall = box(document.querySelector(".behind")), paper = box($("line").parentNode);
        if (words.top < wall.top || words.bottom > wall.bottom || words.right > wall.right) found.push(where + ": bubble " + $("bubble").textContent);
        for (const node of $("line").querySelectorAll("*")) if (box(node).right > paper.right + .5 || node.scrollWidth > node.clientWidth + 1 && getComputedStyle(node).display !== "inline") found.push(where + ": " + node.textContent);
        if (document.documentElement.scrollWidth > innerWidth) found.push(where + ": page");
      };
      for (const [step, rounds] of [["tim", 5], ["soan", 4], ["thieu", 4], ["hoi", 4], ["anh", 1]]) {
        document.querySelector(`[value=${step}]`).click();
        for (let round = 0; round < rounds; round++) {
          for (const node of $("table").children) { node.click(); look(`${step} ${round} ${node.dataset.id}`); }
          if (step === "hoi") for (let i = 0; i < 2; i++) { $("actions").querySelector("button").click(); look(`${step} ${round} asked`); }
          [...$("actions").querySelectorAll("button")].at(-1).click();
        }
      }
      return found;
    });
    expect(wrong).toEqual([]);
  });
}
