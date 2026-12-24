// Nghe chữ “không” in a real browser: tap what you heard, guess or not, turn the paper, and the end.
import { test, expect, fits, settle, SIZES } from "./do.mjs";
import { PEOPLE } from "../../choi/xin/chung.js";
import { QUIET_LINE, SENTENCES, game, maybe, quote, tell } from "../../choi/xin/nghe-khong/rules.js";

const URL = "/choi/xin/nghe-khong/", [me, ba] = PEOPLE;
const tap = (page, name) => page.getByRole("button", { name, exact: true }).click();
const start = async (page, search = "") => { await page.goto(URL + search); await page.evaluate(() => document.fonts.ready); await expect(page.locator("#heard button")).toHaveCount(10); };

for (const [width, height] of SIZES) test(`from a “không” to the end at ${width}`, async ({ page }) => {
  await page.setViewportSize({ width, height });
  await start(page);
  await fits(page, "start");
  const first = SENTENCES[1], { question, choices } = game(first, me);
  await tap(page, quote(first, me));
  await expect(page.locator("#question")).toBeFocused();
  await expect(page.locator("#question")).toHaveText(question);
  await fits(page, "guess");
  await settle(page);
  await tap(page, choices[0].words);
  await expect(page.locator("#chosen")).toContainText(choices[0].then);
  await expect(page.locator("#may")).toHaveText(maybe(first.may[0], me));
  await expect(page.locator("#reply")).toHaveText("“" + tell(first.reply, me) + "”");
  await settle(page);
  await fits(page, "back, with a guess");
  await tap(page, "Câu khác");
  await expect(page.locator("#start h1")).toBeFocused();
  await settle(page);
  await tap(page, quote(SENTENCES[0], me));
  await settle(page);
  await fits(page, "guess a meaning");
  await tap(page, "Khỏi đoán, lật luôn");
  await expect(page.locator("#chosen")).toBeHidden();
  await settle(page);
  await fits(page, "back, without a guess");
  await tap(page, "Rồi sao nữa?");
  await expect(page.locator("#rule")).toBeFocused();
  await expect(page.locator("#tonight")).toHaveText("“" + tell(SENTENCES[0].reply, me) + "”");
  await fits(page, "end");
  await settle(page);
  await tap(page, "Câu khác");
  await expect(page.locator("#heard")).toBeVisible();
});

for (const person of PEOPLE) test(`all ten papers of ${person.word} fit on the smallest screen`, async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await start(page, "?ai=" + person.id);
  await fits(page, "start");
  for (const sentence of SENTENCES) {
    const { choices } = game(sentence, person), longest = choices.toSorted((a, b) => (b.words + b.then).length - (a.words + a.then).length)[0];
    await tap(page, quote(sentence, person));
    await settle(page);
    await fits(page, sentence.id + " guess");
    await tap(page, longest.words);
    await settle(page);
    await expect(page.locator("#reply")).toHaveText("“" + tell(sentence.reply, person) + "”");
    await fits(page, sentence.id + " back");
    await tap(page, "Câu khác");
    await settle(page);
  }
});

test("another person changes the sentences, and the request still travels along", async ({ page }) => {
  await start(page, "?xin=nuoi-meo&ai=me");
  await expect(page.locator('[name="xin"]')).toHaveCount(0);
  await expect(page.getByRole("group", { name: "Ai nói?" })).toBeVisible();
  await expect(page.locator("#heard")).toContainText("Hỏi ba con đi.");
  await page.locator('[name="ai"][value="ba"]').check();
  await expect(page).toHaveURL(/xin=nuoi-meo&ai=ba$/);
  await tap(page, "“Hỏi mẹ con đi.”");
  await settle(page);
  await tap(page, "Khỏi đoán, lật luôn");
  await expect(page.locator("#reply")).toHaveText("“" + tell(SENTENCES[2].reply, ba) + "”");
  await settle(page);
  await tap(page, "Rồi sao nữa?");
  for (const link of await page.locator("a[data-tool]").all()) await expect(link).toHaveAttribute("href", /\?xin=nuoi-meo&ai=ba$/);
});

test("the ten sentences are in view at once on a phone, and the first help is two taps away", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await start(page);
  await expect(page.locator("#heard button").last()).toBeInViewport({ ratio: 1 });
  if (QUIET_LINE) await expect(page.getByText(QUIET_LINE)).toBeVisible(); else await expect(page.locator("#quiet")).toBeHidden();
  await page.locator("#heard button").first().click();
  await settle(page);
  await tap(page, "Khỏi đoán, lật luôn");
  await expect(page.locator("#reply")).toBeInViewport({ ratio: 1 });
});

test("the whole way works with the keyboard and without motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await start(page);
  const press = async locator => { await settle(page); await locator.focus(); await page.keyboard.press("Enter"); };
  await press(page.locator("#heard button").nth(9));
  await expect(page.locator("#question")).toBeFocused();
  await press(page.locator("#choices button").nth(1));
  await expect(page.locator("#back h2")).toBeFocused();
  expect(await page.locator(".turned").evaluate(node => node.getAnimations().length)).toBe(0);
  await press(page.getByRole("button", { name: "Rồi sao nữa?" }));
  await expect(page.locator("#rule")).toBeFocused();
});
