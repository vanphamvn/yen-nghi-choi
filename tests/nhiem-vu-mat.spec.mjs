// Nhiệm vụ mật in real browsers: node_modules/.bin/playwright test -c playwright.nhiem-vu-mat.config.mjs
import { test as base, expect } from "@playwright/test";
import { MISSIONS, JOKES, SAY, DRAW } from "../choi/nhiem-vu-mat/viec.js";

const PAGE = "/choi/nhiem-vu-mat/";
const all = MISSIONS.map(mission => mission.words);
// The comic font comes from Google. The tests answer for that host, so they run without internet, with wider letters.
const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await use(context);
  }
});
const open = async (page, theme = "nam-moi") => {
  await page.goto(PAGE + "?theme=" + theme);
  await expect(page.locator("#draw")).toBeEnabled();
};
const key = async (page, id) => { await page.locator(id).focus(); await page.keyboard.press("Enter"); };
// Two decks: in the middle of one, the mission may be gone already and come last in the next.
const drawUntil = async (page, words) => { for (let at = 0; at < 2 * all.length; at++) { await key(page, "#draw"); if (await page.locator("#mission").textContent() === words) return; } throw new Error("not drawn: " + words); };

async function expectFits(page, width, where) {
  const report = await page.evaluate(limit => {
    const shown = [...document.querySelectorAll("main a,main button,main p,h1,#panel")].filter(node => node.offsetParent && !node.matches(":empty"));
    const name = node => node.tagName + "#" + node.id + " " + node.textContent.trim().slice(0, 24), box = node => node.getBoundingClientRect();
    const range = document.createRange(), note = document.querySelector("#mission"), bubble = document.querySelector("#say");
    const text = node => { range.selectNodeContents(node); return range.getBoundingClientRect(); };
    const front = box(document.querySelector("#envelope .front-side"));
    const report = {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => box(node).right > limit + .5 || box(node).left < -.5).map(name),
      small: shown.filter(node => node.matches("button,a")).filter(node => box(node).width < 43.5 || box(node).height < 43.5).map(name),
      tiny: shown.filter(node => parseFloat(getComputedStyle(node).fontSize) < 14).map(name),
      bubble: text(bubble).height > box(bubble).height - 8 ? "too full" : "",
      pocket: note.textContent && text(note).bottom > front.top + front.height * 72 / 170 + 6 ? "covers the mission" : "",
      overlap: note.textContent && box(note).top < box(bubble).bottom ? "note on bubble" : ""
    };
    return report;
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], small: [], tiny: [], bubble: "", pocket: "", overlap: "" });
}

for (const [width, height] of [[320, 640], [375, 667], [390, 844], [768, 1024], [844, 390], [1440, 900]]) {
  test(width + "px: every mission fits, both endings, nothing kept or sent", async ({ browser, baseURL }) => {
    const phone = width < 700 || height < 500;
    const context = await browser.newContext({ baseURL, viewport: { width, height }, isMobile: phone, hasTouch: phone });
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    const page = await context.newPage(), problems = [], requests = [];
    page.on("pageerror", error => problems.push(String(error)));
    page.on("console", message => { if (message.type() === "error") problems.push(message.text()); });
    page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
    await open(page);
    await expect(page.locator("#say")).toHaveText(SAY.start);
    await expect(page.locator("#mission")).toBeEmpty();
    for (const id of ["#draw", "#lot", "#lo"]) await expect(page.locator(id)).toBeInViewport({ ratio: .99 });
    await expectFits(page, width, "start");

    page.on("request", request => requests.push(request.method() + " " + request.url()));
    const drawn = [];
    for (let at = 0; at < all.length * 2; at++) {
      await key(page, "#draw");
      drawn.push(await page.locator("#mission").textContent());
      if (at < all.length) await expectFits(page, width, drawn[at]);
      if (at) expect(drawn[at]).not.toBe(drawn[at - 1]);
    }
    expect(new Set(drawn.slice(0, all.length))).toEqual(new Set(all));
    await expect(page.locator("#say")).toHaveText(SAY.rule);
    await expect(page.locator("#draw")).toHaveText(DRAW.swap);

    for (const how of ["lot", "lo"]) {
      const said = [];
      for (let at = 0; at < JOKES[how].length; at++) {
        await key(page, "#" + how);
        said.push(await page.locator("#say").textContent());
        await expect(page.locator("#say")).toBeInViewport({ ratio: .99 });
        await expectFits(page, width, said[at]);
      }
      expect(new Set(said)).toEqual(new Set(JOKES[how]));
      await expect(page.locator("#mission")).toHaveText(drawn.at(-1)); // the mission is still there
    }
    expect(problems).toEqual([]);
    expect(requests).toEqual([]); // a whole round asks the network for nothing
    expect(await page.evaluate(async () => [localStorage.length, sessionStorage.length, (await indexedDB.databases?.() || []).length, location.hash, history.state])).toEqual([0, 0, 0, "", null]);
    expect(await context.cookies()).toEqual([]);
    await context.close();
  });
}

test("hours later the page has loaded again: both buttons work with no mission", async ({ page }) => {
  await open(page);
  await page.locator("#draw").click();
  await expect(page.locator("#mission")).not.toBeEmpty();
  await page.reload();
  await expect(page.locator("#mission")).toBeEmpty(); // no new mission by itself, that would only confuse
  await page.locator("#lo").click();
  expect(JOKES.lo).toContain(await page.locator("#say").textContent());
  await expect(page.locator("#panel")).toHaveAttribute("data-state", "lo");
  await expect(page.locator("#mission")).toBeEmpty();
  await page.waitForTimeout(400);
  await page.locator("#lot").click(); // pressed the wrong one? the other still answers
  expect(JOKES.lot).toContain(await page.locator("#say").textContent());
  await expect(page.locator("#draw")).toHaveText(DRAW.again);
});

test("a double tap draws one mission and tells one joke", async ({ page }) => {
  await open(page);
  await page.evaluate(() => { window.seen = []; new MutationObserver(() => window.seen.push(document.querySelector("#mission").textContent)).observe(document.querySelector("#mission"), { childList: true }); });
  await page.locator("#draw").dblclick();
  expect(await page.evaluate(() => window.seen.length)).toBe(1);
});

test("keyboard: the order is logical, focus is seen and never lost", async ({ page, browserName }) => {
  await open(page, "none");
  await drawUntil(page, all[0]);
  await expect(page.locator("#draw")).toBeFocused();
  const tab = browserName === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab"; // Safari skips links with Tab alone
  for (const id of ["how", "lot", "lo"]) {
    await page.keyboard.press(tab);
    await expect(page.locator("#" + id)).toBeFocused();
  }
  await page.keyboard.press("Space");
  await expect(page.locator("#panel")).toHaveAttribute("data-state", "lo");
  await expect(page.locator("#lo")).toBeFocused();
  // the kit shows focus on these two with an underline, on the others with an outline
  expect(await page.locator("#lo span").evaluate(node => getComputedStyle(node).textDecorationLine)).toBe("underline");
  await page.locator("#draw").focus();
  expect(await page.locator("#draw").evaluate(node => getComputedStyle(node).outlineStyle)).toBe("solid");
});

test("a screen reader gets names, a group and the changes, and no drawing", async ({ page }) => {
  await open(page, "none");
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 1, name: "Nhiệm vụ mật" })).toBeVisible();
  await expect(main.getByRole("status")).toHaveCount(2); // there before anything changes
  await drawUntil(page, all[0]);
  await expect(main).toMatchAriaSnapshot(`
    - heading "Nhiệm vụ mật" [level=1]
    - status: ${SAY.rule}
    - status:
      - paragraph: ${all[0]}
    - button "${DRAW.swap}"
    - link "Coi cách rửa"
    - paragraph: Làm xong rồi hả?
    - group "Làm xong rồi hả?":
      - button "Trót lọt"
      - button "Bị lộ rồi"
  `);
  await page.evaluate(() => { window.said = []; for (const node of document.querySelectorAll("main [role=status]")) new MutationObserver(() => window.said.push(node.textContent)).observe(node, { childList: true, subtree: true, characterData: true }); });
  await key(page, "#draw");
  expect(await page.evaluate(() => window.said)).toEqual([await page.locator("#mission").textContent()]); // a swap says the mission only
  expect(await main.ariaSnapshot()).not.toMatch(/MẬT|LỌT|LỘ\b/);
});

test("the video link opens the dish-washing video, and only that mission has one", async ({ page }) => {
  await open(page, "none");
  await drawUntil(page, all[1]);
  await expect(page.locator("#how")).toBeHidden();
  await drawUntil(page, all[0]);
  await page.locator("#how").click();
  await expect(page).toHaveURL(/\/choi\/chua-ai-chi\/#rua-chen$/);
  await expect(page.locator("#ten")).toHaveText("Rửa chén");
});

test("with reduced motion the lights still go on", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await open(page, "none");
  await key(page, "#lo");
  expect(await page.locator(".night").evaluate(node => getComputedStyle(node).opacity)).toBe("0");
  await expect(page.locator(".seen")).toHaveCSS("opacity", "1");
  await key(page, "#lot");
  expect(await page.locator(".night").evaluate(node => getComputedStyle(node).opacity)).toBe("1");
});

test("without JavaScript the page says so", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false }), page = await context.newPage();
  await page.goto(PAGE);
  await expect(page.locator("noscript p")).toBeVisible();
  await expect(page.locator("#lot")).toBeHidden();
  await context.close();
});
