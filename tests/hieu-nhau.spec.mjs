// Hiểu nhau cỡ nào? in a real browser: node_modules/.bin/playwright test -c playwright.hieu-nhau.config.mjs
import { test as base, expect } from "@playwright/test";
import { testPhoto, MODEL } from "./ky-niem-photo.mjs";

const URL_PATH = "/choi/hieu-nhau/";
const SIZES = [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1280, 720], [1440, 900]];

// The clock says 5 January 2027: the Tết pack is on show and the New Year decorations take their room at the top.
// The brand fonts come from Google. SHOTS=1 lets them load, for real screenshots.
const test = base.extend({
  context: async ({ context }, use) => {
    if (!process.env.SHOTS) await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await context.clock.setFixedTime(new Date("2027-01-05T10:00:00"));
    await use(context);
  }
});

async function check(page, width, name) {
  await page.evaluate(() => Promise.all(document.getAnimations().filter(animation => animation.effect.getComputedTiming().endTime !== Infinity /* season lights and snow never end */).map(animation => animation.finished.catch(() => {}))));
  const report = await page.evaluate(limit => {
    const shown = [...document.querySelectorAll("a,button,label,.name,.text,summary,p,h1,h2,li")].filter(node => node.offsetParent);
    const label = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 24);
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => { const box = node.getBoundingClientRect(); return box.right > limit + .5 || box.left < 0 || (!node.matches("label") && node.scrollWidth > node.clientWidth + 1); /* a label carries the overhanging seal */ }).map(label),
      small: shown.filter(node => node.matches("a,button,label,summary")).filter(node => { const box = node.getBoundingClientRect(); return box.width < 43.9 || box.height < 43.9; }).map(label)
    };
  }, width);
  expect(report, name).toEqual({ page: width, outside: [], small: [] });
  if (process.env.SHOTS) {
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: "test-results/shots/" + width + "-" + name + ".png" });
  }
}

// The menu: its groups, and the packs in each. Tết is on show at the date above.
const MENU = [
  ["Với bạn", ["Bạn bè", "Than thở", "Giận nhau rồi", "Đừng kể ai nha", "Lâu quá không gặp", "Cuối lớp 9"]],
  ["Ở nhà", ["Ba mẹ", "Tết", "Anh chị em", "Lớn rồi nha", "Con nhà người ta", "Sắp đi xa"]],
  ["Chuyện mình", ["Đi học", "Năm cuối", "Điện thoại", "Mê dữ lắm", "Tài lẻ", "Ai nói vậy?"]]
];
async function pick(page, name) {
  await page.locator(".group", { hasText: MENU.find(([, packs]) => packs.includes(name))[0] }).click();
  await page.locator(".pack", { hasText: name }).click();
  await expect(page.locator(".pack", { hasText: name }).locator("input")).toBeChecked();
}
const rowsOf = page => page.locator(".pack").evaluateAll(all => { const tops = all.map(node => Math.round(node.getBoundingClientRect().top)); return [...new Set(tops)].map(top => tops.filter(other => other === top).length); });

const option = (page, at) => page.locator(".option").nth(at);
async function answer(page, picks) {
  for (const [at, pick] of picks.entries()) {
    await expect(page.locator("#count")).toHaveText("Câu " + (at + 1) + "/6");
    if (pick === null) await page.locator("#skip").click(); else await option(page, pick).click();
  }
}
async function guessAll(page, picks) {
  for (const pick of picks) {
    if (pick === null) { await page.locator("#skip").click(); continue; }
    await option(page, pick).click();
    await page.locator("#next").click();
    await expect(page.locator("#result")).toContainText(/Trúng rồi!|Trật rồi!/);
    await page.locator("#next").click();
  }
}

for (const [width, height] of SIZES) {
  test.describe(width + "px", () => {
    const touch = width < 900;
    test.use({ viewport: { width, height }, isMobile: touch, hasTouch: touch });
    for (const [at, name] of MENU.flatMap(([, packs]) => packs).entries()) test(name + ": two people play, and every screen fits", async ({ page }) => {
      const problems = [];
      await phone(page, null, { noDownload: true });
      page.on("console", message => { if (["error", "warning"].includes(message.type())) problems.push(message.text()); });
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
      await page.goto(URL_PATH);
      await check(page, width, "start");
      await expect(page.locator("#two")).toBeInViewport({ ratio: 1 });
      await pick(page, name);
      await check(page, width, "menu-" + at);
      await page.locator("#two").click();
      for (let question = 0; question < 6; question++) {
        await expect(page.locator("#count")).toHaveText("Câu " + (question + 1) + "/6");
        await check(page, width, "ask-" + at + question);
        await option(page, 0).click();
      }
      await expect(page.locator("#pass")).toBeVisible();
      await check(page, width, "pass-" + at);
      await page.locator("#ready").click();
      for (let question = 0; question < 6; question++) {
        await option(page, question < 4 ? 0 : 1).click();
        await page.locator("#next").click();
        await expect(page.locator("#result")).toContainText(question < 4 ? "Trúng rồi!" : "Trật rồi!");
        await check(page, width, "reveal-" + at + question);
        await page.locator("#next").click();
      }
      await expect(page.locator("#score"), name).toHaveText("Trúng 4 trên 6 câu");
      await check(page, width, "end-" + at);
      await page.locator(".kn-save").click();
      await expect(page.locator(".kn-image")).toBeVisible();
      await check(page, width, "souvenir-" + at);
      await expect(page.locator("#try")).toBeVisible();
      await page.locator("summary").click();
      await expect(page.locator("#list li")).toHaveCount(6);
      await check(page, width, "review-" + at);
      await page.locator("#other").click();
      expect(problems).toEqual([]);
    });
  });
}

test("the first person's answers are nowhere on the page after passing the phone", async ({ page }) => {
  await page.goto(URL_PATH);
  await page.locator("#two").click();
  await answer(page, [0, 1, 0, 1, 0, 1]);
  await expect(page.locator("#pass")).toBeVisible();
  await page.locator("#ready").click();
  await expect(page.locator(".option[aria-pressed=true]")).toHaveCount(0);
  await expect(page.locator("#undo")).toBeHidden();
  expect(await page.locator("#ask").innerText()).not.toContain("Người kia chọn");
});

test("two opposite sets of answers give exactly the same page until the door opens", async ({ page }) => {
  const seen = [];
  for (const picks of [[0, 0, 0, 0, 0, 0], [1, 1, 1, 1, 1, 1]]) {
    const whole = () => page.locator("#page").evaluate(node => node.outerHTML), steps = [];
    await page.goto(URL_PATH);
    await page.locator("#two").click();
    await answer(page, picks);
    await expect(page.locator("#pass")).toBeVisible();
    steps.push(await whole());
    await page.locator("#ready").click();
    await expect(page.locator("#count")).toHaveText("Câu 1/6");
    steps.push(await whole());
    await option(page, 0).click();
    await expect(page.locator("#inside")).toBeEmpty();
    steps.push(await whole());
    await page.locator("#next").click();
    await expect(page.locator("#inside")).toContainText("Người kia chọn");
    seen.push(steps);
  }
  expect(seen[0]).toEqual(seen[1]);
});

test("skips by either person leave the total, and swapping roles starts clean", async ({ page }) => {
  await page.goto(URL_PATH);
  await page.locator("#two").click();
  await answer(page, [0, null, 0, 0, 0, 0]);
  await page.locator("#ready").click();
  await expect(page.locator("#count")).toHaveText("Câu 1/6");
  await guessAll(page, [0, null, 0, 0, 0]);
  await expect(page.locator("#score")).toHaveText("Trúng 4 trên 4 câu");
  await expect(page.locator("#line")).toHaveText("Trúng hết. Đứa kia hết đường giữ bí mật.");
  await page.locator("#again").click();
  await expect(page.locator("#count")).toHaveText("Câu 1/6");
  await expect(page.locator("#who")).toHaveText("Bạn chọn gì? Đừng cho người kia thấy.");
});

test("skipping everything ends kindly, without a score", async ({ page }) => {
  await page.goto(URL_PATH);
  await page.locator("#two").click();
  await answer(page, [null, null, null, null, null, null]);
  await expect(page.locator("#score")).toHaveText("Bỏ qua hơi nhiều, chưa đoán được gì. Chơi lại không?");
  await expect(page.locator("#idea")).toBeHidden();
  await expect(page.locator("#again")).toHaveText("Chơi lại");
});

test("alone: answers, guesses, then a list and no score", async ({ page }) => {
  await page.goto(URL_PATH);
  await page.locator("#one").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await expect(page.locator("#who")).toHaveText("Còn đứa bạn thân thì chọn gì? Đoán thử.");
  await answer(page, [1, 1, 1, 1, 1, 1]);
  await expect(page.locator("#score")).toHaveText("Xong rồi.");
  await expect(page.locator("#list li")).toHaveCount(6);
  await expect(page.locator("#list")).toBeVisible();
  await expect(page.locator("#end")).not.toContainText(/Trúng \d/);
  await expect(page.locator("#idea")).toBeVisible();
});

test("a double tap answers one question only, and a wrong tap can be taken back", async ({ page }) => {
  await page.goto(URL_PATH);
  await page.locator("#two").click();
  await option(page, 0).dblclick();
  await expect(page.locator("#count")).toHaveText("Câu 2/6");
  await page.waitForTimeout(400);
  await expect(page.locator("#count")).toHaveText("Câu 2/6");
  await page.locator("#undo").click();
  await expect(page.locator("#count")).toHaveText("Câu 1/6");
});

test("a double tap on reveal or skip does only one thing", async ({ page }) => {
  await page.goto(URL_PATH);
  await page.locator("#two").click();
  await page.locator("#skip").dblclick();
  await expect(page.locator("#count")).toHaveText("Câu 2/6");
  for (let at = 1; at < 6; at++) {
    await expect(page.locator("#count")).toHaveText("Câu " + (at + 1) + "/6");
    await option(page, 0).click();
  }
  await page.locator("#ready").click();
  await option(page, 1).click();
  await page.locator("#next").dblclick();
  await expect(page.locator("#result")).toContainText("Trật rồi!");
  await expect(page.locator("#count")).toHaveText("Câu 2/6");
});

test("a double tap on start or next does not touch the following question", async ({ page }) => {
  await page.goto(URL_PATH);
  const taps = async selector => { // two taps on the same spot, whatever is there by then
    const button = page.locator(selector);
    await expect(button).toBeEnabled();
    const box = await button.boundingBox();
    await page.evaluate(async ([x, y]) => { // timed inside the page: on a busy computer two real clicks can end up a second apart
      const tap = detail => document.elementFromPoint(x, y).dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, detail }));
      tap(1);
      await new Promise(next => setTimeout(next, 120));
      tap(2);
    }, [box.x + box.width / 2, box.y + box.height / 2]);
    await page.waitForTimeout(400);
  };
  await taps("#two");
  await expect(page.locator("#count")).toHaveText("Câu 1/6");
  await expect(page.locator(".option[aria-pressed=true]")).toHaveCount(0);
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await page.locator("#ready").click();
  await option(page, 0).click();
  await page.locator("#next").click();
  await taps("#next");
  await expect(page.locator("#count")).toHaveText("Câu 2/6");
});

test.describe("on a touch screen", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test("a choice leaves no trace of colour on the next question", async ({ page }) => {
    await page.goto(URL_PATH);
    await page.locator("#two").tap();
    // the two answers have different colours in the comic look, so each one is compared with itself before anybody chose
    const colours = () => page.locator(".option").evaluateAll(all => all.map(node => getComputedStyle(node).backgroundColor + getComputedStyle(node).color + getComputedStyle(node).borderColor));
    const untouched = await colours();
    await option(page, 0).tap();
    await page.waitForFunction(() => document.getElementById("count").textContent === "Câu 2/6");
    expect(await colours()).toEqual(untouched);
  });
});

test("keyboard only, with reduced motion", async ({ page, browserName }) => {
  const tab = browserName === "webkit" ? "Alt+Tab" : "Tab"; // Safari on a Mac steps over buttons with Tab alone
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(URL_PATH);
  await page.locator(".group input").first().focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".group input").nth(2)).toBeFocused();
  await expect(page.getByRole("radio", { name: "Đi học" })).toBeChecked();
  await page.keyboard.press(tab);
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("radio", { name: "Năm cuối" })).toBeChecked();
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press(tab);
  await page.keyboard.press("Enter");
  await expect(page.locator("#question")).toHaveText('Thầy cô hỏi: "Ai xung phong?"');
  await expect(page.locator("#question")).toBeFocused();
  await page.keyboard.press(tab);
  await page.keyboard.press("Space");
  await expect(page.locator("#count")).toHaveText("Câu 2/6");
});

test("leaving in the middle forgets the answers", async ({ page }) => {
  await page.goto(URL_PATH);
  await page.locator("#two").click();
  await option(page, 0).click();
  await page.locator("#quit").click();
  await expect(page.locator("#start")).toBeVisible();
  await page.locator("#two").click();
  await expect(page.locator("#count")).toHaveText("Câu 1/6");
});

test("the end screen opens its book, but never through a double tap", async ({ page }) => {
  await page.goto(URL_PATH);
  await pick(page, "Đi học");
  await page.locator("#two").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await page.locator("#ready").click();
  // the second tap of a double tap, on the link that has just appeared
  await page.evaluate(() => document.getElementById("next").addEventListener("click", () => setTimeout(() => document.getElementById("try").dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, detail: 2 })))));
  await guessAll(page, [0, 0, 0, 0, 0, 0]);
  await expect(page.locator("#end")).toBeVisible();
  await page.waitForTimeout(500);
  await expect(page).toHaveURL(/hieu-nhau/);
  await page.locator("#try").click();
  await expect(page).toHaveURL(/doc-sach\/make-it-stick\/$/);
  await expect(page.locator("h1")).toHaveText("Make It Stick");
});

test("with the parents pack, no line calls the other player a friend", async ({ page }) => {
  await page.goto(URL_PATH);
  await pick(page, "Ba mẹ");
  await page.locator("#one").click();
  await expect(page.locator("#who")).toHaveText("Câu này nghĩa là sao?");
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await expect(page.locator("#who")).toHaveText("Còn ba hay mẹ thì hiểu sao? Đoán thử.");
  await answer(page, [1, 1, 1, 1, 1, 1]);
  await expect(page.locator("#end")).toContainText("Đoán ba hay mẹ chọn: Trước khi ngủ");
  await expect(page.locator("#end")).not.toContainText("đứa bạn");
  await page.locator("#other").click();
  await page.locator("#two").click();
  await expect(page.locator("#who")).toHaveText("Câu này nghĩa là sao? Đừng cho người kia thấy.");
});

test("with the Tết pack, playing alone means guessing someone in the family", async ({ page }) => {
  await page.goto(URL_PATH);
  await pick(page, "Tết");
  await page.locator("#one").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await expect(page.locator("#who")).toHaveText("Còn một người trong nhà thì chọn gì? Đoán thử.");
  await answer(page, [1, 1, 1, 1, 1, 1]);
  await expect(page.locator("#end")).toContainText("Đoán người nhà chọn: Ra chào luôn");
  await expect(page.locator("#end")).not.toContainText("đứa bạn");
  await page.locator("#try").click();
  await expect(page).toHaveURL(/doc-sach\/the-ritual-effect\/$/);
  await expect(page.locator("h1")).toHaveText("The Ritual Effect");
});

test("with the Than thở pack, playing alone means guessing a close friend, and the end opens its book", async ({ page }) => {
  await page.goto(URL_PATH);
  await pick(page, "Than thở");
  await page.locator("#one").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await expect(page.locator("#who")).toHaveText("Còn đứa bạn thân thì chọn gì? Đoán thử.");
  await answer(page, [1, 1, 1, 1, 1, 1]);
  await expect(page.locator("#end")).toContainText('Đoán đứa bạn chọn: "Tao còn xui hơn!"');
  await page.locator("#try").click();
  await expect(page).toHaveURL(/doc-sach\/youre-not-listening\/$/);
  await expect(page.locator("h1")).toHaveText("You're Not Listening");
});

test("with the Lớn rồi nha pack, playing alone means guessing a close friend, and the end opens its book", async ({ page }) => {
  await page.goto(URL_PATH);
  await pick(page, "Lớn rồi nha");
  await page.locator("#one").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await expect(page.locator("#who")).toHaveText("Còn đứa bạn thân thì chọn gì? Đoán thử.");
  await answer(page, [1, 1, 1, 1, 1, 1]);
  await expect(page.locator("#end")).toContainText("Đoán đứa bạn chọn: Xin qua mâm người lớn");
  await page.locator("#try").click();
  await expect(page).toHaveURL(/doc-sach\/wisest-one-in-the-room\/$/);
  await expect(page.locator("h1")).toHaveText("The Wisest One in the Room");
});

test("with the Anh chị em pack, playing alone means guessing a brother, sister or cousin, and the end opens its book", async ({ page }) => {
  await page.goto(URL_PATH);
  await pick(page, "Anh chị em");
  await page.locator("#one").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await expect(page.locator("#who")).toHaveText("Còn anh chị em, ruột hay họ, thì chọn gì? Đoán thử.");
  await answer(page, [1, 1, 1, 1, 1, 1]);
  await expect(page.locator("#end")).toContainText("Đoán anh chị em chọn: Cầm remote đi tắm luôn");
  await expect(page.locator("#end")).not.toContainText("đứa bạn");
  await page.locator("#try").click();
  await expect(page).toHaveURL(/doc-sach\/mindwise\/$/);
  await expect(page.locator("h1")).toHaveText("Mindwise");
});

test("with the quarrel pack, a low score is nobody's fault, and the end opens its book", async ({ page }) => {
  await page.goto(URL_PATH);
  await pick(page, "Giận nhau rồi");
  await page.locator("#two").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await page.locator("#ready").click();
  await expect(page.locator("#who")).toHaveText("Đoán coi người kia chọn gì?");
  await guessAll(page, [1, 1, 1, 1, 1, 1]);
  await expect(page.locator("#line")).toHaveText("Trật gần hết. Tại câu hỏi khó, không tại ai hết.");
  await page.locator("#other").click();
  await page.locator("#one").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await expect(page.locator("#who")).toHaveText("Còn đứa bạn thân thì chọn gì? Đoán thử.");
  await answer(page, [1, 1, 1, 1, 1, 1]);
  await expect(page.locator("#end")).toContainText("Đoán đứa bạn chọn: Quét chung, khỏi nói");
  await page.locator("#try").click();
  await expect(page).toHaveURL(/doc-sach\/mindwise\/$/);
  await expect(page.locator("h1")).toHaveText("Mindwise");
});

test("with the Mê dữ lắm pack, playing alone means guessing a close friend, and the end opens its book", async ({ page }) => {
  await page.goto(URL_PATH);
  await pick(page, "Mê dữ lắm");
  await page.locator("#one").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await expect(page.locator("#who")).toHaveText("Còn đứa bạn thân thì chọn gì? Đoán thử.");
  await answer(page, [1, 1, 1, 1, 1, 1]);
  await expect(page.locator("#end")).toContainText("Đoán đứa bạn chọn: Chưa coi, sợ hết");
  await expect(page.locator("#idea-text")).toContainText("Khúc nào hay nhất?");
  await page.locator("#try").click();
  await expect(page).toHaveURL(/doc-sach\/youre-not-listening\/$/);
  await expect(page.locator("h1")).toHaveText("You're Not Listening");
});

test("with the Ai nói vậy? pack, playing alone means guessing a close friend, and the end opens its book", async ({ page }) => {
  await page.goto(URL_PATH);
  await pick(page, "Ai nói vậy?");
  await page.locator("#one").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await expect(page.locator("#who")).toHaveText("Còn đứa bạn thân thì chọn gì? Đoán thử.");
  await answer(page, [1, 1, 1, 1, 1, 1]);
  await expect(page.locator("#end")).toContainText("Đoán đứa bạn chọn: Đổ thừa máy lạnh");
  await page.locator("#try").click();
  await expect(page).toHaveURL(/doc-sach\/foolproof\/$/);
  await expect(page.locator("h1")).toHaveText("Foolproof");
});

test("with the leaving pack, playing alone means guessing a close friend, and the end opens its book", async ({ page }) => {
  await page.goto(URL_PATH);
  await pick(page, "Sắp đi xa");
  await page.locator("#one").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await expect(page.locator("#who")).toHaveText("Còn đứa bạn thân thì chọn gì? Đoán thử.");
  await answer(page, [1, 1, 1, 1, 1, 1]);
  await expect(page.locator("#end")).toContainText("Đoán đứa bạn chọn: Đổi tên thành cháo");
  await expect(page.locator("#idea-text")).toContainText("Đi hay ở");
  await page.locator("#try").click();
  await expect(page).toHaveURL(/doc-sach\/range\/$/);
  await expect(page.locator("h1")).toHaveText("Range");
});

test("with the Cuối lớp 9 pack, playing alone means guessing a close friend, and the end opens its book", async ({ page }) => {
  await page.goto(URL_PATH);
  await pick(page, "Cuối lớp 9");
  await page.locator("#one").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await expect(page.locator("#who")).toHaveText("Còn đứa bạn thân thì chọn gì? Đoán thử.");
  await answer(page, [1, 1, 1, 1, 1, 1]);
  await expect(page.locator("#end")).toContainText("Đoán đứa bạn chọn: Khi nào nhớ thì gặp");
  await page.locator("#try").click();
  await expect(page).toHaveURL(/doc-sach\/youre-not-listening\/$/);
  await expect(page.locator("h1")).toHaveText("You're Not Listening");
});

test("with the Năm cuối pack, playing alone means guessing a close friend, and the end opens its book", async ({ page }) => {
  await page.goto(URL_PATH);
  await pick(page, "Năm cuối");
  await page.locator("#one").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await expect(page.locator("#who")).toHaveText("Còn đứa bạn thân thì chọn gì? Đoán thử.");
  await answer(page, [1, 1, 1, 1, 1, 1]);
  await expect(page.locator("#end")).toContainText("Đoán đứa bạn chọn: Mời má ăn chung");
  await page.locator("#try").click();
  await expect(page).toHaveURL(/doc-sach\/the-ritual-effect\/$/);
  await expect(page.locator("h1")).toHaveText("The Ritual Effect");
});

// Safety: a pack about keeping secrets must always say, in full, that danger goes straight to an adult.
async function wholeDangerLine(page) {
  const idea = page.locator("#idea-text");
  await expect(idea).toHaveText(/Riêng chuyện nguy hiểm thì kể người lớn liền, khỏi hỏi\.$/);
  await idea.scrollIntoViewIfNeeded();
  await expect(idea).toBeInViewport({ ratio: .99 }); // the paper lies slightly askew, so 1 is a rounding matter
  // every line of the text itself lies inside its paper and the screen, and nothing lies on top of it
  expect(await idea.evaluate(node => {
    const range = document.createRange();
    range.selectNodeContents(node);
    const paper = node.closest(".idea").getBoundingClientRect();
    return [...range.getClientRects()].filter(line => line.left < Math.max(0, paper.left) || line.right > Math.min(innerWidth, paper.right) || line.top < paper.top || line.bottom > paper.bottom
      || !node.contains(document.elementFromPoint(line.left + line.width / 2, line.top + line.height / 2))).length;
  })).toBe(0);
}
for (const [width, height] of [[320, 568], [390, 844], [1440, 900]]) for (const alone of [false, true]) {
  test("the secrets pack shows its whole line about danger, " + width + "px, " + (alone ? "alone" : "two players"), async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(URL_PATH);
    await pick(page, "Đừng kể ai nha");
    await page.locator(alone ? "#one" : "#two").click();
    await answer(page, [0, 0, 0, 0, 0, 0]);
    if (alone) await answer(page, [1, 1, 1, 1, 1, 1]);
    else { await page.locator("#ready").click(); await guessAll(page, [0, 0, 0, 1, 1, 1]); }
    await expect(page.locator("#end")).toBeVisible();
    await wholeDangerLine(page);
    await check(page, width, "secrets-" + (alone ? "alone" : "two"));
  });
}

// first: what is picked in round 1; second: in round 2, for the questions that are left. null is "Bỏ qua".
for (const [name, start, first, second] of [
  ["two players skip everything", "#two", [null, null, null, null, null, null], []],
  ["two players answer only two", "#two", [0, 1, null, null, null, null], [0, 1]],
  ["alone, everything skipped", "#one", [null, null, null, null, null, null], []],
  ["alone, every guess skipped", "#one", [0, 0, 0, 0, 0, 0], [null, null, null, null, null, null]]
]) test("the secrets pack shows its line about danger after too many skips, 320px: " + name, async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto(URL_PATH);
  await pick(page, "Đừng kể ai nha");
  await page.locator(start).click();
  await answer(page, first);
  if (second.length && start === "#two") await page.locator("#ready").click();
  if (second.length) await (start === "#two" ? guessAll : answer)(page, second);
  await expect(page.locator("#score")).toHaveText("Bỏ qua hơi nhiều, chưa đoán được gì. Chơi lại không?");
  await wholeDangerLine(page);
  await expect(page.locator("#bill")).toBeHidden();
  await expect(page.locator(".kn-save")).toHaveCount(0);
  await check(page, 320, "secrets-skips-" + name.replaceAll(/[ ,]+/g, "-"));
});

for (const [width, height] of [...SIZES, [640, 360], [667, 375]]) { // and small phones held sideways
  test("the menu: every group fits, the start button stays in view and in place, and Tết comes and goes, " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const [day, tet] of [["2027-02-06T09:00:00", true], ["2027-02-20T23:00:00", true], ["2027-02-21T00:01:00", false]]) {
      await page.clock.setFixedTime(new Date(day));
      await page.goto(URL_PATH);
      await expect(page.locator(".group")).toHaveText(MENU.map(([title]) => title));
      const places = [];
      for (const [title, all] of MENU) {
        const packs = all.filter(name => tet || name !== "Tết");
        await page.locator(".group", { hasText: title }).click();
        await expect(page.locator(".pack .name")).toHaveText(packs);
        await expect(page.locator(".pack input").first()).toBeChecked();
        await check(page, width, "menu " + title + " " + day);
        await expect(page.locator("#two")).toBeInViewport({ ratio: 1 });
        // two rows on a phone, one on anything wider and on a phone held sideways; no pack alone on a row
        expect(await rowsOf(page)).toEqual(width >= 700 || width > height ? [packs.length] : { 4: [2, 2], 5: [3, 2], 6: [3, 3] }[packs.length]);
        places.push(Math.round((await page.locator("#two").boundingBox()).y + await page.evaluate(() => scrollY)));
      }
      expect(Math.max(...places) - Math.min(...places), "the start button does not jump between groups").toBeLessThanOrEqual(2);
    }
  });
}

test("\"Bốc đại\" always picks another pack, shows its group and says its name, and that pack starts", async ({ page }) => {
  await page.goto(URL_PATH);
  let before = "Bạn bè";
  const seen = new Set();
  for (let turn = 0; turn < 25; turn++) {
    await page.locator("#any").click();
    const name = await page.locator(".pack", { has: page.locator("input:checked") }).locator(".name").innerText();
    expect(name).not.toBe(before);
    await expect(page.locator("#drawn")).toHaveText("Bốc trúng: " + name);
    const group = MENU.find(([, packs]) => packs.includes(name))[0];
    await expect(page.getByRole("radio", { name: group })).toBeChecked();
    await expect(page.locator(".pack .name")).toHaveText(MENU.find(([title]) => title === group)[1]);
    seen.add(group);
    before = name;
  }
  expect(seen.size, "25 draws reach more than one group").toBeGreaterThan(1);
  await page.locator("#two").click();
  await expect(page.locator("#question")).toBeVisible();
  await page.locator("#quit").click();
  await expect(page.locator(".pack", { has: page.locator("input:checked") }).locator(".name")).toHaveText(before);
});

// ── "Giữ làm kỷ niệm". The share sheet itself belongs to the phone, so here it is a stand-in.
// answer: "ok", or the name of the error the phone gives; null for a browser that cannot share pictures.
const phone = (page, answer, extra = {}) => page.addInitScript(([name, { agent, noDownload }]) => {
  window.shared = [];
  const set = (key, value) => Object.defineProperty(navigator, key, { configurable: true, value });
  set("canShare", name === null ? undefined : data => data.files?.length === 1 && data.files[0].type === "image/jpeg");
  set("share", name === null ? undefined : async data => {
    window.shared.push({ keys: Object.keys(data), name: data.files[0].name, size: data.files[0].size, active: navigator.userActivation?.isActive });
    if (name !== "ok") throw new DOMException("", name);
  });
  if (agent) set("userAgent", agent);
  if (noDownload) delete HTMLAnchorElement.prototype.download;
}, [answer, extra]);

async function play(page, matched, start = "/choi/hieu-nhau/") {
  if (start) await page.goto(start);
  await page.locator("#two").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await page.locator("#ready").click();
  await guessAll(page, [0, 1, 2, 3, 4, 5].map(at => at < matched ? 0 : 1));
  await expect(page.locator("#score")).toHaveText("Trúng " + matched + " trên 6 câu");
}
const drawn = page => page.locator(".kn-image").evaluate(async image => { await image.decode(); return [image.naturalWidth, image.naturalHeight]; });

test("the share sheet gets the picture and nothing else", async ({ page }) => {
  await phone(page, "ok");
  await play(page, 4);
  await page.locator(".kn-save").click();
  await expect.poll(() => page.evaluate(() => window.shared.length)).toBe(1);
  const [sent] = await page.evaluate(() => window.shared);
  expect(sent.keys).toEqual(["files"]);
  expect(sent.name).toMatch(/^yen-ban-be-\d{4}-\d\d-\d\d\.jpg$/);
  expect(sent.size).toBeGreaterThan(50_000);
  expect(sent.active).not.toBe(false);
  await expect(page.locator(".kn-say")).toBeEmpty();
  await expect(page.locator(".kn-image")).toBeHidden();
});

test("closing the share sheet is not an error, and it opens again", async ({ page }) => {
  await phone(page, "AbortError");
  const downloads = [];
  page.on("download", download => downloads.push(download));
  await play(page, 2);
  for (const times of [1, 2]) {
    await page.locator(".kn-save").click();
    await expect.poll(() => page.evaluate(() => window.shared.length)).toBe(times);
    await expect(page.locator(".kn-say")).toBeEmpty();
    await expect(page.locator(".kn-image")).toBeHidden();
  }
  expect(downloads).toEqual([]);
});

for (const [name, sheet] of [["no share sheet for pictures", null], ["a share sheet that refuses", "NotAllowedError"]]) test(name + ": the picture is downloaded, and shown in case that failed", async ({ page }) => {
  await phone(page, sheet);
  await play(page, 6);
  const [download] = await Promise.all([page.waitForEvent("download"), page.locator(".kn-save").click()]);
  expect(download.suggestedFilename()).toMatch(/^yen-ban-be-.*\.jpg$/);
  expect(await download.failure()).toBeNull();
  await expect(page.locator(".kn-say")).toHaveText("Đã tải hình về. Không thấy thì nhấn giữ hình này để lưu.");
  await expect(page.locator(".kn-image")).toBeVisible();
  await expect(page).toHaveURL(/hieu-nhau/);
});

for (const [name, extra] of [["inside another app", { agent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Zalo iOS/600" }], ["a browser without downloads", { noDownload: true }]]) test(name + ": press and hold the picture", async ({ page }) => {
  await phone(page, null, extra);
  const downloads = [];
  page.on("download", download => downloads.push(download));
  await play(page, 0);
  await page.locator(".kn-save").click();
  await expect(page.locator(".kn-say")).toHaveText("Nhấn giữ hình này để lưu.");
  await expect(page.locator(".kn-image")).toBeVisible();
  expect(await drawn(page)).toEqual([900, 1200]);
  expect(await page.locator(".kn-image").evaluate(image => [getComputedStyle(image).webkitUserSelect, getComputedStyle(image).pointerEvents])).not.toContain("none");
  expect(downloads).toEqual([]);
});

for (const [matched, line] of ["Trật gần hết.", "Trật gần hết.", "Trúng vài câu.", "Trúng vài câu.", "Trúng gần hết.", "Trúng gần hết.", "Trúng hết."].entries()) test("a score of " + matched + " has its own picture", async ({ page }) => {
  await phone(page, null, { noDownload: true });
  await play(page, matched);
  await page.locator(".kn-save").click();
  await expect(page.locator(".kn-image")).toBeVisible();
  const alt = await page.locator(".kn-image").getAttribute("alt");
  expect(alt).toContain("Hiểu nhau cỡ nào? · Bạn bè. Trúng " + matched + " trên 6. " + line);
  expect(alt).toContain("05/01/2027");
  expect(await drawn(page)).toEqual([900, 1200]);
});

test("a new round forgets the old picture", async ({ page }) => {
  await phone(page, null, { noDownload: true });
  await play(page, 1);
  await page.locator(".kn-save").click();
  await expect(page.locator(".kn-image")).toBeVisible();
  await page.locator("#other").click();
  await play(page, 6, null);
  await expect(page.locator(".kn-image")).toBeHidden();
  await expect(page.locator(".kn-say")).toBeEmpty();
  await page.locator(".kn-save").click();
  await expect(page.locator(".kn-image")).toHaveAttribute("alt", /Trúng 6 trên 6/);
});

test("alone, or after too many skips, there is no score and so no picture", async ({ page }) => {
  await page.goto(URL_PATH);
  await page.locator("#one").click();
  await answer(page, [0, 0, 0, 0, 0, 0]);
  await answer(page, [1, 1, 1, 1, 1, 1]);
  await expect(page.locator("#score")).toHaveText("Xong rồi.");
  await expect(page.locator(".kn-save")).toBeHidden();
  await page.locator("#other").click();
  await page.locator("#two").click();
  await answer(page, [0, 0, null, null, null, null]);
  await page.locator("#ready").click();
  await guessAll(page, [0, 0]);
  await expect(page.locator("#score")).toHaveText(/Bỏ qua hơi nhiều/);
  await expect(page.locator(".kn-save")).toBeHidden();
});

test("a photo that does not load says so, and the next tap works", async ({ page }) => {
  await phone(page, null, { noDownload: true });
  await page.route("**/tranh/ngay.webp", route => route.abort()); // the painted gate of the comic picture; from the start, because the menu shows it too
  await play(page, 3);
  await page.locator(".kn-save").click();
  await expect(page.locator(".kn-say")).toHaveText("Chưa làm được hình. Bấm lại thử nha.");
  await page.unroute("**/tranh/ngay.webp");
  await expect(async () => {
    await page.locator(".kn-save").click();
    await expect(page.locator(".kn-image")).toBeVisible({ timeout: 1000 });
  }).toPass();
});

test("nothing leaves the phone while the picture is made", async ({ page }) => {
  await phone(page, "ok");
  const calls = [];
  page.on("request", request => { if (!/^(blob|data):/.test(request.url())) calls.push(request.method() + " " + new URL(request.url()).host); });
  await play(page, 5);
  await page.locator(".kn-save").click();
  await expect.poll(() => page.evaluate(() => window.shared.length)).toBe(1);
  expect(calls.filter(call => !/^GET (127\.0\.0\.1|fonts\.googleapis\.com|fonts\.gstatic\.com)/.test(call))).toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length + document.cookie.length)).toBe(0);
});

for (const sheet of ["ok", null]) test("in the full-screen frame of the season music, saving works too: " + (sheet ? "share" : "download"), async ({ page }) => {
  await phone(page, sheet);
  await page.goto("/choi/?theme=noel");
  await page.locator(".season-music").click();
  await page.locator('a[href="/choi/hieu-nhau/"]').first().click();
  await expect(page.locator("iframe.season-page")).toBeVisible();
  const inside = page.frames().find(frame => frame !== page.mainFrame());
  await inside.waitForURL(/hieu-nhau/);
  await play(inside, 4, null);
  const download = sheet ? null : page.waitForEvent("download");
  await inside.locator(".kn-save").click();
  if (sheet) {
    await expect.poll(() => inside.evaluate(() => window.shared.length)).toBe(1);
  } else {
    expect(await (await download).failure()).toBeNull();
    await expect(inside.locator(".kn-image")).toBeVisible();
  }
  await expect(page.locator("iframe.season-page")).toBeVisible();
  await expect(inside.locator("#score")).toHaveText("Trúng 4 trên 6 câu");
});

// ── a photo and a drawing on the picture. Every photo here is drawn by the test: never a real person.
const HOLD = { noDownload: true };
const add = (page, photo, way = "choose") => page.locator(".kn-" + way + "-input").setInputFiles(photo);
const seen = page => expect(page.locator(".kn-canvas")).toBeVisible();
async function scribble(page, points) {
  const canvas = page.locator(".kn-canvas");
  await canvas.scrollIntoViewIfNeeded();
  const box = await canvas.boundingBox();
  const at = ([x, y]) => [box.x + box.width * x, box.y + box.height * y];
  await page.mouse.move(...at(points[0]));
  await page.mouse.down();
  for (const point of points.slice(1)) await page.mouse.move(...at(point), { steps: 3 });
  await page.mouse.up();
}
// Saves by press and hold, then gives the file's own bytes and some of its pixels, as "red", "blue", "nothing" or numbers.
// The pixels come from the file's bytes, not from the image on the page: just after it appears, Safari's engine sometimes copies
// nothing from it, also after decode(), although the file is right.
async function saved(page, spots = []) {
  await page.locator(".kn-save").click();
  await expect(page.locator(".kn-image")).toBeVisible();
  const { base64, colours } = await page.locator(".kn-image").evaluate(async (shown, spots) => {
    const bytes = new Uint8Array(await (await fetch(shown.src)).arrayBuffer());
    const image = await createImageBitmap(new Blob([bytes], { type: "image/jpeg" }));
    const canvas = document.createElement("canvas");
    [canvas.width, canvas.height] = [image.width, image.height];
    const pen = canvas.getContext("2d");
    pen.drawImage(image, 0, 0);
    const colours = spots.map(([x, y]) => { const [r, g, b, solid] = pen.getImageData(x, y, 1, 1).data; return !solid ? "nothing" : r > 200 && g < 60 && b < 60 ? "red" : b > 200 && r < 60 && g < 60 ? "blue" : [r, g, b]; });
    canvas.width = canvas.height = 0;
    let text = ""; for (const byte of bytes) text += String.fromCharCode(byte);
    return { base64: btoa(text), colours };
  }, spots);
  return { bytes: Buffer.from(base64, "base64"), colours };
}
const near = (colour, wanted) => colour.every((part, at) => Math.abs(part - wanted[at]) < 24);

test("the picture leaves out the place, the phone and everything else the photo's file carries", async ({ page }) => {
  await phone(page, null, HOLD);
  await play(page, 4);
  // Safari writes a short Exif block of its own, with the size and the colours. It must be the same as without a photo.
  const notes = bytes => { const all = []; for (let at = 2; bytes[at] === 0xff && bytes[at + 1] !== 0xda; at += 2 + bytes.readUInt16BE(at + 2)) if (bytes[at + 1] >= 0xe0 && bytes[at + 1] <= 0xef || bytes[at + 1] === 0xfe) all.push(bytes.subarray(at, at + 2 + bytes.readUInt16BE(at + 2)).toString("latin1")); return all; };
  const plain = notes((await saved(page)).bytes);
  const photo = await testPhoto(page);
  for (const mark of ["Exif", MODEL]) expect(photo.buffer.includes(mark), "the test photo has " + mark).toBe(true);
  await add(page, photo);
  await seen(page);
  const { bytes, colours } = await saved(page, [[60, 60], [530, 60]]);
  expect(colours).toEqual(["red", "blue"]);
  for (const mark of [MODEL, "IMG_0042", "http://ns.adobe.com"]) expect(bytes.includes(mark), mark).toBe(false);
  expect(notes(bytes)).toEqual(plain);
});

for (const [name, shape, spots] of [
  ["sideways", { orientation: 6 }, [[60, 60], [530, 60]]],
  ["sideways the other way", { orientation: 8 }, [[60, 60], [530, 60]]],
  ["upside down", { orientation: 3 }, [[60, 60], [530, 60]]],
  ["wide", { width: 1600, height: 1200 }, [[60, 60], [840, 60]]],
  ["square", { width: 1000, height: 1000 }, [[60, 60], [840, 60]]],
  ["very large", { width: 8000, height: 6000 }, [[60, 60], [840, 60]]]
]) test("a photo that is " + name + " comes out the right way up, with both faces", async ({ page }) => {
  await phone(page, null, HOLD);
  await play(page, 4);
  await add(page, await testPhoto(page, shape));
  await seen(page);
  const { colours } = await saved(page, spots);
  expect(colours).toEqual(["red", "blue"]);
  await expect(page.locator(".kn-image")).toHaveAttribute("alt", /Có hình chụp$/);
});

test("a photo that is too large, or that the browser cannot open, says so and keeps what was there", async ({ page }) => {
  await phone(page, null, HOLD);
  await play(page, 4);
  const good = await testPhoto(page);
  await add(page, { name: "a.heic", mimeType: "image/heic", buffer: Buffer.from("no browser opens this") });
  await expect(page.locator(".kn-say")).toHaveText("Máy không mở được hình này. Thử hình khác nha.");
  await expect(page.locator(".kn-look")).toBeHidden();
  await add(page, good);
  await seen(page);
  await expect(page.locator(".kn-say")).toBeEmpty();
  await add(page, { name: "a.svg", mimeType: "image/svg+xml", buffer: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"/>') });
  await expect(page.locator(".kn-say")).toHaveText("Máy không mở được hình này. Thử hình khác nha.");
  await page.evaluate(() => Object.defineProperty(HTMLImageElement.prototype, "naturalWidth", { configurable: true, get: () => 100_000 }));
  await add(page, good);
  await expect(page.locator(".kn-say")).toHaveText("Hình này lớn quá. Thử hình khác nha.");
  await page.evaluate(() => { delete HTMLImageElement.prototype.naturalWidth; });
  await expect(page.locator(".kn-remove")).toBeVisible();
});

test("the camera button asks the phone's own camera for a selfie; the other one opens the photos", async ({ page }) => {
  await phone(page, null, HOLD);
  await page.addInitScript(() => { window.asked = 0; if (navigator.mediaDevices) navigator.mediaDevices.getUserMedia = () => { window.asked++; return Promise.reject(); }; });
  await play(page, 4);
  const pick = async selector => { const [chooser] = await Promise.all([page.waitForEvent("filechooser"), page.locator(selector).click()]); return chooser; };
  const camera = await pick(".kn-camera");
  expect(await camera.element().evaluate(input => [input.accept, input.getAttribute("capture"), input.multiple])).toEqual(["image/*", "user", false]);
  await camera.setFiles(await testPhoto(page));
  await seen(page);
  await expect(page.locator(".kn-camera")).toHaveText("Chụp lại");
  const album = await pick(".kn-choose");
  expect(await album.element().evaluate(input => input.hasAttribute("capture"))).toBe(false);
  await album.setFiles(await testPhoto(page, { width: 1600, height: 1200 }));
  await expect.poll(() => page.locator(".kn-canvas").evaluate(canvas => [...canvas.getContext("2d").getImageData(840, 60, 1, 1).data].slice(0, 3).map(part => part > 200))).toEqual([false, false, true]);
  await page.locator(".kn-remove").click();
  await expect(page.locator(".kn-look")).toBeHidden();
  await expect(page.locator(".kn-camera")).toHaveText("Chụp chung một tấm");
  expect(await page.evaluate(() => window.asked)).toBe(0);
});

test("cancelling the camera changes nothing, and a camera that never opens gets a hint", async ({ page }) => {
  await phone(page, null, HOLD);
  await play(page, 4);
  await add(page, await testPhoto(page), "camera");
  await seen(page);
  page.on("filechooser", () => {}); // it opens and nobody answers
  await page.locator(".kn-camera").click();
  await page.locator(".kn-camera-input").dispatchEvent("cancel");
  await page.waitForTimeout(2700);
  await expect(page.locator(".kn-say")).toBeEmpty();
  await page.locator(".kn-camera").click();
  await page.locator(".kn-camera-input").dispatchEvent("change"); // how older browsers cancel: a change without a file
  await page.waitForTimeout(2700);
  await expect(page.locator(".kn-say")).toBeEmpty();
  await expect(page.locator(".kn-remove")).toBeVisible();
  await page.locator(".kn-camera").click();
  await expect(page.locator(".kn-say")).toHaveText("Không thấy gì mở ra? Mở trang này bằng Chrome hay Safari, hoặc vẽ vô hình cũng vui.");
  expect((await saved(page, [[60, 60]])).colours).toEqual(["red"]);
});

test("drawing without a photo: two colours, undo, clear, and it lands where the finger was", async ({ page }) => {
  await phone(page, null, HOLD);
  await play(page, 4);
  await page.locator(".kn-draw").click();
  await expect(page.locator(".kn-undo")).toBeDisabled();
  await expect(page.locator(".kn-save")).toBeHidden();
  await scribble(page, [[.1, .8], [.5, .8]]);
  await page.locator(".kn-colour").nth(2).click();
  await expect(page.locator(".kn-colour").nth(2)).toHaveAttribute("aria-pressed", "true");
  await scribble(page, [[.1, .85], [.5, .85]]);
  await scribble(page, [[.7, .7], [.7, .8]]);
  await page.locator(".kn-undo").click();
  await page.locator(".kn-done").click();
  const { colours: [first, second, undone] } = await saved(page, [[270, 960], [270, 1020], [630, 900]]);
  expect(near(first, [106, 32, 40]), String(first)).toBe(true);
  expect(near(second, [92, 122, 44]), String(second)).toBe(true);
  expect(near(undone, [92, 122, 44]) || near(undone, [106, 32, 40]), String(undone)).toBe(false); // the line that was taken back
  await expect(page.locator(".kn-image")).toHaveAttribute("alt", /Có nét vẽ$/);
  await page.locator(".kn-draw").click();
  await page.locator(".kn-clear").click();
  await expect(page.locator(".kn-clear")).toBeDisabled();
  await page.locator(".kn-done").click();
  await expect(page.locator(".kn-look")).toBeHidden();
});

test("a drawing stays when a photo is added, taken again or removed", async ({ page }) => {
  await phone(page, null, HOLD);
  await play(page, 4);
  await page.locator(".kn-draw").click();
  await scribble(page, [[.1, .9], [.5, .9]]);
  await page.locator(".kn-done").click();
  await add(page, await testPhoto(page));
  await expect(page.locator(".kn-remove")).toBeVisible();
  const { colours: [corner, line] } = await saved(page, [[60, 60], [270, 1080]]);
  expect(corner).toBe("red");
  expect(near(line, [106, 32, 40]), String(line)).toBe(true);
  await expect(page.locator(".kn-image")).toHaveAttribute("alt", /Có hình chụp\. Có nét vẽ$/);
  await page.locator(".kn-remove").click();
  const after = await saved(page, [[60, 60], [270, 1080]]);
  expect(after.colours[0]).not.toBe("red");
  expect(near(after.colours[1], [106, 32, 40])).toBe(true);
});

test("the picture with a photo goes to the share sheet right from the tap", async ({ page }) => {
  await phone(page, "ok");
  await play(page, 4);
  await add(page, await testPhoto(page));
  await seen(page);
  await page.locator(".kn-save").click();
  await expect.poll(() => page.evaluate(() => window.shared.length)).toBe(1);
  const [sent] = await page.evaluate(() => window.shared);
  expect([sent.keys, sent.active]).not.toContain(false);
  expect(sent.name).toBe("yen-ban-be-2027-01-05.jpg");
});

for (const [name, leave] of [
  ["Đổi vai", page => page.locator("#again").click()],
  ["Chọn chủ đề khác", page => page.locator("#other").click()],
  ["Thoát", page => page.locator("#quit").click()],
  ["leaving the page", page => page.evaluate(() => { window.dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true })); })]
]) test(name + " drops the photo and the drawing, and nothing was sent or stored", async ({ page }) => {
  await phone(page, null, HOLD);
  const calls = [];
  page.on("request", request => { if (request.method() !== "GET") calls.push(request.url()); });
  await page.addInitScript(() => { window.sheets = []; const real = Document.prototype.createElement; Document.prototype.createElement = function (tag, ...rest) { const made = real.call(this, tag, ...rest); if (tag === "canvas") window.sheets.push(made); return made; }; });
  await play(page, 4);
  await add(page, await testPhoto(page));
  await seen(page);
  await saved(page);
  const address = await page.locator(".kn-image").getAttribute("src");
  await leave(page);
  await expect(page.locator("#keep > *")).toHaveCount(0);
  // the copy of the photo (1050 x 1400) and the picture are emptied, not only hidden
  expect(await page.evaluate(() => window.sheets.filter(sheet => sheet.width === 900 || sheet.height === 1400).length)).toBe(0);
  await expect.poll(() => page.evaluate(url => fetch(url).then(() => "still there", () => "gone"), address)).toBe("gone");
  expect(calls).toEqual([]);
  expect(await page.evaluate(() => localStorage.length + sessionStorage.length + document.cookie.length)).toBe(0);
});

for (const [width, height] of [[320, 640], [390, 844], [1440, 900]]) test("the photo and drawing step fits, " + width + "px", async ({ page }) => {
  await page.setViewportSize({ width, height });
  await phone(page, null, HOLD);
  await play(page, 4);
  await check(page, width, "step-start");
  await add(page, await testPhoto(page));
  await seen(page);
  await check(page, width, "step-photo");
  await page.locator(".kn-draw").click();
  await scribble(page, [[.1, .2], [.2, .1], [.3, .2]]);
  await check(page, width, "step-drawing");
  await page.locator(".kn-done").click();
  await expect(page.locator(".kn-save")).toBeFocused();
});

test("with a finger: drawing does not scroll the page, and the page scrolls again afterwards", async ({ page }) => {
  await phone(page, null, HOLD);
  await play(page, 4);
  const touch = () => page.locator(".kn-canvas").evaluate(canvas => getComputedStyle(canvas).touchAction);
  await page.locator(".kn-draw").click();
  expect(await touch()).toBe("none");
  await scribble(page, [[.2, .2], [.4, .4]]);
  await page.locator(".kn-done").click();
  expect(await touch()).toBe("auto");
});

test("in the full-screen frame of the season music, a photo and a drawing work too", async ({ page }) => {
  await phone(page, null, HOLD);
  await page.goto("/choi/?theme=noel");
  await page.locator(".season-music").click();
  await page.locator('a[href="/choi/hieu-nhau/"]').first().click();
  await expect(page.locator("iframe.season-page")).toBeVisible();
  const inside = page.frames().find(frame => frame !== page.mainFrame());
  await inside.waitForURL(/hieu-nhau/);
  await play(inside, 4, null);
  const [chooser] = await Promise.all([page.waitForEvent("filechooser"), inside.locator(".kn-camera").click()]);
  await chooser.setFiles(await testPhoto(page));
  await seen(inside);
  expect((await saved(inside, [[60, 60], [530, 60]])).colours).toEqual(["red", "blue"]);
  await expect(page.locator("iframe.season-page")).toBeVisible();
});
