// Một tuần 200.000đ (/choi/mot-tuan/): documented wording, honest sums, and nothing stored or sent.
// Run without dependencies: node --test tests/mot-tuan.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { SCENES, DAYS, START, IDEA, BOOK, AUTHOR } from "../choi/mot-tuan/week.js";
import { PICTURES, PLACES, wallet, cover, front, token } from "../choi/mot-tuan/art.js";
import { plan, left, verdict, leak, pieces, money, SHOWN } from "../choi/mot-tuan/rules.js";
import { offline } from "../tools/offline.mjs";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const dir = "choi/mot-tuan/";
const doc = read("docs/teen-corner/mot-tuan-200k.md");
const shuffle = list => list.map(item => [Math.random(), item]).sort((a, b) => a[0] - b[0]).map(([, item]) => item);

test("the page says what the document says", () => {
  for (const scene of SCENES) for (const [name, cost, after] of scene.options)
    assert.ok(doc.includes(`| ${scene.id} | ${DAYS[scene.day]} | ${scene.ask} | ${name} | ${money(cost)} | ${after} |`), scene.id + " " + name);
  assert.ok(doc.includes("> " + IDEA));
  assert.ok(doc.includes(`> Muốn đọc thêm: *${BOOK}*, ${AUTHOR}`));
});

test("every week has ten different scenes, in order, with every day in it", () => {
  for (let run = 0; run < 300; run++) {
    const week = plan(shuffle);
    assert.equal(week.length, SHOWN);
    assert.equal(new Set(week.map(scene => scene.id)).size, SHOWN);
    assert.equal(new Set(week.map(scene => scene.day)).size, DAYS.length);
    assert.deepEqual(week.map(scene => scene.day), week.map(scene => scene.day).sort());
    const cheap = week.reduce((sum, scene) => sum + Math.min(...scene.options.map(option => option[1])), 0);
    assert.ok(cheap < START, "a careful week can always be finished");
  }
});

test("prices can be guessed on the slider and paid in play money", () => {
  for (const [, cost] of SCENES.flatMap(scene => scene.options)) assert.equal(cost % 5, 0);
  for (let amount = 0; amount <= START; amount += 5) assert.equal(pieces(amount).reduce((sum, value) => sum + value, 0), amount);
});

test("the sums and the closing lines are right", () => {
  const spent = [["Bánh mì thịt", 20], ["Viết thường", 5], ["Mua áo mưa", 10], ["Đứng ngửi", 0], ["Mua một bịch", 15]];
  assert.equal(left(spent), 150);
  assert.equal(leak(spent), "3 món lặt vặt cộng lại là 30.000đ. Hơn cả “Bánh mì thịt”.");
  assert.equal(leak([["Đi coi phim", 60], ["a", 5], ["b", 5]]), "2 món lặt vặt cộng lại là 10.000đ.");
  assert.equal(leak([["a", 5], ["b", 10]]), "2 món lặt vặt cộng lại là 15.000đ.");
  assert.equal(leak([["a", 5], ["b", 0]]), "");
  assert.equal(leak([]), "");
  assert.match(verdict(50, 50), /^Trúng phóc/);
  assert.match(verdict(60, 50), /^Lệch có 10\.000đ/);
  assert.match(verdict(100, 45), /^Bạn đoán dư 55\.000đ/);
  assert.match(verdict(20, 50), /^Còn nhiều hơn bạn đoán 30\.000đ/);
});

test("nothing is stored, sent or typed, and every local file exists", () => {
  const all = readdirSync(new URL(dir, root)).filter(name => /\.(js|html|css)$/.test(name)).map(name => read(dir + name)).join("\n");
  assert.doesNotMatch(all, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|<form|<textarea|type="text"/);
  assert.doesNotMatch(all, /(?<!\p{L})anh(?!\p{L})|cục yên/iu);
  const html = read(dir + "index.html");
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]+\.\w+)"/g)) assert.ok(existsSync(new URL(path.slice(1), root)), path);
  for (const [, id] of read(dir + "game.js").matchAll(/element\("([^"]+)"\)/g)) assert.ok(html.includes(`id="${id}"`), "missing #" + id);
  assert.equal(read("choi/index.html").includes('href="/choi/mot-tuan/"'), !offline("/choi/mot-tuan/"));
  assert.ok(existsSync(new URL(dir + "vi.svg", root)));
  const art = read(dir + "art.js");
  for (const scene of SCENES) assert.match(art, new RegExp(`^  ${scene.id}: picture`, "m"));
});

test("money is a round token with the amount, never a slip of paper, also in the picture of the card", () => {
  for (const value of [100, 50, 20, 10, 5]) {
    assert.match(token(value, 0), /<circle/);
    assert.doesNotMatch(token(value, 0), /<rect/);
    assert.equal(token(value, 0).replace(/<[^>]+>/g, ""), String(value)); // the page test adds these up
  }
  for (const [, inner] of read(dir + "vi.svg").matchAll(/<g transform="[^"]*">((?:(?!<\/g>).)*)<text[^>]*>\d+<\/text>/g)) assert.doesNotMatch(inner, /<rect/);
  assert.deepEqual([...cover.matchAll(/<text[^>]*>(\d+)</g)].reduce((sum, [, value]) => sum + Number(value), 0), START);
});

test("the shut wallet is one fixed drawing, so it cannot show what is left", () => {
  assert.equal(typeof wallet, "string");
  assert.equal(typeof front, "string");
  assert.doesNotMatch(wallet + front, /<text/);
  const page = read(dir + "index.html"), play = page.slice(page.indexOf('<section id="play"'), page.indexOf('<section id="end"'));
  assert.doesNotMatch(play, /id="notes"/);
});

test("every scene has a drawing at a painted place that exists", () => {
  for (const { id } of SCENES) {
    assert.match(PICTURES[id], /^<svg viewBox="0 0 320 200"/);
    assert.doesNotMatch(PICTURES[id], /NaN|undefined/);
    assert.ok(existsSync(new URL(`choi/truyen-tranh/tranh/${PLACES[id][0]}.webp`, root)), id);
  }
});

test("the end screen opens the shelf page of the book it names", () => {
  assert.ok(read("choi/mot-tuan/index.html").includes('href="/choi/doc-sach/dollars-and-sense/"'));
  assert.ok(read("choi/doc-sach/dollars-and-sense/index.html").includes("<title>" + BOOK + " "));
});
