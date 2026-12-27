// Đọc sách in a real browser: node_modules/.bin/playwright test -c playwright.doc-sach.config.mjs
import { test as base, expect } from "@playwright/test";
import { offline } from "../tools/offline.mjs";

const SHELF = "/choi/doc-sach/";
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

for (const [width, height] of SIZES) {
  test.describe("shelf, " + width + "px", () => {
    const phone = width < 700;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });

    test("fourteen books, there and back, with nothing loaded from strangers", async ({ page, baseURL }) => {
      const problems = [];
      const hosts = new Set();
      page.on("pageerror", error => problems.push(String(error)));
      page.on("response", response => { if (response.status() >= 400) problems.push(response.status() + " " + response.url()); });
      page.on("request", request => { const { host } = new URL(request.url()); if (host !== new URL(baseURL).host) hosts.add(host); });
      if (offline(SHELF)) await page.goto(SHELF);
      else { await page.goto("/choi/"); await page.locator(`a[href="${SHELF}"]`).click(); }
      await expect(page.locator("a.book")).toHaveCount(14);
      await expectFits(page, width, "shelf");
      for (let at = 0; at < 14; at++) {
        await page.locator("a.book").nth(at).click();
        await expect(page.locator("#begin")).toBeEnabled();
        // one shared stylesheet: a new book must not repaint this notice on the others
        const [ink, paper] = await page.locator("#unofficial").evaluate(node => [getComputedStyle(node).color, getComputedStyle(node).backgroundColor].map(color => { const [r, g, b] = color.match(/[\d.]+/g).map(Number); return (r + g + b) / 3; }));
        expect(paper - ink, "notice is dark on light").toBeGreaterThan(120);
        await page.locator(".top .back").click();
        await expect(page).toHaveURL(/\/choi\/doc-sach\/$/);
      }
      await page.locator(".top .back").click();
      await expect(page).toHaveURL(/\/choi\/$/);
      expect(problems).toEqual([]);
      expect([...hosts].filter(host => !FONTS.includes(host))).toEqual([]);
    });
  });
}

// "Hôm nay đọc gì?" (/doc-gi/) has its own switch, YEN_SACH_AN. This book shelf must not change it.
test("the other shelf stays hidden, and its switch still opens it", async ({ page }) => {
  test.skip(offline("/doc-gi/"), "the play corner has no card for it now: docs/OFFLINE.md");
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

for (const [width, height] of [...SIZES, [844, 390]]) {
  test.describe("books on being fooled, " + width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
    const problems = [];
    test.beforeEach(({ page }) => {
      problems.length = 0;
      page.on("pageerror", error => problems.push(String(error)));
    });
    test.afterEach(async ({ page, context }) => {
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });

    test("How Charts Lie: bend both charts, then see them opened up", async ({ page }) => {
      await openBook(page, "how-charts-lie");
      await expectFits(page, width, "cover");
      await press(page, page.locator("#begin"));
      const bars = () => page.locator("#cups-chart rect").evaluateAll(nodes => nodes.map(node => Number(node.getAttribute("height"))));
      let [low, high] = await bars();
      expect(high / low).toBeCloseTo(100 / 98, 3);
      await expect(page.locator("#post-cups")).toBeHidden();
      // a real drag, from one end of the track to the other
      const box = await page.locator("#base").boundingBox();
      await page.mouse.move(box.x + 22, box.y + box.height / 2);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width - 2, box.y + box.height / 2, { steps: 8 });
      await page.mouse.up();
      await expect(page.locator("#base-out")).toHaveText("97");
      await page.locator("#base").press("ArrowLeft");
      [low, high] = await bars();
      expect(high / low).toBeCloseTo(2, 3);
      await expect(page.locator("#cups-chart")).toContainText("98");
      await expectFits(page, width, "cups");
      await press(page, page.locator("#post-cups"));
      const months = page.locator("#months button");
      await months.nth(2).click();
      await expect(page.locator("#post-marks")).toBeHidden();
      await months.nth(2).click();
      await months.nth(0).click();
      await months.nth(1).click();
      await expectFits(page, width, "marks");
      await press(page, page.locator("#post-marks"));
      await expect(page.locator("#result")).toContainText("bắt đầu từ 96, rồi giấu 2 tháng");
      await page.locator("summary").click();
      await expectFits(page, width, "end");
      await press(page, page.locator("#again"));
      await expect(page.locator("#base-out")).toHaveText("0");
    });

    test("Verified: leaving the page is the way through, and ugly is not fake", async ({ page }) => {
      await openBook(page, "verified");
      await press(page, page.locator("#begin"));
      const spots = page.locator(".spots button");
      for (let at = 0; at < 4; at++) await spots.nth(at).click();
      await expect(page.locator("#found")).toContainText("Vẫn chỉ có trang này nói về trang này.");
      await expectFits(page, width, "shiny");
      await press(page, page.locator("#leave"));
      await expect(page.locator(".voice")).toHaveCount(3);
      await expectFits(page, width, "outside");
      await press(page, page.locator("#no"));
      await expect(page.locator("#reply")).toHaveText("Phải rồi. Viện bán dây, chó tha dép.");
      await press(page, page.locator("#next"));
      await expectFits(page, width, "plain");
      await press(page, page.locator("#leave"));
      await press(page, page.locator("#no"));
      await expect(page.locator("#reply")).toContainText("Oan cho ốc sên.");
      await press(page, page.locator("#next"));
      await expect(page.locator("#result")).toHaveText("Soi trong trang 4 chỗ, toàn nghe nó tự kể. Ra ngoài hỏi thì đoán đúng 1 trên 2 trang.");
      await page.locator("summary").click();
      await expectFits(page, width, "end");
    });

    test("Foolproof: write with three tricks, then meet the same three", async ({ page }) => {
      const answer = { "Tiệm nón": "Bắt chọn phe", "Vịt": "Đổ thừa", "Gà": "Giật gân", "Tiệm cà rốt": "Mượn chuyên gia", "Tiệm bánh": "Hối cho gấp", "Bảng tin xóm": "Không có chiêu" };
      await openBook(page, "foolproof");
      await press(page, page.locator("#begin"));
      const chips = page.locator("#chips button");
      await expect(page.locator("#headline")).toHaveText("Mèo uống nước.");
      for (const at of [0, 1]) await chips.nth(at).click();
      await expect(page.locator("#publish")).toBeHidden();
      await chips.nth(2).click();
      await expect(page.locator("#publish")).toBeInViewport({ ratio: 1 });
      for (const at of [3, 4]) await chips.nth(at).click();
      await expect(page.locator("#headline")).toHaveText("SỐC!!! Chuyên gia xác nhận: MÈO UỐNG NƯỚC! Hết nước là tại nó! Không chia sẻ là không thương mèo! Coi liền kẻo xóa!");
      await expectFits(page, width, "write, all five");
      for (const at of [0, 1]) await chips.nth(at).click();
      await press(page, page.locator("#publish"));
      const met = [];
      for (let turn = 0; turn < 4; turn++) {
        const name = answer[await page.locator("#by").textContent()];
        met.push(name);
        await expectFits(page, width, "spot");
        await press(page, page.locator("#answers button", { hasText: name }));
        await expect(page.locator("#reply")).toHaveText(new RegExp("^Trúng\\. " + name));
        await press(page, page.locator("#next"));
      }
      expect(met.sort()).toEqual(["Bắt chọn phe", "Hối cho gấp", "Không có chiêu", "Đổ thừa"].sort());
      await expect(page.locator("#end-title")).toHaveText("Nhận ra 4 trên 4 tin.");
      await page.locator("summary").click();
      await expectFits(page, width, "end");
    });
  });
}

for (const [width, height] of [...SIZES, [844, 390]]) {
  test.describe("Dollars and Sense, " + width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
    test("pay note by note, then beep, then guess", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      await openBook(page, "dollars-and-sense");
      await expectFits(page, width, "cover");
      await press(page, page.locator("#begin"));
      const totals = [0, 0];
      const things = new Set();
      for (let turn = 0; turn < 8; turn++) {
        const cost = parseInt(await page.locator("#cost").textContent());
        totals[turn < 4 ? 0 : 1] += cost;
        things.add(await page.locator("#thing").textContent());
        await expect(page.locator("#count")).toHaveText(`Món ${turn % 4 + 1}/4`);
        if (turn < 4) {
          await expect(page.locator("#beep")).toBeHidden();
          let due = cost;
          for (const value of [20, 10, 5]) while (due >= value) {
            await expect(page.locator("#hand")).toBeHidden();
            await page.locator(`.piles .n${value}`).click();
            due -= value;
          }
          await page.locator(".piles .n5").click(); // already paid: nothing more is taken
          await expect(page.locator("#given")).toContainText("Đủ rồi.");
          await expect(page.locator("#hand")).toBeInViewport({ ratio: .99 });
          await expectFits(page, width, "notes");
          await press(page, page.locator("#hand"));
        } else {
          await expect(page.locator("#cash")).toBeHidden();
          await expect(page.locator("#beep")).toBeInViewport({ ratio: .99 });
          if (turn === 4) await expectFits(page, width, "beep");
          await press(page, page.locator("#beep"));
        }
      }
      expect(things.size).toBe(8);
      await page.locator("#paper").fill(String(totals[0]));
      await page.locator("#phone").fill(String(totals[1] > 75 ? totals[1] - 10 : totals[1] + 10));
      await expect(page.locator("#paper-out")).toHaveText(totals[0] + ".000đ");
      await expectFits(page, width, "guess");
      await press(page, page.locator("#count-up"));
      await expect(page.locator("#end-title")).toHaveText(`Xài hết ${totals[0] + totals[1]}.000đ.`);
      await expect(page.locator(".receipt").first()).toContainText("Trúng phóc.");
      await expect(page.locator(".receipt").last()).toContainText("Lệch 10.000đ.");
      await expect(page.locator("#result")).toHaveText("Lần này lượt “tít” khó nhớ hơn.");
      await page.locator("summary").click();
      await expectFits(page, width, "end");
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });
  });
}

for (const [width, height] of [...SIZES, [844, 390]]) {
  test.describe("Behind Their Screens, " + width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
    test("an evening as Vịt, then as the mother", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      await openBook(page, "behind-their-screens");
      await expectFits(page, width, "cover");
      await press(page, page.locator("#begin"));
      for (const [turn, choice] of ["answer", "down", "answer"].entries()) {
        await expect(page.locator("#count")).toHaveText(`Tin nhắn ${turn + 1}/3`);
        await expectFits(page, width, "message " + turn);
        await press(page, page.locator("#" + choice));
        await expect(page.locator("#voices .voice")).toHaveCount(2); // a friend and the mother, whatever was chosen
        await expect(page.locator("#next")).toBeInViewport({ ratio: .99 });
        await expectFits(page, width, "voices " + turn);
        await press(page, page.locator("#next"));
      }
      await expect(page.locator("#backs rect[width='42']")).toHaveCount(2); // held up twice, lying face down once
      await expectFits(page, width, "mother");
      await press(page, page.locator("#lines button", { hasText: "Suốt ngày" }));
      await expect(page.locator("#duck-says")).toContainText("Dạ.");
      await expect(page.locator("#duck-says")).toBeInViewport({ ratio: .99 });
      await expect(page.locator("#done")).toBeHidden();
      await expectFits(page, width, "one line said");
      await press(page, page.locator("#lines button", { hasText: "Ai nhắn" }));
      await expect(page.locator("#duck-says")).toContainText("Chuyện dài lắm mẹ ơi!");
      await expect(page.locator("#done")).toBeInViewport({ ratio: .99 });
      await press(page, page.locator("#done"));
      await expect(page.locator("#result")).toHaveText("Bạn trả lời 2 tin, úp máy 1 lần. Lần nào cũng có người hụt một chút. Còn mẹ thì tới câu thứ hai mới biết.");
      await page.locator("summary").click();
      await expectFits(page, width, "end");
      await press(page, page.locator("#again"));
      await expect(page.locator("#count")).toHaveText("Tin nhắn 1/3");
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });
  });
}

test("Behind Their Screens: always answering, always quiet, and the keyboard", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const enter = async target => { await target.focus(); await page.keyboard.press("Enter"); };
  await page.goto(SHELF + "behind-their-screens/");
  await enter(page.locator("#begin"));
  for (const [choice, lines, result] of [
    ["#answer", ["Ai nhắn"], "Bạn trả lời cả ba tin. Lần nào mẹ cũng hụt một chút. Còn mẹ thì hỏi một câu là ra hết."],
    ["#down", ["Đứng nhìn", "Suốt ngày", "Ai nhắn"], "Bạn úp máy cả ba lần. Lần nào cũng có đứa bạn ngồi chờ. Còn mẹ thì tới câu thứ ba mới biết."]
  ]) {
    for (let turn = 0; turn < 3; turn++) {
      await expect(page.locator("#message")).toBeFocused();
      await enter(page.locator(choice));
      await expect(page.locator("#next")).toBeFocused();
      await page.keyboard.press("Enter");
    }
    await expect(page.locator("#mum-title")).toBeFocused();
    await expect(page.locator("#backs rect[width='42']")).toHaveCount(choice === "#answer" ? 3 : 0);
    for (const line of lines) {
      await enter(page.locator("#lines button", { hasText: line }));
      if (line !== "Ai nhắn") await expect(page.locator("#lines button:focus")).toHaveCount(1);
    }
    await expect(page.locator("#done")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#result")).toHaveText(result);
    await expect(page.locator("#end-title")).toBeFocused();
    await enter(page.locator("#again"));
  }
});

test("Dollars and Sense: too big a note, the other result, and the keyboard", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const enter = async target => { await target.focus(); await page.keyboard.press("Enter"); };
  await page.goto(SHELF + "dollars-and-sense/");
  await enter(page.locator("#begin"));
  const totals = [0, 0];
  for (let turn = 0; turn < 8; turn++) {
    await expect(page.locator("#thing")).toBeFocused();
    const cost = parseInt(await page.locator("#cost").textContent());
    totals[turn < 4 ? 0 : 1] += cost;
    if (turn >= 4) { await enter(page.locator("#beep")); continue; }
    for (let due = cost; due > 0; due -= 5) {
      if (due === 5) { await enter(page.locator(".piles .n20")); await expect(page.locator("#given")).toContainText("Dư rồi."); }
      await enter(page.locator(".piles .n5"));
    }
    await enter(page.locator("#hand"));
  }
  await expect(page.locator("#guess-title")).toBeFocused();
  await page.locator("#paper").fill(String(totals[0] > 75 ? totals[0] - 10 : totals[0] + 10));
  await page.locator("#phone").fill(String(totals[1]));
  await enter(page.locator("#count-up"));
  await expect(page.locator("#result")).toHaveText("Lần này bạn nhớ lượt “tít” rõ hơn. Ngược với sách, mà vui.");
  await expect(page.locator("#end-title")).toBeFocused();
});

test("the books on being fooled work with the keyboard and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const enter = async target => { await target.focus(); await page.keyboard.press("Enter"); };
  await page.goto(SHELF + "how-charts-lie/");
  await enter(page.locator("#begin"));
  await expect(page.locator("#cups-title")).toBeFocused();
  await page.locator("#base").focus();
  await page.keyboard.press("End");
  await enter(page.locator("#post-cups"));
  for (const at of [0, 1]) await enter(page.locator("#months button").nth(at));
  await enter(page.locator("#post-marks"));
  await expect(page.locator("#end-title")).toBeFocused();
  await page.goto(SHELF + "verified/");
  await enter(page.locator("#begin"));
  await enter(page.locator("#leave"));
  await expect(page.locator("#outside-title")).toBeFocused();
  await enter(page.locator("#yes"));
  await expect(page.locator("#next")).toBeFocused();
  await page.goto(SHELF + "foolproof/");
  await enter(page.locator("#begin"));
  for (const at of [0, 1, 2]) await enter(page.locator("#chips button").nth(at));
  await enter(page.locator("#publish"));
  await expect(page.locator("#post")).toBeFocused();
  await enter(page.locator("#answers button").first());
  await expect(page.locator("#next")).toBeFocused();
});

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
    for (const name of ["mindwise", "make-it-stick", "irresistible", "how-charts-lie", "verified", "foolproof", "dollars-and-sense", "behind-their-screens"]) {
      await page.goto(SHELF + name + "/");
      await expect(page.locator("noscript p", { hasText: "Trang này cần JavaScript để chạy." })).toBeVisible();
      await expect(page.locator("#begin")).toBeDisabled();
    }
  });
});

for (const [width, height] of [...SIZES, [844, 390], [1280, 720]]) {
  test.describe("You're Not Listening, " + width + "px", () => {
    const phone = width < 700 || height < 500;
    test.use({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
    test("swallow three, say one, then tell yours", async ({ page, context }) => {
      const problems = [];
      page.on("pageerror", error => problems.push(String(error)));
      await openBook(page, "youre-not-listening");
      await expectFits(page, width, "cover");
      await press(page, page.locator("#begin"));
      for (const [turn, choice] of ["swallow", "say", "swallow", "swallow"].entries()) {
        await expect(page.locator("#count")).toHaveText(`Khúc ${turn + 1}/4`);
        await expect(page.locator("#words")).toHaveText(/…$/);
        // it covers the next picture at once, without gliding back over it
        expect(await page.locator("#thought").evaluate(node => node.getAnimations().length)).toBe(0);
        // the thought must be readable: its words stay inside the picture they cover
        expect(await page.locator(".covered").evaluate(node => { const outer = node.getBoundingClientRect(), inner = node.querySelector("#mine").getBoundingClientRect(); return inner.top >= outer.top && inner.bottom <= outer.bottom && inner.left >= outer.left && inner.right <= outer.right; })).toBe(true);
        await expect(page.locator("#" + choice)).toBeInViewport({ ratio: .99 });
        await expectFits(page, width, "thought " + turn);
        await press(page, page.locator("#" + choice));
        if (choice === "swallow") await expect(page.locator("#thought")).toBeHidden(); else await expect(page.locator("#words")).toHaveText("À… ừ.");
        await expect(page.locator("#next")).toBeInViewport({ ratio: .99 });
        await expectFits(page, width, "heard " + turn);
        await press(page, page.locator("#next"));
      }
      await expectFits(page, width, "question");
      await press(page, page.locator("#answers button", { hasText: "khóa dép" }));
      await expect(page.locator("#voices")).toContainText("Khóa rồi tụi chim non ngủ ở đâu?");
      await expect(page.locator("#answers button")).toHaveCount(3); // only the stories that were swallowed
      await expectFits(page, width, "your turn");
      await press(page, page.locator("#answers button", { hasText: "có chim" }));
      await expect(page.locator("#voices")).toHaveText(/Thiệt hả\? Rồi sao nữa\?$/);
      await press(page, page.locator("#done"));
      await expect(page.locator("#end-title")).toHaveText("Nghe được 3 trên 4 khúc.");
      await expect(page.locator("#missed li")).toHaveText(["Mình thấy dưới đất có dấu chân, nhỏ xíu, đi ra bờ ao."]);
      await page.locator("summary").click();
      await expectFits(page, width, "end");
      await press(page, page.locator("#again"));
      await expect(page.locator("#count")).toHaveText("Khúc 1/4");
      await expect(page.locator("#belly circle")).toHaveCount(0);
      expect(problems).toEqual([]);
      expect(await page.evaluate(() => localStorage.length + sessionStorage.length)).toBe(0);
      expect(await context.cookies()).toEqual([]);
    });
  });
}

test("You're Not Listening: all heard, nothing heard, and the keyboard", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const enter = async target => { await target.focus(); await page.keyboard.press("Enter"); };
  await page.goto(SHELF + "youre-not-listening/");
  await enter(page.locator("#begin"));
  for (const [choice, title, missed] of [["#swallow", "Nghe trọn câu chuyện.", 0], ["#say", "Cả bàn nghe chuyện của bạn.", 4]]) {
    for (let turn = 0; turn < 4; turn++) {
      await expect(page.locator("#words")).toBeFocused();
      await enter(page.locator(choice));
      await expect(page.locator("#next")).toBeFocused();
      await page.keyboard.press("Enter");
    }
    await expect(page.locator("#ask-title")).toBeFocused();
    await enter(page.locator("#answers button", { hasText: "thêm rơm" }));
    if (choice === "#swallow") {
      await expect(page.locator("#answers button")).toHaveCount(4);
      await expect(page.locator("#answers button").first()).toBeFocused();
      await page.keyboard.press("Enter");
    } else await expect(page.locator("#voices")).toContainText("Mà mình kể tới đâu rồi ta?");
    await expect(page.locator("#done")).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("#end-title")).toHaveText(title);
    await expect(page.locator("#missed li")).toHaveCount(missed);
    await enter(page.locator("#again"));
  }
});
