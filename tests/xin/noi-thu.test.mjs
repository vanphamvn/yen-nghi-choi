// The words and rules of Nói thử, without a page.
import test from "node:test";
import assert from "node:assert/strict";
import { PEOPLE, REQUESTS, say } from "../../choi/xin/chung.js";
import { DECISIONS, TALKS, TURNS, answer, decide, newTalk, nextWorry, replies, reveal, taps, tonight } from "../../choi/xin/noi-thu/rules.js";

const talks = REQUESTS.map(request => [request.id, TALKS[request.id]]);
const everyWorry = talks.flatMap(([id, talk]) => talk.worries.map(worry => [id, talk, worry]));
const subsets = ids => ids.reduce((sets, id) => [...sets, ...sets.map(set => [...set, id])], [[]]);
// every way to talk alone
function* paths(talk, worry, state = newTalk()) {
  if (state.said.length === TURNS) { yield state; return; }
  for (const reply of replies(talk, worry, state)) yield* paths(talk, worry, answer(talk, worry, state, reply.id).state);
}
const words = value => typeof value === "string" ? [value] : value && typeof value === "object" ? Object.entries(value).filter(([key]) => key !== "best").flatMap(([, inner]) => words(inner)) : [];

test("six requests, five different worries each, and nothing left empty", () => {
  assert.deepEqual(Object.keys(TALKS), REQUESTS.map(request => request.id));
  for (const [id, talk] of talks) {
    assert.equal(talk.worries.length, 5, id);
    for (const worry of talk.worries) for (const key of ["worry", "hint", "first", "about", "missed", "asked", "aloud", "guess", "offer"]) assert.ok(worry[key]?.length > 5, id + " " + key);
  }
  for (const key of ["worry", "first", "missed", "asked", "aloud", "offer"]) assert.equal(new Set(everyWorry.map(([, , worry]) => worry[key])).size, 30, key);
});

test("every sentence reads for mẹ, ba and bà", () => {
  const all = [...words(TALKS), ...words(DECISIONS), ...talks.flatMap(([, talk]) => words(taps(talk)))];
  for (const [, talk, worry] of everyWorry) for (const state of paths(talk, worry)) {
    let walk = newTalk();
    for (const id of state.said) { all.push(...replies(talk, worry, walk).map(reply => reply.words)); const got = answer(talk, worry, walk, id); all.push(got.words); walk = got.state; }
  }
  for (const line of new Set(all)) for (const person of PEOPLE) {
    const said = say(line, person);
    assert.doesNotMatch(said, /[{}@]|undefined| {2}/, said);
    // "ba mẹ bạn" is somebody else's parents; "ba" as the number is written 3, so it never reads as a father
    for (const other of PEOPLE) if (other !== person) assert.doesNotMatch(said.replaceAll("ba mẹ bạn", ""), new RegExp(`(?<!\\p{L})${other.word}(?!\\p{L})`, "iu"), said);
    assert.doesNotMatch(said, /(^|[.?!:] )\p{Ll}(?=\p{L}* ơi)/u, said);
  }
});

test("subjects that stay out of the set, and no tricks among the replies", () => {
  for (const person of PEOPLE) for (const line of words(TALKS).map(line => say(line, person))) assert.doesNotMatch(line, /người yêu|bia|rượu|xe máy|tiền|nghèo|trốn học|đánh|mập|ốm|nói dối|(mẹ|ba|bà) cho rồi/i, line);
});

test("the reveal always has a line, and never says a thing B did not hear", () => {
  const ids = taps(TALKS["sinh-nhat"]).map(tap => tap.id);
  for (const [, , worry] of everyWorry) for (const heard of subsets(ids)) {
    const line = reveal(worry, new Set(heard));
    assert.ok(line.length > 20);
    assert.equal(line === worry.asked, heard.includes("asked"));
    assert.equal(line === worry.missed, heard.length === 0);
  }
});

test("a worry never comes twice in a row, and all five come before one returns", () => {
  for (const random of [() => 0, () => .999999, Math.random]) {
    const shown = [];
    for (let round = 0; round < 200; round++) shown.push(nextWorry(5, shown, random));
    shown.forEach((index, at) => { assert.ok(index >= 0 && index < 5); if (at) assert.notEqual(index, shown[at - 1]); });
    for (let from = 0; from < 200; from += 5) assert.equal(new Set(shown.slice(from, from + 5)).size, 5);
  }
});

test("alone: three different replies on every turn, one of the three decisions on every path", () => {
  for (const [id, talk] of talks) {
    const reached = new Set();
    for (const worry of talk.worries) {
      let count = 0;
      for (const state of paths(talk, worry)) { count++; reached.add(decide(worry, state)); assert.ok(DECISIONS.some(decision => decision.id === decide(worry, state))); assert.ok(reveal(worry, state.heard)); }
      assert.equal(count, 27);
      for (const state of [newTalk()]) assert.equal(new Set(replies(talk, worry, state).map(reply => reply.words)).size, 3);
      for (const state of paths(talk, worry)) { let walk = newTalk(); for (const step of state.said) { assert.equal(new Set(replies(talk, worry, walk).map(reply => reply.id)).size, 3); walk = answer(talk, worry, walk, step).state; } }
    }
    assert.deepEqual([...reached].sort(), ["later", "once", "yes"], id);
  }
});

test("alone: asking what the worry is goes further than pushing, but a yes is never certain", () => {
  const talk = TALKS["sinh-nhat"], walk = (worry, ids) => ids.reduce((state, id) => answer(talk, worry, state, id).state, newTalk());
  assert.equal(decide(talk.worries[0], walk(talk.worries[0], ["ask", "offer", "clear"])), "yes");
  assert.equal(decide(talk.worries[0], walk(talk.worries[0], ["compare", "beg", "silent"])), "later");
  for (const [id, { worries }] of talks) assert.ok(worries.some(worry => worry.best), id);
  assert.equal(decide(TALKS["nuoi-meo"].worries[2], { said: ["ask", "offer", "clear"] }), "later");
  assert.match(tonight(talk.worries[0]), /phải không\? /);
});
