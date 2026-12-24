// node --test tests/xin/nghe-khong.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PEOPLE, REQUESTS } from "../../choi/xin/chung.js";
import { AGAIN, DINNER, HONEST, QUIET_LINE, RULE, SENTENCES, game, maybe, quote, tell } from "../../choi/xin/nghe-khong/rules.js";

// everything one paper can show to one person
const shown = (sentence, person) => {
  const { question, choices } = game(sentence, person);
  return [quote(sentence, person), question, ...choices.flatMap(choice => [choice.words, choice.then]), maybe(sentence.may[0], person), maybe(sentence.may[1], person, true), tell(sentence.reply, person), tell(sentence.again, person)];
};
const word = list => new RegExp(`(?<!\\p{L})(${list})(?!\\p{L})`, "iu");

test("ten sentences, each with two meanings, one reply and a time to ask again", () => {
  assert.equal(SENTENCES.length, 10);
  assert.equal(new Set(SENTENCES.map(sentence => sentence.id)).size, 10);
  for (const { id, may, reply, again, guess, pick } of SENTENCES) {
    assert.equal(may.length, 2, id);
    assert.ok(reply && again, id);
    assert.ok(!guess !== !pick, id + " has exactly one game");
    if (guess) assert.equal(guess.length, 2, id);
    if (pick) { assert.equal(pick.length, 3, id); assert.equal(pick.filter(choice => !choice.words).length, 1, id + ": one choice is the reply itself"); }
  }
});
test("every sentence reads well for mẹ, ba and bà", () => {
  for (const sentence of SENTENCES) for (const person of PEOPLE) for (const words of shown(sentence, person)) {
    const where = `${sentence.id}, ${person.word}: ${words}`;
    assert.doesNotMatch(words, /[{}]|@@|undefined|\s{2}|\s[.,!?]/, where);
    assert.match(words, /^“?\p{Lu}/u, where);
    assert.match(words, /[.!?…]”?$/, where);
  }
  for (const line of AGAIN) for (const person of PEOPLE) assert.doesNotMatch(tell(line, person), /[{}]/);
});
test("no sentence names mẹ, ba or bà by itself", () => {
  const nobody = { id: "nobody", word: "xxx" };
  for (const sentence of SENTENCES) for (const words of shown(sentence, nobody)) assert.doesNotMatch(words.replaceAll("undefined", ""), word("mẹ|ba|bà"), words);
  for (const line of [RULE, DINNER, HONEST, QUIET_LINE, ...AGAIN]) assert.doesNotMatch(line, word("mẹ|ba|bà"), line);
});
test("nobody sends you to themselves", () => {
  const send = SENTENCES.find(sentence => sentence.id === "hoi-nguoi-kia");
  assert.deepEqual(PEOPLE.map(person => quote(send, person)), ["“Hỏi ba con đi.”", "“Hỏi mẹ con đi.”", "“Hỏi ba mẹ con đi.”"]);
});
test("a meaning is only ever possible, and a guess is never right or wrong", () => {
  for (const sentence of SENTENCES) {
    assert.match(maybe(sentence.may[0], PEOPLE[0]), /^Có thể /);
    assert.match(maybe(sentence.may[1], PEOPLE[0], true), /^Cũng có thể /);
    for (const words of sentence.guess || []) { assert.match(words, /^Có thể lắm\./); assert.doesNotMatch(words, word("đúng|sai|trúng|trật")); }
  }
});
test("what you say back starts politely and fits all six requests", () => {
  for (const { id, reply } of SENTENCES) assert.match(reply, /^Dạ[.,]/, id);
  // the tool never names the request, so every sentence has to be true for a birthday, a cat and a door alike
  for (const sentence of SENTENCES) for (const person of PEOPLE) for (const words of shown(sentence, person)) assert.doesNotMatch(words, word("sinh nhật|về trễ|mấy giờ|chở|mèo|đàn|học thêm|gõ cửa"), words);
  assert.equal(REQUESTS.length, 6, "a new request: read the ten replies again with it in mind");
});
test("parents are not the joke, and nobody is promised a yes", () => {
  const all = SENTENCES.flatMap(sentence => PEOPLE.flatMap(person => shown(sentence, person))).concat(RULE, DINNER, HONEST, AGAIN).join("\n");
  assert.doesNotMatch(all, word("khó tính|cổ hủ|lạc hậu|vô lý|ích kỷ|chắc chắn được|thế nào cũng được|nói dối|giấu"));
});
test("the quiet line is written once, and nothing else mentions beating", () => {
  const read = name => readFileSync(new URL("../../choi/xin/nghe-khong/" + name, import.meta.url), "utf8");
  const all = ["index.html", "page.js", "nghe-khong.css", "rules.js"].map(read).join("\n");
  assert.equal(all.match(/đánh/g)?.length || 0, QUIET_LINE ? 1 : 0);
  assert.doesNotMatch(all, /@@/);
});
