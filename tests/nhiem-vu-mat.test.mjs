// Nhiệm vụ mật (/choi/nhiem-vu-mat/): no mission twice in a row, the rules for missions, nothing stored or sent.
// Run without dependencies: node --test tests/nhiem-vu-mat.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { MISSIONS, JOKES, SAY, DRAW, deck } from "../choi/nhiem-vu-mat/viec.js";
import { envelope, lamp } from "../choi/nhiem-vu-mat/art.js";
import { offline } from "../tools/offline.mjs";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const dir = "choi/nhiem-vu-mat/";
const html = read(dir + "index.html");
const files = readdirSync(new URL(dir, root)).map(name => read(dir + name)).join("\n");
const doc = read("docs/teen-corner/nhiem-vu-mat.md");
const missions = MISSIONS.map(mission => mission.words);
const words = [...missions, ...JOKES.lot, ...JOKES.lo, ...Object.values(SAY), ...Object.values(DRAW)];
// the same "random" numbers on every run
const seeded = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

test("no mission and no joke comes twice in a row, and all of them come before one returns", () => {
  const dice = [() => 0, () => .5, () => 1 - Number.EPSILON, ...Array.from({ length: 200 }, (_, at) => seeded(at + 1))];
  for (const list of [missions, JOKES.lot, JOKES.lo, ["a", "b"]]) for (const random of dice) {
    const next = deck(list, random), drawn = Array.from({ length: list.length * 5 }, next);
    drawn.forEach((item, at) => assert.ok(at === 0 || item !== drawn[at - 1], item));
    for (let at = 0; at < drawn.length; at += list.length) assert.equal(new Set(drawn.slice(at, at + list.length)).size, list.length);
  }
  assert.equal(deck(["one"])(), "one");
});

test("the order really changes, and any mission can come first", () => {
  const firsts = new Set(Array.from({ length: 400 }, (_, at) => deck(missions, seeded(at * 7919 + 1))()));
  assert.equal(firsts.size, missions.length);
});

test("about twelve different missions, short enough to keep in your head", () => {
  assert.equal(new Set(missions).size, 12);
  for (const text of missions) assert.ok(text.length <= 70, text);
  for (const list of Object.values(JOKES)) assert.ok(new Set(list).size >= 6);
  for (const given of ["Rửa chén trước khi có ai kêu.", "Cắm sạc giùm điện thoại của má.", "Châm đầy bình nước, không ai hay.", "Xếp dép trước cửa cho ngay. Coi ai để ý đầu tiên."]) assert.ok(missions.includes(given), given);
});

test("missions stay safe, fit any home and leave private things alone", () => {
  for (const text of missions) assert.doesNotMatch(text, /(?<!\p{L})(dao|kéo|lửa|bếp|nấu ăn|chiên|leo|trèo|thuốc|sông|ao|ra đường|người lạ|tin nhắn|tiền|ví|nhật ký|mật khẩu|giấu|nói dối|giả bộ)(?!\p{L})/iu, text);
  for (const text of missions) assert.doesNotMatch(text, /(?<!\p{L})(ba|bố|cha|anh|chị|em|phòng|sân|lầu)(?!\p{L})/iu, text);
  assert.equal(missions.filter(text => /(?<!\p{L})(má|mẹ)(?!\p{L})/iu.test(text)).length, 1);
});

test("no preaching, no praise, no score, no promise, no mascot, and not the name of the other game", () => {
  for (const text of [...words, html]) assert.doesNotMatch(text, /ngoan|giỏi|hiếu thảo|lười|bừa bộn|bài học|điểm|chuỗi|cấp độ|nghiên cứu|khoa học|cục yên|có ai thấy/iu, text);
  assert.match(SAY.rule, /nói thiệt/); // only the deed is secret
  assert.doesNotMatch(read(dir + "page.js"), /\+\+|\+= ?1|score|streak|count/i);
});

test("nothing stored or sent, nothing to fill in, no outside host but the font", () => {
  assert.doesNotMatch(files, /localStorage|sessionStorage|document\.cookie|indexedDB|caches|pushState|replaceState|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|<input|<form|<textarea|contenteditable|getUserMedia|vibrate|Notification/);
  const hosts = new Set([...files.matchAll(/https?:\/\/([^/"'\s)]+)/g)].map(match => match[1]));
  assert.deepEqual([...hosts].sort(), ["fonts.googleapis.com", "fonts.gstatic.com", "yencafeday.com"]);
});

test("a mission links to a video only when that video exists", () => {
  const videos = read("choi/chua-ai-chi/index.html");
  const linked = MISSIONS.filter(mission => mission.video);
  assert.ok(linked.length);
  for (const { video, how } of linked) {
    assert.ok(how && videos.includes(`data-video="${video}"`), video);
    assert.ok(existsSync(new URL(`choi/chua-ai-chi/video/${video}.mp4`, root)), video);
  }
});

test("every word on the page is in the document for the owner, and every local file exists", () => {
  const fixed = [...html.matchAll(/<(?:h1|button|span|p|b)[^>]*>([^<]+)</g)].map(match => match[1].trim()).filter(Boolean);
  assert.ok(fixed.length >= 7, fixed.join(" / "));
  for (const text of [...words, ...fixed, ...MISSIONS.flatMap(mission => mission.how || []), "LỌT", "LỘ", "MẬT"]) assert.ok(doc.includes(text), text);
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]+\.\w+)"/g)) assert.ok(existsSync(new URL(path.slice(1), root)), path);
});

test("a draft stays out of search and off the sitemap until it is released", () => {
  if (offline("/choi/nhiem-vu-mat/")) return;
  assert.equal(/name="robots" content="noindex"/.test(html), !read("sitemap.xml").includes("/choi/nhiem-vu-mat/"));
});

test("the drawing is whole, and hidden from screen readers", () => {
  assert.doesNotMatch(envelope + lamp, /undefined|NaN/);
  for (const [tag] of (envelope + lamp).matchAll(/<svg[^>]*>/g)) assert.match(tag, /aria-hidden="true"/);
});
