// node --test tests/xin/giu-keo.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PEOPLE, REQUESTS, say } from "../../choi/xin/chung.js";
import { ANSWERS, DEALS, MOST, TRIALS, WORDS, answer, empty, lines, toggle } from "../../choi/xin/giu-keo/rules.js";

const everybody = REQUESTS.flatMap(request => PEOPLE.map(person => ({ request, person })));
// a whole sentence, for this adult and no other
function reads(text, person, where) {
  assert.doesNotMatch(text, /[{}@]|undefined|null|  |\.\.|\s[.,?!]/, where + ": " + text);
  assert.match(text, /^[“\p{Lu}_]/u, where + " starts like a sentence: " + text);
  assert.match(text, /[.?!:”]$/, where + " ends like a sentence: " + text);
  for (const other of PEOPLE) if (other !== person) assert.doesNotMatch(text, new RegExp(`(?<!\\p{L})${other.word}(?!\\p{L})`, "iu"), where + " is about " + person.word + ": " + text);
}

test("every request has four promises for each side, and all of them fit all three people", () => {
  assert.deepEqual(Object.keys(DEALS), REQUESTS.map(request => request.id));
  for (const now of everybody) {
    const deal = DEALS[now.request.id];
    for (const side of ["child", "adult"]) {
      assert.equal(new Set(deal[side]).size, 4, now.request.id + " " + side);
      for (const text of deal[side]) { reads(say(text, now.person), now.person, now.request.id); assert.ok(text.length <= 62, "short enough to copy by hand: " + text); }
    }
    assert.ok(deal.trials.length && deal.trials.every(id => TRIALS[id]));
  }
});
test("every deal that can be made has four whole lines", () => {
  for (const now of everybody) {
    const deal = DEALS[now.request.id], pairs = [0, 1, 2, 3].flatMap(a => [[a], ...[0, 1, 2, 3].filter(b => b > a).map(b => [a, b])]);
    for (const child of pairs) for (const adult of [0, 1, 2, 3]) for (const trial of deal.trials) {
      const made = lines(now, { child, adult, trial });
      assert.deepEqual(made.map(line => line.id), ["deal", "child", "adult", "trial"]);
      assert.equal(made[2].label, say("{Ai} giữ", now.person));
      assert.equal(made[1].text.length, child.length);
      for (const text of made.flatMap(line => line.text)) reads(text, now.person, now.request.id);
    }
  }
});
test("two promises at most, and the third changes nothing", () => {
  const picked = empty(REQUESTS[1]);
  assert.deepEqual(picked, { child: [], adult: null, trial: null });
  assert.ok(toggle(picked, 3) && toggle(picked, 0));
  assert.equal(MOST, 2);
  assert.equal(toggle(picked, 1), false);
  assert.deepEqual(picked.child, [0, 3]);
  assert.ok(toggle(picked, 0));
  assert.deepEqual(picked.child, [3]);
});
test("a birthday happens once, and nobody tries a cat once", () => {
  assert.equal(empty(REQUESTS.find(request => request.id === "sinh-nhat")).trial, "lan");
  assert.ok(!DEALS["nuoi-meo"].trials.includes("lan"));
});
test("the three answers of “Tới hẹn rồi” read well for every request and person", () => {
  for (const now of everybody) for (const { id } of ANSWERS) {
    const said = answer(now, id);
    for (const key of ["before", "speech", "after", "small"]) reads(said[key], now.person, now.request.id + " " + id);
    assert.ok(said.speech.startsWith(say("{Ai} ơi, ", now.person)));
    assert.match(said.speech, /\?$/, "it asks, it does not claim");
  }
  for (const text of Object.values(WORDS)) for (const person of PEOPLE) reads(say(text, person), person, "words");
});
test("no contract language, no punishment, and no parent written by name", () => {
  const all = [readFileSync(new URL("../../choi/xin/giu-keo/rules.js", import.meta.url), "utf8"), readFileSync(new URL("../../choi/xin/giu-keo/index.html", import.meta.url), "utf8")];
  for (const text of all) {
    assert.doesNotMatch(text, /cam kết|vi phạm|điều khoản|ký tên|hợp đồng|phạt|bồi thường/i);
    assert.doesNotMatch(text, /@@|(?<!\p{L})mẹ(?!\p{L})/iu);
  }
});
