// Còn sớm chán (/choi/con-som-chan/): documented wording, a bag that can always be packed, receipts that add up.
// Run without dependencies: node --test tests/con-som-chan.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import * as story from "../choi/con-som-chan/story.js";
import { draw, strip } from "../choi/con-som-chan/art.js";
import { pack, tap, tickets, receipt, time, kind, compare } from "../choi/con-som-chan/rules.js";
import { offline } from "../tools/offline.mjs";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const dir = "choi/con-som-chan/";
const doc = read("docs/teen-corner/con-som-chan.md");
const html = read(dir + "index.html");

test("the page says what the document says", () => {
  const { BAGS, ORDER, ...said } = story;
  const words = value => typeof value === "string" ? [value] : Object.values(value).flatMap(words);
  for (const text of words(said)) assert.ok(doc.includes(text) || text === "hộp màu", text);
  const body = html.slice(html.indexOf("<main"), html.indexOf("</main>")).replace(/<noscript>.*?<\/noscript>|<header.*?<\/header>/gs, "").replace(/<\/?a[^>]*>/g, "");
  for (const text of body.split(/<[^>]+>/).map(part => part.trim()).filter(Boolean)) assert.ok(doc.includes(text), text);
});

test("any order of taps packs the bag, and nothing goes in while the cat is in there", () => {
  const things = ["meo", "sach", "tap", "binh", "ao", "mau", "goi", "non", "dep", "cap"];
  let seed = 7;
  const random = max => (seed = seed * 48271 % 2147483647) % max;
  for (let game = 0; game < 400; game++) {
    const state = pack(game % 2), pool = things.filter(thing => thing !== "mau" || game % 2);
    let taps = 0;
    while (!state.done && taps++ < 600) {
      const open = pool.filter(thing => (thing !== "meo" || state.cat === "tap") && (!(thing in story.THINGS) || state.left.has(thing)));
      const before = state.left.size, inside = state.cat === "cap";
      assert.ok(story.ORDER.includes(tap(state, open[random(open.length)])));
      assert.ok(state.words);
      if (inside) assert.equal(state.left.size, before);
    }
    assert.ok(state.done, "finished in " + taps);
    assert.equal(state.left.size, 0);
  }
});

test("the pen is in the last place you look, whichever that is, as the page confesses", () => {
  for (const order of [["goi", "non", "dep"], ["dep", "goi", "non"], ["non", "dep", "goi"]]) {
    const state = pack(0);
    order.forEach((spot, at) => { assert.ok(state.left.has("but")); assert.equal(tap(state, spot), "but"); if (at === 0) { tap(state, spot); assert.equal(state.words, story.LOOKED); } });
    assert.ok(!state.left.has("but"));
  }
  assert.match(story.CHEAT, /ăn gian/);
});

test("every receipt adds up, and times read naturally", () => {
  for (const spent of [{ sach: 400, meo: 10400, khoa: 3300 }, { sach: 499, meo: 499, but: 499 }, { sach: 5 }, { sach: 1999.9, but: 60500, mau: 1500 }]) {
    const { total, rows } = receipt(spent);
    assert.equal(rows.reduce((sum, row) => sum + row.seconds, 0), total);
    assert.ok(rows.every(row => row.seconds >= 0) && total >= 1);
  }
  assert.deepEqual([5, 60, 90, 125, 600].map(time), ["5 giây", "1 phút", "1 phút rưỡi", "2 phút 5 giây", "10 phút"]);
});

test("both guesses are compared honestly, also when the second was worse", () => {
  const run = (guess, total) => ({ guess, total });
  assert.deepEqual([[20, 43], [43, 20], [20, 22], [20, 20]].map(pair => kind(run(...pair))), ["over", "under", "near", "near"]);
  assert.equal(compare(run(20, 43), run(45, 50)), "Lần hai đoán sát hơn 18 giây.");
  assert.equal(compare(run(20, 25), run(60, 40)), "Lần hai còn lệch hơn 15 giây. Mèo vui lắm.");
  assert.equal(compare(run(20, 25), run(45, 40)), "Hai lần lệch y như nhau.");
});

test("the end screen opens the shelf page of the book it names", () => {
  assert.ok(html.includes('<cite>Solving the Procrastination Puzzle</cite>') && html.includes('href="/choi/doc-sach/solving-the-procrastination-puzzle/"'));
  assert.ok(read("choi/doc-sach/solving-the-procrastination-puzzle/index.html").includes("<title>Solving the Procrastination Puzzle "));
});

test("slow players get tickets that fit", () => {
  assert.equal(Math.max(...tickets(0)), 180);
  assert.equal(Math.max(...tickets(400)), 600);
  for (const last of [0, 400]) assert.equal(tickets(last).length, 8);
});

test("the strip has one panel for every step, as wide as its seconds, and every thing has a drawing", () => {
  const rows = story.ORDER.map((step, at) => ({ step, seconds: at === 5 ? null : at * 3 }));
  assert.deepEqual([...strip(rows).matchAll(/<i class="(\w*)" style="--s:(\d+)/g)].map(([, name, seconds]) => name || Number(seconds)), [0, 3, 6, 9, 12, "unknown", 18]);
  const state = pack(1);
  for (const [thing, picture] of Object.entries(draw)) assert.match(picture(state), /^<svg viewBox=/, thing);
});

test("no visible clock, nothing stored, sent or typed, and every local file exists", () => {
  const all = readdirSync(new URL(dir, root)).filter(name => /\.(js|html|css)$/.test(name)).map(name => read(dir + name)).join("\n");
  assert.doesNotMatch(all, /setInterval|requestAnimationFrame|localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|<form|<textarea|<input/);
  assert.doesNotMatch(all, /(?<!\p{L})anh(?!\p{L})|cục yên/iu);
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]+\.\w+)"/g)) assert.ok(existsSync(new URL(path.slice(1), root)), path);
  for (const [, id] of read(dir + "game.js").matchAll(/element\("([^"]+)"\)/g)) assert.ok(html.includes(`id="${id}"`), "missing #" + id);
  assert.equal(read("choi/index.html").includes('href="/choi/con-som-chan/"'), !offline("/choi/con-som-chan/"));
  assert.ok(existsSync(new URL(dir + "cap.svg", root)));
});
