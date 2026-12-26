// "Gửi ba mẹ coi" in a real browser: every way a phone can or cannot send.
import { test, expect, fits, SIZES } from "./xin/do.mjs";

const URL = "/choi/gui-ba-me/", LINK = "https://yencafeday.com/choi/gui-ba-me/";
const SENT = "Con đang ở Yên, Láng Dài, với bạn. Khoảng 5 giờ rưỡi con về.";
// what the browser can do is decided before the page loads. share: "ok", an error name, or none; clipboard: true or false
async function phone(page, { share, clipboard = true } = {}) {
  await page.clock.setFixedTime(new Date(2026, 11, 26, 15, 10));
  await page.addInitScript(({ share, clipboard }) => {
    window.shared = []; window.copied = [];
    Object.defineProperty(Navigator.prototype, "share", { configurable: true, value: share && (async what => { window.shared.push(what); if (share !== "ok") throw new DOMException("", share); }) });
    Object.defineProperty(Navigator.prototype, "clipboard", { configurable: true, value: clipboard ? { writeText: async text => { window.copied.push(text); } } : undefined });
  }, { share, clipboard });
  await page.goto(URL);
}
const button = (page, name) => page.getByRole("button", { name, exact: true });
const choose = page => page.locator("#time").selectOption("5 giờ rưỡi");
const did = page => page.evaluate(() => ({ shared: window.shared, copied: window.copied }));

for (const [width, height] of [...SIZES, [375, 667], [844, 390]]) test(`everything fits at ${width}`, async ({ page }) => {
  await page.setViewportSize({ width, height });
  await phone(page, { share: "NotAllowedError", clipboard: false });
  await page.evaluate(() => document.fonts.ready);
  await fits(page, "first");
  for (const summary of await page.locator("summary").all()) await summary.click();
  await choose(page);
  await button(page, "Gửi tin này").click();
  await expect(page.locator("#plain")).toBeVisible();
  await button(page, "Gửi trang này").click();
  await expect(page.locator("#page-told")).not.toBeEmpty();
  await fits(page, "everything open");
  for (const control of await page.locator("select,summary").all()) expect((await control.boundingBox()).height).toBeGreaterThanOrEqual(44);
  await page.goto("/choi/xin/");
  await fits(page, "the link in Xin sao cho được?");
});
test("with a share sheet: the message as text only, the page as a link", async ({ page }) => {
  await phone(page, { share: "ok" });
  await choose(page);
  await button(page, "Gửi tin này").click();
  await button(page, "Gửi trang này").click();
  expect(await did(page)).toEqual({ shared: [{ text: SENT }, { title: "Yên Coffee & Tea, Láng Dài", url: LINK }], copied: [] });
  await expect(page.locator("#told")).toBeEmpty();
  await button(page, "Chép tin này").click();
  expect((await did(page)).copied).toEqual([SENT]);
});
test("the message is one tap from the top", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await phone(page, { share: "ok" });
  await page.getByRole("link", { name: "Tới Yên rồi? Nhắn giờ về" }).click();
  await expect(page.locator("#time")).toBeInViewport();
  await expect(button(page, "Gửi tin này")).toBeInViewport();
});
test("closing the share sheet does nothing", async ({ page }) => {
  await phone(page, { share: "AbortError" });
  await choose(page);
  await button(page, "Gửi tin này").click();
  await button(page, "Gửi trang này").click();
  expect((await did(page)).copied).toEqual([]);
  await expect(page.locator("#told")).toBeEmpty();
  await expect(page.locator("#page-told")).toBeEmpty();
});
test("a share sheet that fails: the message is copied", async ({ page }) => {
  await phone(page, { share: "NotAllowedError" });
  await choose(page);
  await button(page, "Gửi tin này").click();
  await expect(page.locator("#told")).toContainText("Chép rồi.");
  expect((await did(page)).copied).toEqual([SENT]);
});
test("no share sheet: copying is the main button, for the message and for the link", async ({ page }) => {
  await phone(page);
  await expect(button(page, "Gửi tin này")).toHaveCount(0);
  await expect(button(page, "Chép tin này")).toHaveClass("go");
  await expect(button(page, "Chép tin này")).toHaveCSS("background-color", "rgb(26, 14, 44)"); // the comic form, not the old pill
  await choose(page);
  await button(page, "Chép tin này").click();
  await expect(page.locator("#told")).toContainText("Chép rồi.");
  await button(page, "Chép link trang này").click();
  await expect(page.locator("#page-told")).toContainText("Chép link rồi.");
  expect(await did(page)).toEqual({ shared: [], copied: [SENT, LINK] });
});
test("no share sheet and no copying: the whole message is there, selected", async ({ page }) => {
  await phone(page, { clipboard: false });
  await choose(page);
  await button(page, "Chép tin này").click();
  await expect(page.locator("#plain")).toHaveText(SENT);
  expect(await page.evaluate(() => String(getSelection()).trim())).toBe(SENT);
  await page.locator("#time").selectOption("6 giờ"); // another time: the old sentence must not stay
  await expect(page.locator("#plain")).toBeHidden();
  await button(page, "Chép link trang này").click();
  await expect(page.locator("#page-told")).toContainText("yencafeday.com/choi/gui-ba-me");
});
test("no time is chosen for you, past times are gone, and nothing is sent without one", async ({ page }) => {
  await phone(page, { share: "ok" });
  await expect(page.locator("#time")).toHaveValue("");
  await expect(page.locator("#time optgroup").first().locator("option").first()).toHaveText("3 giờ rưỡi");
  await button(page, "Gửi tin này").click();
  await expect(page.locator("#told")).toHaveText("Chọn giờ về đã.");
  await expect(page.locator("#time")).toBeFocused();
  await button(page, "Chép tin này").click();
  expect(await did(page)).toEqual({ shared: [], copied: [] });
  await choose(page);
  await expect(page.locator("#told")).toBeEmpty();
});
test("in the morning, an evening time says so", async ({ page }) => {
  await phone(page, { share: "ok" });
  await page.clock.setFixedTime(new Date(2026, 11, 26, 7, 0));
  await page.reload();
  await page.locator("#time").selectOption("9 giờ rưỡi tối");
  await button(page, "Gửi tin này").click();
  expect((await did(page)).shared).toEqual([{ text: "Con đang ở Yên, Láng Dài, với bạn. Khoảng 9 giờ rưỡi tối con về." }]);
});
test("asks no other site for anything but the fonts, and stores nothing", async ({ page, baseURL }) => {
  const asked = [];
  page.on("request", request => asked.push(request.url()));
  await page.goto(URL, { waitUntil: "networkidle" });
  expect(asked.filter(address => !address.startsWith(baseURL) && !/^(https:\/\/fonts\.|data:|blob:)/.test(address))).toEqual([]);
  expect(await page.context().cookies()).toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
});
test("without JavaScript the facts and the sentence are there, and no dead buttons", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  await context.route(/^https:\/\/fonts\./, route => route.abort());
  const page = await context.newPage();
  await page.goto(URL);
  await expect(page.locator("noscript .bubble")).toBeVisible();
  await expect(page.locator("main button:visible, main select:visible")).toHaveCount(0);
  await expect(page.getByText("0775 722 586")).toBeVisible();
  await context.close();
});
test("the link at the end of “Xin sao cho được?” opens the page", async ({ page }) => {
  await page.goto("/choi/xin/");
  await page.getByRole("link", { name: "Ra Yên chơi? Gửi ba mẹ coi" }).click();
  await expect(page.locator("h1")).toHaveText("Gửi ba mẹ coi");
});
