// Yên Universilly (/choi/yen-universilly/): node --test tests/yen-universilly.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { FACULTIES, LECTURES, OFFICE, ENDINGS } from "../tools/yen-universilly/lectures.mjs";
import { page } from "../tools/yen-universilly/build.mjs";

const read = p => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const html = read("choi/yen-universilly/index.html"), js = read("choi/yen-universilly/page.js");

test("the page is what the builder writes: node tools/yen-universilly/build.mjs", () => {
  assert.equal(html, page);
});

test("the identity keeps its exact words, and the page says it is not a real school", () => {
  for (const words of ["Yên Universilly", "Một ngu trường học đại.", "Higher education. Lower expectations.", "Học đại, hiểu gì hiểu.", "là trường tưởng tượng của Yên Coffee &amp; Tea", "không phải cơ sở giáo dục"]) assert.ok(html.includes(words), words);
  assert.doesNotMatch(html, /oxford|harvard|cambridge/i, "no real university");
});

test("family edition: no swear words anywhere, in either language", () => {
  assert.doesNotMatch(html + JSON.stringify([LECTURES, OFFICE]), /shit|fuck|damn|bitch|\bass\b|cứt|địt|đéo|\blồn\b|\bcặc\b/i);
});

test("the trailer: both shapes and their covers are there, and light enough for a phone", () => {
  for (const name of ["ngang", "doc"]) for (const [type, most] of [["mp4", 11e6], ["jpg", 25e4]]) {
    const file = `/choi/yen-universilly/phim/yu000-${name}.${type}`;
    assert.ok(html.includes(file), file);
    assert.ok(statSync(new URL(".." + file, import.meta.url)).size < most, file);
  }
  assert.equal(html.match(/<video class="(ngang|doc)" controls playsinline preload="none"/g).length, 2);
});

test("eight faculties, and every one teaches something", () => {
  assert.equal(FACULTIES.length, 8);
  for (const [code] of FACULTIES) assert.ok(LECTURES.some(l => l.code.startsWith(code)), code);
});

test("the office is not a ninth faculty", () => {
  assert.equal(OFFICE.length, 4);
  for (const l of OFFICE) assert.ok(!FACULTIES.some(([code]) => l.code.startsWith(code)), l.code);
  for (const l of LECTURES) assert.ok(FACULTIES.some(([code]) => l.code.startsWith(code)), l.code);
});

test("every lecture is complete, in both languages", () => {
  const all = [...LECTURES, ...OFFICE];
  assert.equal(LECTURES.length, 30);
  assert.equal(new Set(all.map(l => l.code)).size, 34);
  for (const l of all) {
    assert.ok(l.board.length || l.draw || l.code === "PHI102", `${l.code}: empty board`);
    for (const key of ["title", "vi", "ad", "stage", "fig", "note"]) assert.ok(l[key], `${l.code} ${key}`);
    assert.ok(l.say.length >= 5, l.code);
    for (const pair of l.say) assert.ok(pair.length === 2 && pair.every(Boolean), `${l.code}: ${pair[0]}`);
    assert.ok(l.end === null || ENDINGS[l.end], l.code);
    assert.ok(html.includes(`id="${l.code.toLowerCase()}"`), l.code);
  }
});

test("every flyer has its own ad, and none offers a job", () => {
  const ads = [...LECTURES, ...OFFICE].map(l => l.ad);
  assert.equal(new Set(ads).size, 34);
  assert.doesNotMatch(ads.join("\n"), /tuyển(?! sinh)|lương|việc làm/i);
});

test("wrong English is put right in the same lecture", () => {
  const of = code => LECTURES.find(l => l.code === code);
  const { say, note } = of("ENG106");
  assert.ok(say.some(([en]) => en.includes("not standard English")) && note.includes("more important"));
  assert.ok(of("PHI103").note.includes("perfection"));
  assert.ok(of("ENG115").note.includes("từ điển không có"));
});

test("the made-up research says that it is made up", () => {
  const { note, fig } = OFFICE.find(l => l.code === "RES001");
  assert.ok(note.startsWith("Nghiên cứu này bịa hoàn toàn") && fig.includes("bịa"));
});

// The owner said "Put all five online" on 29/12/2026 about exactly these. A new video joins this list only after its own yes.
test("only the five videos with a yes, each with its cover and a size for mobile data", () => {
  const five = ["eng102", "eng103", "eng105", "eng110", "phi102"], dir = d => readdirSync(new URL(`../choi/yen-universilly/${d}/`, import.meta.url)).sort();
  assert.deepEqual(LECTURES.filter(l => l.video).map(l => l.code.toLowerCase()).sort(), five);
  assert.deepEqual(dir("video"), five.map(x => x + ".mp4"));
  assert.deepEqual(dir("hinh"), five.map(x => x + ".jpg"));
  for (const x of five) {
    assert.ok(statSync(new URL(`../choi/yen-universilly/video/${x}.mp4`, import.meta.url)).size < 7_000_000, x);
    assert.ok(statSync(new URL(`../choi/yen-universilly/hinh/${x}.jpg`, import.meta.url)).size < 90_000, x);
  }
  assert.equal(html.match(/<video controls playsinline preload="none"/g).length, 5);
  assert.equal(html.match(/<video /g).length, 7, "five lectures and the trailer in two shapes");
  assert.doesNotMatch(html, /autoplay/);
});

test("nothing is stored, sent or asked", () => {
  assert.doesNotMatch(html + js, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|<form|<input|<iframe/);
});
