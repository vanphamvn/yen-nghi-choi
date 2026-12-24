// Để con lo bữa cơm in real browsers; runs with the other family pages: playwright.nha-co-con.config.mjs
// Widths, keyboard, sounds and no JavaScript are checked for every tool in chung.spec.mjs. Here: one dinner from start to end.
import { test as base, expect } from "@playwright/test";

const PAGE = "/nha-co-con/lo-bua-com/";
const test = base.extend({
  context: async ({ context }, use) => { if (!process.env.NHA_CO_CON_FONTS) await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" })); await use(context); },
  page: async ({ page }, use) => {
    const errors = [];
    page.on("pageerror", error => errors.push(String(error)));
    await use(page);
    expect(errors).toEqual([]);
  }
});
const step = (page, name) => page.locator(".steps label").filter({ hasText: name }).click();
const press = (page, name) => page.getByRole("button", { name, exact: true }).click();
const dish = (page, name) => page.locator("#menu .pick").filter({ hasText: name }).click();
const row = (page, name) => page.locator("#line .rows button").filter({ hasText: name });
const says = page => page.locator("#line"), bubble = page => page.locator("#bubble");

test("one dinner from the first choice to the English recipe", async ({ page }) => {
  await page.goto(PAGE);
  await expect(bubble(page)).toHaveText("Ăn gì cũng được.");
  await dish(page, "Trứng chiên hành");
  await expect(bubble(page)).toHaveText("Trứng chiên hả? Khó mà chê.");
  await dish(page, "Thịt kho tiêu");
  await press(page, "Chốt, tính tiền");

  await expect(page.locator("#play .paper")).not.toContainText("84.000"); // first add it up yourself
  await press(page, "Coi đáp số");
  await expect(says(page)).toContainText("Hết 84.000đ. Thiếu 4.000đ.");
  await row(page, "Cải ngọt").click(); // from the garden
  await expect(says(page)).toContainText("Hết 74.000đ. Còn dư 6.000đ.");
  await row(page, "Cải ngọt").click();
  await page.getByRole("button", { name: /^Rau muống luộc: bớt/ }).click();
  await expect(says(page)).toContainText("Hết 80.000đ. Vừa đủ.");
  await press(page, "Rồi, đi mua");

  await expect(page.locator(".carry li")).toHaveCount(2);
  await row(page, "Thịt ba rọi").click();
  await expect(row(page, "Thịt ba rọi")).toContainText("Mua rồi");
  await row(page, "Rau muống").click();
  await expect(bubble(page)).toHaveText("Đủ hết rồi đó.");
  await press(page, "Mua xong rồi");

  await page.locator("#order .pick").filter({ hasText: "Rau muống" }).click();
  await expect(bubble(page)).toHaveText("Rồi ngồi ngó nhau, chờ cơm.");
  await page.locator("#order .pick").filter({ hasText: "Cơm" }).click();
  await expect(page.locator(".times b")).toHaveText(["17:25", "17:30", "17:45", "18:10", "18:25", "18:30"]);
  await press(page, "Mấy giờ ăn?: thêm");
  await expect(page.locator(".times b").last()).toHaveText("19:00");
  await press(page, "Vô bếp");

  await expect(says(page)).toContainText("2 cốc gạo cho 4 người.");
  await press(page, "Tới thịt kho tiêu");
  await expect(says(page)).toContainText("Còn hồng thì nấu thêm.");
  await press(page, "Tới rau muống luộc");
  await press(page, "Xong hai món");
  await row(page, "khóa van bình").click();
  await expect(row(page, "khóa van bình")).toHaveAttribute("aria-pressed", "true");
  await press(page, "Đọc bằng tiếng Anh");
  await expect(says(page).locator("[lang=en]")).toHaveText(["Pepper pork and rice.", "Cook the pork until it starts to brown.", "Add fish sauce, sugar, pepper and water.", "Simmer until the sauce is thick.", "Turn off the stove."]);
});

test("even the cheapest is too much: it says so, and what is at home helps", async ({ page }) => {
  await page.goto(PAGE + "#lo=thit-kho.canh-cai&nguoi=6&tien=30&nha=&an=1110&buoc=tien");
  await press(page, "Coi đáp số");
  await expect(says(page)).toContainText("Món rẻ nhất cũng hết");
  await expect(page.locator("#actions button")).toHaveCount(0);
  for (const name of ["Thịt ba rọi", "Thịt bằm"]) await row(page, name).click();
  await expect(says(page)).toContainText("Hết 30.000đ. Vừa đủ.");
});

test("the dinner is still there after a reload, at the same step", async ({ page }) => {
  await page.goto(PAGE);
  await expect(page).toHaveURL(new RegExp(PAGE + "$")); // nothing in the address before a tap
  await dish(page, "Đậu hũ sốt cà");
  await press(page, "Mấy người ăn?: thêm");
  await step(page, "Đứng bếp");
  await page.reload();
  await expect(page.locator("[name=step][value=nau]")).toBeChecked();
  await expect(says(page)).toContainText("2 cốc rưỡi gạo cho 5 người.");
  await expect(page.locator("#tray")).toContainText("Đậu hũ sốt cà");
});

test("the keyboard keeps its place on plus, minus and the lists", async ({ page }) => {
  await page.goto(PAGE);
  const more = page.getByRole("button", { name: "Mấy người ăn?: thêm" });
  await more.focus();
  for (let i = 0; i < 4; i++) await page.keyboard.press("Enter");
  await expect(more).toBeFocused();
  await expect(more).toHaveAttribute("aria-disabled", "true");
  await expect(page.locator(".stepper b")).toHaveText("6");
  await step(page, "Đủ tiền không");
  await row(page, "Gạo").focus();
  await page.keyboard.press("Enter");
  await expect(row(page, "Gạo")).toBeFocused();
  await expect(row(page, "Gạo")).toContainText("10.000đ");
  await step(page, "Món nào trước");
  await page.locator("#order .pick").last().focus();
  await page.keyboard.press("Enter");
  expect(await page.evaluate(() => document.activeElement !== document.body)).toBe(true);
});

test("each English line has its own sound, only after a tap", async ({ page }) => {
  const sounds = [];
  page.on("request", request => /\.m4a/.test(request.url()) && sounds.push(new URL(request.url()).pathname));
  await page.goto(PAGE);
  await step(page, "Tiếng Anh");
  expect(sounds).toEqual([]);
  await press(page, "Nghe: Turn off the stove.");
  await expect.poll(() => sounds[0]).toBe(PAGE + "tieng/tat-bep.m4a");
});

test("a button stays put under a pointer on its bottom edge", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(PAGE);
  const go = page.locator("#actions .go").first();
  await go.evaluate(node => node.scrollIntoView({ block: "center" }));
  const box = await go.boundingBox();
  const tops = new Set();
  // the pointer has to keep moving: under a still one the browser may not look again
  for (let i = 0; i < 24; i++) {
    await page.mouse.move(box.x + box.width / 2 + i % 2, box.y + box.height - 1);
    tops.add(await go.evaluate(node => new Promise(done => requestAnimationFrame(() => done(node.getBoundingClientRect().top)))));
  }
  expect(tops.size).toBe(1);
});

for (const width of [320, 360, 768, 1440]) {
  test(`every dish fits at ${width}, for two and for six`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const [main, green, people] of [["trung-chien", "canh-trung", 6], ["dau-hu-sot-ca", "canh-cai", 5], ["thit-kho", "rau-luoc", 2]]) for (const at of ["tien", "mua", "gio", "nau", "anh"]) {
      await page.goto("about:blank");
      await page.goto(`${PAGE}#lo=${main}.${green}&nguoi=${people}&tien=30&nha=&an=1110&buoc=${at}`);
      await page.evaluate(() => document.fonts.ready);
      for (let tap = 0; tap < (at === "nau" ? 4 : 2); tap++) {
        expect(await page.evaluate(() => ({
          wide: document.documentElement.scrollWidth - innerWidth,
          cut: [...document.querySelectorAll("#play button,#play span,#play b,#play li,#play p")].filter(node => node.getClientRects().length && !node.closest("svg") && node.scrollWidth > node.clientWidth + 1 && getComputedStyle(node).display !== "inline").map(node => node.textContent),
          small: [...document.querySelectorAll("#play button,#line a")].filter(node => node.getClientRects().length && (node.getBoundingClientRect().height < 43.5 || node.getBoundingClientRect().width < 43.5)).map(node => node.textContent)
        })), `${main} ${at} ${tap}`).toEqual({ wide: 0, cut: [], small: [] });
        const next = page.locator("#actions .go").first();
        if (!await next.count()) break;
        await next.click();
      }
    }
  });
}
