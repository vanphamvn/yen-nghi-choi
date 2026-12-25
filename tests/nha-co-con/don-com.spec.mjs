// Để con dọn cơm in real browsers; runs with the other family pages: playwright.nha-co-con.config.mjs
// Widths, text and button sizes in the ordinary steps, no JavaScript and no other site: chung.spec.mjs
import { test as base, expect } from "@playwright/test";

const PAGE = "/nha-co-con/don-com/";
const test = base.extend({
  context: async ({ context }, use) => { if (!process.env.NHA_CO_CON_FONTS) await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" })); await use(context); },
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
const reads = page => page.locator("#bubble"), says = page => page.locator("#line");
const place = (page, i) => page.locator("#places button").nth(i);

test("wiping: one tap a stain, wherever the finger lands on the table; the keyboard does the same", async ({ page }) => {
  await page.goto(PAGE);
  await expect(reads(page)).toHaveText("Bàn dơ quá. Lau giùm nha!");
  const table = page.locator("#wipe");
  for (let i = 0; i < 4; i++) await table.click({ position: { x: 60, y: 60 } }); // never on a stain exactly
  await expect(reads(page)).toHaveText("Còn chỗ nào dơ ta?");
  await table.click();
  await expect(reads(page)).toHaveText("Sạch rồi!");
  await press(page, "Làm dơ lại");
  await expect(table).toBeFocused();
  for (let i = 0; i < 5; i++) await page.keyboard.press("Enter");
  await expect(says(page)).toHaveText("“Sạch rồi!”");
});

test("wiping by rubbing sideways also works, and letting go wipes nothing extra", async ({ page }) => {
  await page.goto(PAGE);
  await page.locator("#scene").scrollIntoViewIfNeeded();
  const box = await page.locator("#scene").boundingBox(), at = (x, y) => [box.x + x / 360 * box.width, box.y + y / 348 * box.height];
  const stains = () => page.locator("#table g[transform*='scale(1.55)']").count();
  expect(await stains()).toBe(5);
  await page.mouse.move(...at(84, 121));
  await page.mouse.down();
  await page.mouse.move(...at(275, 121), { steps: 24 });
  await page.mouse.up();
  expect(await stains()).toBe(3); // the two at the top
});

test("one spoon each: a second tap on the same place is no mistake", async ({ page }) => {
  await page.goto(PAGE);
  await step(page, "Phát muỗng");
  await expect(page.locator("#places button")).toHaveCount(4);
  await place(page, 0).click();
  await place(page, 0).click();
  await expect(reads(page)).toHaveText("Chỗ này có rồi. Ai chưa có ta?");
  await expect(place(page, 0)).toHaveAccessibleName("Ghế 1, có muỗng rồi");
  for (const i of [1, 2]) await place(page, i).click();
  await place(page, 3).focus();
  await page.keyboard.press("Space");
  await expect(reads(page)).toHaveText("Ai cũng có muỗng!");
  await press(page, "Phát lại");
  await expect(place(page, 0)).toBeFocused();
  await expect(place(page, 0)).toHaveAccessibleName("Ghế 1, chưa có muỗng");
});

test("counting bowls: the table shows too few or too many, and the child puts it right", async ({ page }) => {
  await page.goto(PAGE);
  await step(page, "Đếm chén");
  await expect(reads(page)).toHaveText("Nhà mình mấy người? Lấy mấy cái chén?");
  await press(page, "Bớt một người"); // three people
  for (let i = 0; i < 2; i++) await press(page, "Lấy một cái");
  await expect(page.locator("#hand span")).toHaveCount(2);
  await expect(reads(page)).toHaveText("Nhiêu đây đủ chưa ta?"); // gives nothing away
  await page.getByRole("button", { name: "Dọn lên bàn" }).focus();
  await page.keyboard.press("Enter");
  await expect(reads(page)).toHaveText("Thiếu một cái.");
  await expect(page.locator("#stack")).toBeFocused();
  await press(page, "Lấy một cái");
  await expect(reads(page)).toHaveText("Vừa đủ!");
  await expect(says(page)).toHaveText("“Ba người, ba cái chén.”");
  await press(page, "Làm lại");
  for (let i = 0; i < 5; i++) await press(page, "Lấy một cái");
  await press(page, "Dọn lên bàn");
  await expect(reads(page)).toHaveText("Dư hai cái.");
  await expect(page.locator("#hand span")).toHaveCount(2);
  for (let i = 0; i < 2; i++) await press(page, "Trả lại");
  await expect(reads(page)).toHaveText("Vừa đủ!");
});

test("the whole table, then a guest: one more of each, but not of the nước mắm", async ({ page }) => {
  await page.goto(PAGE);
  await step(page, "Dọn cả bàn");
  await press(page, "Nước mắm");
  await expect(reads(page)).toHaveText("Một chén nước mắm, để giữa bàn.");
  for (const name of ["Chén", "Đũa"]) await press(page, name);
  await expect(reads(page)).toHaveText("Bốn đôi đũa.");
  await press(page, "Muỗng");
  await expect(reads(page)).toHaveText("Bốn cái muỗng. Ủa, có khách!");
  await press(page, "Mời khách vô");
  await press(page, "Nước mắm");
  await expect(reads(page)).toHaveText("Nước mắm chấm chung. Khỏi thêm.");
  for (const name of ["Chén", "Đũa", "Muỗng"]) await press(page, name);
  await expect(reads(page)).toHaveText("Năm người, đủ hết!");
  await expect(says(page)).toContainText("“Con mời cả nhà ăn cơm.”");
  await expect(says(page)).toContainText("Tô canh nóng, người lớn bưng ra sau cùng.");
});

test("on paper: the answer waits, then strokes and the sum; the number of people is kept from step to step", async ({ page }) => {
  await page.goto(PAGE);
  await step(page, "Phát muỗng");
  await press(page, "Thêm một người");
  await step(page, "Viết ra giấy");
  await expect(says(page)).toHaveText("Nhà mình 5 người, thêm 1 khách. Mấy cái chén?");
  await expect(page.locator("#play")).not.toContainText("= 6");
  await press(page, "Coi đáp số");
  await expect(page.locator(".equals")).toHaveText("5 + 1 = 6");
  await expect(page.locator(".strokes path")).toHaveCount(6);
  for (const words of ["thêm 2 khách", "1 người ăn rồi"]) { await press(page, "Câu khác"); await expect(says(page)).toContainText(words); await press(page, "Coi đáp số"); }
  await expect(page.locator(".equals")).toHaveText("5 − 1 = 4");
  await step(page, "Tiếng Anh");
  await expect(says(page).locator("[lang=en]")).toHaveText("“One, two, three, four, five bowls.”");
});

test("from two to ten people, and every size of family still fits a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(PAGE);
  const fits = async where => expect(await page.evaluate(() => {
    const seen = [...document.querySelectorAll("#play button,#play p,#play .thing span,#hand")].filter(node => node.getClientRects().length), box = node => node.getBoundingClientRect();
    return { wide: document.documentElement.scrollWidth - innerWidth, outside: seen.filter(node => box(node).left < 0 || box(node).right > innerWidth || node.scrollWidth > node.clientWidth + 1 && getComputedStyle(node).display !== "inline").map(node => node.id || node.textContent),
      small: seen.filter(node => node.matches("button") && (box(node).width < 43.5 || box(node).height < 43.5)).map(node => node.id || node.ariaLabel || node.textContent) };
  }), where).toEqual({ wide: 0, outside: [], small: [] });
  await step(page, "Phát muỗng");
  for (let i = 0; i < 2; i++) await press(page, "Bớt một người");
  await expect(page.locator("#many")).toHaveText("2");
  await expect(page.locator("#less")).toHaveAttribute("aria-disabled", "true");
  for (let n = 2; n < 10; n++) { await fits(n + " people"); await press(page, "Thêm một người"); }
  await press(page, "Thêm một người");
  await expect(page.locator("#many")).toHaveText("10");
  await expect(page.locator("#full")).toHaveText("Đông hơn mười người thì dọn hai bàn.");
  await fits("10 people");
  await step(page, "Đếm chén");
  for (let i = 0; i < 14; i++) await press(page, "Lấy một cái");
  await expect(page.locator("#hand span")).toHaveCount(13); // three too many at most
  await fits("a full hand");
  await step(page, "Dọn cả bàn");
  for (const name of ["Chén", "Đũa", "Muỗng", "Nước mắm"]) await press(page, name);
  await press(page, "Mời khách vô");
  await fits("ten and a guest");
  await step(page, "Viết ra giấy");
  await press(page, "Coi đáp số"); await press(page, "Câu khác"); await press(page, "Coi đáp số");
  await expect(page.locator(".strokes path")).toHaveCount(12);
  await fits("twelve strokes");
  await step(page, "Tiếng Anh");
  await fits("ten bowls in English");
});

test("English: the right sound for this family, only after a tap, and it really plays", async ({ page, browserName }) => {
  const sounds = [];
  page.on("request", request => /\.m4a/.test(request.url()) && sounds.push(new URL(request.url()).pathname));
  await page.addInitScript(() => { const play = HTMLMediaElement.prototype.play; window.heard = [];
    HTMLMediaElement.prototype.play = function () { return play.call(this).then(() => { window.heard.push(this.duration); }); }; });
  await page.goto(PAGE);
  await step(page, "Tiếng Anh");
  expect(sounds).toEqual([]);
  await press(page, "Nghe");
  await expect.poll(() => sounds.at(-1)).toBe(PAGE + "tieng/bon.m4a");
  await press(page, "Thêm một người");
  await press(page, "Nghe");
  await expect.poll(() => sounds.at(-1)).toBe(PAGE + "tieng/nam.m4a");
  await press(page, "Con nói rồi");
  await press(page, "Nghe");
  await expect.poll(() => sounds.at(-1)).toBe(PAGE + "tieng/com-xong.m4a");
  if (browserName === "webkit") await expect.poll(() => page.evaluate(() => window.heard.at(-1) || 0)).toBeGreaterThan(1); // Playwright's Chromium cannot decode this format
});
