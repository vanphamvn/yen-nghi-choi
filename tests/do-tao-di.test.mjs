// Đố tao đi: the coming-back rule, the typed text, and the promises to visitors.
// Run without dependencies: node --test tests/do-tao-di.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { MOST, clean, written, newRound, answered } from "../choi/do-tao-di/rules.js";
import { bigCup, smallCups, handOver } from "../choi/do-tao-di/art.js";

const dir = new URL("../choi/do-tao-di/", import.meta.url);
const read = name => readFileSync(new URL(name, dir), "utf8");
const all = readdirSync(dir).map(read).join("\n");

function play(count, misses) { // misses: how often each question is missed before it is got
  const left = [...misses], asked = [];
  let round = newRound(count);
  while (round.row.length) {
    const now = round.row[0];
    asked.push(now);
    round = answered(round, left[now]-- <= 0);
    assert.ok(asked.length < 200, "the round ends");
  }
  return { asked, round };
}

test("without a miss every question is asked once, in the order it was written", () => {
  assert.deepEqual(play(5, [0, 0, 0, 0, 0]).asked, [0, 1, 2, 3, 4]);
});

test("a missed question comes back after all the others, as often as it is missed", () => {
  assert.deepEqual(play(5, [0, 1, 0, 2, 0]).asked, [0, 1, 2, 3, 4, 1, 3, 3]);
  assert.deepEqual(play(3, [1, 1, 1]).asked, [0, 1, 2, 0, 1, 2]);
  assert.deepEqual(play(1, [2]).asked, [0, 0, 0]);
});

test("for every pattern of misses the round ends when each question was got exactly once", () => {
  for (let count = 1; count <= MOST; count++) for (let code = 0; code < 3 ** count; code++) {
    const misses = Array.from({ length: count }, (_, at) => Math.floor(code / 3 ** at) % 3);
    const { asked, round } = play(count, misses);
    assert.deepEqual([...round.done].sort(), newRound(count).row);
    misses.forEach((missed, at) => assert.equal(asked.filter(one => one === at).length, missed + 1));
    assert.deepEqual([...round.back].sort(), misses.flatMap((missed, at) => missed ? [at] : []));
  }
});

test("a round is never changed in place, and an answer after the end does nothing", () => {
  const start = Object.freeze({ row: Object.freeze([0, 1]), done: Object.freeze([]), back: Object.freeze([]) });
  assert.deepEqual(answered(start, false), { row: [1, 0], done: [], back: [0] });
  const over = newRound(0);
  assert.deepEqual(answered(over, true), over);
});

test("typed text keeps its accents, signs and emoji, and loses only what nobody can see", () => {
  assert.equal(clean("  Nghiêng\n ngả\t khuỷu  tay "), "Nghiêng ngả khuỷu tay");
  assert.equal(clean("Tiếng Việt".normalize("NFD")), "Tiếng Việt");
  assert.equal(clean("H₂O → 👩‍🔬 <b>&amp;"), "H₂O → 👩‍🔬 <b>&amp;");
  assert.equal(clean("a\u202Eb\u200Bc\u0007"), "abc");
  for (const empty of ["", "  \n ", "\u200B\u2060", "\u0301"]) assert.equal(written(empty), false, JSON.stringify(empty));
  for (const full of ["5", "?", "ô", "👍", "√"]) assert.equal(written(full), true, full);
});

test("the row of cups shows who waits and who is done, and not how often somebody missed", () => {
  const never = answered(newRound(2), true), missed = answered(answered(newRound(2), false), true);
  assert.equal(smallCups({ row: [1], done: [0] }), smallCups(never));
  assert.equal(smallCups(missed), smallCups(never));
  assert.equal((smallCups(newRound(5)).match(/<svg/g) || []).length, 5);
  for (const drawing of [bigCup, handOver, smallCups(never)]) assert.doesNotMatch(drawing, /NaN|undefined/);
});

test("nothing is stored or sent, and typed text is never read as HTML", () => {
  assert.doesNotMatch(all, /localStorage|sessionStorage|document\.cookie|indexedDB|\bcaches\b|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|<form|navigator\.|postMessage/);
  assert.match(read("index.html"), /connect-src 'none'; form-action 'none'/);
  assert.doesNotMatch(read("game.js"), /insertAdjacentHTML|outerHTML|document\.write|setHTML|\beval\b/);
  for (const [, value] of read("game.js").matchAll(/innerHTML = ([^;]+);/g)) assert.match(value, /^(bigCup|handOver|smallCups\(round\))$/);
  for (const [, state] of read("game.js").matchAll(/history\.(?:push|replace)State\(([^)]*)\)/g)) assert.equal(state, '{ doTaoDi: true }, ""');
  assert.equal((read("index.html").match(/<textarea[^>]*autocomplete="off" spellcheck="false"/g) || []).length, 2); // no old text after a reload, no spelling service
});

test("no marks, no praise or scolding, no subject question of our own, no mascot", () => {
  assert.doesNotMatch(all, /điểm|xếp hạng|kỷ lục|giỏi|xuất sắc|hay quá|(?<!\p{L})(?:dở|tệ|sai)(?!\p{L})|trật|ví dụ|placeholder|Cục Yên/iu);
  assert.match(read("index.html"), /Đóng trang là mất câu hỏi/);
});

test("the page waits for the owner's approval: hidden from Google and not in the list of games", () => {
  assert.match(read("index.html"), /<meta name="robots" content="noindex">/);
  for (const page of ["../index.html", "../../sitemap.xml"]) assert.doesNotMatch(read(page), /do-tao-di/, page);
});
