// Để con đọc cho nghe in real browsers; runs with the other family pages: playwright.nha-co-con.config.mjs
// chung.spec.mjs sees the page with the book closed. Here: the open book, page by page.
import { test as base, expect } from "@playwright/test";
import { STORIES } from "../../nha-co-con/doc-cho-nghe/rules.js";

const PAGE = "/nha-co-con/doc-cho-nghe/";
const test = base.extend({
  context: async ({ context }, use) => { if (!process.env.NHA_CO_CON_FONTS) await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" })); await use(context); },
  page: async ({ page }, use) => {
    const errors = [];
    page.on("pageerror", error => errors.push(String(error)));
    await use(page);
    expect(errors).toEqual([]);
  }
});
const open = async (page, story = 0) => { await page.goto(PAGE); await page.locator(".story").nth(story).click(); await expect(page.locator("#book")).toBeVisible(); };
const press = (page, name) => page.getByRole("button", { name, exact: true }).click();
const words = page => page.locator("#words"), at = page => page.locator("#at");

test("a story loads only when it is opened, and can be read to the question and again", async ({ page }) => {
  const asked = [];
  page.on("request", request => asked.push(new URL(request.url()).pathname));
  await page.goto(PAGE, { waitUntil: "networkidle" });
  expect(asked.filter(path => /truyen\/.*\.js|doc-cho-nghe\/art\.js|tieng/.test(path))).toEqual([]);
  await page.locator(".story").first().click();
  await expect(at(page)).toHaveText("1 / 8");
  await expect(words(page)).toHaveText("Trời nắng. Ngoại sắp đi chợ.“Nón đâu rồi ta?”");
  await expect(page.getByRole("button", { name: "Trang trước" })).toBeDisabled();
  for (let i = 2; i <= 8; i++) { await press(page, "Trang sau"); await expect(at(page)).toHaveText(`${i} / 8`); }
  await press(page, "Trang sau");
  await expect(words(page)).toHaveText("Con mà là ngoại, con có cho gà mượn nón không?");
  await expect(page.locator("#who")).toHaveText("Hết truyện. Tới lượt ba mẹ hỏi một câu:");
  await press(page, "Đọc lại");
  await expect(at(page)).toHaveText("1 / 8");
  await press(page, "Đóng");
  await expect(page.locator("#book")).toBeHidden();
  await expect(page.locator(".story").first()).toBeFocused();
});

test("the same page in English, and a sentence speaks after a tap", async ({ page }) => {
  const sounds = [];
  page.on("request", request => /\.m4a/.test(request.url()) && sounds.push(new URL(request.url()).pathname));
  await open(page);
  await press(page, "Trang sau");
  await press(page, "Tiếng Anh");
  await expect(at(page)).toHaveText("2 / 8");
  await expect(words(page)).toHaveAttribute("lang", "en");
  await expect(page.locator("#means")).toHaveText("Na coi trong bếp. Có nồi, có chảo. Không có nón.");
  expect(sounds).toEqual([]);
  await press(page, "There is no hat.");
  await expect.poll(() => sounds[0]).toBe("/nha-co-con/doc-cho-nghe/tieng/non-khong.m4a");
  await expect(page.locator(".say-it").last()).toHaveText("There is no hat."); // the sentence stays when it speaks
  await press(page, "Tiếng Việt");
  await expect(page.locator("#means")).toHaveText("");
});

test("a sound that does not come says so", async ({ page }) => {
  await page.route(/\.m4a/, route => route.abort());
  await open(page);
  await press(page, "Tiếng Anh");
  await page.locator(".say-it").first().click();
  await expect(page.locator("#heard")).toHaveText("Chưa có tiếng, bấm lại nha");
  await press(page, "Trang sau");
  await expect(page.locator("#heard")).toHaveText("");
});

test("a story that does not load can be tried again", async ({ page }) => {
  let broken = true;
  await page.route(/cai-non\.js/, route => broken ? route.abort() : route.continue());
  await page.goto(PAGE);
  await page.locator(".story").first().click();
  await expect(page.locator("#trouble")).toHaveText("Truyện chưa tải được. Bấm lại nha.");
  broken = false;
  await page.locator(".story").first().click();
  await expect(at(page)).toHaveText("1 / 8");
  await expect(page.locator("#trouble")).toHaveText("");
});

test("the keyboard turns the pages and never loses its place", async ({ page }) => {
  await page.goto(PAGE);
  await page.locator(".story").first().focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#next")).toBeFocused();
  const inBook = () => page.evaluate(() => document.activeElement !== document.body && document.querySelector("#book").contains(document.activeElement) && !document.activeElement.disabled);
  await page.keyboard.press("ArrowRight");
  await expect(at(page)).toHaveText("2 / 8");
  await page.locator("#prev").focus();
  await page.keyboard.press("ArrowLeft"); // back on the first page "Trang trước" is closed
  await expect(at(page)).toHaveText("1 / 8");
  expect(await inBook()).toBe(true);
  await press(page, "Tiếng Anh");
  await page.locator(".say-it").first().focus();
  for (let i = 0; i < 12; i++) { await page.keyboard.press("ArrowRight"); expect(await inBook()).toBe(true); }
  await expect(at(page)).toHaveText("Hết"); // the keyboard stops here and does not start again by itself
  await page.keyboard.press("Escape");
  await expect(page.locator("#book")).toBeHidden();
});

test("another story opens at its own first page, in Vietnamese", async ({ page }) => {
  await open(page);
  await press(page, "Tiếng Anh");
  await press(page, "Trang sau");
  await press(page, "Đóng");
  await page.locator(".story").nth(3).click();
  await expect(page.locator("#book-title")).toHaveText("Ai ăn trái chuối?");
  await expect(at(page)).toHaveText("1 / 8");
  await expect(words(page)).toHaveText("Trên bàn có sáu trái chuối.Na đi rửa tay.");
});

const SIZES = [[320, 640], [360, 740], [740, 360], [1280, 800], [390, 844], [768, 1024], [1440, 900]];
// the first story at every size, the others where it is tight: small phone, phone on its side, computer
for (const [width, height, story] of STORIES.flatMap((_, story) => SIZES.slice(0, story ? 4 : 7).map(size => [...size, story]))) {
  test(`every page of “${STORIES[story].vi}” fits at ${width} × ${height}, in both languages`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, story);
    await page.evaluate(() => document.fonts.ready);
    for (const tongue of ["Tiếng Việt", "Tiếng Anh"]) {
      await press(page, tongue);
      for (let i = 1; i <= 9; i++) {
        const seen = await page.evaluate(() => {
          const book = document.querySelector("#book"), box = node => node.getBoundingClientRect();
          const shown = [...book.querySelectorAll("button,p,h2,span,#plate > *")].filter(node => node.getClientRects().length && !node.closest("svg svg"));
          return {
            wide: book.scrollWidth - book.clientWidth,
            outside: shown.filter(node => box(node).left < -.5 || box(node).right > innerWidth + .5 || node.scrollWidth > node.clientWidth + 1 && getComputedStyle(node).display !== "inline").map(node => node.tagName + node.textContent.slice(0, 30)),
            small: [...book.querySelectorAll("button")].filter(node => box(node).width < 43.5 || box(node).height < 43.5).map(node => node.textContent),
            tiny: shown.filter(node => node.textContent.trim() && parseFloat(getComputedStyle(node).fontSize) < 14).map(node => node.textContent),
            letters: parseFloat(getComputedStyle(document.querySelector("#words > *")).fontSize) >= 21,
            // the picture and the words are seen together, without scrolling
            together: box(document.querySelector("#words")).bottom <= innerHeight
          };
        });
        expect(seen, `${tongue}, page ${i}`).toEqual({ wide: 0, outside: [], small: [], tiny: [], letters: true, together: true });
        await page.locator("#next").click();
      }
    }
  });
}
