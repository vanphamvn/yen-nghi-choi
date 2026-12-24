// Để con dạy lại (/nha-co-con/day-lai/): node --test tests/nha-co-con/day-lai.test.mjs
// Only what is special to this tool. What every tool must do is checked in chung.test.mjs and chung.spec.mjs.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { NAMES, KINDS, LESSONS, RIDDLES, NOTES, WORDS, fill, ask, kind, toSchool, repeat, toHash, fromHash } from "../../nha-co-con/day-lai/rules.js";
import { PICTURES } from "../../nha-co-con/day-lai/art.js";

const read = p => readFileSync(new URL("../../nha-co-con/day-lai/" + p, import.meta.url), "utf8");
const html = read("index.html"), words = ["index.html", "page.js", "rules.js", "the.json"].map(read).join("\n");

test("the three questions are the owner's, and the third one fits every subject", () => {
  assert.deepEqual([0, 1, 2].map(i => ask(i, "so", "cô")), ["Khúc này là sao cô?", "Cho ví dụ đi.", "Đổi số này thì sao?"]);
  assert.equal(ask(0, "so", "thầy"), "Khúc này là sao thầy?");
  assert.equal(new Set(KINDS.map(it => it.ask)).size, 3);
  for (const it of KINDS) assert.ok(html.includes(it.ask), "readable without JavaScript: " + it.ask);
});

test("the sums in the tiny lesson are right, and the pupil's mistake is a real one", () => {
  const sum = LESSONS[0], right = row => { const [, a, b, c] = row.match(/^(\d+) \+ (\d+) = (\d+)$/).map(Number); return a + b === c; };
  assert.ok(sum.rows.slice(2).every(right));
  assert.ok(sum.rows.at(-1).endsWith(`= ${8 + 5}`));
  assert.ok(sum.ways[2].endsWith(`${8 + 6}.`));
  assert.ok(sum.tried.every(right), "each line adds up; the mistake is in the thinking");
  assert.ok(!sum.tried.at(-1).endsWith(`= ${9 + 4}`) && sum.fix.endsWith(`${9 + 4}.`));
});

test("every lesson is complete and there is one for each kind of third question", () => {
  assert.deepEqual(LESSONS.map(it => it.kind), KINDS.map(it => it.id));
  for (const it of LESSONS) {
    assert.ok(kind(it.kind) && it.ways.length === 3 && it.task && it.fix && it.tried.length);
    assert.ok(it.points[1] === null && it.rows[it.points[0]] && it.rows[it.points[2]], it.vi);
  }
  assert.deepEqual(Object.keys(PICTURES).sort(), [...LESSONS, ...WORDS].map(it => it.id).sort());
});

test("no {cô} is left over, and the real teacher stays cô when the child is thầy", () => {
  const texts = [...LESSONS.flatMap(it => [...it.ways, it.fix]), ...RIDDLES];
  for (const name of NAMES) for (const it of texts) assert.doesNotMatch(fill(it, name), /[{}]/);
  assert.equal(fill("{Cô} chưa biết.", "thầy"), "Thầy chưa biết.");
  assert.equal(toSchool(RIDDLES[0]), "Cô ơi, sao bảng đen mà màu xanh vậy cô?");
  assert.ok(RIDDLES.map(toSchool).every(it => !/thầy|[{}]/.test(it)));
});

test("stuck is a good end: the owner's sentence, and a line to write for each question", () => {
  assert.ok(words.includes("Mai hỏi cô, rồi dạy tiếp."));
  assert.equal(NOTES.length, 3);
  for (const it of NOTES) assert.match(it, /^Cô ơi, .*…{3,}.*cô\?$/);
});

test("a saved link opens the questions, and holds nothing else", () => {
  for (const name of NAMES) assert.equal(fromHash(toHash(name)), name);
  for (const other of ["", "#", "#real", "#hoi=ai-do", "#hoi=<b>"]) assert.equal(fromHash(other), "");
});

test("every English sentence has its sound", () => {
  assert.equal(repeat(WORDS[0]), "Repeat after me: bowl.");
  for (const id of [...WORDS.map(it => it.id), "lan-nua"]) assert.ok(existsSync(new URL(`../../nha-co-con/day-lai/tieng/${id}.m4a`, import.meta.url)), id);
});

test("no claim that teaching back helps, no marks, no place to type", () => {
  assert.doesNotMatch(words, /nhớ lâu|nhớ bài|nhớ kỹ|mau thuộc|tiến bộ|học tốt|nghiên cứu|khoa học|chấm điểm|phiếu bé ngoan/i);
  assert.ok(!/<textarea|<select|contenteditable|<input(?! type="radio" name="step")/.test(html));
});
