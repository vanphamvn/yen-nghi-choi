// Kèo của tuần in real browsers: node_modules/.bin/playwright test -c playwright.keo-tuan.config.mjs
import { test as base, expect } from "@playwright/test";
import { testPhoto } from "./ky-niem-photo.mjs";
import { offline } from "../tools/offline.mjs";

const PAGE = "/choi/keo-tuan/";
const PAUSE = 60_000;
const WEEK3 = new Date("2027-01-13T17:00:00+07:00");
const FILM = "Kể lại một bộ phim bằng đúng 5 chữ. Đứa kia đoán phim gì.";
const TALK = 'Nói chuyện 30 giây mà không được nói "ừ" hay "không".';
const STORY = "Kể chung một câu chuyện, mỗi đứa một chữ. Ai khựng trước thì đổi chuyện.";
const DRAW = "Không nhìn xuống, vẽ ly nước trước mặt trong 15 giây. Rồi coi hình.";
// The brand fonts come from Google. The tests answer for that host, so they run without internet.
const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await use(context);
  }
});

async function open(page, time, search = "") {
  await page.clock.install({ time });
  await page.goto(PAGE + search);
  await expect(page.locator("#begin")).toBeEnabled();
  // from here on only the test moves the clock, however busy the computer is
  await page.clock.pauseAt(new Date(time.getTime() + PAUSE));
}
const wait = (page, seconds) => page.clock.runFor(seconds * 1000);

async function expectFits(page, width, where) {
  const report = await page.evaluate(limit => {
    const shown = [...document.querySelectorAll("a,button,p,h1,h2,.card,.table,#art")].filter(node => node.offsetParent && !node.matches(".spoken,:empty"));
    const name = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 24);
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => node.getBoundingClientRect().right > limit || node.getBoundingClientRect().left < 0).map(name),
      small: shown.filter(node => node.matches("button,a")).filter(node => { const box = node.getBoundingClientRect(); return box.width < 43.5 || box.height < 43.5; }).map(name),
      tiny: shown.filter(node => parseFloat(getComputedStyle(node).fontSize) < 14).map(name)
    };
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], small: [], tiny: [] });
  // the whole drawing is inside its frame, and no note ever covers the number on the glass
  const [frame, cup, number, note] = await page.evaluate(() => ["#art", "#art svg", "#count", "#words"].map(id => { const { x, y, width, height } = document.querySelector(id).getBoundingClientRect(); return { x, y, width, height }; }));
  expect(cup.y + cup.height, where).toBeLessThanOrEqual(frame.y + frame.height + 6); // the paper lies slightly turned
  if (await page.locator("#words").textContent()) {
    expect(note.y + note.height, where).toBeLessThan(number.y + 4);
    expect(note.x, where).toBeGreaterThan(frame.x - 4);
    expect(note.x + note.width, where).toBeLessThan(frame.x + frame.width + 4);
  }
}

for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1440, 900]]) {
  test(width + "px: play, stop, swap, an older dare, nothing kept", async ({ browser, baseURL }) => {
    const phone = width < 700 || height < 500;
    const context = await browser.newContext({ baseURL, viewport: { width, height }, isMobile: phone, hasTouch: phone });
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    const page = await context.newPage();
    const problems = [], hosts = new Set();
    page.on("pageerror", error => problems.push(String(error)));
    page.on("console", message => { if (message.type() === "error") problems.push(message.text()); });
    page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
    page.on("request", request => { if (/^http/.test(request.url())) hosts.add(new URL(request.url()).hostname); });
    await open(page, WEEK3);
    await expect(page.locator("#dare")).toHaveText(STORY);
    await expect(page.locator("#which")).toHaveText("Kèo tuần này");
    await expect(page.locator("#next")).toHaveText("Thứ Hai 18/1 đổi kèo. Trang này không lưu gì hết.");
    await expect(page.locator("#begin")).toBeInViewport({ ratio: .99 });
    await expectFits(page, width, "ready");
    const tall = await page.locator("#card").evaluate(node => node.offsetHeight);
    await wait(page, 1);

    await page.locator("#begin").click();
    await expect(page.locator("#stop")).toBeInViewport({ ratio: .99 });
    await expect(page.locator("#begin")).toBeHidden();
    await wait(page, 10);
    await expect(page.locator("#clock")).toHaveText("20 giây");
    await expect(page.locator("#count")).toHaveText("20");
    await expectFits(page, width, "playing");
    await wait(page, 20.5);
    await expect(page.locator("#words")).toHaveText("Hết giờ.");
    await expect(page.locator("#clock")).toHaveText("0 giây");
    await expect(page.locator("#other")).toBeInViewport({ ratio: .99 });
    await expectFits(page, width, "over");
    await expect(page.locator(".kn-save")).toBeVisible();
    expect(await page.locator("#card").evaluate(node => node.offsetHeight)).toBe(tall); // nothing jumps
    await wait(page, 1);

    await page.locator("#swap").click();
    await expect(page.locator("#words")).toHaveText("Lượt này đứa kia trước.");
    await expect(page.locator("#dare")).toHaveText(STORY);
    await expect(page.locator("#clock")).toHaveText("30 giây");
    await expectFits(page, width, "swapped");
    await wait(page, 1);
    await page.locator("#begin").click();
    await wait(page, 3);
    await page.locator("#stop").click();
    await expect(page.locator("#words")).toHaveText("Dừng rồi.");
    await wait(page, 60);
    await expect(page.locator("#words")).toHaveText("Dừng rồi."); // the old countdown is really gone

    for (const [dare, which] of [[TALK, "Kèo cũ"], [FILM, "Kèo cũ"], [STORY, "Kèo tuần này"]]) {
      await page.locator("#other").click();
      await expect(page.locator("#dare")).toHaveText(dare);
      await expect(page.locator("#which")).toHaveText(which);
      await expectFits(page, width, dare);
      await wait(page, 1);
      await page.locator("#begin").click();
      await wait(page, 1);
      await page.locator("#stop").click();
      await wait(page, 1);
    }
    expect(problems).toEqual([]);
    expect([...hosts].filter(host => !/^fonts\./.test(host) && host !== new URL(baseURL).hostname)).toEqual([]);
    expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
    expect(await context.cookies()).toEqual([]);
    await context.close();
  });
}

for (const timezoneId of ["Pacific/Kiritimati", "America/Los_Angeles", "Asia/Ho_Chi_Minh"]) {
  test.describe(timezoneId, () => {
    test.use({ timezoneId });
    test("one second decides, on Vietnam's clock", async ({ page }) => {
      await open(page, new Date("2027-01-10T23:58:50+07:00"));
      await expect(page.locator("#dare")).toHaveText(TALK);
      await expect(page.locator("#next")).toContainText("Thứ Hai 11/1 đổi kèo.");
      await wait(page, 11);
      await page.reload();
      await expect(page.locator("#dare")).toHaveText(STORY);
      await expect(page.locator("#next")).toContainText("Thứ Hai 18/1 đổi kèo.");
    });
  });
}

const visible = (page, on) => page.evaluate(value => { Object.defineProperty(document, "hidden", { value: !value, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); }, on);

test("a tab left open since last week shows the new dare", async ({ page }) => {
  await open(page, WEEK3);
  await visible(page, false);
  await page.clock.fastForward(7 * 86_400_000);
  await visible(page, true);
  await expect(page.locator("#dare")).toHaveText(DRAW);
});

test("the countdown goes on while a group is in their camera", async ({ page }) => {
  await open(page, WEEK3);
  await page.locator("#begin").click();
  await visible(page, false);
  await page.clock.fastForward(12_000);
  await visible(page, true);
  await expect(page.locator("#clock")).toHaveText("18 giây");
  await visible(page, false);
  await page.clock.fastForward(60_000);
  await visible(page, true);
  await expect(page.locator("#words")).toHaveText("Hết giờ.");
});

test("the drawing dare takes 15 seconds", async ({ page }) => {
  await open(page, WEEK3, "?tuan=4");
  await expect(page.locator("#dare")).toHaveText(DRAW);
  await expect(page.locator("#clock")).toHaveText("15 giây");
  await page.locator("#begin").click();
  await wait(page, 14);
  await expect(page.locator("#stop")).toBeVisible();
  await wait(page, 1.5);
  await expect(page.locator("#words")).toHaveText("Hết giờ.");
});

test("a preview says so, and a wrong week number is ignored", async ({ page }) => {
  await open(page, WEEK3, "?tuan=5");
  await expect(page.locator("#dare")).toHaveText(FILM);
  await expect(page.locator("#next")).toContainText("Đang xem thử tuần 5. Thứ Hai 1/2 đổi kèo.");
  await page.goto(PAGE + "?tuan=xyz");
  await expect(page.locator("#dare")).toHaveText(STORY);
  await expect(page.locator("#next")).not.toContainText("xem thử");
});

test("the first week has no older dare to offer", async ({ page }) => {
  await open(page, new Date("2026-12-24T10:00:00+07:00"));
  await expect(page.locator("#dare")).toHaveText(FILM);
  await page.locator("#begin").click();
  await wait(page, 31);
  await expect(page.locator("#swap")).toBeVisible();
  await expect(page.locator("#other")).toBeHidden();
});

test("keyboard and reduced motion: everything works and focus is never lost", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, WEEK3);
  await page.locator("#begin").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#stop")).toBeFocused();
  expect(await page.locator("#stop").evaluate(node => getComputedStyle(node).outlineStyle)).toBe("solid");
  await wait(page, 5);
  const level = () => page.locator(".drink-in").evaluate(node => new DOMMatrix(getComputedStyle(node).transform).f);
  const before = await level();
  expect(before).toBeGreaterThan(5);
  await wait(page, 5);
  expect(await level()).toBeGreaterThan(before); // the glass still tells the time, in steps
  expect(await page.locator(".drink-in").evaluate(node => getComputedStyle(node).transitionDuration)).toBe("0s");
  await page.keyboard.press("Space");
  await expect(page.locator("#words")).toHaveText("Dừng rồi.");
  await expect(page.locator("#swap")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#begin")).toBeFocused();
  await page.keyboard.press("Enter");
  await wait(page, 31);
  await expect(page.locator("#swap")).toBeFocused();
  await page.locator("#other").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#dare")).toBeFocused();
  await expect(page.locator("#dare")).toHaveText(TALK);
});

test("a double tap on Chơi does not stop it at once", async ({ page }) => {
  await open(page, WEEK3);
  await page.locator("#begin").dblclick();
  await wait(page, 2);
  await expect(page.locator("#stop")).toBeVisible();
});

test("the page never asks for the camera or microphone", async ({ page }) => {
  await page.addInitScript(() => {
    window.asked = 0;
    if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = () => { window.asked++; return Promise.reject(new Error("no")); };
  });
  await open(page, WEEK3);
  await page.locator("#begin").click();
  await wait(page, 31);
  expect(await page.evaluate(() => window.asked)).toBe(0);
  await expect(page.locator("input:not([type=file]),textarea,form,video,audio")).toHaveCount(0);
});

test("it works inside a frame of the same site, as the season music needs", async ({ page }) => {
  await page.goto("/choi/");
  if (!offline(PAGE)) await expect(page.locator(".games a").first()).toHaveAttribute("href", PAGE);
  await page.evaluate(path => { const frame = document.createElement("iframe"); frame.src = path; frame.className = "season-page"; document.body.append(frame); }, PAGE);
  await page.frameLocator("iframe").locator("#begin").click();
  await expect(page.frameLocator("iframe").locator("#stop")).toBeVisible();
});

test.describe("without scripts", () => {
  test.use({ javaScriptEnabled: false });
  test("the page explains itself", async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.locator("noscript p")).toBeVisible();
    await expect(page.locator("#card")).toBeHidden();
  });
});

// ── the picture to keep. How it is made and saved is tested with "Hiểu nhau cỡ nào?"; here only what is different.
const pressAndHold = page => page.addInitScript(() => { for (const key of ["share", "canShare"]) Object.defineProperty(navigator, key, { configurable: true, value: undefined }); delete HTMLAnchorElement.prototype.download; });
async function finish(page, search = "") {
  await pressAndHold(page);
  await open(page, WEEK3, search);
  await expect(page.locator("#keep")).toBeHidden();
  await page.locator("#begin").click();
  await expect(page.locator("#keep")).toBeHidden();
  await wait(page, 31);
  await expect(page.locator(".kn-save")).toBeVisible();
  await wait(page, 1);
}
const addPhoto = async (page, shape) => { await page.locator(".kn-choose-input").setInputFiles(await testPhoto(page, shape)); await expect(page.locator(".kn-canvas")).toBeVisible(); };

for (const [name, photo] of [["without a photo", null], ["with an upright photo", {}], ["with a wide photo", { width: 1600, height: 1200 }]]) test("one tap keeps the dare as a picture, " + name, async ({ page }) => {
  await finish(page);
  if (photo) await addPhoto(page, photo);
  await page.locator(".kn-save").click();
  const picture = page.locator(".kn-image");
  await expect(picture).toBeVisible();
  await expect(picture).toHaveAttribute("alt", ["Góc chơi của Yên", "Kèo của tuần", STORY, "13/01/2027", photo && "Có hình chụp"].filter(Boolean).join(". "));
  const [size, corner] = await picture.evaluate(async image => { await image.decode(); const canvas = document.createElement("canvas"); canvas.width = 900; canvas.height = 1200; const pen = canvas.getContext("2d"); pen.drawImage(image, 0, 0); const [r, g, b] = pen.getImageData(60, 60, 1, 1).data; return [[image.naturalWidth, image.naturalHeight], r > 200 && g < 60 && b < 60]; });
  expect(size).toEqual([900, 1200]);
  expect(corner).toBe(Boolean(photo)); // the test photo has a red corner
});

for (const [button, dare] of [["#swap", STORY], ["#other", TALK]]) test("the photo is gone after " + button, async ({ page }) => {
  await finish(page);
  await addPhoto(page);
  await page.locator(button).click();
  await expect(page.locator("#dare")).toHaveText(dare);
  await expect(page.locator("#keep")).toBeHidden();
  await expect(page.locator("#keep > *")).toHaveCount(0);
  await wait(page, 1);
  await page.locator("#begin").click();
  await wait(page, 31);
  await expect(page.locator(".kn-camera")).toHaveText("Chụp chung một tấm");
  await expect(page.locator(".kn-look")).toBeHidden();
});

test("a photo survives a short trip to the camera over midnight on Sunday, but not a week", async ({ page }) => {
  await pressAndHold(page);
  await open(page, new Date("2027-01-10T23:58:00+07:00"));
  await page.locator("#begin").click();
  await wait(page, 31);
  await addPhoto(page);
  await visible(page, false);
  await page.clock.fastForward(120_000);
  await visible(page, true);
  await expect(page.locator("#dare")).toHaveText(TALK);
  await expect(page.locator(".kn-canvas")).toBeVisible();
  await visible(page, false);
  await page.clock.fastForward(7 * 86_400_000);
  await visible(page, true);
  await expect(page.locator("#dare")).not.toHaveText(TALK);
  await expect(page.locator("#keep > *")).toHaveCount(0);
});

test("coming back with the back button starts fresh, without the photo", async ({ page }) => {
  await finish(page);
  await addPhoto(page);
  await page.evaluate(() => { dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true })); dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true })); });
  await expect(page.locator("#keep > *")).toHaveCount(0);
  await expect(page.locator("#begin")).toBeVisible();
});

for (const [width, height] of [[320, 640], [390, 844], [1440, 900]]) test("the picture step fits, " + width + "px", async ({ page }) => {
  await page.setViewportSize({ width, height });
  await finish(page);
  await expectFits(page, width, "step");
  await addPhoto(page);
  await expectFits(page, width, "photo");
  await page.locator(".kn-draw").click();
  await wait(page, 1);
  await expectFits(page, width, "drawing");
});
