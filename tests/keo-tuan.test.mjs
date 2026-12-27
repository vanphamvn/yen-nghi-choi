// Kèo của tuần (/choi/keo-tuan/): the Monday change in Vietnam time, running out of dares, approved wording only.
// Run without dependencies: node --test tests/keo-tuan.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { DARES } from "../choi/keo-tuan/keo.js";
import { weekAt, askedWeek, shown, nextMonday, souvenirText } from "../choi/keo-tuan/week.js";

const ONLINE = false; // owner, 27/12/2026: hidden from visitors. See docs/teen-corner/keo-tuan.md
const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const dir = "choi/keo-tuan/";
const html = read(dir + "index.html");
const files = readdirSync(new URL(dir, root)).map(name => read(dir + name)).join("\n");
const plan = read("docs/teen-corner/COVERAGE-PLAN.md");
const doc = read("docs/teen-corner/keo-tuan.md");
const week = moment => weekAt(DARES, Date.parse(moment));
const today = (number, dares = DARES) => shown(dares, number)[0];

test("the dare changes at midnight between Sunday and Monday in Vietnam", () => {
  assert.equal(week("2027-01-03T23:59:59.999+07:00"), 1);
  assert.equal(week("2027-01-04T00:00:00+07:00"), 2);
  assert.equal(week("2027-01-10T23:59:59.999+07:00"), 2);
  assert.equal(week("2027-01-11T00:00:00+07:00"), 3);
  // the same two moments, as a clock in London or New York writes them
  assert.equal(week("2027-01-03T16:59:59Z"), 1);
  assert.equal(week("2027-01-03T12:00:00-05:00"), 2);
});

test("the phone's timezone changes nothing", () => {
  const moments = ["2027-01-03T16:59:59Z", "2027-01-03T17:00:00Z", "2027-03-28T17:00:00Z", "2027-10-31T16:59:59Z"].map(at => Date.parse(at));
  const before = process.env.TZ, offsets = new Set();
  for (const TZ of ["Asia/Ho_Chi_Minh", "Pacific/Kiritimati", "Pacific/Pago_Pago", "America/New_York", "Europe/Berlin", "UTC"]) {
    process.env.TZ = TZ;
    offsets.add(new Date(moments[0]).getTimezoneOffset());
    assert.equal(moments.map(at => weekAt(DARES, at) + " " + nextMonday(DARES, weekAt(DARES, at))).join(), "1 4/1,2 11/1,14 5/4,44 1/11", TZ);
  }
  if (before === undefined) delete process.env.TZ; else process.env.TZ = before;
  assert.equal(offsets.size, 6, "the timezone really changed");
});

test("before the first Monday the first dare is already there, with a true date for the next one", () => {
  for (const early of ["2026-12-23T12:00:00+07:00", "2020-01-01T00:00:00Z"]) assert.equal(week(early), 1);
  assert.equal(today(1), DARES[0]);
  assert.equal(nextMonday(DARES, 1), "4/1");
});

test("each dare gets its own week, then they go round again and the page is never empty", () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8, 9].map(number => DARES.indexOf(today(number))), [0, 1, 2, 3, 0, 1, 2, 3, 0]);
  for (let number = 1; number <= 300; number++) {
    const list = shown(DARES, number);
    assert.ok(list[0].words);
    assert.equal(new Set(list).size, list.length, "no dare twice");
    assert.equal(list.length, Math.min(number, DARES.length));
  }
  assert.ok(today(week("2060-06-01T00:00:00Z")).words);
});

test("'Kèo khác' goes back in time and never gives away a dare that has not come yet", () => {
  assert.deepEqual(shown(DARES, 3).map(dare => DARES.indexOf(dare)), [2, 1, 0]);
  assert.deepEqual(shown(DARES, 6).map(dare => DARES.indexOf(dare)), [1, 0, 3, 2]);
});

test("a dare added later takes its own Monday and changes no week before it", () => {
  const tet = { monday: "2027-02-08", seconds: 30, words: "Tết" }; // week 7
  const more = [...DARES, tet];
  for (let number = 1; number < 7; number++) assert.equal(today(number, more), today(number));
  assert.equal(today(7, more), tet);
  assert.deepEqual([8, 9, 10, 11].map(number => more.indexOf(today(number, more))), [2, 3, 0, 1]);
  assert.equal(today(12, more), tet);
});

test("the preview only takes sensible week numbers", () => {
  assert.equal(askedWeek("?tuan=3"), 3);
  assert.equal(askedWeek("?theme=noel&tuan=12"), 12);
  for (const bad of ["", "?tuan=", "?tuan=0", "?tuan=-1", "?tuan=1.5", "?tuan=abc", "?tuan=99999", "?tuan=9999", "?tuan=1e3", "?tuan=<b>"]) assert.equal(askedWeek(bad), 0, bad);
});

test("the list is in order, one dare per Monday, with a length each", () => {
  for (const { monday, seconds, words } of DARES) {
    assert.equal(new Date(monday + "T00:00:00Z").getUTCDay(), 1, monday);
    assert.ok(Number.isInteger(seconds) && seconds >= 5 && seconds <= 60 && words);
    const [year, month, day] = monday.split("-").map(Number);
    assert.ok(doc.includes(`| ${day}/${month}/${year} | ${seconds} | ${words} |`), words);
  }
  assert.deepEqual(DARES.map(dare => dare.monday), [...new Set(DARES.map(dare => dare.monday))].sort());
  assert.equal(DARES[3].seconds, 15);
});

test("only the approved dares are on the page", () => {
  const approved = [...plan.matchAll(/^\| \d \| ([^|]+) \|$/gm)].map(row => row[1]);
  const spare = [...plan.matchAll(/^\| Spare \| ([^|]+) \|$/gm)].map(row => row[1]);
  assert.equal(approved.length, 4);
  assert.equal(spare.length, 2);
  assert.deepEqual(DARES.slice(0, 4).map(dare => dare.words), approved);
  for (const words of spare) assert.ok(!files.includes(words), words);
});

test("the picture to keep carries the dare and the day in Vietnam, and nothing about who played", () => {
  assert.deepEqual(souvenirText(DARES[1], Date.parse("2027-01-04T17:30:00Z")), { name: "yen-keo-tuan-2027-01-05", eyebrow: "Góc chơi của Yên", title: "Kèo của tuần", line: DARES[1].words, date: "05/01/2027" });
  assert.ok(doc.includes("Góc chơi của Yên"));
  for (const { words } of DARES) assert.ok(words.length <= 90, words); // what the picture has room for
});

test("no camera, no microphone, nothing to fill in, nothing stored or sent, no mascot", () => {
  assert.doesNotMatch(files, /getUserMedia|mediaDevices|capture=|<input|<form|<textarea|contenteditable/i);
  assert.doesNotMatch(files, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket/);
  assert.doesNotMatch(files, /cục yên|new Audio|AudioContext|vibrate/iu);
});

test("every word on the page is in the document, and every local file exists", () => {
  const words = [...html.matchAll(/<(?:h1|button|a class="back")[^>]*>([^<]+)</g)].map(match => match[1]);
  const said = [...read(dir + "page.js").matchAll(/"((?:\p{Lu}\p{L}*)(?: [^"]*)?)"/gu)].map(match => match[1]);
  assert.ok(words.length === 6 && said.length >= 5, words + " / " + said);
  for (const text of [...words, ...said]) assert.ok(doc.includes(text), text);
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]+\.\w+)"/g)) assert.ok(existsSync(new URL(path.slice(1), root)), path);
  assert.ok(existsSync(new URL(dir + "keo.svg", root)));
});

test("visitors reach the page only while it is online: card, sitemap and both hosts", () => {
  assert.equal(/<ul class="games">\s*<li><a class="card" href="\/choi\/keo-tuan\/"/.test(read("choi/index.html")), ONLINE, "first card in Góc chơi");
  assert.equal(read("choi/index.html").includes("/choi/keo-tuan/"), ONLINE);
  assert.equal(read("sitemap.xml").includes("<loc>https://yencafeday.com/choi/keo-tuan/</loc>"), ONLINE);
  assert.equal(/^\/choi\/keo-tuan$/m.test(read(".vercelignore")), !ONLINE);
  assert.equal(/from = "\/choi\/keo-tuan\/\*"\n {2}to = "\/404\.html"\n {2}status = 404\n {2}force = true/.test(read("netlify.toml")), !ONLINE);
});
