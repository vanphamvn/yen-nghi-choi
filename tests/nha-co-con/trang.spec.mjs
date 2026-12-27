// Nhà có con in real browsers; runs with the other family pages: playwright.nha-co-con.config.mjs
import { test as base, expect } from "@playwright/test";

const test = base.extend({ context: async ({ context }, use) => { await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" })); await use(context); } });

test("to the tool and back", async ({ page }) => {
  await page.goto("/nha-co-con/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nhà có con");
  await page.getByRole("link", { name: /Để con đọc cho nghe/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Để con đọc cho nghe");
  await page.getByRole("link", { name: "Nhà có con" }).click();
  await expect(page).toHaveURL(/\/nha-co-con\/$/);
});

for (const [width, height] of [[320, 640], [360, 740], [390, 844], [768, 1024], [1440, 900]]) {
  test(`fits at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/nha-co-con/");
    const report = await page.evaluate(limit => {
      const box = node => node.getBoundingClientRect(), all = [...document.querySelectorAll("main .card,.note a,.words *,h2,.fine")];
      return {
        page: document.documentElement.scrollWidth,
        outside: all.filter(node => box(node).right > limit + 4 || box(node).left < -4).map(node => node.textContent.trim()),
        small: all.filter(node => node.matches("a") && box(node).height < 43.5).map(node => node.textContent.trim()),
        tiny: all.filter(node => parseFloat(getComputedStyle(node).fontSize) < 14).map(node => node.textContent.trim())
      };
    }, width);
    expect(report).toEqual({ page: width, outside: [], small: [], tiny: [] });
  });
}
