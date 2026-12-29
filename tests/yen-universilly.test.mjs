// Yên Universilly (/choi/yen-universilly/): node --test tests/yen-universilly.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FACULTIES, LECTURES, ENDINGS } from "../tools/yen-universilly/lectures.mjs";
import { page } from "../tools/yen-universilly/build.mjs";

const read = p => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const html = read("choi/yen-universilly/index.html"), js = read("choi/yen-universilly/page.js");

test("the page is what the builder writes: node tools/yen-universilly/build.mjs", () => {
  assert.equal(html, page);
});

test("the identity keeps its exact words, and the page says it is not a real school", () => {
  for (const words of ["Yên Universilly", "Một ngu trường học đại.", "Higher education. Lower expectations.", "Học đại, hiểu gì hiểu.", "không dạy thật, không thu tiền, không cấp bằng", "không phải cơ sở giáo dục"]) assert.ok(html.includes(words), words);
  assert.doesNotMatch(html, /oxford|harvard|cambridge/i, "no real university");
});

test("family edition: no swear words anywhere, in either language", () => {
  assert.doesNotMatch(html + JSON.stringify(LECTURES), /shit|fuck|damn|bitch|\bass\b|cứt|địt|\bđéo\b|\blồn\b|\bcặc\b/i);
});

test("eight faculties, and every one teaches something", () => {
  assert.equal(FACULTIES.length, 8);
  for (const [code] of FACULTIES) assert.ok(LECTURES.some(l => l.code.startsWith(code)), code);
});

test("every lecture is complete, in both languages", () => {
  assert.equal(LECTURES.length, 18);
  assert.equal(new Set(LECTURES.map(l => l.code)).size, 18);
  for (const l of LECTURES) {
    for (const key of ["title", "vi", "stage", "fig", "note"]) assert.ok(l[key], `${l.code} ${key}`);
    assert.ok(l.say.length >= 5, l.code);
    for (const pair of l.say) assert.ok(pair.length === 2 && pair.every(Boolean), `${l.code}: ${pair[0]}`);
    assert.ok(l.end === null || ENDINGS[l.end], l.code);
    assert.ok(html.includes(`id="${l.code.toLowerCase()}"`), l.code);
  }
});

test("wrong English is put right in the same lecture", () => {
  const { say, note } = LECTURES.find(l => l.code === "ENG106");
  assert.ok(say.some(([en]) => en.includes("not standard English")) && note.includes("more important"));
});

test("nothing is stored, sent or asked", () => {
  assert.doesNotMatch(html + js, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|<form|<input|<iframe/);
});
