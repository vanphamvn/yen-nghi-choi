// Nói thử in a real browser: one round for two, a role swap and one round alone, measured in every step.
import { test, expect, fits as measure, settle, SIZES } from "./do.mjs";
import { REQUESTS, say, PEOPLE } from "../../choi/xin/chung.js";
import { TALKS } from "../../choi/xin/noi-thu/rules.js";

const press = async (page, name) => { await page.getByRole("button", { name, exact: true }).click(); await settle(page); };
const url = "/choi/xin/noi-thu/";
// Measure when the letters of this screen are in (a font loads when its letters first appear) and the turning table stands still.
const fits = async (page, where) => {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(document.getAnimations().filter(motion => motion.effect.getComputedTiming().iterations !== Infinity).map(motion => motion.finished.catch(() => {})));
  });
  await measure(page, where);
};

for (const [width, height] of SIZES) {
  test(`two people, a swap and another request at ${width}`, async ({ page }) => {
    const step = where => fits(page, where);
    await page.setViewportSize({ width, height });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await step("start");
    await press(page, "Chơi hai người");
    await expect(page.locator("#pass h2")).toHaveText("Đưa máy cho người làm mẹ.");
    await expect(page.locator("#pass h2")).toBeFocused();
    expect(await page.locator("#worry").textContent()).toBe(""); // nothing to peek at yet
    await step("pass");
    await press(page, "Cầm máy rồi");
    const first = await page.locator("#worry").textContent();
    expect(TALKS["sinh-nhat"].worries.map(worry => say(worry.worry, PEOPLE[0]))).toContain(first);
    await step("secret");
    await press(page, "Nói rồi, nghe tiếp");
    await step("listen");
    const tap = page.getByRole("button", { name: "Có hỏi mẹ lo gì" }), wrong = page.getByRole("button", { name: "Năn nỉ quá 3 lần" });
    await tap.click();
    // the mouse is still on it: the words must stay readable
    expect(await tap.evaluate(node => [getComputedStyle(node).color, getComputedStyle(node).backgroundColor])).toEqual(["rgb(255, 210, 26)", "rgb(26, 14, 44)"]);
    await wrong.click();
    await expect(wrong).toHaveAttribute("aria-pressed", "true");
    await wrong.click();
    await expect(wrong).toHaveAttribute("aria-pressed", "false");
    await page.getByText("Coi lại bí mật").click();
    await expect(page.locator("#again-text")).toContainText(first);
    await step("listen, all open");
    await press(page, "Nghe đủ rồi");
    await step("decide");
    await press(page, "Khoan, nghe thêm");
    await expect(tap).toHaveAttribute("aria-pressed", "true"); // going back keeps the taps
    await press(page, "Nghe đủ rồi");
    await press(page, "Chưa được");
    await expect(page.locator("#end-worry")).toHaveText(first);
    await expect(page.locator("#line")).toHaveText(say(TALKS["sinh-nhat"].worries.find(worry => say(worry.worry, PEOPLE[0]) === first).asked, PEOPLE[0]));
    await expect(page.locator("#tonight")).toContainText("Tối nay nói thử");
    await step("end");

    await press(page, "Đổi vai");
    await expect(page.locator("#pass h2")).toHaveText("Đổi vai. Người vừa xin giờ làm mẹ.");
    await step("swap");
    await press(page, "Cầm máy rồi");
    await expect(page.locator("#worry")).not.toHaveText(first);
    await step("second secret");
    await press(page, "Nói rồi, nghe tiếp");
    await expect(page.locator("#taps [aria-pressed=true]")).toHaveCount(0);
    await press(page, "Nghe đủ rồi");
    await press(page, "Thử một lần");
    await step("second end");
    await press(page, "Chuyện khác");
    await expect(page.locator("#start")).toBeVisible();
    await expect(page.locator("#hub")).toBeVisible();
  });

  test(`alone at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(url + "?xin=go-cua&ai=ba-ngoai");
    await page.evaluate(() => document.fonts.ready);
    await press(page, "Tập một mình");
    await expect(page.locator("#practice")).toBeVisible();
    for (const [at, pick] of [0, 1, 2].entries()) {
      await expect(page.locator("#turn")).toHaveText(`Câu ${at + 1}/3. Bạn nói gì?`);
      await expect(page.locator("#theirs")).toBeFocused();
      await expect(page.locator("#replies button")).toHaveCount(3);
      await fits(page, "turn " + (at + 1));
      await page.locator("#replies button").nth(pick).click();
      await settle(page);
      await expect(page.locator("#practice")).toBeHidden(); // said once
    }
    await fits(page, "last answer");
    await press(page, "Vậy bà tính sao?");
    await expect(page.locator("#decision")).toHaveText(/^“(Được|Thử một lần|Chưa được)\.”$/);
    await fits(page, "end");
    await press(page, "Nói lại lần nữa");
    await expect(page.locator("#turn")).toHaveText("Câu 1/3. Bạn nói gì?");
    await expect(page.locator("#practice")).toBeHidden(); // not again
  });
}

test("the worry is nowhere on the page before the phone has changed hands, also after a swap", async ({ page }) => {
  await page.goto(url);
  const worries = TALKS["sinh-nhat"].worries.map(worry => say(worry.worry, PEOPLE[0]));
  const onPage = () => page.evaluate(all => all.filter(words => document.documentElement.outerHTML.includes(words)), worries);
  await press(page, "Chơi hai người");
  expect(await onPage()).toEqual([]);
  await press(page, "Cầm máy rồi");
  const first = await page.locator("#worry").textContent();
  for (const name of ["Nói rồi, nghe tiếp", "Nghe đủ rồi", "Được", "Đổi vai"]) await press(page, name);
  expect(await onPage()).toEqual([first]); // the old one, which both have just read; never the new one
});

// the longest words of every request, for the narrowest phone
for (const request of REQUESTS) test(`every worry of ${request.id}, for two and alone, fits at 320`, async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.clock.install(); // moves the clock past the double-tap guard instead of waiting for it
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${url}?xin=${request.id}&ai=ba-ngoai`);
  const press = async (page, name) => { await page.getByRole("button", { name, exact: true }).click(); await page.clock.runFor(400); };
  await press(page, "Chơi hai người");
  const seen = new Set();
  for (let round = 0; round < 5; round++) {
    await press(page, "Cầm máy rồi");
    seen.add(await page.locator("#worry").textContent());
    await fits(page, "secret " + round);
    await press(page, "Nói rồi, nghe tiếp");
    if (!round) await fits(page, "listen");
    await press(page, "Nghe đủ rồi");
    await press(page, "Được");
    await fits(page, "end " + round);
    if (round < 4) await press(page, "Đổi vai");
  }
  expect(seen.size).toBe(5);

  // alone, all five worries again, with other replies each time
  await press(page, "Chuyện khác");
  await press(page, "Tập một mình");
  for (let round = 0; round < 5; round++) {
    for (let turn = 0; turn < 3; turn++) {
      await fits(page, `alone ${round}, turn ${turn}`);
      await page.locator("#replies button").nth((round + turn) % 3).click();
      await page.clock.runFor(400);
    }
    await fits(page, `alone ${round}, last answer`);
    await press(page, "Vậy bà tính sao?");
    await expect(page.locator("#decision")).toHaveText(/^“(Được|Thử một lần|Chưa được)\.”$/);
    await fits(page, `alone ${round}, end`);
    if (round < 4) await press(page, "Nói lại lần nữa");
  }
});

test("the whole round works with the keyboard, and leaving halfway forgets the secret's taps", async ({ page }) => {
  await page.goto(url + "?xin=nuoi-meo&ai=ba");
  await expect(page.locator("#lede")).toContainText("Một đứa làm ba");
  const enter = async name => { await page.getByRole("button", { name, exact: true }).focus(); await page.keyboard.press("Enter"); await settle(page); };
  await enter("Chơi hai người");
  await enter("Cầm máy rồi");
  await expect(page.locator("#secret h2")).toHaveText("Bạn là ba.");
  await enter("Nói rồi, nghe tiếp");
  await page.getByRole("button", { name: "Có hỏi ba lo gì" }).focus();
  await page.keyboard.press("Space");
  await expect(page.locator("#taps [aria-pressed=true]")).toHaveCount(1);
  await enter("Thoát");
  await expect(page.locator("h1")).toBeFocused();
  await enter("Tập một mình");
  await expect(page.locator("#mine")).toContainText("Ba ơi, con xin nuôi một con mèo.");
});
