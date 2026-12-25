// Để con gọi nước in real browsers: node_modules/.bin/playwright test -c playwright.nha-co-con.config.mjs
import { test as base, expect } from "@playwright/test";

const PAGE = "/goi-nuoc/";
// The brand fonts come from Google. The tests answer for that host, so they run without internet.
const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await use(context);
  },
  page: async ({ page }, use) => {
    const errors = [];
    page.on("pageerror", error => errors.push(String(error)));
    page.on("console", message => message.type() === "error" && !/\.m4a$/.test(message.location().url) && errors.push(message.text()));
    await use(page);
    expect(errors).toEqual([]);
  }
});
const step = (page, name) => page.locator(".steps label").filter({ hasText: name }).click();
const press = (page, name) => page.getByRole("button", { name, exact: true }).click();
const says = page => page.locator("#line");
const seller = page => page.locator("#bubble");

test("all five steps can be played", async ({ page }) => {
  await page.goto(PAGE);
  await expect(seller(page)).toHaveText("Con uống gì nè?");
  await press(page, "Sữa");
  await expect(seller(page)).toHaveText("Sữa. Có liền!");

  await step(page, "Nói một câu");
  await expect(says(page)).toHaveText("“Dạ, cho con một ly sữa ạ.”");
  await press(page, "Con nói rồi");
  await expect(says(page)).toHaveText("“Dạ, con cảm ơn.”");

  await step(page, "Gọi cả bàn");
  await expect(says(page).locator("li")).toHaveText(["Ngoại nước dừa", "Con nước cam"]);
  await press(page, "Nhớ rồi");
  await expect(says(page)).not.toContainText("nước"); // the list is gone: now from memory
  await press(page, "Coi lại");
  await expect(says(page)).toContainText("một ly nước dừa với một ly nước cam");
  await press(page, "Bàn khác");
  await expect(says(page).locator("li")).toHaveCount(3);

  await step(page, "Trả tiền");
  await expect(page.locator("#play")).not.toContainText("Dạ, thối con"); // the answer waits for the child
  await expect(page.locator("#stage")).toHaveAttribute("data-at", "home"); // made-up prices are never in Yên's yard
  await expect(page.locator("#scene")).toBeHidden();
  await press(page, "Coi tiền thối");
  await press(page, "Câu khác");
  await expect(says(page)).toHaveText("Con đưa 20.000đ. Thối lại nhiêu?");
  await press(page, "Coi tiền thối");
  await expect(page.locator(".sum")).toHaveText("20.000− 15.0005.000");

  await step(page, "Tiếng Anh");
  await expect(page.locator("#scene")).toBeVisible();
  await expect(says(page).locator("[lang=en]")).toHaveText("“One milk, please.”");
  await press(page, "Con nói rồi");
  await expect(seller(page)).toHaveText("Here you are.");
});

test("English sounds load only after a tap and really play", async ({ page, browserName }) => {
  const sounds = [];
  page.on("request", request => /\.m4a/.test(request.url()) && sounds.push(new URL(request.url()).pathname));
  await page.addInitScript(() => { const play = HTMLMediaElement.prototype.play; window.heard = [];
    HTMLMediaElement.prototype.play = function () { return play.call(this).then(() => { window.heard.push(this.duration); }); }; });
  await page.goto(PAGE);
  await step(page, "Tiếng Anh");
  expect(sounds).toEqual([]);
  await press(page, "Nghe");
  await expect.poll(() => sounds[0]).toBe("/goi-nuoc/tieng/cam.m4a");
  // Playwright's own Chromium cannot decode this common format; Safari's engine can, and so do Chrome and Android.
  if (browserName === "webkit") await expect.poll(() => page.evaluate(() => window.heard[0] || 0)).toBeGreaterThan(1);
});

test("a sound that fails says so, and the words stay", async ({ page, context }) => {
  await context.route(/\.m4a$/, route => route.fulfill({ status: 404, body: "" }));
  await page.goto(PAGE);
  await step(page, "Tiếng Anh");
  await press(page, "Nghe");
  await expect(page.getByRole("button", { name: "Chưa có tiếng, bấm lại nha" })).toBeVisible();
  await expect(says(page)).toContainText("One orange juice, please.");
});

test("works with the keyboard, and the focus is never lost", async ({ page }) => {
  await page.goto(PAGE);
  await page.locator("[name=step]").first().focus();
  await page.keyboard.press("ArrowRight");
  await expect(says(page)).toContainText("cho con một ly");
  await page.getByRole("button", { name: "Con nói rồi" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Làm lại" })).toBeFocused();
});

test("the share button copies the address, or hands it to the phone", async ({ page }) => {
  await page.addInitScript(() => {
    window.sent = [];
    Object.defineProperty(navigator, "share", { configurable: true, value: async data => { window.sent.push(data.url); } });
  });
  await page.goto(PAGE);
  await press(page, "Gửi cho nhà khác");
  expect(await page.evaluate(() => window.sent)).toEqual(["https://yencafeday.com/goi-nuoc/"]);
  await page.evaluate(() => {
    Object.defineProperty(navigator, "share", { configurable: true, value: undefined });
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async words => { window.sent.push(words); } } });
  });
  await press(page, "Gửi cho nhà khác");
  await expect(page.locator("#sent")).toContainText("Chép link rồi đó.");
  expect(await page.evaluate(() => window.sent.length)).toBe(2);
});

test("without JavaScript the words to practise are still there", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  await context.route(/^https:\/\/fonts\./, route => route.abort());
  const page = await context.newPage();
  await page.goto(PAGE);
  await expect(page.locator("noscript .line").first()).toHaveText("“Dạ, cho con một ly nước cam ạ.”");
  await expect(page.locator("#play")).toBeHidden();
  await context.close();
});

for (const [width, height] of [[320, 640], [360, 740], [390, 844], [768, 1024], [1440, 900]]) {
  test(`fits at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(PAGE);
    for (const [name, button] of [["Chỉ món", "Sữa"], ["Nói một câu", "Con nói rồi"], ["Gọi cả bàn", "Nhớ rồi"], ["Trả tiền", "Coi tiền thối"], ["Tiếng Anh", "Con nói rồi"]]) {
      await step(page, name);
      for (const press of [null, button]) {
        if (press) await page.getByRole("button", { name: press, exact: true }).click();
        const report = await page.evaluate(limit => {
          const shown = [...document.querySelectorAll("main a,main button,main p,main li,h1,h2,.steps span,.served svg")].filter(node => node.getClientRects().length && node.textContent.trim());
          const name = node => node.tagName + " " + node.textContent.trim().slice(0, 30), box = node => node.getBoundingClientRect();
          const bubble = box(document.querySelector("#bubble")), wall = box(document.querySelector(".stage"));
          return {
            page: document.documentElement.scrollWidth,
            outside: shown.filter(node => box(node).right > limit + .5 || box(node).left < -.5 || node.scrollWidth > node.clientWidth + 1 && getComputedStyle(node).display !== "inline").map(name),
            small: shown.filter(node => node.matches("a,button,.steps span") && (box(node).width < 43.5 || box(node).height < 43.5)).map(name),
            tiny: shown.filter(node => parseFloat(getComputedStyle(node).fontSize) < 14).map(name),
            bubble: bubble.top >= wall.top && bubble.bottom <= wall.bottom
          };
        }, width);
        expect(report, `${name} ${press || ""}`).toEqual({ page: width, outside: [], small: [], tiny: [], bubble: true });
      }
    }
  });
}
