// "Nhắn thầy cô" in a real browser: every step at every size, editing, copying, sharing, and that nothing is stored or sent.
import { test, expect, fits, settle, SIZES as COMMON } from "./xin/do.mjs";
import { SITUATIONS, TEACHERS, SELVES, compose, fill } from "../choi/nhan-thay-co/rules.js";

const URL_ = "/choi/nhan-thay-co/", SIZES = [...COMMON, [375, 812], [844, 390]];
const me = { teacher: TEACHERS[0], self: SELVES[0] };
const press = async (page, name) => { await page.getByRole("button", { name, exact: true }).click(); await settle(page); };
const pick = (page, name, value) => page.locator(`[name=${name}][value=${value}]`).check();
const message = page => page.locator("#text");
// stands in for the phone: what was copied and shared is kept in the test page only
const device = (page, { copy = true, share = true } = {}) => page.addInitScript(({ copy, share }) => {
  window.copied = []; window.shared = [];
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: copy === "missing" ? undefined : { writeText: async words => { if (!copy) throw new Error("no"); window.copied.push(words); } } });
  Object.defineProperty(navigator, "share", { configurable: true, value: !share ? undefined : async data => { if (share !== true) throw new DOMException("x", share); window.shared.push(data); } });
}, { copy, share });
const fitsAll = async (page, where) => {
  for (const [width, height] of SIZES) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))); // the bubble takes its new height
    await fits(page, `${where} at ${width}`);
    expect(await page.evaluate(() => { const node = document.querySelector("#text"); return node.getClientRects().length ? node.scrollHeight - node.clientHeight : 0; }), `the whole message shows, ${where} at ${width}`).toBeLessThanOrEqual(1);
    expect(await page.evaluate(() => { // the phone in the picture covers no words
      const wall = [...document.querySelectorAll(".wall")].find(node => node.getClientRects().length), phone = wall.querySelector(".ve").getBoundingClientRect(), count = wall.querySelector(".lede")?.getBoundingClientRect();
      return !!count && count.right > phone.left + 1 && count.bottom > phone.top;
    }), `caption free, ${where} at ${width}`).toBe(false);
  }
  await page.setViewportSize({ width: 390, height: 844 });
};
async function finish(page, item, choose = options => options[0]) {
  await press(page, item.name);
  for (const ask of item.questions) await press(page, fill(choose(ask.options).label, me));
}

for (const item of SITUATIONS) test(`${item.id}: every step fits at every size, up to the longest message`, async ({ page }) => {
  await device(page);
  await page.goto(URL_);
  await page.evaluate(() => document.fonts.ready);
  if (item === SITUATIONS[0]) await fitsAll(page, "start");
  await press(page, item.name);
  const answers = {};
  for (const ask of item.questions) {
    await expect(page.locator("#question")).toHaveText(fill(ask.ask, me));
    await expect(page.locator("#question")).toBeFocused();
    await expect(page.locator("#ask .urgent")).toBeVisible({ visible: !!item.urgent });
    await fitsAll(page, ask.ask);
    const option = ask.options.toSorted((one, two) => JSON.stringify(two).length - JSON.stringify(one).length)[0];
    answers[ask.id] = option.id;
    await press(page, fill(option.label, me));
  }
  await expect(page.locator("#end h2")).toBeFocused();
  await expect(page.locator("#end .urgent")).toBeVisible({ visible: !!item.urgent });
  await expect(message(page)).toHaveValue(compose(item, me, answers).ngan);
  await pick(page, "dai", "du");
  await expect(message(page)).toHaveValue(compose(item, me, answers).du);
  await message(page).press("End"); await message(page).pressSequentially(" Thêm.");
  await press(page, "Chép tin này");
  await expect(page.locator("#told")).toContainText("Chép rồi.");
  await expect(page.locator("#lost")).toBeVisible();
  await fitsAll(page, "end");
});

test("the edited text is what is copied and shared, with no title and no link", async ({ page }) => {
  await device(page);
  await page.goto(URL_);
  await finish(page, SITUATIONS[0]);
  await expect(page.locator("#open")).toContainText("Còn 3 chỗ ___");
  await message(page).fill("Dạ cô ơi, em hỏi bài.");
  await expect(page.locator("#open")).toContainText("Hết chỗ trống");
  await press(page, "Chép tin này");
  await press(page, "Gửi tin này");
  expect(await page.evaluate(() => [window.copied, window.shared])).toEqual([["Dạ cô ơi, em hỏi bài."], [{ text: "Dạ cô ơi, em hỏi bài." }]]);
});

test("edits stay when the length changes, and are only lost, after a warning, when a choice changes", async ({ page }) => {
  await device(page);
  await page.goto(URL_);
  const item = SITUATIONS[1];
  await finish(page, item);
  await expect(page.locator("#lost")).toBeHidden();
  await message(page).fill("Tin em tự sửa.");
  await expect(page.locator("#lost")).toBeVisible();
  await pick(page, "dai", "du");
  await expect(message(page)).toHaveValue(compose(item, me, {}).du);
  await pick(page, "dai", "ngan");
  await expect(message(page)).toHaveValue("Tin em tự sửa.");
  // opening a choice and keeping it loses nothing
  await press(page, "Hạn nộp: Chưa tới hạn");
  await press(page, "Quay lại");
  await expect(message(page)).toHaveValue("Tin em tự sửa.");
  await press(page, "Nhắn cho: cô");
  const thay = { teacher: TEACHERS[1], self: SELVES[0] };
  await expect(message(page)).toHaveValue(compose(item, thay, {}).ngan);
  await press(page, "Mình xưng: em");
  await expect(message(page)).toHaveValue(compose(item, { teacher: TEACHERS[1], self: SELVES[1] }, {}).ngan);
  await press(page, "Nộp lúc: Tối nay");
  await expect(page.locator("#count")).toHaveText("Đổi câu này thôi");
  await press(page, "Bữa khác");
  await expect(message(page)).toHaveValue(compose(item, { teacher: TEACHERS[1], self: SELVES[1] }, { khi: "khac" }).ngan);
});

test("thầy and con chosen at the start run through the questions and the message", async ({ page }) => {
  await device(page);
  await page.goto(URL_);
  await pick(page, "ai", "thay"); await pick(page, "xung", "con");
  await press(page, "Muốn nói riêng một chuyện");
  await expect(page.locator("#question")).toHaveText("Muốn gặp thầy bữa nào?");
  await press(page, "Trong tuần này"); await press(page, "Lúc nào thầy tiện");
  await expect(message(page)).toHaveValue("Dạ thầy ơi, con là ___, lớp ___. Con muốn nói riêng với thầy một chuyện. Trong tuần này, lúc nào tiện, thầy cho con gặp một chút ở trường được không thầy?");
  await expect(page.locator("#tips")).not.toContainText("11 giờ đêm"); // somebody who needs help is not told to wait until morning
});

test("without a share sheet there is only the copy button, as the main one", async ({ page }) => {
  await device(page, { share: false });
  await page.goto(URL_);
  await finish(page, SITUATIONS[2]);
  await expect(page.locator("#send button")).toHaveText(["Chép tin này"]);
  await expect(page.locator("#send button")).toHaveClass("go");
});
test("closing the share sheet is no error; a broken one points to the copy button", async ({ page }) => {
  await device(page, { share: "AbortError" });
  await page.goto(URL_);
  await finish(page, SITUATIONS[2]);
  await press(page, "Gửi tin này");
  await expect(page.locator("#told")).toBeEmpty();
  await page.evaluate(() => Object.defineProperty(navigator, "share", { configurable: true, value: async () => { throw new DOMException("x", "NotAllowedError"); } }));
  await press(page, "Gửi tin này");
  await expect(page.locator("#told")).toContainText("Bấm “Chép tin này”");
});
for (const copy of [false, "missing"]) test(`when copying is ${copy || "refused"}, the whole message is selected`, async ({ page }) => {
  await device(page, { copy });
  await page.goto(URL_);
  await finish(page, SITUATIONS[3]);
  await press(page, "Chép tin này");
  await expect(page.locator("#told")).toContainText("nhấn giữ rồi bấm Sao chép");
  expect(await message(page).evaluate(node => document.activeElement === node && node.value.slice(node.selectionStart, node.selectionEnd) === node.value)).toBe(true);
});

test("nothing is stored or sent, and the address never changes", async ({ page, context, baseURL }) => {
  const asked = [];
  page.on("request", request => asked.push(request));
  await device(page);
  await page.goto(URL_);
  await page.waitForLoadState("networkidle");
  const secret = "Bimatcuaem";
  for (const item of SITUATIONS) {
    await finish(page, item);
    await message(page).fill(secret);
    await press(page, "Chép tin này"); await press(page, "Gửi tin này"); await press(page, "Nhắn chuyện khác");
  }
  for (const request of asked) {
    expect(request.method()).toBe("GET");
    expect(request.postData()).toBeNull();
    expect(request.url()).not.toContain(secret);
    expect(new URL(request.url()).search === "" || request.url().startsWith("https://fonts.googleapis.com/"), request.url()).toBe(true);
    expect([new URL(baseURL).host, "fonts.googleapis.com", "fonts.gstatic.com"]).toContain(new URL(request.url()).host);
  }
  expect(page.url()).toBe(baseURL + URL_);
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(async () => [localStorage.length, sessionStorage.length, (await indexedDB.databases()).length, (await caches.keys()).length, (await navigator.serviceWorker.getRegistrations()).length])).toEqual([0, 0, 0, 0, 0]);
  await page.reload();
  await expect(page.locator("#start")).toBeVisible();
  await expect(message(page)).toHaveValue("");
});

test("the whole path works with the keyboard alone, and with reduced motion", async ({ page, browserName }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await device(page);
  await page.goto(URL_);
  const item = SITUATIONS[4];
  await page.getByRole("button", { name: item.name }).focus();
  await page.keyboard.press("Enter");
  for (const ask of item.questions) {
    await expect(page.locator("#question")).toHaveText(fill(ask.ask, me));
    await settle(page);
    await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab"); // from the heading straight to the first answer
    await expect(page.locator("#options button").first()).toBeFocused();
    await page.keyboard.press("Space");
  }
  await expect(page.locator("#end h2")).toBeFocused();
  await expect(page.getByRole("textbox", { name: "Tin nhắn" })).toHaveValue(compose(item, me, {}).ngan);
});
