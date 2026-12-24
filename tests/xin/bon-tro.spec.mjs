// The four tools as one set: what somebody picked in one is still picked in the next.
import { test, expect, settle } from "./do.mjs";

const press = async (page, name) => { await settle(page); await page.locator("main > section:not([hidden])").getByRole("button", { name, exact: true }).click(); };
const goOn = async (page, name) => { await settle(page); await page.locator("main").getByRole("link", { name }).click(); };
const still = async (page, tool) => {
  await expect(page).toHaveURL(new RegExp(`/choi/xin/${tool}/\\?xin=nuoi-meo&ai=ba$`));
  await expect(page.locator('[name=ai][value="ba"]')).toBeChecked();
  if (await page.locator("[name=xin]").count()) await expect(page.locator('[name=xin][value="nuoi-meo"]')).toBeChecked();
};

test("a cat, asked of ba, through all four tools and back", async ({ page }) => {
  await page.goto("/choi/xin/");
  await goOn(page, /Soạn câu xin/);
  await page.locator('[name=xin][value="nuoi-meo"]').check({ force: true });
  await page.locator('[name=ai][value="ba"]').check({ force: true });
  await press(page, "Soạn thử");
  while (await page.locator("#ask").isVisible()) { await settle(page); await page.locator("#options .option").first().click(); await settle(page); }
  await expect(page.locator("#end h2")).toHaveText("Nói vầy nè");

  await goOn(page, "Nói thử");
  await still(page, "noi-thu");
  for (const name of ["Chơi hai người", "Cầm máy rồi", "Nói rồi, nghe tiếp", "Nghe đủ rồi", "Chưa được"]) await press(page, name);

  await goOn(page, /Nghe chữ/);
  await still(page, "nghe-khong");
  await press(page, "“Để coi.”");
  await press(page, "Khỏi đoán, lật luôn");
  await press(page, "Rồi sao nữa?");

  await goOn(page, "Giữ kèo");
  await still(page, "giu-keo");
  await press(page, "Ghi kèo");
  await settle(page); await page.locator("#child-list input").first().check({ force: true }); await press(page, "Xong");
  await settle(page); await page.locator("#adult-list input").first().check({ force: true }); await press(page, "Xong");
  await settle(page); await page.locator("#trial-list input").first().check({ force: true }); await press(page, "Xong");
  await expect(page.locator("#lines")).toContainText("mèo");

  await page.locator("header a.back").click();
  await expect(page).toHaveURL(/\/choi\/xin\/\?xin=nuoi-meo&ai=ba$/);
});
test("a chosen paper stays readable under the mouse in every tool", async ({ page }) => {
  for (const tool of ["noi-thu", "soan-cau", "nghe-khong", "giu-keo"]) {
    await page.goto(`/choi/xin/${tool}/`);
    await page.evaluate(() => {
      const paper = Object.assign(document.createElement("button"), { className: "option", textContent: "Thử" });
      paper.setAttribute("aria-pressed", "true"); document.querySelector("#start .table").prepend(paper);
    });
    const paper = page.locator("#start .option").first();
    await paper.hover();
    expect(await paper.evaluate(node => [getComputedStyle(node).color, getComputedStyle(node).backgroundColor]), tool).toEqual(["rgb(251, 245, 232)", "rgb(106, 32, 40)"]);
  }
});
