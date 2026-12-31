// Tapping a glass on /menu/: node_modules/.bin/playwright test -c playwright.menu.config.mjs   (pictures: SHOTS=some/folder)
import { test, expect } from "@playwright/test";

const box = (page) => page.getByRole("dialog");
const glass = (page, name) => page.getByRole("button", { name, exact: true });

for (const [width, height] of [[320, 568], [390, 844], [844, 390], [768, 1024], [1440, 900]]) {
  test(`every glass opens and fits ${width}×${height}`, async ({ page }, info) => {
    await page.setViewportSize({ width, height });
    await page.goto("/menu/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await glass(page, "Trà thạch đào macchiato").click();
    await expect(box(page).locator("p")).toHaveText("Trà đào có thạch, bên trên là lớp kem béo trộn trà đào. Không có cà phê.");
    await page.waitForTimeout(1700);
    if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/tap-${info.project.name}-${width}.png` });
    for (let n = 0; n < 26; n++) {
      const seen = await box(page).evaluate((d) => { const r = d.getBoundingClientRect(); return { inside: r.left >= 0 && r.top >= 0 && r.right <= innerWidth && r.bottom <= innerHeight, scrolls: d.scrollHeight > d.clientHeight + 1 || d.scrollWidth > d.clientWidth + 1, small: [...d.querySelectorAll("button")].some((b) => b.offsetWidth < 44 || b.offsetHeight < 44), name: d.querySelector("h2").textContent }; });
      expect(seen, seen.name).toMatchObject({ inside: true, scrolls: false, small: false });
      await box(page).getByRole("button", { name: "Sau" }).click();
    }
    await expect(box(page).locator("h2")).toHaveText("Trà thạch đào macchiato"); // all the way round
  });
}

test("closes with the cross, with Escape and beside the card, and gives the focus back", async ({ page }) => {
  const errors = []; page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/menu/");
  await glass(page, "Bạc xỉu").click(); await box(page).getByRole("button", { name: "Đóng" }).click();
  await expect(box(page)).toBeHidden(); await expect(glass(page, "Bạc xỉu")).toBeFocused();
  await page.keyboard.press("Enter"); await expect(box(page)).toBeVisible();
  await page.keyboard.press("ArrowRight"); await expect(box(page).locator("h2")).toHaveText("Cold Brew cam");
  await page.keyboard.press("Escape"); await expect(box(page)).toBeHidden(); await expect(glass(page, "Cold Brew cam")).toBeFocused();
  await glass(page, "Bạc xỉu").click(); await box(page).locator("h2").click(); await expect(box(page)).toBeVisible();
  await page.mouse.click(5, 5); await expect(box(page)).toBeHidden();
  expect(errors).toEqual([]);
});

test("with less motion the glass is full at once", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/menu/"); await glass(page, "Matcha latte").click();
  expect(await box(page).locator(".nuoc").evaluate((n) => getComputedStyle(n).animationName)).toBe("none");
});

test.describe("without scripts", () => {
  test.use({ javaScriptEnabled: false });
  test("every line stands under its glass", async ({ page }) => {
    await page.goto("/menu/");
    await expect(page.locator(".cau").first()).toBeVisible();
    await expect(page.locator(".moi")).toBeHidden();
  });
});
