// "Giữ kèo" in a real browser: making a deal, changing it, keeping it, and coming back when it is due.
import { readFileSync } from "node:fs";
import { test, expect, fits as fitsBase, settle, SIZES } from "./do.mjs";
import { REQUESTS } from "../../choi/xin/chung.js";

const URL = "/choi/xin/giu-keo/";
// the shared check does not measure dt, dd and span, and the four lines are made of them
async function fits(page, where) {
  await fitsBase(page, where);
  expect(await page.evaluate(() => [...document.querySelectorAll("main dt,main dd,.promise,.blank,#picture")].filter(node => node.getClientRects().length).filter(node => {
    const box = node.getBoundingClientRect(), paper = node.closest(".bill,.sheet,.table").getBoundingClientRect();
    return box.left < paper.left - 1 || box.right > paper.right + 1 || box.right > document.documentElement.clientWidth || node.scrollWidth > node.clientWidth + 1 && !node.matches(".blank") || parseFloat(getComputedStyle(node).fontSize) < 14;
  }).map(node => node.textContent)), where).toEqual([]);
}
const press = async (page, name) => { await settle(page); await page.locator("main > section:not([hidden])").getByRole("button", { name, exact: true }).click(); };
const tick = async (page, list, at) => { await settle(page); await page.locator(`#${list}-list input`).nth(at).click(); }; // a double tap may not tick anything either
async function makeDeal(page, { child = [0, 1], adult = 0, trial = 0 } = {}, step = async () => {}) {
  await press(page, "Ghi kèo"); await step("child");
  for (const at of child) await tick(page, "child", at);
  await press(page, "Xong"); await step("adult");
  await tick(page, "adult", adult);
  await press(page, "Xong");
  if (await page.locator("#trial").isVisible()) { await step("trial"); await tick(page, "trial", trial); await press(page, "Xong"); }
  await expect(page.locator("#deal")).toBeVisible();
}
// what the browser can do with a file is decided before the page loads
const noShare = page => page.addInitScript(() => { Object.defineProperty(Navigator.prototype, "share", { value: undefined, configurable: true }); });
const withShare = (page, outcome) => page.addInitScript(result => {
  Object.defineProperty(Navigator.prototype, "canShare", { value: () => true, configurable: true });
  Object.defineProperty(Navigator.prototype, "share", { configurable: true, value: async ({ files }) => {
    window.shared = { type: files[0].type, name: files[0].name, size: files[0].size };
    if (result) throw new DOMException("", result);
  } });
}, outcome);

for (const [width, height] of SIZES) {
  // the longest name, the most lines, and the request without a third choice
  for (const [xin, ai] of [["go-cua", "ba-ngoai"], ["nuoi-meo", "me"], ["sinh-nhat", "ba"]]) test(`making a deal for ${xin} fits at ${width}`, async ({ page }) => {
    await noShare(page);
    await page.setViewportSize({ width, height });
    await page.goto(`${URL}?xin=${xin}&ai=${ai}`);
    await page.evaluate(() => document.fonts.ready);
    await fits(page, "start");
    await makeDeal(page, {}, async name => {
      await press(page, "Xong"); // nothing chosen yet: the page says what is missing
      await expect(page.locator(`#${name}-note`)).not.toBeEmpty();
      await fits(page, name);
    });
    await fits(page, "deal");
    await press(page, "Chép ra giấy");
    await fits(page, "paper");
    await press(page, "Chép xong");
    const download = page.waitForEvent("download");
    await press(page, "Lưu hình");
    await download;
    await expect(page.locator("#picture")).toBeVisible();
    await fits(page, "picture");
    await press(page, "Sửa dòng Con giữ");
    await fits(page, "changing");
  });
  test(`“Tới hẹn rồi” fits at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const name of [/^Giữ được/, /^Lỡ rồi/, /^Bên kia lỡ/]) {
      await page.goto(URL + "?xin=go-cua&ai=ba-ngoai");
      await press(page, "Tới hẹn rồi");
      await fits(page, "due");
      await settle(page);
      await page.locator("#answers").getByRole("button", { name }).click();
      await fits(page, "end " + name);
    }
  });
}

for (const { id } of REQUESTS) test(`a deal for ${id}, from the picker to the paper`, async ({ page }) => {
  await page.goto(URL);
  await page.locator('[name=ai][value="ba"]').check();
  await page.locator(`[name=xin][value="${id}"]`).check();
  await makeDeal(page, { child: [1, 2], adult: 3 });
  await expect(page.locator("#lines dt")).toHaveText(["Kèo", "Con giữ", "Ba giữ", "Thử"]);
  await expect(page.locator("#lines dd")).toHaveCount(5);
  const deal = await page.locator("#lines dd").allTextContents();
  await expect(page.locator("#tonight")).toContainText("Ba ơi");
  await press(page, "Chép ra giấy");
  await expect(page.locator("#paper-title")).toBeFocused();
  expect(await page.locator("#sheet dd").allTextContents()).toEqual(deal);
  await press(page, "Chép xong");
  await expect(page.locator("#deal")).toBeVisible();
});

test("a third promise is refused, drily, and one can be swapped", async ({ page }) => {
  await page.goto(URL + "?xin=ve-tre");
  await press(page, "Ghi kèo");
  for (const at of [0, 1, 2]) await tick(page, "child", at);
  await expect(page.locator("#child-note")).toHaveText("Hai cái thôi. Kèo ngắn dễ giữ hơn.");
  await expect(page.locator("#child-list input:checked")).toHaveCount(2);
  await expect(page.locator("#child-list input").nth(2)).not.toBeChecked();
  await tick(page, "child", 0);
  await expect(page.locator("#child-note")).toBeEmpty();
  await tick(page, "child", 2);
  await expect(page.locator("#child-list input:checked")).toHaveCount(2);
});
test("changing one line leaves the others alone; another request starts clean", async ({ page }) => {
  await page.goto(URL + "?xin=ve-tre");
  await makeDeal(page);
  const before = await page.locator("#lines dd").allTextContents();
  await press(page, "Sửa dòng Mẹ giữ");
  await expect(page.locator("#adult-title")).toBeFocused();
  await expect(page.locator("#adult-list input").first()).toBeChecked();
  await tick(page, "adult", 3);
  await press(page, "Xong");
  await expect(page.locator("#lines dd").nth(3)).toHaveText("Để đèn trước nhà cho con.");
  await press(page, "Sửa dòng Thử");
  await tick(page, "trial", 2);
  await press(page, "Xong");
  const after = await page.locator("#lines dd").allTextContents();
  expect(after.slice(0, 3)).toEqual(before.slice(0, 3));
  expect(after[4]).toContain("Một tháng");
  await press(page, "Sửa dòng Kèo");
  await press(page, "Ghi kèo");
  await expect(page.locator("#child-list input:checked")).toHaveCount(2); // same request: nothing is lost
  await press(page, "Lùi lại");
  await page.locator('[name=xin][value="nuoi-meo"]').check();
  await press(page, "Ghi kèo");
  await expect(page.locator("#child-list input:checked")).toHaveCount(0);
});
test("the whole deal can be made with the keyboard", async ({ page, browserName }) => {
  test.skip(browserName === "webkit", "Safari on a Mac skips buttons with Tab unless its owner changes a setting");
  await page.goto(URL + "?xin=hoc-dan");
  await page.locator("#begin button").first().focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#child-title")).toBeFocused();
  await settle(page);
  for (const key of ["Tab", "Space", "Tab", "Tab", "Tab", "Tab", "Enter"]) await page.keyboard.press(key);
  await expect(page.locator("#adult-title")).toBeFocused();
  await settle(page);
  for (const key of ["Tab", "Space", "ArrowDown", "Tab", "Enter"]) await page.keyboard.press(key);
  await expect(page.locator("#trial-title")).toBeFocused();
  await settle(page);
  for (const key of ["Tab", "Space", "Tab", "Enter"]) await page.keyboard.press(key);
  await expect(page.locator("#deal-title")).toBeFocused();
  await expect(page.locator("#lines dd").nth(2)).toHaveText("Nhà có khách thì không kêu con biểu diễn.");
});

test("the picture is downloaded, and shown to press and hold", async ({ page }) => {
  await noShare(page);
  await page.goto(URL + "?xin=bot-hoc&ai=ba-ngoai");
  await makeDeal(page, { child: [0, 3], adult: 1 });
  const waiting = page.waitForEvent("download");
  await press(page, "Lưu hình");
  const download = await waiting;
  expect(download.suggestedFilename()).toBe("giu-keo.jpg");
  const bytes = readFileSync(await download.path());
  expect([...bytes.subarray(0, 2)]).toEqual([0xff, 0xd8]);
  expect(bytes.length).toBeGreaterThan(30_000);
  const picture = page.locator("#picture");
  await expect(picture).toBeVisible();
  await expect(picture).toHaveAttribute("alt", /Bà giữ: Một bài điểm thấp/);
  expect(await picture.evaluate(image => image.decode().then(() => [image.naturalWidth, image.naturalHeight]))).toEqual([900, 1200]);
  // a change makes the old picture go away
  await press(page, "Sửa dòng Bà giữ");
  await tick(page, "adult", 0);
  await press(page, "Xong");
  await expect(picture).toBeHidden();
});
test("a phone gets its share sheet, and closing it is fine", async ({ page }) => {
  await withShare(page, "AbortError");
  await page.goto(URL);
  await makeDeal(page);
  await press(page, "Lưu hình");
  await expect.poll(() => page.evaluate(() => window.shared?.type)).toBe("image/jpeg");
  await expect(page.locator("#saved")).toBeEmpty();
  await expect(page.locator("#picture")).toBeHidden();
});
test("inside a chat app the picture is there to press and hold", async ({ browser }) => {
  const context = await browser.newContext({ userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Zalo iOS/600", viewport: { width: 390, height: 844 } });
  await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
  const page = await context.newPage();
  await noShare(page);
  await page.goto(URL);
  await makeDeal(page);
  await press(page, "Lưu hình");
  await expect(page.locator("#saved")).toHaveText("Nhấn giữ hình này để lưu.");
  await expect(page.locator("#picture")).toBeVisible();
  await context.close();
});
test("a picture that cannot be made says so, and the next tap works", async ({ page }) => {
  await noShare(page);
  await page.addInitScript(() => { const real = HTMLCanvasElement.prototype.toBlob; let first = true; HTMLCanvasElement.prototype.toBlob = function (done, ...rest) { if (first) { first = false; return done(null); } return real.call(this, done, ...rest); }; });
  await page.goto(URL);
  await makeDeal(page);
  await press(page, "Lưu hình");
  await expect(page.locator("#saved")).toHaveText("Chưa làm được hình. Bấm lại thử nha.");
  const download = page.waitForEvent("download");
  await press(page, "Lưu hình");
  await download;
});

for (const [name, title, sentence] of [
  [/^Giữ được/, "Giữ được rồi", "Ba ơi, kèo vụ con mèo mình giữ được rồi. Con xin cho mèo vô phòng con ngủ, ba thấy sao?"],
  [/^Lỡ rồi/, "Lỡ rồi thì nói", /^Ba ơi, con lỡ kèo vụ con mèo rồi\. Con xin lỗi\. Thứ .*mình hẹn lại nha\?$/],
  [/^Bên kia lỡ/, "Ba lỡ phần của ba", "Ba ơi, kèo vụ con mèo, chắc ba quên phần của ba rồi. Mình coi lại chung nha?"]
]) test(`“Tới hẹn rồi”, straight from the link: ${title}`, async ({ page }) => {
  await page.goto(URL + "?xin=nuoi-meo&ai=ba");
  await press(page, "Tới hẹn rồi");
  await expect(page.locator("#due-how")).toHaveText("Kèo với ba: nuôi một con mèo.");
  await settle(page);
  await page.locator("#answers").getByRole("button", { name }).click();
  await expect(page.locator("#end-title")).toHaveText(title);
  await expect(page.locator("#end-title")).toBeFocused();
  await expect(page.locator("#speech")).toHaveText(sentence);
  await press(page, "Ghi kèo mới");
  await expect(page.locator("#start")).toBeVisible();
});
