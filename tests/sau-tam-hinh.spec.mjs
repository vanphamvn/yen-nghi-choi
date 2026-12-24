// Phía sau tấm hình in a real browser: node_modules/.bin/playwright test -c playwright.sau-tam-hinh.config.mjs
import { test as base, expect } from "@playwright/test";

const GAME = "/choi/sau-tam-hinh/";
const CLEAN = [[96, 30], [108, 30], [96, 6]];
const HIDDEN = [[200, 30], [4, 90], [196, 50]];
// The brand fonts come from Google. The tests answer for that host, so they run without internet.
const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await use(context);
  }
});

async function press(page, target) {
  await expect(page.locator("section:not([hidden]) button[aria-disabled=true]")).toHaveCount(0);
  await target.click();
}

async function expectFits(page, width, where) {
  const report = await page.evaluate(limit => {
    const shown = [...document.querySelectorAll("a,button,summary,p,h1,h2,li,.scene,.snaps span")].filter(node => node.offsetParent);
    const name = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 24);
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => node.getBoundingClientRect().right > limit || node.getBoundingClientRect().left < 0).map(name),
      small: shown.filter(node => node.matches("a,button,summary")).filter(node => { const box = node.getBoundingClientRect(); return box.width < 43.9 || box.height < 43.9; }).map(name)
    };
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], small: [] });
}

// Move the frame's top left corner to a spot in the drawing, by dragging it or by tapping.
async function move(page, area, [x, y], way = "drag") {
  const scene = await page.locator(area).boundingBox();
  const frame = await page.locator(area + " .frame").boundingBox();
  const to = [scene.x + 6 + (x + 60) / 320 * (scene.width - 12), scene.y + 6 + (y + 60) / 210 * (scene.height - 12)];
  if (way === "tap") return page.mouse.click(...to);
  await page.mouse.move(frame.x + frame.width / 2, frame.y + frame.height / 2);
  await page.mouse.down();
  await page.mouse.move(...to, { steps: 5 });
  await page.mouse.up();
}

for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1280, 720], [1440, 900]]) {
  test.describe(width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });

    for (const neat of [true, false]) test(neat ? "clean photos make the neighbours jealous" : "messy photos are fine too", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
      await page.goto(GAME);
      await expectFits(page, width, "start");
      await press(page, page.locator("#begin"));
      for (const [at, spot] of CLEAN.entries()) {
        await expect(page.locator("#count")).toHaveText(`Tấm ${at + 1}/3`);
        if (neat) await move(page, "#scene", spot);
        await expect(page.locator("#inframe")).toHaveText(neat ? [/chậu cây, đèn bàn\.$/, /: cái bánh\.$/, /: mặt trời lặn\.$/][at] : [/đống đồ/, /bột đổ/, /con vịt/][at]);
        await expectFits(page, width, "photo " + at);
        await expect(page.locator("#snap")).toBeInViewport({ ratio: 1 });
        await press(page, page.locator("#snap"));
        await expect(page.locator("#mine > svg")).toBeVisible();
        await page.waitForTimeout(380);
        await expectFits(page, width, "posted " + at);
        await expect(page.locator("#next"), "posted " + at).toBeInViewport({ ratio: 1 });
        await press(page, page.locator("#next"));
      }
      for (const [at, spot] of HIDDEN.entries()) {
        await expect(page.locator("#seen-count")).toHaveText(`Hình hàng xóm ${at + 1}/3`);
        await expect(page.locator("#on")).toBeHidden();
        await expect(page.locator("#dark-view > svg")).toHaveCount(0); // the rest of the scene is not on the page yet
        if (neat) await move(page, "#dark", spot, at ? "tap" : "drag");
        else await press(page, page.locator("#all"));
        await expect(page.locator("#dark")).toHaveClass(/open/);
        await expect(page.locator("#dark-view > svg")).toHaveCount(1);
        await expect(page.locator("#truth")).toContainText(["hoạt hình", "hai mươi ba", "chìa khóa"][at]);
        await expectFits(page, width, "found " + at);
        await expect(page.locator("#on")).toBeInViewport({ ratio: 1 });
        await press(page, page.locator("#on"));
      }
      await expect(page.locator("#score")).toHaveText(`Bạn để ngoài khung ${neat ? 11 : 8} thứ`);
      await expect(page.locator("#line")).toContainText(neat ? "Sao ai cũng hơn mình?" : "cười quá trời");
      await expect(page.locator("#album span > svg")).toHaveCount(3);
      await page.locator("summary").click();
      await expect(page.locator("#list li")).toHaveCount(neat ? 11 : 8);
      await expectFits(page, width, "end");
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });
  });
}

test("the frame never leaves the picture, and a photo can be taken again", async ({ page }) => {
  await page.goto(GAME);
  await press(page, page.locator("#begin"));
  await move(page, "#scene", [900, -700]);
  const scene = await page.locator("#scene").boundingBox();
  const frame = await page.locator("#frame").boundingBox();
  expect(frame.x + frame.width).toBeLessThanOrEqual(scene.x + scene.width);
  expect(frame.y).toBeGreaterThanOrEqual(scene.y);
  await press(page, page.locator("#snap"));
  await press(page, page.locator("#redo"));
  await expect(page.locator("#count")).toHaveText("Tấm 1/3");
});

test("a double tap takes one photo only", async ({ page }) => {
  await page.goto(GAME);
  await press(page, page.locator("#begin"));
  await expect(page.locator("#shoot button[aria-disabled=true]")).toHaveCount(0);
  const box = await page.locator("#snap").boundingBox();
  await page.mouse.dblclick(box.x + 20, box.y + 20);
  await page.waitForTimeout(400);
  await expect(page.locator("#posted")).toBeVisible();
});

test("keyboard only, with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const go = async (id, times, key) => { await page.locator(id).focus(); for (let step = 0; step < times; step++) await page.keyboard.press(key); };
  await page.goto(GAME);
  await go("#begin", 1, "Enter");
  await expect(page.locator("#ask")).toBeFocused();
  await go("#frame", 12, "ArrowLeft");
  await go("#frame", 7, "ArrowUp");
  await expect(page.locator("#inframe")).toHaveText("Trong khung: chậu cây, đèn bàn.");
  for (let turn = 0; turn < 3; turn++) {
    await go("#snap", 1, "Enter");
    await expect(page.locator("#posted-title")).toBeFocused();
    await go("#next", 1, "Enter");
  }
  await expect(page.locator("#post")).toBeFocused();
  await go("#torch", 22, "ArrowRight");
  await expect(page.locator("#on")).toBeFocused();
  await page.keyboard.press("Enter");
  for (let turn = 0; turn < 2; turn++) {
    await go("#all", 1, "Enter");
    await expect(page.locator("#on")).toBeFocused();
    await page.keyboard.press("Enter");
  }
  await expect(page.locator("#score")).toBeFocused();
});

test.describe("scripts off", () => {
  test.use({ javaScriptEnabled: false });
  test("the visitor is told why nothing starts", async ({ page }) => {
    await page.goto(GAME);
    await expect(page.locator("noscript p")).toBeVisible();
    await expect(page.locator("#begin")).toBeDisabled();
  });
});
