// Hiểu nhau cỡ nào? in a real browser: node_modules/.bin/playwright test -c playwright.hieu-nhau.config.mjs
import { test as base, expect } from "@playwright/test";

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
    for (const [at, name] of ["Bạn bè", "Đi học", "Điện thoại", "Ba mẹ", "Tết"].entries()) test(name + ": two people play, and every screen fits", async ({ page }) => {
      const problems = [];
      page.on("console", message => { if (["error", "warning"].includes(message.type())) problems.push(message.text()); });
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
      await page.goto(URL_PATH);
      await check(page, width, "start");
      await expect(page.locator("#two")).toBeInViewport({ ratio: 1 });
      await page.locator(".pack").nth(at).click();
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
    await option(page, 0).tap();
    await page.waitForFunction(() => document.getElementById("count").textContent === "Câu 2/6");
    const [first, second] = await page.locator(".option").evaluateAll(all => all.map(node => getComputedStyle(node).backgroundColor + getComputedStyle(node).borderColor));
    expect(first).toBe(second);
  });
});

test("keyboard only, with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(URL_PATH);
  await page.locator(".pack input").first().focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.locator("#question")).toHaveText('Thầy cô hỏi: "Ai xung phong?"');
  await expect(page.locator("#question")).toBeFocused();
  await page.keyboard.press("Tab");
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
  await page.locator(".pack").nth(1).click();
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
  await page.locator(".pack").nth(3).click();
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
  await page.locator(".pack").nth(4).click();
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

for (const [width, height] of [[320, 640], [390, 844], [844, 390], [1280, 720]]) {
  test("Tết comes and goes by itself, " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const [day, packs] of [["2027-02-06T09:00:00", 5], ["2027-02-20T23:00:00", 5], ["2027-02-21T00:01:00", 4]]) {
      await page.clock.setFixedTime(new Date(day));
      await page.goto(URL_PATH);
      await expect(page.locator(".pack")).toHaveCount(packs);
      await expect(page.locator(".pack", { hasText: "Tết" })).toHaveCount(packs - 4);
      await check(page, width, "start " + day);
      await expect(page.locator("#two")).toBeInViewport({ ratio: 1 });
      // two rows on a phone, one on anything wider; no pack alone on a row
      const rows = await page.locator(".pack").evaluateAll(all => { const tops = all.map(node => Math.round(node.getBoundingClientRect().top)); return [...new Set(tops)].map(top => tops.filter(other => other === top).length); });
      expect(rows).toEqual(width >= 700 ? [packs] : packs === 5 ? [3, 2] : [2, 2]);
    }
  });
}
