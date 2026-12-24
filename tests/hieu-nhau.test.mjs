// Hiểu nhau cỡ nào? (/choi/hieu-nhau/): the packs match the approved wording, the rules add up, nothing is stored or sent.
// Run without dependencies: node --test tests/hieu-nhau.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import friends from "../choi/hieu-nhau/packs/ban-be.js";
import school from "../choi/hieu-nhau/packs/di-hoc.js";
import phone from "../choi/hieu-nhau/packs/dien-thoai.js";
import parents from "../choi/hieu-nhau/packs/ba-me.js";
import tet from "../choi/hieu-nhau/packs/tet.js";
import venting from "../choi/hieu-nhau/packs/than-tho.js";
import othersChild from "../choi/hieu-nhau/packs/con-nha-nguoi-ta.js";
import { PICTURES, branch } from "../choi/hieu-nhau/art.js";
import { tally, endingIndex, nextToGuess, onShow, souvenirText } from "../choi/hieu-nhau/rules.js";
import { insideAnotherApp } from "../choi/ky-niem.js";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const dir = "choi/hieu-nhau/";
const FILES = ["index.html", "game.js", "rules.js", "art.js", "hieu-nhau.css", "packs/ban-be.js", "packs/di-hoc.js", "packs/dien-thoai.js", "packs/ba-me.js", "packs/tet.js", "packs/than-tho.js", "packs/con-nha-nguoi-ta.js"].map(name => dir + name).concat("choi/ky-niem.js");

test("every pack says exactly what the document says", () => {
  const sections = read("docs/teen-corner/hieu-nhau-packs.md").split(/^## Pack \d: /m).slice(1);
  assert.equal(sections.length, 7);
  [friends, school, phone, parents, tet, venting, othersChild].forEach((pack, at) => {
    const text = sections[at].split(/^## /m)[0];
    const rows = [...text.matchAll(/^\| [A-Z]{2}\d \| (.+?) \| (.+?) \| (.+?) \|$/gm)].map(row => row.slice(1));
    const endings = [...text.matchAll(/^\| (?:0–1|2–3|4–5|6) \| (.+?) \|$/gm)].map(row => row[1]);
    assert.ok(text.startsWith(pack.title + "\n"), pack.title);
    assert.equal(rows.length, 6, pack.title);
    assert.deepEqual(pack.questions, rows);
    assert.equal(endings.length, 4, pack.title);
    assert.deepEqual(pack.endings, endings);
    assert.ok(text.includes("> " + pack.idea + "\n"), pack.title + " idea");
    assert.ok(text.includes("*" + pack.book + "*, " + pack.author), pack.title + " book");
  });
});

test("six answered questions give the approved ending groups", () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map(matched => endingIndex({ asked: 6, matched })), [0, 0, 1, 1, 2, 2, 3]);
});

test("skipped questions leave the total, and too few give no ending", () => {
  assert.deepEqual(tally([0, 1, null, 1, 0, 0], [0, 0, null, 1, null, 0]), { asked: 4, matched: 3 });
  assert.equal(endingIndex({ asked: 3, matched: 3 }), 3);
  for (const asked of [0, 1, 2]) assert.equal(endingIndex({ asked, matched: asked }), null);
});

test("the guesser never sees a question the first person skipped", () => {
  assert.equal(nextToGuess([null, null, 1], 0), 2);
  assert.equal(nextToGuess([0, null, null], 1), -1);
  assert.equal(nextToGuess([null, null], 0), -1);
});

test("Góc chơi links to the game, the game links back, and no score is promised away", () => {
  const hub = read("choi/index.html");
  assert.ok(hub.includes('href="/choi/hieu-nhau/"'));
  assert.ok(existsSync(new URL(dir + "ban.svg", root)));
  assert.ok(read(dir + "index.html").includes('href="/choi/"'));
  assert.doesNotMatch(hub, /Không tính điểm/, "this game shows how many guesses matched");
});

test("nothing is stored, sent or typed in", () => {
  for (const path of FILES) assert.doesNotMatch(read(path), /localStorage|sessionStorage|document\.cookie|indexedDB|\bcaches\b|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|<form|<textarea|type="text"/, path);
});

test("every local file and every element the page looks up exists", () => {
  const html = read(dir + "index.html");
  for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) assert.ok(existsSync(new URL(link.slice(1) + (link.endsWith("/") ? "index.html" : ""), root)), link);
  for (const [, id] of read(dir + "game.js").matchAll(/element\("([^"]+)"\)/g)) assert.ok(html.includes('id="' + id + '"'), "missing #" + id);
});

test("every question has its own picture, and the branch shows matches and misses", () => {
  for (const pack of [friends, school, phone, parents, tet, venting, othersChild]) {
    assert.equal(PICTURES[pack.id].length, 6, pack.title);
    assert.equal(new Set(PICTURES[pack.id]).size, 6, pack.title);
  }
  const drawn = branch(["on", "off", "skip", "on", "on", "off"]);
  assert.equal(drawn.match(/class="stay"/g).length, 3);
  assert.equal(drawn.match(/class="fall"/g).length, 2);
});

test("the end screen opens the shelf page of the same book", () => {
  for (const topic of [friends, school, phone, parents, tet, venting, othersChild]) {
    const page = read("choi/doc-sach/" + topic.shelf + "/index.html");
    assert.ok(page.includes("<title>" + topic.book + " "), topic.book);
    assert.ok(read("choi/doc-sach/index.html").includes('href="/choi/doc-sach/' + topic.shelf + '/"'), topic.book + " on the shelf");
  }
});

test("the parents pack fits a parent too: no friend and no sore subjects", () => {
  assert.doesNotMatch(JSON.stringify(parents), /đứa|tiền|điểm|phạt|đánh|la mắng|người yêu/i);
  const doc = read("docs/teen-corner/hieu-nhau-packs.md");
  for (const line of [parents.ask + " Đừng cho người kia thấy.", parents.guess, parents.guessAlone, parents.guessedAlone + "…"]) assert.ok(doc.includes("| " + line + " |"), line);
  for (const [question, ...choices] of parents.questions) {
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
});

test("the Tết pack fits anyone in the family, and leaves out what relatives should not ask", () => {
  assert.doesNotMatch(JSON.stringify(tet), /đứa bạn|bạn thân|lì xì|tiền|điểm|học giỏi|người yêu|cưới|mập|ốm|cân|kg/i);
  const doc = read("docs/teen-corner/hieu-nhau-packs.md");
  for (const line of [tet.guessAlone, tet.guessedAlone + "…"]) assert.ok(doc.includes("| " + line + " |"), line);
  for (const [question, ...choices] of tet.questions) {
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
});

test("the Than thở pack keeps to small complaints, and every line fits its paper", () => {
  assert.doesNotMatch(JSON.stringify(venting), /điểm|kiểm tra|tiền|người yêu|thích thầm|cưới|mập|ốm|xấu|đẹp|đánh|la mắng|phạt|ba mẹ|gia đình|trầm cảm|tự tử/i);
  assert.equal(venting.until, undefined);
  for (const line of ["ask", "guess", "guessAlone", "guessedAlone"]) assert.equal(venting[line], undefined, line + ": two friends play, so the usual lines stay");
  for (const [question, ...choices] of venting.questions) {
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
});

test("the \"Con nhà người ta\" pack is for two friends, keeps to the limits and leaves the sore subjects out", () => {
  assert.doesNotMatch(JSON.stringify(othersChild), /điểm|hạng|học giỏi|phạt|đánh|la mắng|người yêu|hẹn hò|mập|ốm|xinh|đẹp|cân|tiền|nghèo|giàu|nói dối|nói xạo|giấu/i);
  for (const key of ["ask", "guess", "guessAlone", "guessedAlone", "until"]) assert.equal(othersChild[key], undefined, key);
  for (const [question, ...choices] of othersChild.questions) {
    assert.equal(choices.length, 2, question);
    assert.ok(question.length <= 40, question);
    for (const choice of choices) assert.ok(choice.length <= 25, choice);
  }
});

test("the Tết pack stays through Rằm tháng Giêng and then leaves by itself; the others always stay", () => {
  assert.equal(onShow(tet, new Date(2027, 0, 5)), true);
  assert.equal(onShow(tet, new Date(2027, 1, 20, 23, 59)), true);
  assert.equal(onShow(tet, new Date(2027, 1, 21, 0, 0)), false);
  for (const pack of [friends, school, phone, parents, venting, othersChild]) assert.equal(onShow(pack, new Date(2040, 5, 1)), true, pack.title);
});

test("the souvenir picture carries the score, the pack, its approved line and the date, for every score", () => {
  for (const pack of [friends, school, phone, parents, tet, venting, othersChild]) for (let matched = 0; matched <= 6; matched++) {
    const text = souvenirText(pack, { asked: 6, matched }, new Date(2026, 0, 5));
    assert.deepEqual(text, {
      name: "yen-" + pack.id + "-2026-01-05",
      eyebrow: "Hiểu nhau cỡ nào? · " + pack.title,
      title: "Trúng " + matched + " trên 6",
      line: pack.endings[[0, 0, 1, 1, 2, 2, 3][matched]],
      date: "05/01/2026"
    });
  }
  assert.equal(souvenirText(friends, { asked: 5, matched: 3 }, new Date()).title, "Trúng 3 trên 5");
  assert.equal(souvenirText(friends, { asked: 2, matched: 2 }, new Date()), null, "too few questions: nothing to keep");
});

test("browsers inside other apps are told apart from real ones", () => {
  const iphone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) ";
  const android = "Mozilla/5.0 (Linux; Android 15; K) AppleWebKit/537.36 (KHTML, like Gecko) ";
  for (const agent of [iphone + "Mobile/15E148 Zalo iOS/600", iphone + "Mobile/15E148 [FBAN/FBIOS;FBAV/500.0]", iphone + "Mobile/15E148", "Mozilla/5.0 (Linux; Android 15; SM-A155F; wv) AppleWebKit/537.36 Chrome/140.0 Mobile Safari/537.36"]) assert.ok(insideAnotherApp(agent), agent);
  for (const agent of [iphone + "Version/18.5 Mobile/15E148 Safari/604.1", iphone + "CriOS/140.0 Mobile/15E148 Safari/604.1", android + "Chrome/140.0.0.0 Mobile Safari/537.36", "Mozilla/5.0 (Android 15; Mobile; rv:140.0) Gecko/140.0 Firefox/140.0"]) assert.ok(!insideAnotherApp(agent), agent);
});

test("the camera stays blocked for pages: the photo comes from the phone's own camera app", () => {
  assert.doesNotMatch(read("choi/ky-niem.js"), /getUserMedia|mediaDevices/);
  for (const host of ["vercel.json", "netlify.toml"]) assert.match(read(host), /camera=\(\)/, host);
});
