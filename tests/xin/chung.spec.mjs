// What every page of "Xin sao cho được?" must do in a real browser. The steps inside a tool are tested by that tool.
import { test, expect, fits, SIZES } from "./do.mjs";
import { TOOLS } from "../../choi/xin/chung.js";

for (const path of ["", ...TOOLS.map(tool => tool.id + "/")]) {
  const url = "/choi/xin/" + path;
  for (const [width, height] of SIZES) test(`${url} fits at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    await fits(page);
  });
  test(`${url} takes the request and the person along`, async ({ page }) => {
    await page.goto(url + "?xin=go-cua&ai=ba");
    if (path && await page.locator('[name=xin][value="go-cua"]').count()) {
      await expect(page.locator('[name=xin][value="go-cua"]')).toBeChecked();
      await expect(page.locator('[name=ai][value="ba"]')).toBeChecked();
    }
    for (const link of await page.locator("a[data-tool]").all()) await expect(link).toHaveAttribute("href", /\/choi\/xin\/.*\?xin=[a-z-]+&ai=ba$/);
  });
  test(`${url} asks no other site for anything but the fonts, and stores nothing`, async ({ page, baseURL }) => {
    const asked = [];
    page.on("request", request => asked.push(request.url()));
    await page.goto(url, { waitUntil: "networkidle" });
    expect(asked.filter(address => !address.startsWith(baseURL) && !/^(https:\/\/fonts\.|data:|blob:)/.test(address))).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
  });
  if (path) test(`${url} says something useful without JavaScript`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    await context.route(/^https:\/\/fonts\./, route => route.abort());
    const page = await context.newPage();
    await page.goto(url);
    await expect(page.locator("noscript .slip")).toBeVisible();
    await context.close();
  });
}
test("arrow keys choose a request, and the address follows", async ({ page }) => {
  await page.goto("/choi/xin/soan-cau/");
  await page.locator('[name=xin][value="sinh-nhat"]').focus();
  await page.keyboard.press("ArrowRight");
  await expect(page).toHaveURL(/xin=ve-tre&ai=me/);
});
