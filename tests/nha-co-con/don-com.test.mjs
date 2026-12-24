// Để con dọn cơm (/nha-co-con/don-com/): node --test tests/nha-co-con/don-com.test.mjs
// Only what is special to this tool. What every tool must do is checked in chung.test.mjs and chung.spec.mjs.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { FEW, MANY, THINGS, CHANGES, SOUNDS, TABLE, say, laid, forGuest, verdict, question, sum, countEnglish, countAloud, seats } from "../../nha-co-con/don-com/rules.js";
import { PICTURES } from "../../nha-co-con/don-com/art.js";

const at = p => new URL("../../nha-co-con/don-com/" + p, import.meta.url), read = p => readFileSync(at(p), "utf8");
const words = read("index.html") + read("page.js") + read("rules.js") + read("the.json");
const [chen, dua, muong, mam] = THINGS;

test("the table says what is missing or too much, never that the child is wrong", () => {
  assert.equal(verdict(3, 4), "Thiếu một cái.");
  assert.equal(verdict(6, 4), "Dư hai cái.");
  assert.equal(verdict(4, 4), "Vừa đủ!");
  assert.doesNotMatch(words, /sai rồi|chưa đúng|giỏi quá|giỏi lắm/i);
});

test("one for each person, but one nước mắm for everybody, also when a guest comes", () => {
  assert.deepEqual([chen, dua, muong, mam].map(it => laid(it, 4)), ["Bốn cái chén.", "Bốn đôi đũa.", "Bốn cái muỗng.", "Một chén nước mắm, để giữa bàn."]);
  assert.equal(forGuest(dua), "Thêm một đôi đũa.");
  assert.equal(forGuest(mam), "Nước mắm chấm chung. Khỏi thêm.");
  assert.deepEqual(Object.keys(PICTURES).sort(), THINGS.map(it => it.id).sort());
});

test("the sums on paper are right for every family, with a word for every number", () => {
  assert.equal(sum(4, 1), "4 + 1 = 5");
  assert.equal(sum(4, -1), "4 − 1 = 3");
  assert.equal(question(4, 1), "Nhà mình 4 người, thêm 1 khách. Mấy cái chén?");
  assert.equal(question(4, -1), "Nhà mình 4 người, 1 người ăn rồi. Mấy cái chén?");
  for (let n = FEW; n <= MANY; n++) for (const change of CHANGES) assert.ok(n + change > 0 && say(n + change), n + " " + change);
});

test("the English count has a sound for every family, and nothing is left over", () => {
  assert.equal(countEnglish(4), "One, two, three, four bowls.");
  assert.equal(countAloud(3), "Một, hai, ba cái chén.");
  for (let n = FEW; n <= MANY; n++) assert.ok(existsSync(at(`tieng/${SOUNDS[n]}.m4a`)), String(n));
  assert.equal(readdirSync(at("tieng")).length, MANY - FEW + 2);
});

test("every seat is on the picture and none covers its neighbour, up to ten people and two guests", () => {
  for (let n = FEW; n <= MANY + 2; n++) {
    const stools = seats(n).map(it => [TABLE.x + it.x * 151, TABLE.y + it.y * 131]);
    assert.equal(stools.length, n);
    stools.forEach(([x, y], i) => {
      assert.ok(x > 24 && x < TABLE.width - 24 && y > 24 && y < TABLE.height - 24, `${n}: seat ${i + 1}`);
      const [u, v] = stools[(i + 1) % n];
      assert.ok(Math.hypot(x - u, y - v) > 46, `${n}: seats ${i + 1} and the next`);
    });
  }
});

test("southern words, plain safety, and nobody is told who should live in the house", () => {
  assert.doesNotMatch(words, /\bbát\b|\bthìa\b|\bbẩn\b/i);
  for (const part of ["Dao, nồi nóng, tô canh nóng, đồ thủy tinh", "Chén nhựa hay chén inox"]) assert.ok(words.includes(part), part);
  assert.doesNotMatch(read("index.html").replace(/ba mẹ khoan/g, ""), /ba mẹ|\bmẹ\b|\bông bà\b|anh chị/i, "the adult is simply “người lớn”");
});
