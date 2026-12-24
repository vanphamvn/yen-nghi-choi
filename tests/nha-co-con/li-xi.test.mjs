// Để con giữ lì xì (/nha-co-con/li-xi/): node --test tests/nha-co-con/li-xi.test.mjs
// Only what is special to this tool. What every tool must do is checked in chung.test.mjs and chung.spec.mjs.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { AMOUNTS, PILES, BAGS, THINGS, TET, total, groups, inBag, tell, missing, months, rest, grow, english, season } from "../../nha-co-con/li-xi/rules.js";
import { BAG_PICTURES, PICTURES } from "../../nha-co-con/li-xi/art.js";

const read = p => readFileSync(new URL("../../nha-co-con/li-xi/" + p, import.meta.url), "utf8");
const html = read("index.html"), words = html + read("page.js") + read("rules.js") + read("the.json");

test("the piles use everyday amounts, need sorting, and count up right", () => {
  for (const pile of PILES) {
    assert.ok(pile.every(value => AMOUNTS.includes(value)));
    assert.ok(pile.length >= 3, "one token for each envelope, if the child wants that");
    assert.equal(groups(pile).reduce((sum, [value, many]) => sum + value * many, 0), total(pile));
    assert.ok(groups(pile).some(([, many]) => many > 1), "something to put together");
  }
  assert.equal(total(PILES[0]), 50000);
  assert.equal(new Set(PILES.map(total)).size, PILES.length);
});

test("whatever the child decides, no money is lost and no envelope is required", () => {
  const pile = PILES[0];
  assert.equal(tell(pile, [0, 1, 1, 2]), "Con xài 10.000đ, để dành 30.000đ, mua quà 10.000đ.");
  assert.equal(tell(pile, [0, 1, 0, 1]), "Con xài 20.000đ, để dành 30.000đ.");
  assert.equal(tell(pile, [0, 0, 0, 0]), "Con xài hết 50.000đ.");
  for (const put of [[0, 1, 2, 0], [2, 2, 2, 2], [1, 0, 1, 0]]) assert.equal(BAGS.reduce((sum, _, i) => sum + total(inBag(pile, put, i)), 0), total(pile));
});

test("adding month by month and dividing on paper give the same answer", () => {
  for (const it of THINGS) {
    const steps = grow(it), n = months(it);
    assert.equal(steps.length, n + 1);
    assert.ok(steps.at(-1) >= it.price && steps.at(-2) < it.price, it.vi);
    assert.equal(Math.floor(missing(it) / it.more) + (rest(it) ? 1 : 0), n);
  }
  assert.deepEqual(THINGS.map(months), [3, 4, 3, 12]);
  assert.ok(THINGS.some(rest) && !rest(THINGS[0]), "the first sum comes out even, a later one does not");
});

test("every thing and envelope has its picture, every sentence its sound", () => {
  assert.deepEqual(Object.keys(PICTURES).sort(), THINGS.map(it => it.id).sort());
  assert.deepEqual(Object.keys(BAG_PICTURES).sort(), BAGS.map(it => it.id).sort());
  for (const id of [...THINGS.map(it => it.id), "con-giu"]) assert.ok(existsSync(new URL(`../../nha-co-con/li-xi/tieng/${id}.m4a`, import.meta.url)), id);
  assert.equal(english(THINGS[3]), "I'm saving for a bike.");
});

test("the page speaks about Tết only around Tết", () => {
  assert.equal(season(new Date(2026, 11, 24)), "");
  assert.match(season(new Date(2027, 0, 15)), /^Sắp Tết/);
  assert.match(season(new Date(2027, 1, 5, 23, 59)), /^Sắp Tết/);
  assert.match(season(new Date(2027, 1, 6)), /^Mới Tết xong/);
  assert.match(season(new Date(2027, 1, 27)), /^Mới Tết xong/);
  assert.equal(season(new Date(2027, 2, 15)), "");
  assert.match(season(new Date(2028, 0, 20)), /^Sắp Tết/);
  assert.equal(season(new Date(2035, 1, 1)), "", "after the last known date the all-year words stay");
  assert.ok(TET.every((day, i) => !i || day > TET[i - 1]));
  assert.ok(!/Tết/.test(html), "the page itself is written for the whole year");
});

// Images of real money are regulated, and this page is no place for official facts.
test("play money is round tokens, never a drawn banknote, and the page states no law", () => {
  const css = read("li-xi.css");
  assert.match(css.match(/\n\.token\{[^}]+\}/)[0], /border-radius:50%/);
  assert.ok(!/class(Name)?[=:] ?["'`]note|\/goi-nuoc\/art|\/mot-tuan\//.test(read("page.js") + read("art.js")));
  assert.doesNotMatch(words, /theo luật|nghị định|quy định|bị phạt|tiền phạt|đủ tuổi|\b11[1-5]\b/i);
});

test("no place to type an amount, no gambling, no bank, and the money is called made up", () => {
  assert.ok(!/<textarea|<select|contenteditable|<input(?! type="radio" name="step")/.test(html) && !/"input"|prompt\(/.test(read("page.js")));
  assert.doesNotMatch(words, /bầu cua|lô tô|vé số|cá cược|lãi|ngân hàng|đầu tư|tiết kiệm online/i);
  assert.match(html, /Tập bằng tiền Yên bịa trước/);
  assert.match(html, /Tiền với giá trong trò này là Yên bịa cho con tập, không phải mức nên có/);
});
