// The playable page of Co-Intelligence: node_modules/.bin/playwright test -c playwright.doc-sach.config.mjs doc-sach-co-intelligence
import { test as base, expect } from "@playwright/test";
import { JOBS, matches } from "../choi/doc-sach/co-intelligence/jobs.js";

const BOOK = "/choi/doc-sach/co-intelligence/";
const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await use(context);
  }
});
async function press(page, target) {
  await expect(page.locator("section:not([hidden]) button[aria-disabled=true]")).toHaveCount(0);
  await page.locator(target).click();
}
async function expectFits(page, width, where) {
  const report = await page.evaluate(limit => {
    const shown = [...document.querySelectorAll("a,button,summary,p,h1,h2,h3,li,.board,.job")].filter(node => node.offsetParent);
    const name = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 24);
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => node.getBoundingClientRect().right > limit || node.getBoundingClientRect().left < 0).map(name),
      small: shown.filter(node => node.matches("button,summary,.actions a,.top a")).filter(node => { const box = node.getBoundingClientRect(); return box.width < 43.9 || box.height < 43.9; }).map(name)
    };
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], small: [] });
}

for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1280, 720], [1440, 900]]) {
  test.describe(width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
    test("drag the line, watch the wall, count the misses", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
      await page.goto(BOOK);
      await expectFits(page, width, "cover");
      await expect(page.locator("#begin")).toBeInViewport({ ratio: .99 });
      await press(page, "#begin");
      const board = await page.locator("#board").boundingBox();
      await page.mouse.move(board.x + 60, board.y + board.height * .7);
      await page.mouse.down();
      await page.mouse.move(board.x + 80, board.y - 40, { steps: 5 });
      await expect(page.locator("#line")).toHaveAttribute("aria-valuenow", "5");
      await expect(page.locator("#split")).toContainText("Máy chịu thua: không việc nào.");
      await page.mouse.move(board.x + 80, board.y + board.height * .45, { steps: 5 });
      await page.mouse.up();
      await expect(page.locator("#line")).toHaveAttribute("aria-valuenow", "3");
      await expect(page.locator("#split")).toContainText("Máy chịu thua: làm thơ, dịch thực đơn.");
      await expectFits(page, width, "line");
      for (const [at, job] of JOBS.entries()) {
        await expect(page.locator("#go")).toBeInViewport({ ratio: .99 });
        await press(page, "#go");
        await expect(page.locator("#title")).toHaveText(job.ask);
        await expect(page.locator("#says")).toContainText("Chắc chắn đúng!");
        await expect(page.locator("#check")).toContainText(job.check);
        await expect(page.locator("#jobs .job.can, #jobs .job.cannot")).toHaveCount(at + 1);
        await expectFits(page, width, job.id);
        await expect(page.locator("#go"), job.id).toBeInViewport({ ratio: .99 });
      }
      await page.mouse.click(board.x + 60, board.y + 20); // too late to move the line
      await expect(page.locator("#line")).toHaveAttribute("aria-valuenow", "3");
      await press(page, "#go");
      await expect(page.locator("#result")).toContainText(`khớp ${matches(3)} trên 5 việc`);
      // jagged, not a staircase: a failed job stands lower than both of its neighbours
      const heights = await page.locator("#final .tower").evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect().height));
      expect(heights[2]).toBeLessThan(heights[1] / 2);
      expect(heights[2]).toBeLessThan(heights[3] / 2);
      await page.locator("summary").click();
      await expectFits(page, width, "end");
      await press(page, "#again");
      await expect(page.locator("#line")).toHaveAttribute("aria-valuenow", "2");
      await expect(page.locator("#jobs .can, #jobs .cannot")).toHaveCount(0);
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });
  });
}

test("keyboard only, with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(BOOK);
  await page.locator("#begin").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#title")).toBeFocused();
  const line = page.locator("#line");
  await line.focus();
  await page.keyboard.press("End");
  await page.keyboard.press("ArrowUp");
  await expect(line).toHaveAttribute("aria-valuenow", "5");
  await page.keyboard.press("Home");
  await page.keyboard.press("ArrowUp");
  await expect(line).toHaveAttribute("aria-valuetext", "Máy làm nổi: đếm tắc");
  for (let turn = 0; turn < 6; turn++) {
    await page.locator("#go").focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(turn < 5 ? "#title" : "#end-title")).toBeFocused();
  }
  await expect(page.locator("#result")).toContainText("khớp 1 trên 5");
});

test("a double tap shows one job, and no straight line is ever right", async ({ page }) => {
  for (let level = 0; level <= JOBS.length; level++) expect(matches(level)).toBeLessThan(JOBS.length);
  await page.goto(BOOK);
  await press(page, "#begin");
  await expect(page.locator("#guess button[aria-disabled=true]")).toHaveCount(0);
  await page.locator("#go").dblclick();
  await page.waitForTimeout(400);
  await expect(page.locator("#count")).toHaveText("Việc 1/5");
});

test("the game's end screen opens this book", async ({ page }) => {
  await page.goto("/choi/nho-may/");
  await press(page, "#begin");
  for (let turn = 0; turn < 3; turn++) { await press(page, "#make"); await press(page, "#next"); }
  await press(page, "#light");
  for (let turn = 0; turn < 3; turn++) {
    await expect(page.locator("#play button[aria-disabled=true]")).toHaveCount(0);
    await page.locator("[data-item=da]").click();
    await press(page, "#water");
    await press(page, "#next");
  }
  await press(page, "#try");
  await expect(page).toHaveURL(new RegExp(BOOK + "$"));
  await expect(page.locator("h1")).toHaveText("Co-Intelligence");
});
