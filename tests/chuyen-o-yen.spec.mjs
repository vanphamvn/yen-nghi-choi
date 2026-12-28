// Chuyện ở Yên in real browsers: node_modules/.bin/playwright test -c playwright.chuyen-o-yen.config.mjs
import { test as base, expect } from "@playwright/test";

const PAGE = "/choi/chuyen-o-yen/";
const test = base.extend({
  context: async ({ context }, use) => {
    if (process.env.CHUYEN_O_YEN_DAY) await context.clock.setFixedTime(new Date(process.env.CHUYEN_O_YEN_DAY)); // run everything as on another day
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await use(context);
  }
});
const film = page => page.locator("#film");
const time = page => film(page).evaluate(v => v.currentTime);
const plays = page => expect.poll(() => film(page).evaluate(v => !v.paused && v.currentTime > .3 && v.videoWidth === 720 && v.videoHeight === 1280), { timeout: 15_000 }).toBe(true);
const card = (page, id) => page.locator(`[data-video="${id}"]`);

for (const [width, height] of [[320, 640], [360, 800], [390, 844], [768, 1024], [844, 390], [1440, 900]]) {
  test(`${width}x${height}: list and player fit`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(PAGE);
    const measure = () => page.evaluate(() => {
      const shown = [...document.querySelectorAll("#player[open] :is(a,button,h2,summary,video), body:not(:has(#player[open])) :is(a,button,h1,b,p)")].filter(n => n.offsetParent);
      const box = n => n.getBoundingClientRect(), name = n => n.tagName + " " + n.textContent.slice(0, 30);
      return {
        wide: document.documentElement.scrollWidth - innerWidth,
        outside: shown.filter(n => box(n).left < -1 || box(n).right > innerWidth + 1).map(name),
        small: shown.filter(n => n.matches("a,button,summary") && (box(n).height < 43.5 || box(n).width < 43.5)).map(name),
        tiny: shown.filter(n => parseFloat(getComputedStyle(n).fontSize) < 14).map(name)
      };
    });
    expect(await measure()).toEqual({ wide: 0, outside: [], small: [], tiny: [] });
    await card(page, "sang-chieu").click();
    await plays(page);
    expect(await measure()).toEqual({ wide: 0, outside: [], small: [], tiny: [] });
    // the whole video, the close button and the next video are on screen without scrolling
    for (const id of ["#film", "#close", "#next"]) {
      const b = await page.locator(id).boundingBox();
      expect(b.y, id).toBeGreaterThanOrEqual(0); expect(b.y + b.height, id).toBeLessThanOrEqual(height);
    }
    expect((await page.locator("#next").boundingBox()).height).toBeLessThan(70);
    const v = await film(page).boundingBox();
    expect(v.width / v.height).toBeCloseTo(9 / 16, 1);
  });
}

test("every video plays, in order, and the last one leads back to the first", async ({ page }) => {
  await page.goto(PAGE);
  const ids = await page.locator("[data-video]").evaluateAll(all => all.map(a => a.dataset.video));
  test.setTimeout(30_000 + ids.length * 3_000); // one test plays them all; plays() still gives each video 15 seconds
  await card(page, ids[0]).click();
  for (const [n, id] of ids.entries()) {
    await plays(page);
    expect(new URL(page.url()).hash).toBe("#" + id);
    expect(await film(page).evaluate(v => v.src)).toContain(id + ".mp4");
    const [title, secs] = await card(page, id).evaluate(a => [a.querySelector("b").textContent, parseInt(a.querySelector("span").textContent)]);
    await expect(page.locator("#ten")).toHaveText(title);
    expect(Math.abs(await film(page).evaluate(v => v.duration) - secs)).toBeLessThan(1);
    await page.locator("#next").click();
    await expect.poll(() => new URL(page.url()).hash).toBe("#" + ids[(n + 1) % ids.length]);
  }
});

test("no video is fetched before a tap; closing stops it", async ({ page }) => {
  const asked = [];
  page.on("request", r => { if (r.url().endsWith(".mp4")) asked.push(r.url()); });
  await page.goto(PAGE); await page.waitForLoadState("networkidle");
  expect(asked).toEqual([]);
  await card(page, "may-con-gau").click(); await plays(page);
  await page.locator("#close").click();
  await expect(page.locator("#player")).toBeHidden();
  await expect.poll(() => new URL(page.url()).hash).toBe("");
  await expect.poll(() => film(page).evaluate(v => v.paused && !v.getAttribute("src"))).toBe(true);
  await expect(card(page, "may-con-gau")).toBeFocused();
});

test("back closes the player, even after the next video; Escape closes it too", async ({ page }) => {
  await page.goto("/choi/"); await page.locator('a[href="/choi/chuyen-o-yen/"]').click();
  await card(page, "ne-nang").click(); await plays(page);
  await page.locator("#next").click(); await plays(page);
  await page.goBack();
  await expect(page.locator("#player")).toBeHidden();
  expect(new URL(page.url()).pathname + new URL(page.url()).hash).toBe(PAGE);
  await card(page, "goi-nuoc").focus(); await page.keyboard.press("Enter"); await plays(page);
  await page.keyboard.press("Escape");
  await expect(page.locator("#player")).toBeHidden();
  await expect.poll(() => new URL(page.url()).hash).toBe("");
  await page.goBack(); await expect(page).toHaveURL(/\/choi\/$/);
});

test("another video opened right after going back stays open", async ({ page }) => {
  await page.goto(PAGE);
  await card(page, "may-con-gau").click(); await plays(page);
  // the browser reports "closed" late; it used to close the video that was opened in the meantime
  await page.evaluate(() => addEventListener("popstate", () => document.querySelector('[data-video="goi-nuoc"]').click(), { once: true }));
  await page.goBack();
  await plays(page);
  await expect(page.locator("#ten")).toHaveText("Gọi nước");
  expect(new URL(page.url()).hash).toBe("#goi-nuoc");
});

test("a link to one video opens it, waits for a tap, and closes to the list", async ({ page }) => {
  await page.goto(PAGE + "#xao");
  await expect(page.locator("#ten")).toHaveText("Xạo!");
  expect(await time(page)).toBe(0);
  await page.locator("#close").click();
  await expect(page.locator("#player")).toBeHidden();
  await expect.poll(() => page.url().endsWith(PAGE)).toBe(true);
});

test("a video that cannot load says so and shows its words", async ({ page }) => {
  await page.route("**/*.mp4", route => route.abort());
  await page.goto(PAGE);
  await card(page, "goi-nuoc").click();
  await expect(page.locator("#oops")).toContainText("Video không mở được");
  await expect(page.locator("#words")).toContainText("Như cũ nha");
  await page.locator("#next").click();
  await expect(page.locator("#words")).toContainText("Ngày đầu đi làm");
});

test("the season's music stops while a video is open", async ({ page }) => {
  await page.goto(PAGE + "?theme=noel");
  await page.locator(".season-music").click();
  await page.evaluate(() => { const p = window.YenMusic.player, q = p.quiet; window.said = []; p.quiet = is => { window.said.push(is); q(is); }; });
  await card(page, "may-con-gau").click(); await plays(page);
  expect(await page.evaluate(() => window.said)).toEqual([true]);
  await page.locator("#close").click();
  await expect.poll(() => page.evaluate(() => window.said.at(-1))).toBe(false);
});

test("the music of the page before stops too, when this page lies in its frame", async ({ page }) => {
  await page.goto("/choi/?theme=noel");
  await page.locator(".season-music").click();
  await page.evaluate(() => { const p = window.YenMusic.player, q = p.quiet; window.said = []; p.quiet = is => { window.said.push(is); q(is); }; });
  await page.locator('a[href="/choi/chuyen-o-yen/"]').click();
  const inner = page.frameLocator("iframe.season-page");
  await inner.locator('[data-video="ne-nang"]').click();
  await expect.poll(() => page.evaluate(() => window.said.at(-1))).toBe(true);
  await inner.locator("#close").click();
  await expect.poll(() => page.evaluate(() => window.said.at(-1))).toBe(false);
});

test("a group shows only its stories, the next one stays in it, and a reload keeps it", async ({ page }) => {
  await page.goto(PAGE);
  await page.locator('[data-chon="cung"]').click();
  const shown = page.locator(".videos > li:visible");
  await expect(shown).toHaveCount(12);
  await expect(page.locator("#dang")).toHaveText("12 cung: 12 chuyện");
  await expect(page.locator('[data-chon="cung"]')).toHaveAttribute("aria-pressed", "true");
  await card(page, "song-ngu-tuong-tuong").click(); await plays(page);
  await page.locator("#next").click(); // the last one leads to the first of the group
  await expect(page.locator("#ten")).toHaveText("Thiên Bình chọn chỗ");
  await page.goBack();
  await expect(page.locator("#player")).toBeHidden();
  await expect(shown).toHaveCount(12);
  await page.reload();
  await expect(shown).toHaveCount(12);
  await page.locator('[data-chon=""]').click();
  await expect(shown).toHaveCount(await page.locator("[data-video]").count());
  expect(new URL(page.url()).hash).toBe("");
});

test("every group fits, at every size", async ({ page }) => {
  await page.goto(PAGE);
  for (const [width, height] of [[320, 640], [390, 844], [768, 1024], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    for (const tile of await page.locator("[data-chon]").all()) {
      await tile.click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
      expect(await tile.evaluate(n => n.scrollWidth <= n.clientWidth && n.scrollHeight <= n.clientHeight + 1)).toBe(true);
      const [n, told] = await page.evaluate(() => [[...document.querySelectorAll(".videos > li")].filter(li => li.offsetParent).length, document.querySelector('[data-chon][aria-pressed="true"] span').textContent]);
      expect(told).toBe(n + " chuyện");
    }
  }
});

test("one by chance comes from the group, and never the same one twice in a row", async ({ page }) => {
  await page.goto(PAGE + "#nhom-do");
  const inside = await page.locator(".videos > li:visible [data-video]").evaluateAll(all => all.map(a => a.dataset.video));
  expect(inside).toHaveLength(5);
  for (let n = 0, before = ""; n < 8; n++) {
    await page.locator("#dai").click();
    await expect(page.locator("#player")).toBeVisible();
    const id = new URL(page.url()).hash.slice(1);
    expect(inside).toContain(id); expect(id).not.toBe(before); before = id;
    await page.locator("#close").click(); await expect(page.locator("#player")).toBeHidden();
    await expect.poll(() => new URL(page.url()).hash).toBe("#nhom-do");
  }
});

const toEnd = page => film(page).evaluate(v => { v.currentTime = v.duration - .4; });
test("the end marks the next story; it goes on by itself only when the box is ticked", async ({ page }) => {
  await page.goto(PAGE);
  await card(page, "ne-nang").click(); await plays(page); await toEnd(page);
  await expect(page.locator("#next")).toHaveClass(/het/);
  await page.waitForTimeout(3200);
  await expect(page.locator("#ten")).toHaveText("Né nắng");
  await page.locator("#lien-tuc").check();
  await film(page).evaluate(v => v.play()); await expect(page.locator("#next")).not.toHaveClass(/het/); await toEnd(page);
  await expect(page.locator("#ten")).toHaveText("Gọi nước", { timeout: 10_000 });
  await plays(page);
  // closing in the pause between two stories ends it
  await toEnd(page); await expect(page.locator("#next")).toHaveClass(/het/);
  await page.locator("#close").click(); await page.waitForTimeout(3000);
  await expect(page.locator("#player")).toBeHidden();
});

test("watching on stops after the last story of the group", async ({ page }) => {
  await page.goto(PAGE + "#nhom-cung");
  await card(page, "song-ngu-tuong-tuong").click(); await plays(page);
  await page.locator("#lien-tuc").check(); await toEnd(page);
  await expect(page.locator("#next")).toHaveClass(/het/);
  await page.waitForTimeout(3200);
  await expect(page.locator("#ten")).toHaveText("Song Ngư tưởng tượng");
});

for (const way of ["sheet", "closed sheet", "copy", "by hand"]) test(`sending a story: ${way}`, async ({ page }) => {
  await page.addInitScript(way => {
    window.sent = []; window.copied = [];
    const set = (name, value) => Object.defineProperty(navigator, name, { configurable: true, value });
    set("share", way === "sheet" ? async data => { window.sent.push(data); } : way === "closed sheet" ? async () => { throw new DOMException("", "AbortError"); } : undefined);
    set("clipboard", { writeText: async text => { if (way === "by hand") throw new Error("no"); window.copied.push(text); } });
  }, way);
  await page.goto(PAGE + "?theme=noel");
  await card(page, "goi-nuoc").click(); await plays(page);
  await page.locator("#next").click(); await plays(page); // the link belongs to the story on screen
  await page.locator("#gui").click();
  const url = "https://yencafeday.com/choi/chuyen-o-yen/nhu-cu/", told = page.locator("#chep");
  await expect.poll(() => film(page).evaluate(v => v.paused)).toBe(true);
  if (way === "copy") await expect(told).toContainText("Chép link rồi đó");
  else if (way === "by hand") await expect(told).toContainText(url);
  else await expect(told).toBeEmpty();
  expect(await page.evaluate(() => window.sent)).toEqual(way === "sheet" ? [{ title: "Như cũ là sao? | Chuyện ở Yên", url }] : []);
  expect(await page.evaluate(() => window.copied)).toEqual(way === "copy" ? [url] : []);
});

test("a story's own address opens it in the player, and Back does not get stuck there", async ({ page }) => {
  await page.goto("/choi/");
  await page.goto(PAGE + "nhu-cu/");
  await expect(page.locator("#ten")).toHaveText("Như cũ là sao?");
  expect(new URL(page.url()).pathname + new URL(page.url()).hash).toBe(PAGE + "#nhu-cu");
  await page.goBack();
  await expect(page).toHaveURL(/\/choi\/$/);
});

test("without scripts a story's own address still plays it, and the group buttons are not there", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false }), page = await context.newPage();
  await page.goto(PAGE + "nhu-cu/");
  await expect(page.locator("h1")).toHaveText("Như cũ là sao?");
  expect((await context.request.get(await page.locator("video").getAttribute("src"))).headers()["content-type"]).toBe("video/mp4");
  await page.goto(PAGE);
  await expect(page.locator("#nhom")).toBeHidden(); await expect(page.locator("#dai")).toBeHidden();
  await context.close();
});

test("without scripts a card is a plain link to its video", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false }), page = await context.newPage();
  await page.goto(PAGE);
  // the cards in a <template> wait for their day
  const listed = (await (await context.request.get(PAGE)).text()).replace(/<template[^]*?<\/template>/g, "").match(/data-video="/g).length;
  await expect(page.locator("[data-video]")).toHaveCount(listed);
  expect((await context.request.get(await card(page, "may-con-gau").getAttribute("href"))).headers()["content-type"]).toBe("video/mp4");
  await context.close();
});

for (const [when, shown] of [["2027-01-03T23:59:00+07:00", false], ["2027-01-04T00:01:00+07:00", true]]) test(`the three series at ${when}: ${shown ? "shown" : "hidden"}`, async ({ page }) => {
  await page.clock.setFixedTime(new Date(when));
  await page.goto(PAGE + "#giay-lot-ly"); // a link to a story that is not shown yet leads to the list
  if (!shown) {
    await expect(page.locator("#dang")).toHaveText(/^Tất cả/);
    await expect(page.locator("#player")).toBeHidden();
    await expect(page.locator('[data-chon="gio"], [data-chon="viet"], [data-chon="bay"], [data-video="giay-lot-ly"], [data-video="thu-bay-nay"]')).toHaveCount(0);
    return;
  }
  await expect(page.locator("#ten")).toHaveText("Giấy lót ly");
  await page.locator("#close").click();
  for (const [group, name, first, last] of [["gio", "Một cơn gió: 6 chuyện", "giay-lot-ly", "yen-roi"], ["viet", "Cây viết mượn: 5 chuyện", "co-len-nha", "chu-minh-ma"], ["bay", "Thứ bảy. Chỗ cũ.: 4 chuyện", "ba-cai-ly", "thu-bay-nay"]]) {
    await page.locator(`[data-chon="${group}"]`).click();
    await expect(page.locator("#dang")).toHaveText(name);
    const ids = await page.locator(".videos > li:visible [data-video]").evaluateAll(all => all.map(a => a.dataset.video));
    expect([ids[0], ids.at(-1)]).toEqual([first, last]);
  }
});
