import { test, expect, fits, settle, SIZES } from "./do.mjs";
import { PEOPLE, REQUESTS } from "../../choi/xin/chung.js";
import { PLANS, UNKNOWN, compose, label, options } from "../../choi/xin/soan-cau/rules.js";

const url = (request, person = "me") => `/choi/xin/soan-cau/?xin=${request}&ai=${person}`;
const press = async (page, name) => { await page.getByRole("button", { name, exact: true }).click(); await settle(page); };
const lines = page => page.locator("#lines p").allTextContents();
// every size at this same step: the taps are the slow part, not the measuring. Then back to a phone, where the taps happen
const fitsAll = async (page, where) => { for (const [width, height] of SIZES) { await page.setViewportSize({ width, height }); await fits(page, `${where} at ${width}`); } await page.setViewportSize({ width: 390, height: 844 }); };
const clipboard = (page, works) => page.addInitScript(works => {
  window.copied = [];
  const writeText = async words => { if (!works) throw new Error("not allowed"); window.copied.push(words); };
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
}, works);

test("one full path, a changed answer and copying", async ({ page }) => {
  await clipboard(page, true);
  await page.goto(url("sinh-nhat"));
  await page.evaluate(() => document.fonts.ready);
  await fitsAll(page, "start");
  await press(page, "Soạn thử");
  for (const [ask, answer] of [["Sinh nhật ở đâu?", "Nhà bạn"], ["Ở đó có ai?", "Có ba mẹ bạn"], ["Mấy giờ có mặt ở nhà?", "8 giờ tối"], ["Ai chở đi, chở về?", "Nhờ mẹ chở"]]) {
    await expect(page.locator("#question")).toHaveText(ask);
    await expect(page.locator("#question")).toBeFocused();
    await fitsAll(page, ask);
    await press(page, answer);
  }
  await expect(page.locator("#first")).toBeHidden();
  await expect(page.locator("#again")).toBeHidden();
  await fitsAll(page, "end");
  expect(await lines(page)).toEqual([
    "Mẹ ơi, bữa ___ này con xin đi sinh nhật bạn ___.",
    "Ở nhà bạn luôn, đi với ___, có ba mẹ bạn ở đó. 8 giờ tối con có mặt ở nhà. Đi về con nhờ mẹ chở nha.",
    "Mẹ lo chỗ nào thì nói con nghe nha."
  ]);

  expect(await page.locator("#copied").evaluate(node => node.getBoundingClientRect().height), "no empty strip of paper before copying").toBe(0);
  await press(page, "Mấy giờ về: 8 giờ tối");
  await expect(page.getByRole("button", { name: "8 giờ tối", exact: true })).toHaveAttribute("aria-pressed", "true");
  await fitsAll(page, "change");
  await press(page, "Trễ hơn 9 giờ tối");
  await expect(page.locator("#lines")).toContainText("Hơn 9 giờ tối con mới về tới nhà, con nói trước luôn.");
  await expect(page.locator("#lines")).toContainText("Ở nhà bạn luôn");
  await press(page, "Chép câu này");
  await expect(page.locator("#copied")).toContainText("Chép rồi.");
  await fitsAll(page, "copied");
  expect(await page.evaluate(() => window.copied)).toEqual([(await lines(page)).join("\n")]);
});

for (const request of REQUESTS) test(`${request.id}: everything still open, then the longest answers`, async ({ page }) => {
  await page.goto(url(request.id, "ba-ngoai"));
  await page.evaluate(() => document.fonts.ready);
  await press(page, "Soạn thử");
  const { questions } = PLANS[request.id];
  for (const ask of questions) { await fitsAll(page, ask.ask); await press(page, "Chưa biết"); }
  await fitsAll(page, "end");
  await expect(page.locator("#missing li")).toHaveCount(questions.length);
  await expect(page.locator("#lines")).toContainText("thì con chưa");
  // the longest answers
  for (const [index, ask] of questions.entries()) {
    await page.locator("#answers button").nth(index).click(); await settle(page);
    const longest = options(ask, PEOPLE[2]).toSorted((one, two) => (two.says || "").length - (one.says || "").length)[0];
    await press(page, label(longest, PEOPLE[2]));
  }
  await fitsAll(page, "longest");
  await expect(page.locator("#first")).toBeHidden();
});

test("one open answer becomes a question to ask first, and goes away once it is known", async ({ page }) => {
  await page.goto(url("sinh-nhat"));
  await press(page, "Soạn thử");
  for (const answer of ["Quán ăn, quán nước", "Chỉ có tụi mình", "9 giờ tối", "Chưa biết"]) await press(page, answer);
  await expect(page.locator("#missing li")).toHaveCount(1);
  await expect(page.locator("#missing")).toContainText("Ai chở đi, chở về?");
  await expect(page.locator("#lines")).toContainText("Còn ai chở thì con chưa biết.");
  await press(page, "Ai chở: Chưa biết");
  await press(page, "Tự đạp xe");
  await expect(page.locator("#first")).toBeHidden();
  await expect(page.locator("#again")).toContainText("tự đạp xe");
  await fitsAll(page, "a second look");
  await expect(page.locator("#lines")).not.toContainText("chưa biết");
});

for (const [name, prepare] of [["is refused", page => clipboard(page, false)], ["is missing", page => page.addInitScript(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined }))]]) test(`when copying ${name}, the three sentences are selected`, async ({ page }) => {
  await prepare(page);
  await page.goto(url("nuoi-meo"));
  await press(page, "Soạn thử");
  for (const answer of ["Mình lo hết", "Trong nhà", "Nhờ cô chú", "Mình góp một phần"]) await press(page, answer);
  await expect(page.locator("#blank")).toBeHidden(); // no ___ in these sentences
  await press(page, "Chép câu này");
  await expect(page.locator("#copied")).toContainText("Máy này không cho chép tự động");
  expect((await page.evaluate(() => String(getSelection()))).split(/\n+/).filter(Boolean)).toEqual(await lines(page));
  await fitsAll(page, "copying refused");
});

test("back keeps the answers, and another person or request gets its own sentences", async ({ page }) => {
  await page.goto(url("sinh-nhat"));
  await press(page, "Soạn thử");
  await press(page, "Nhà bạn");
  await press(page, "Quay lại");
  await expect(page.getByRole("button", { name: "Nhà bạn", exact: true })).toHaveAttribute("aria-pressed", "true");
  await press(page, "Quay lại");
  await expect(page.locator("#start")).toBeVisible();
  await page.locator('[name=ai][value="ba"]').check();
  await page.locator('[name=xin][value="go-cua"]').check();
  await press(page, "Soạn thử");
  for (const answer of ["Hay bị giật mình", "Ra mở liền", "Không khoá"]) await press(page, answer);
  expect(await lines(page)).toEqual(compose(REQUESTS[5], PEOPLE[1], { sao: "giat-minh", mo: "mo", khoa: "khong" }).lines);
  await expect(page.locator('#end a[data-tool="noi-thu"]')).toHaveAttribute("href", "/choi/xin/noi-thu/?xin=go-cua&ai=ba");
  await press(page, "Xin chuyện khác");
  await expect(page.locator("#start h1")).toBeFocused();
});

test("the whole path works with the keyboard alone, and with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(url("bot-hoc", "ba"));
  await page.getByRole("button", { name: "Soạn thử" }).focus();
  await page.keyboard.press("Enter");
  for (const ask of PLANS["bot-hoc"].questions) {
    await expect(page.locator("#question")).toHaveText(ask.ask);
    await settle(page);
    const unknown = page.getByRole("button", { name: ask.options.find(option => option.id === UNKNOWN).label, exact: true });
    await unknown.focus();
    await page.keyboard.press("Space");
  }
  await expect(page.locator("#end h2")).toBeFocused();
  expect(await lines(page)).toEqual(compose(REQUESTS[4], PEOPLE[1], {}).lines);
});
