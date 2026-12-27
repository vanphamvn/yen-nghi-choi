// Tin hay xạo? (/choi/tin-hay-xao/): the approved wording, fair rounds, and nothing stored or sent.
// Run without dependencies: node --test tests/tin-hay-xao.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { outcome, ENDINGS, ALL_SKIPPED, NO_MISS } from "../choi/tin-hay-xao/rules.js";
import { SHEETS, FACES } from "../choi/tin-hay-xao/art.js";
import { PANELS } from "../choi/tin-hay-xao/panels.js";
import { drawPicture } from "../choi/truyen-tranh/truyen-tranh.js";
import numbers from "../choi/tin-hay-xao/topics/con-so.js";
import sources from "../choi/tin-hay-xao/topics/ai-noi.js";
import tricks from "../choi/tin-hay-xao/topics/chieu-tro.js";
import { offline } from "../tools/offline.mjs";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const dir = "choi/tin-hay-xao/";
const topics = [numbers, sources, tricks];
const doc = read("docs/teen-corner/tin-hay-xao-rounds.md");

test("every round is word for word the approved one", () => {
  const approved = new Map(doc.split("\n").filter(row => /^\| (CS|AN|CT)\d \|/.test(row)).map(row => { const cells = row.split("|").map(cell => cell.trim()); return [cells[1], cells]; }));
  const rounds = topics.flatMap(topic => topic.rounds);
  assert.equal(rounds.length, 18);
  assert.equal(approved.size, 18);
  for (const round of rounds) {
    const [, , post, answer, hidden, line, trick] = approved.get(round.id);
    assert.ok(post.includes(round.claim), round.id + " claim");
    assert.equal(round.real, answer === "Tin", round.id + " answer");
    assert.equal(round.hidden, hidden, round.id);
    assert.equal(round.line, line, round.id);
    assert.equal(round.trick ?? "", trick, round.id);
  }
  for (const topic of topics) {
    assert.ok(doc.includes("> " + topic.idea), topic.id + " idea");
    assert.ok(doc.includes(`> Muốn đọc thêm: *${topic.book}*, ${topic.author}`), topic.id + " book");
  }
  for (const line of [...ENDINGS, ALL_SKIPPED, NO_MISS]) assert.ok(doc.includes(line), line);
});

test("half the posts are true, in a different order per topic, so one answer never wins", () => {
  const orders = topics.map(topic => topic.rounds.map(round => round.real));
  for (const order of orders) assert.equal(order.filter(Boolean).length, 3);
  assert.equal(new Set(orders.map(String)).size, 3);
  for (const topic of topics) assert.equal(outcome(topic.rounds, Array(6).fill(false)).right, 3);
});

test("the endings follow the answers", () => {
  const { rounds } = numbers;
  const truth = rounds.map(round => round.real);
  const miss = (...at) => truth.map((real, index) => at.includes(index) ? !real : real);
  assert.deepEqual([miss(), miss(0), miss(0, 1), miss(0, 1, 2, 3)].map(answers => outcome(rounds, answers).line), [ENDINGS[3], ENDINGS[2], ENDINGS[1], ENDINGS[0]]);
  assert.equal(outcome(rounds, truth).trick, "");
  assert.equal(outcome(rounds, miss(3)).trick, "Chiêu gạt được bạn: Giấu khúc đầu.");
  assert.equal(outcome(rounds, miss(1)).trick, "Chưa chiêu nào gạt được bạn. Có tin thiệt mà bạn ngờ oan.");
  assert.equal(outcome(rounds, Array(6).fill(null)).line, ALL_SKIPPED);
  assert.equal(outcome(rounds, [truth[0], ...Array(5).fill(null)]).line, NO_MISS);
});

test("every round has both halves of its sheet and a face", () => {
  for (const round of topics.flatMap(topic => topic.rounds)) {
    assert.equal(SHEETS[round.id].length, 2, round.id);
    assert.ok(FACES[round.face], round.id);
  }
});

test("every round has a comic panel that draws at any size, and shows nothing of the answer before it opens", () => {
  const words = svg => [...svg.matchAll(/<text[^>]*>([^<]*)</g)].map(match => match[1]);
  for (const { id } of topics.flatMap(topic => topic.rounds)) {
    const panel = PANELS[id];
    assert.ok(existsSync(new URL("choi/truyen-tranh/tranh/" + panel.place + ".webp", root)), id);
    for (const [W, H] of [[296, 176], [366, 300], [1150, 480]]) for (const t of [0, .5, 1]) assert.doesNotMatch(drawPicture(panel, t, W, H), /NaN|undefined|Infinity/, id + " " + t);
    const [before, after] = [0, 1].map(t => drawPicture(panel, t, 366, 300));
    assert.notEqual(before, after, id + " the panel does something");
    assert.ok(!words(before).includes("Chỉ cho coi khúc này."), id);
  }
  const start = id => words(drawPicture(PANELS[id], 0, 366, 300)).join("|"), end = id => words(drawPicture(PANELS[id], 1, 366, 300)).join("|");
  for (const [id, secret] of [["CS1", "98 ly"], ["CS2", "Hôm qua: 1 gang"], ["CS3", "9 khách bà con"], ["CS6", "Hôm qua: 2 viên"], ["AN5", "Vịt đăng"], ["CT4", "trống"], ["CT6", "Dép nè"]]) {
    assert.ok(!start(id).includes(secret), id);
    assert.ok(end(id).includes(secret), id);
  }
});

test("nothing is stored, sent or typed, and every local file exists", () => {
  const files = [...readdirSync(new URL(dir, root)).filter(name => /\.(js|html|css)$/.test(name)), ...readdirSync(new URL(dir + "topics/", root)).map(name => "topics/" + name)];
  const all = files.map(name => read(dir + name)).join("\n");
  assert.doesNotMatch(all, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|<form|<textarea|type="text"/);
  assert.doesNotMatch(all, /(?<!\p{L})anh(?!\p{L})|cục yên/iu);
  const html = read(dir + "index.html");
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]+\.\w+)"/g)) assert.ok(existsSync(new URL(path.slice(1), root)), path);
  for (const [, id] of read(dir + "game.js").matchAll(/element\("([^"]+)"\)/g)) assert.ok(html.includes(`id="${id}"`), "missing #" + id);
  assert.ok(html.includes('href="/choi/"'));
  assert.equal(read("choi/index.html").includes('href="/choi/tin-hay-xao/"'), !offline("/choi/tin-hay-xao/"));
  assert.ok(existsSync(new URL(dir + "to-giay.svg", root)));
});

test("the end screen opens the shelf page of the same book", () => {
  for (const topic of topics) {
    const page = read("choi/doc-sach/" + topic.shelf + "/index.html");
    assert.ok(page.includes("<title>" + topic.book + " "), topic.book);
    assert.ok(read("choi/doc-sach/index.html").includes('href="/choi/doc-sach/' + topic.shelf + '/"'), topic.book + " on the shelf");
  }
});
