// Đọc sách in a real browser: node_modules/.bin/playwright test -c playwright.doc-sach.config.mjs
import { test as base, expect } from "@playwright/test";

const BOOK = "/choi/doc-sach/the-laws-of-simplicity/";
const SIZES = [[320, 640], [360, 800], [390, 844], [768, 1024], [1440, 900]];
const FONTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

// The brand fonts come from Google, like on every game page. The tests answer for that host, so they run without internet.
const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(/^https:\/\/fonts\./, route => route.fulfill({ contentType: "text/css", body: "" }));
    await use(context);
  }
});

// Compare with the configured width: on emulated phones innerWidth grows with the overflow and hides it.
async function expectFits(page, width, where) {
  await page.waitForLoadState("load"); // a click does not wait for the next page's stylesheet
  const report = await page.evaluate(limit => {
    const shown = [...document.querySelectorAll("a,button,select,input,summary,p,h1,h2,li")].filter(node => node.offsetParent);
    const name = node => node.tagName + "#" + node.id + " " + node.textContent.slice(0, 24);
    return {
      page: document.documentElement.scrollWidth,
      outside: shown.filter(node => node.getBoundingClientRect().right > limit || node.getBoundingClientRect().left < 0).map(name),
      small: shown.filter(node => node.matches("a,button,select,input,summary"))
        .filter(node => { const box = node.getBoundingClientRect(); return box.width < 43.9 || box.height < 43.9; }).map(name)
    };
  }, width);
  expect(report, where).toEqual({ page: width, outside: [], small: [] });
}

async function openQuiz(page) {
  await page.goto(BOOK);
  await page.locator("#start").click();
  for (let scene = 0; scene < 15; scene++) await page.locator("#advance-slide").click();
  await expect(page.locator("#reader")).toBeVisible();
}

for (const [width, height] of SIZES) {
  test.describe(width + "px", () => {
    const phone = width < 700;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });

    test("shelf, 15 scenes, 45 choices, final exercise and back", async ({ page, context, baseURL }) => {
      const problems = [];
      const hosts = new Set();
      page.on("console", message => { if (["error", "warning"].includes(message.type())) problems.push(message.text()); });
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
      page.on("request", request => { const { host } = new URL(request.url()); if (host !== new URL(baseURL).host) hosts.add(host); });

      await page.goto("/choi/");
      await page.locator('a[href="/choi/doc-sach/"]').click();
      await expectFits(page, width, "shelf");
      await page.locator(`a.book[href="${BOOK}"]`).click();
      await expectFits(page, width, "cover");
      await expect(page.locator("#unofficial")).toBeVisible();
      await expect(page.locator("#unofficial")).toContainText("không phải ấn phẩm của John Maeda hay MIT Press");

      await page.locator("#start").click();
      const titles = new Set();
      for (let scene = 1; scene <= 15; scene++) {
        await expect(page.locator("#slide-position")).toHaveText(scene + "/15");
        titles.add(await page.locator("#slide-title").textContent());
        await expectFits(page, width, "scene " + scene);
        await expect(page.getByRole("button", { name: "Vào bài thực hành" })).toHaveCount(1);
        // Tapping the scene itself also moves on.
        await page.locator(scene % 2 ? "#advance-slide" : "#slide-idea").click();
      }
      expect(titles.size).toBe(15);

      const replies = new Set();
      for (let lesson = 1; lesson <= 15; lesson++) {
        const choices = page.locator(".reader-options button");
        await expect(choices).toHaveCount(3);
        for (let choice = 0; choice < 3; choice++) {
          await choices.nth(choice).click();
          await expect(choices.nth(choice)).toHaveAttribute("aria-pressed", "true");
          await expect(page.locator('.reader-options [aria-pressed="true"]')).toHaveCount(1);
          replies.add(await page.locator(".reader-feedback p").first().textContent());
          await expectFits(page, width, "lesson " + lesson + " choice " + (choice + 1));
        }
        await expect(page.locator("#progress")).toHaveText(lesson + " / 15 đã thử");
        await page.locator("#next").click();
      }
      expect(replies.size).toBe(45);

      await expect(page.locator("#title")).toHaveText("Làm lại trang sự kiện");
      await page.getByRole("button", { name: "Xem nhận xét" }).click();
      await expect(page.locator(".reader-feedback li")).toHaveCount(3);
      await page.locator(".sources summary").click();
      await expectFits(page, width, "final exercise and sources");

      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
      await page.locator(".top .back").click();
      await expect(page).toHaveURL(/\/choi\/doc-sach\/$/);
      await page.locator(".top .back").click();
      await expect(page).toHaveURL(/\/choi\/$/);
      expect(problems).toEqual([]);
      expect([...hosts].filter(host => !FONTS.includes(host))).toEqual([]);
    });
  });
}

test.describe("regressions", () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

  test("a scene can be left backwards by touch", async ({ page }) => {
    await page.goto(BOOK);
    await page.locator("#start").click();
    await expect(page.locator("#previous-slide")).toBeDisabled();
    await page.locator("#slide-surface").click();
    await expect(page.locator("#slide-position")).toHaveText("2/15");
    await page.locator("#previous-slide").click();
    await expect(page.locator("#slide-position")).toHaveText("1/15");
    await expect(page.locator("#advance-slide")).toBeFocused();
  });

  test("the scenes can be skipped, and one tap returns from a review to the same lesson", async ({ page }) => {
    await page.goto(BOOK);
    await page.locator("#start").click();
    await page.locator("#skip-slides").click();
    await page.locator("#next").click();
    await page.locator(".reader-options button").nth(1).click();
    const title = await page.locator("#title").textContent();
    await page.locator("#review-slides").click();
    await expect(page.locator("#slide-position")).toHaveText("2/15");
    await page.locator("#skip-slides").click();
    await expect(page.locator("#title")).toHaveText(title);
    await expect(page.locator(".reader-options button").nth(1)).toHaveAttribute("aria-pressed", "true");
  });

  test("choosing in the lesson menu keeps the keyboard in the menu", async ({ page }) => {
    await openQuiz(page);
    await page.locator("#lesson").focus();
    await page.locator("#lesson").selectOption("4");
    await expect(page.locator("#chapter")).toContainText("Learn");
    await expect(page.locator("#lesson")).toBeFocused();
  });

  test("a new scene is announced to screen readers", async ({ page }) => {
    await page.goto(BOOK);
    await expect(page.locator("#slide-title")).toHaveAttribute("aria-live", "polite");
  });
});

test("the whole book works with the keyboard alone", async ({ page }) => {
  await page.goto(BOOK);
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(page.locator("#start")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#advance-slide")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator("#slide-position")).toHaveText("2/15");
  for (let scene = 2; scene <= 15; scene++) await page.keyboard.press("Enter");
  await expect(page.locator("#title")).toBeFocused();
  for (let lesson = 1; lesson <= 15; lesson++) {
    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    await expect(page.locator(".reader-options button").first()).toHaveAttribute("aria-pressed", "true");
    expect(await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle)).toBe("solid");
    if (lesson === 4) {
      await page.locator("#body summary").focus();
      await page.keyboard.press("Enter");
      await page.keyboard.press("Tab");
      await page.keyboard.press("ArrowRight");
      await expect(page.locator("#body output")).toHaveText("5 giây × 4 nhịp = 20 giây chờ");
    }
    await page.locator("#next").focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#title")).toBeFocused();
  }
  await expect(page.locator("#title")).toHaveText("Làm lại trang sự kiện");
});

test("reduced motion moves nothing and still shows both captions of every scene", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  // Count camera flights and fades as they start: a finished flight is no longer listed by getAnimations().
  await page.addInitScript(() => {
    window.started = 0;
    const animate = Element.prototype.animate;
    Element.prototype.animate = function (...args) { window.started++; return animate.apply(this, args); };
  });
  await page.goto(BOOK);
  await page.locator("#start").click();
  for (let scene = 1; scene <= 15; scene++) {
    const before = await page.locator("#scene-caption").textContent();
    await expect(page.locator("#scene-caption")).not.toHaveText(before);
    await page.locator("#advance-slide").click();
  }
  await expect(page.locator("#reader")).toBeVisible();
  expect(await page.evaluate(() => window.started)).toBe(0);
});

test.describe("scripts off", () => {
test.use({ javaScriptEnabled: false });
test("the visitor gets an explanation, the sources and a way back", async ({ page }) => {
  await page.goto(BOOK);
  await expect(page.locator("noscript p")).toBeVisible();
  await expect(page.locator("#unofficial")).toBeVisible();
  await expect(page.locator("#start")).toBeHidden();
  await page.locator(".sources summary").click();
  await expect(page.locator(".sources a")).toHaveCount(3);
  await page.locator(".top .back").click();
  await expect(page).toHaveURL(/\/choi\/doc-sach\/$/);
});
});

// "Hôm nay đọc gì?" (/doc-gi/) has its own switch, YEN_SACH_AN. This book shelf must not change it.
test("the other shelf stays hidden, and its switch still opens it", async ({ page }) => {
  await page.goto("/choi/");
  await expect(page.locator("#card-doc-gi")).toBeHidden();
  await expect(page.locator('a[href="/choi/doc-sach/"]')).toBeVisible();
  await page.goto("/doc-gi/");
  await expect(page.locator("#wait")).toBeVisible();

  await page.route("**/doc-gi/sach.js", async route => {
    const response = await route.fetch();
    await route.fulfill({ response, body: (await response.text()).replace("YEN_SACH_AN = true", "YEN_SACH_AN = false") });
  });
  await page.goto("/choi/");
  await expect(page.locator("#card-doc-gi")).toBeVisible();
  await page.goto("/doc-gi/");
  await expect(page.locator("#wait")).toBeHidden();
});

// The playable books: Mindwise, Make It Stick, Irresistible.
const SHELF = "/choi/doc-sach/";
const ready = page => expect(page.locator("section:not([hidden]) button[aria-disabled=true]")).toHaveCount(0);

async function press(page, target) {
  await ready(page);
  await target.click();
}

async function openBook(page, name) {
  await page.goto(SHELF);
  await page.locator(`a.book[href="${SHELF}${name}/"]`).click();
  await expect(page.locator("#unofficial")).toBeVisible();
}

for (const [width, height] of [...SIZES, [844, 390]]) {
  test.describe("playable books, " + width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });

    test("Mindwise: three guesses, three knocks", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      page.on("console", message => { if (message.type() === "error") problems.push(message.text()); });
      await openBook(page, "mindwise");
      await expectFits(page, width, "cover");
      await press(page, page.locator("#begin"));
      for (const choice of [1, 0, 0]) {
        await expectFits(page, width, "guess");
        await press(page, page.locator("#guesses button").nth(choice));
        await expect(page.locator("#clue")).toHaveText(/^(Trúng|Trật)\. /);
        await press(page, page.locator("#next"));
      }
      await expectFits(page, width, "knock");
      for (const at of [5, 3, 4]) await press(page, page.locator(".window").nth(at));
      await expect(page.locator(".window.open")).toHaveCount(6);
      await press(page, page.locator("#next"));
      await expect(page.locator("#result")).toContainText("trúng 2 trên 3");
      await page.locator("summary").click();
      await expectFits(page, width, "end");
      await press(page, page.locator("#again"));
      await expect(page.locator(".window.open")).toHaveCount(0);
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });

    test("Make It Stick: bet, recall, and recall again without looking", async ({ page }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      await openBook(page, "make-it-stick");
      await press(page, page.locator("#begin"));
      await expectFits(page, width, "look");
      const labels = await page.locator("#look-tables .spot").evaluateAll(nodes => nodes.map(node => node.getAttribute("aria-label").replace(/^Bàn \d: /, "")));
      expect(new Set(labels).size).toBe(6);
      await press(page, page.locator("#sure"));
      await expectFits(page, width, "bet");
      await press(page, page.locator("#back"));
      await press(page, page.locator("#sure"));
      await press(page, page.locator("#bets button").nth(6));
      const recall = async wrong => {
        for (let turn = 0; turn < 6; turn++) {
          const at = labels.indexOf(await page.locator("#thing").textContent());
          await press(page, page.locator("#recall-tables button").nth(turn < wrong ? (at + 1) % 6 : at));
        }
      };
      await expectFits(page, width, "recall");
      await recall(2);
      await expect(page.locator("#end-title")).toHaveText("Nhớ đúng 4 trên 6 món.");
      await expect(page.locator("#result")).toContainText("Đang nhìn thì món nào cũng thấy dễ. Có nhìn lại 1 lần.");
      await expect(page.locator("#answers .miss")).toHaveCount(2);
      await page.locator("summary").click();
      await expectFits(page, width, "end");
      await press(page, page.locator("#again"));
      await expect(page.locator("#recall")).toBeVisible();
      await recall(0);
      await expect(page.locator("#end-title")).toHaveText("Nhớ đúng 6 trên 6 món.");
      expect(problems).toEqual([]);
    });

    test("Irresistible: no last item, then a stop of your own", async ({ page }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      await openBook(page, "irresistible");
      await press(page, page.locator("#begin"));
      await expectFits(page, width, "feed");
      await expect(page.locator("#stop")).toBeInViewport({ ratio: 1 });
      const feed = page.locator("#feed");
      for (let turn = 0; turn < 6; turn++) {
        await feed.evaluate(node => { node.scrollTop = node.scrollHeight; });
        await page.waitForTimeout(50);
        expect(await feed.evaluate(node => node.scrollHeight - node.scrollTop - node.clientHeight)).toBeGreaterThan(1000);
      }
      await expect(page.locator(".post")).toHaveCount(8);
      await expect(page.locator(".post.stop")).toHaveCount(0);
      await press(page, page.locator("#stop"));
      await expect(page.locator("#choose-title")).toContainText("Phía dưới vẫn còn");
      await expectFits(page, width, "choose");
      await press(page, page.locator("#stops button").nth(2));
      await feed.evaluate(node => { node.scrollTop = node.scrollHeight; });
      await expect(page.locator(".post.stop")).toContainText("Tới giờ ăn cơm");
      expect(await feed.evaluate(node => node.scrollHeight - node.scrollTop - node.clientHeight)).toBeLessThan(2);
      await press(page, page.locator("#stop"));
      await expect(page.locator("#result")).toContainText("Tới giờ ăn cơm");
      await page.locator("summary").click();
      await expectFits(page, width, "end");
      expect(problems).toEqual([]);
    });
  });
}

test("the playable books work with the keyboard and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const enter = async target => { await target.focus(); await page.keyboard.press("Enter"); };
  await page.goto(SHELF + "mindwise/");
  await enter(page.locator("#begin"));
  for (let turn = 0; turn < 3; turn++) {
    await enter(page.locator("#guesses button").first());
    await expect(page.locator("#next")).toBeFocused();
    await page.keyboard.press("Enter");
  }
  await expect(page.locator(".window").nth(3)).toBeFocused();
  for (const at of [3, 4, 5]) await enter(page.locator(".window").nth(at));
  await expect(page.locator("#next")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#end-title")).toBeFocused();

  await page.goto(SHELF + "irresistible/");
  await enter(page.locator("#begin"));
  await page.locator("#feed").focus();
  for (let turn = 0; turn < 5; turn++) await page.keyboard.press("ArrowDown");
  expect(await page.locator("#feed").evaluate(node => node.scrollTop)).toBe(1040);
  await enter(page.locator("#stop"));
  await expect(page.locator("#choose-title")).toBeFocused();
});

test("a double tap presses only one button", async ({ page }) => {
  await page.goto(SHELF + "make-it-stick/");
  await page.locator("#begin").click();
  await ready(page);
  await page.locator("#sure").dblclick();
  await expect(page.locator("#bet")).toBeVisible();
});

test.describe("playable books without scripts", () => {
  test.use({ javaScriptEnabled: false });
  test("say that they need JavaScript", async ({ page }) => {
    for (const name of ["mindwise", "make-it-stick", "irresistible"]) {
      await page.goto(SHELF + name + "/");
      await expect(page.locator("noscript p", { hasText: "Trang này cần JavaScript để chạy." })).toBeVisible();
      await expect(page.locator("#begin")).toBeDisabled();
    }
  });
});
