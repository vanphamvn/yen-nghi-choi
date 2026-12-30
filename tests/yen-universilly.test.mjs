// Yên Universilly (/choi/yen-universilly/): node --test tests/yen-universilly.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { FACULTIES, LECTURES, OFFICE, LETTER, ENDINGS } from "../tools/yen-universilly/lectures.mjs";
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

// The owner's yes on 29/12/2026: the first five ("Put all five online"), then eleven talks ("publish finished video accordingly")
// and five more ("All five": ENG108, PRO101, PSY101, ROM101, SCI102).
// Then "Both": MAT101, SCI101.
// Then "All but the lisp film": ECO102, PHI101, PHI104, PSY102. ENG114 has no yes.
// Then "All seven": the last ones; ENG103, ENG105, ENG110 and PHI102 replace their lecture films.
// On 30/12/2026, again "All five": ADM001, PRR001, RES001, GRD001 and the letter of the school.
// ENG102 has the talk in place of its first video. A new video joins a list only after its own yes.
test("only the videos with a yes, each with its cover and a size for mobile data", () => {
  const read = [], talks = ["adm001", "eco101", "eco102", "eng101", "eng102", "eng103", "eng104", "eng105", "eng106", "eng107", "eng108", "eng109", "eng110", "eng111", "eng112", "eng113", "eng115", "grd001", "mat101", "mat102", "phi101", "phi102", "phi103", "phi104", "pro101", "prr001", "psy101", "psy102", "res001", "rom101", "rom102", "sci101", "sci102", "thu-ngo"], all = [...read, ...talks].sort();
  const dir = d => readdirSync(new URL(`../choi/yen-universilly/${d}/`, import.meta.url)).sort(), having = key => [...LECTURES, ...OFFICE, LETTER].filter(l => l[key]).map(l => l.code.toLowerCase()).sort();
  assert.deepEqual(having("video"), read);
  assert.deepEqual(having("talk"), talks);
  assert.deepEqual(dir("video"), all.map(x => x + ".mp4"));
  assert.deepEqual(dir("hinh"), all.map(x => x + ".jpg"));
  for (const x of all) {
    assert.ok(statSync(new URL(`../choi/yen-universilly/video/${x}.mp4`, import.meta.url)).size < 7_000_000, x);
    assert.ok(statSync(new URL(`../choi/yen-universilly/hinh/${x}.jpg`, import.meta.url)).size < 90_000, x);
  }
  assert.equal(html.match(/<video controls playsinline preload="none"/g).length, 34);
  assert.equal(html.match(/Hai người bạn nói về chuyện này/g).length, 33);
  assert.equal(html.match(/Hai người bạn nói về lá thư này/g).length, 1);
  assert.equal(html.match(/<video /g).length, 36, "the lectures, the offices, the letter and the trailer in two shapes");
  assert.doesNotMatch(html, /autoplay/);
});

test("nothing is stored, sent or asked", () => {
  assert.doesNotMatch(html + js, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|<form|<input|<iframe/);
});
