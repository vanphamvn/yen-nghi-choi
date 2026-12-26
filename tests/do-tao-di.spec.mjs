// Đố tao đi in a real browser: node_modules/.bin/playwright test -c playwright.do-tao-di.config.mjs
import { test as base, expect } from "@playwright/test";

const URL_PATH = "/choi/do-tao-di/";
const LONG = "Kể ba nguyên nhân làm cho nước sông dâng lên vào mùa mưa ở đồng bằng, rồi nói nguyên nhân nào cô giáo nhấn mạnh nhất trong tiết học hôm thứ Ba tuần trước nữa vậy?";
const CARDS = [["Nghiêng ngả, khuỷu tay?", "Khúc khuỷu"], [LONG, LONG], ["x".repeat(240), "W".repeat(240)], ["<img src=x onerror=window.hacked=1>", "<script>window.hacked=1</script>&amp;"], ["H₂O → 👩‍🔬 \u202Eabc", "Tiếng Việt".normalize("NFD")]];

// 5 January: the New Year decorations take their room at the top. The brand font comes from Google and is wider when it is missing.
const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await context.clock.setFixedTime(new Date("2027-01-05T10:00:00"));
    await use(context);
  }
});

const settle = page => page.evaluate(async () => { const { performance: clock } = window; const from = clock.now(); while (clock.now() - from < 380) await new Promise(next => requestAnimationFrame(next)); }); // the double-tap guard
async function start(page, button = "#two") {
  await page.goto(URL_PATH);
  await page.locator(button).click();
  await expect(page.locator("#question")).toBeFocused();
  await settle(page);
}
async function write(page, cards) {
  for (const [question, answer] of cards) {
    await page.locator("#question").fill(question);
    await page.locator("#answer").fill(answer);
    await page.locator("#add").click();
  }
}
async function begin(page, cards, button = "#two") {
  await start(page, button);
  await write(page, cards);
  await page.locator("#ready").click();
  await settle(page);
  if (button === "#two") { await page.locator("#took").click(); await settle(page); }
}
async function turn(page, got) {
  await page.locator("#open").click();
  await settle(page);
  await page.locator(got ? "#got" : "#later").click();
  await settle(page);
}
async function fits(page, width, name) {
  const report = await page.evaluate(limit => {
    const shown = [...document.querySelectorAll("a,button,textarea,h1,h2,p,li,label")].filter(node => node.offsetParent && !node.closest(".season-fall"));
    const label = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 20);
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => { const box = node.getBoundingClientRect(); return box.right > limit + .5 || box.left < -.5 || node.scrollWidth > node.clientWidth + 1 && !node.matches("button,a"); }).map(label),
      small: shown.filter(node => node.matches("a,button,textarea")).filter(node => { const box = node.getBoundingClientRect(); return box.width < 43.9 || box.height < 43.9; }).map(label)
    };
  }, width);
  expect(report, name).toEqual({ page: width, outside: [], small: [] });
}

for (const [width, height] of [[320, 640], [375, 667], [768, 1024], [844, 390], [1280, 720]]) for (const button of ["#two", "#one"]) {
  test.describe(width + "px " + button, () => {
    test.use({ viewport: { width, height }, isMobile: width < 900, hasTouch: width < 900 });
    test("a whole round with long text and odd characters: every screen fits, nothing is stored or sent", async ({ page, context }) => {
      const problems = [], hosts = new Set(), sent = [];
      page.on("console", message => { if (["error", "warning"].includes(message.type())) problems.push(message.text()); });
      page.on("pageerror", error => problems.push(String(error)));
      page.on("request", request => { if (/^http/.test(request.url())) hosts.add(new URL(request.url()).hostname); sent.push(request.method() + " " + decodeURIComponent(request.url())); });
      await page.goto(URL_PATH);
      await expect(page.locator(button)).toBeInViewport({ ratio: 1 });
      await fits(page, width, "start");
      await page.locator(button).click();
      await fits(page, width, "write");
      await settle(page);
      await write(page, CARDS);
      await expect(page.locator("#written button")).toHaveCount(5);
      await fits(page, width, "five questions");
      await page.locator("#ready").click();
      await settle(page);
      if (button === "#two") { await fits(page, width, "pass"); await expect(page.locator("#took")).toBeInViewport({ ratio: 1 }); await page.locator("#took").click(); await settle(page); }
      for (let at = 0; at < 5; at++) {
        await fits(page, width, "ask " + at);
        await page.locator("#open").click();
        await settle(page);
        await fits(page, width, "open " + at);
        await expect(page.locator("#got")).toBeInViewport({ ratio: .99 });
        if (at === 4) await expect(page.locator("#paper")).toHaveText("Tiếng Việt");
        await page.locator(at === 3 ? "#later" : "#got").click();
        await settle(page);
      }
      await expect(page.locator("#asked")).toHaveText(CARDS[3][0]);
      await turn(page, true);
      await expect(page.locator("#end-title")).toBeFocused();
      await fits(page, width, "end");
      expect(await page.evaluate(() => window.hacked)).toBeUndefined();
      expect(await page.evaluate(async () => [localStorage.length, sessionStorage.length, document.cookie, (await indexedDB.databases()).length, JSON.stringify(history.state), location.href.split("/choi/")[1]])).toEqual([0, 0, "", 0, '{"doTaoDi":true}', "do-tao-di/"]);
      expect(await context.cookies()).toEqual([]);
      expect([...hosts].filter(host => !/^(127\.0\.0\.1|fonts\.(googleapis|gstatic)\.com)$/.test(host))).toEqual([]);
      expect(sent.length).toBeGreaterThan(5);
      expect(sent.filter(request => !request.startsWith("GET ") || /Nghiêng|onerror|xxxx/.test(request))).toEqual([]);
      expect(problems).toEqual([]);
    });
  });
}

// A phone keyboard leaves about this much of the screen.
for (const [width, height] of [[320, 290], [375, 330], [812, 200]]) test.describe("keyboard open, " + width + "×" + height, () => {
  test.use({ viewport: { width, height }, isMobile: true, hasTouch: true });
  test("both fields stay in view, and Enter alone writes a question", async ({ page }) => {
    await start(page);
    for (const at of [1, 2]) {
      await page.keyboard.type("Câu " + at + "?");
      for (const id of ["#question", "#answer"]) await expect(page.locator(id)).toBeInViewport({ ratio: 1 });
      if (height > 250) await expect(page.locator("#add")).toBeInViewport({ ratio: 1 });
      await page.keyboard.press("Enter");
      await expect(page.locator("#answer")).toBeFocused();
      await page.keyboard.type("Đáp án " + at);
      await page.keyboard.press("Enter");
      await expect(page.locator("#question")).toBeFocused();
      await expect(page.locator("#question")).toHaveValue("");
      await expect(page.locator("#written li")).toHaveCount(at);
    }
    await expect(page.locator("#written")).toContainText("Đáp án 2");
  });
});

test.describe("a keyboard that lies over the page", () => { // as on an iPhone: the page itself keeps its height
  test.use({ viewport: { width: 375, height: 667 }, isMobile: true, hasTouch: true });
  test("two long texts still leave the button above it", async ({ page }) => {
    await start(page);
    await page.locator("#question").fill(LONG);
    await page.locator("#answer").fill(LONG);
    const [top, bottom] = await page.evaluate(() => [document.querySelector("#sheet").getBoundingClientRect().top, document.querySelector("#add").getBoundingClientRect().bottom]);
    expect(bottom - top).toBeLessThan(667 - 290);
  });
});

test("missed questions come back at the end until each was got once, and nobody is told how often", async ({ page }) => {
  await begin(page, [["A?", "a"], ["B?", "b"], ["C?", "c"]]);
  const seen = [];
  for (const [got, left] of [[false, 3], [true, 3], [false, 2], [false, 2], [true, 2], [true, 1]]) {
    await expect(page.locator("#left")).toHaveText("Còn " + left + " câu");
    seen.push(await page.locator("#asked").textContent());
    await expect(page.locator("#again")).toHaveText(seen.indexOf(seen.at(-1)) < seen.length - 1 ? "Quay lại nè." : "Nói lớn đi.");
    await turn(page, got);
  }
  expect(seen.join("")).toBe("A?B?C?A?C?A?");
  await expect(page.locator("#end")).toBeVisible();
  await expect(page.locator("#end")).not.toContainText(/\d/);
  await page.locator("#replay").click(); // the same questions for the other person
  await expect(page.locator("#pass")).toBeVisible();
  await settle(page);
  await page.locator("#took").click();
  await expect(page.locator("#left")).toHaveText("Còn 3 câu");
  await expect(page.locator("#asked")).toHaveText("A?");
});

test("the answer is nowhere on the page until the cup is lifted", async ({ page }) => {
  await begin(page, [["Hỏi?", "BÍMẬT"], ["Nữa?", "BÍMẬT"]]);
  const whole = () => page.evaluate(() => document.documentElement.outerHTML + [...document.querySelectorAll("textarea")].map(field => field.value).join());
  expect(await whole()).not.toContain("BÍMẬT");
  await page.locator("#spot").click(); // the cup itself
  await expect(page.locator("#paper")).toHaveText("BÍMẬT");
  await settle(page);
  await page.locator("#later").click();
  expect(await whole()).not.toContain("BÍMẬT");
});

test("Back while playing asks first, twice in a row too, and the round goes on where it was", async ({ page }) => {
  await begin(page, [["A?", "a"], ["B?", "b"]]);
  await turn(page, true);
  for (let time = 0; time < 2; time++) {
    await page.evaluate(() => history.back());
    await expect(page.locator("#box")).toBeVisible();
    await expect(page.locator("#box-title")).toHaveText("Nghỉ ván này hả?");
    await page.waitForFunction(() => history.state?.doTaoDi);
  }
  await page.locator("#stay").click();
  await expect(page.locator("#asked")).toHaveText("B?");
  await settle(page);
  await page.evaluate(() => history.back());
  await page.locator("#leave").click();
  await expect(page.locator("#written button")).toHaveCount(2); // stopping a round keeps the questions
});

test("Back, Thoát, the logo and a reload ask before typed text is lost, also for half a question", async ({ page }) => {
  await start(page);
  await page.locator("#question").fill("Nửa câu");
  for (const leave of [() => page.evaluate(() => history.back()), () => page.locator("#quit").click(), () => page.locator("#home").click()]) {
    await leave();
    await expect(page.locator("#box-title")).toHaveText("Bỏ mấy câu này hả?");
    await page.waitForFunction(() => history.state?.doTaoDi);
    await page.keyboard.press("Escape");
    await expect(page.locator("#box")).toBeHidden();
    await expect(page.locator("#question")).toHaveValue("Nửa câu");
    await settle(page);
  }
  const asked = page.waitForEvent("dialog");
  await page.evaluate(() => { setTimeout(() => location.reload()); });
  const dialog = await asked;
  expect(dialog.type()).toBe("beforeunload");
  await dialog.dismiss();
  await expect(page.locator("#question")).toHaveValue("Nửa câu");
  await page.locator("#quit").click();
  await page.locator("#leave").click();
  await expect(page.locator("#start")).toBeVisible();
  await page.locator("#two").click();
  await expect(page.locator("#question")).toHaveValue("");
});

test("with nothing typed, Back and Thoát go straight to the first screen, and leaving asks nothing", async ({ page }) => {
  for (const leave of [() => page.evaluate(() => history.back()), () => page.locator("#quit").click()]) {
    await start(page);
    await leave();
    await expect(page.locator("#start")).toBeVisible();
    await expect(page.locator("#box")).toBeHidden();
  }
  await settle(page);
  await page.locator("#hub").click();
  await expect(page).toHaveURL(/\/choi\/$/);
});

test("a reload starts empty: the page kept nothing", async ({ page }) => {
  await start(page);
  await write(page, [["A?", "a"]]);
  await page.locator("#question").fill("Nửa câu");
  page.on("dialog", dialog => dialog.accept());
  await page.reload();
  await page.locator("#two").click();
  await expect(page.locator("#written li")).toHaveCount(0);
  await expect(page.locator("#question")).toHaveValue("");
});

test("a missing half is named, a finished one is taken along, and an empty list cannot start", async ({ page }) => {
  await start(page, "#one");
  await page.locator("#ready").click();
  await expect(page.locator("#note")).toHaveText("Còn thiếu câu hỏi.");
  await page.locator("#question").fill("A?");
  await page.locator("#ready").click();
  await expect(page.locator("#note")).toHaveText("Còn thiếu đáp án.");
  await expect(page.locator("#answer")).toBeFocused();
  await page.locator("#answer").fill("   ");
  await page.locator("#add").click();
  await expect(page.locator("#note")).toHaveText("Còn thiếu đáp án.");
  await page.locator("#answer").fill("a");
  await page.locator("#ready").click();
  await expect(page.locator("#asked")).toHaveText("A?");
});

test("changing or dropping a question does not lose the half-typed new one", async ({ page }) => {
  await start(page);
  await write(page, [["A?", "a"], ["B?", "b"]]);
  await page.locator("#question").fill("Nửa câu");
  await page.locator("#written button").first().click();
  await expect(page.locator("#question")).toHaveValue("A?");
  await page.locator("#answer").fill("mới");
  await page.locator("#add").click();
  await expect(page.locator("#written button").first()).toContainText("mới");
  await expect(page.locator("#question")).toHaveValue("Nửa câu");
  await page.locator("#written button").nth(1).click();
  await page.locator("#drop").click();
  await expect(page.locator("#written button")).toHaveCount(1);
  await expect(page.locator("#question")).toHaveValue("Nửa câu");
});

test("new questions after a round: asks first, then the list is empty", async ({ page }) => {
  await begin(page, [["A?", "a"]], "#one");
  await turn(page, true);
  await page.locator("#fresh").click();
  await page.locator("#stay").click();
  await expect(page.locator("#end")).toBeVisible();
  await settle(page);
  await page.locator("#fresh").click();
  await page.locator("#leave").click();
  await expect(page.locator("#question")).toBeFocused();
  await expect(page.locator("#written li")).toHaveCount(0);
});

test("a double tap on the cup or on an answer does one thing only", async ({ page }) => {
  await begin(page, [["A?", "a"], ["B?", "b"], ["C?", "c"]]);
  const twice = selector => page.locator(selector).evaluate(async node => { // timed inside the page
    const box = node.getBoundingClientRect(), x = box.x + box.width / 2, y = box.y + box.height / 2;
    for (const detail of [1, 2]) { document.elementFromPoint(x, y).dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, detail })); await new Promise(next => setTimeout(next, 120)); }
  });
  await twice("#open");
  await expect(page.locator("#opened")).toBeVisible();
  await expect(page.locator("#asked")).toHaveText("A?");
  await settle(page);
  await twice("#got");
  await expect(page.locator("#asked")).toHaveText("B?");
  await expect(page.locator("#opened")).toBeHidden();
});

test("keyboard only, with reduced motion", async ({ page, browserName }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await start(page, "#one");
  await page.keyboard.type("A?");
  await page.keyboard.press("Enter");
  await page.keyboard.type("a");
  await page.keyboard.press("Enter");
  await page.locator("#ready").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#asked")).toBeFocused();
  await settle(page);
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
  await expect(page.locator("#open")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#got")).toBeFocused();
  await expect(page.locator("#paper")).toHaveText("a");
  await page.keyboard.press("Space");
  await expect(page.locator("#end-title")).toBeFocused();
});
