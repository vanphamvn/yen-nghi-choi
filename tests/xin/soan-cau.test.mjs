// Every combination of answers, for all six requests and all three people.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PEOPLE, REQUESTS, say } from "../../choi/xin/chung.js";
import { PLANS, UNKNOWN, answered, compose, label, options } from "../../choi/xin/soan-cau/rules.js";

const combinations = (questions, person) => questions.reduce((all, ask) => all.flatMap(answers => options(ask, person).map(option => ({ ...answers, [ask.id]: option.id }))), [{}]);
const each = check => {
  let count = 0;
  for (const request of REQUESTS) for (const person of PEOPLE) for (const answers of combinations(PLANS[request.id].questions, person)) {
    check({ request, person, answers, plan: PLANS[request.id], made: compose(request, person, answers), where: `${request.id} ${person.id} ${JSON.stringify(answers)}` });
    count++;
  }
  return count;
};
const words = made => [...made.lines, made.again, made.timing, ...made.first.flatMap(item => [item.name, item.why])].filter(Boolean);
function clean(text, where) {
  const at = `${where}: ${text}`;
  assert.doesNotMatch(text, /[{}@<>]|undefined|null|NaN|\[object/, at);
  assert.doesNotMatch(text, /\s{2}|\s[,.?!:]|[,.?!:]{2}|,\s*\.|^\s|\s$/, "spacing or punctuation, " + at);
  assert.doesNotMatch(text.replaceAll("___", ""), /_/, "a blank is always ___, " + at);
  assert.doesNotMatch(text, /(?<!\p{L})(\p{L}+)[\s,.]+\1(?!\p{L})/iu, "doubled word, " + at);
  assert.match(text, /^[\p{Lu}\d]/u, "starts with a capital, " + at);
  assert.match(text, /[.?”]$/, "ends properly, " + at);
  for (const part of text.split(/[.?] /)) assert.match(part, /^[\p{Lu}\d]/u, "every sentence starts with a capital, " + at);
}

test("six requests, two to four questions each, and every question may stay open", () => {
  assert.deepEqual(Object.keys(PLANS), REQUESTS.map(request => request.id));
  for (const [id, plan] of Object.entries(PLANS)) {
    assert.ok(plan.questions.length >= 2 && plan.questions.length <= 4, id);
    for (const ask of plan.questions) {
      assert.equal(ask.options.at(-1).id, UNKNOWN, id + ask.id);
      assert.equal(new Set(ask.options.map(option => option.id)).size, ask.options.length, id + ask.id);
      for (const person of PEOPLE) {
        clean(say(ask.ask, person), id);
        const labels = options(ask, person).map(option => label(option, person));
        assert.equal(new Set(labels).size, labels.length, id + ask.id);
        for (const text of labels) assert.doesNotMatch(text, /[{}@_]|undefined/, id + text);
      }
    }
    // every question is spoken in a group, except the subject, which is in the first sentence
    assert.deepEqual(plan.groups.flat().sort(), plan.questions.map(ask => ask.id).filter(ask => ask !== "mon").sort(), id);
  }
});

test("every combination gives three clean sentences", () => {
  const count = each(({ person, made, where }) => {
    assert.equal(made.lines.length, 3, where);
    assert.ok(made.lines.every(Boolean), where);
    for (const text of words(made)) clean(text, where);
    clean(made.lines.join(" "), where);
    assert.ok(made.lines[0].startsWith(person.id === "me" ? "Mẹ ơi" : person.id === "ba" ? "Ba ơi" : "Bà ơi"), where);
    assert.ok(made.lines[0].includes("con xin"), where);
  });
  console.log("combinations:", count);
  assert.ok(count > 3000);
});

test("only the adult who is asked is named", () => {
  each(({ person, made, where }) => {
    const text = words(made).join(" ").replaceAll("ba mẹ bạn", "");
    for (const other of PEOPLE.filter(item => item !== person)) assert.doesNotMatch(text, new RegExp(`(?<!\\p{L})${other.word}(?!\\p{L})`, "iu"), `${where}: ${text}`);
  });
});

test("an open question is told, listed once, and nothing is claimed about it", () => {
  each(({ request, person, answers, plan, made, where }) => {
    const open = plan.questions.filter(ask => answers[ask.id] === UNKNOWN);
    assert.deepEqual(made.first.map(item => item.name), open.map(ask => ask.ask), where);
    assert.equal(/thì con chưa/.test(made.lines[1]), open.length > 0, where);
    for (const ask of plan.questions) {
      assert.equal(made.lines[1].toLowerCase().includes(ask.noun.toLowerCase() + (open.at(-1) === ask ? " thì con chưa" : ",")), open.includes(ask), `${where} ${ask.id}`);
      for (const option of options(ask, person)) {
        const { says } = option;
        if (!says) continue;
        const clause = say(says, person).replace(/^con /, "").toLowerCase(), told = made.lines[1].toLowerCase().includes(clause);
        if (answers[ask.id] === option.id) assert.ok(told, `${where} lost: ${clause}`);
        else if (!/^ở ___$/.test(clause)) assert.ok(!told, `${where} not chosen: ${clause}`);
      }
    }
    if (open.length) assert.deepEqual(compose(request, person, Object.fromEntries(Object.entries(answers).filter(([, value]) => value !== UNKNOWN))), made, "no answer counts as Chưa biết");
  });
});

test("what the adult will not like is said openly", () => {
  const me = PEOPLE[0], request = id => REQUESTS.find(item => item.id === id), facts = (id, answers) => compose(request(id), me, answers).lines[1];
  assert.match(facts("sinh-nhat", { ve: "tre" }), /Hơn 9 giờ tối con mới về tới nhà, con nói trước luôn\./);
  assert.match(facts("sinh-nhat", { ai: "tui-minh" }), /không có người lớn ở đó/);
  assert.match(facts("ve-tre", { lam: "choi" }), /ngồi chơi với bạn thôi, không có gì gấp/);
  assert.match(facts("hoc-dan", { luc: "toi" }), /về trễ hơn/);
  assert.match(facts("bot-hoc", { gio: "choi" }), /con để chơi, con nói thiệt/);
  assert.match(facts("go-cua", { khoa: "co-luc" }), /có lúc con khoá cửa/i);
  assert.match(compose(request("ve-tre"), me, { ve: "chin", cho: "xe-dap" }).again, /tự đạp xe/);
  assert.equal(compose(request("ve-tre"), me, { ve: "sang", cho: "xe-dap" }).again, "");
  assert.match(compose(request("bot-hoc"), me, { sao: "khong-kip", gio: "choi" }).again, /thiệt hơn/);
});

test("driving is asked of mẹ or ba, never of bà", () => {
  const ride = PLANS["sinh-nhat"].questions.find(ask => ask.id === "cho");
  assert.deepEqual(PEOPLE.map(person => answered(ride, { cho: "nguoi-lon" }, person)), ["Nhờ mẹ chở", "Nhờ ba chở", "Chưa biết"]);
  assert.match(compose(REQUESTS[0], PEOPLE[2], { cho: "nguoi-lon" }).lines[1], /ai chở thì con chưa biết/); // asked mẹ first, then changed to bà
});

test("the approval document shows the texts the page really makes", () => {
  const paper = readFileSync(new URL("../../docs/teen-corner/duyet-xin/soan-cau.md", import.meta.url), "utf8");
  for (const request of REQUESTS) {
    const made = new Set(PEOPLE.flatMap(person => combinations(PLANS[request.id].questions, person).map(answers => compose(request, person, answers).lines.join("\n> "))));
    assert.ok([...made].filter(text => paper.includes(text)).length >= 4, request.id);
    for (const ask of PLANS[request.id].questions) for (const text of [ask.name + ":", ask.noun, ask.ask, ask.why, ...ask.options.map(option => option.label)]) assert.ok(paper.includes(text), `${request.id}: ${text}`);
    for (const text of [PLANS[request.id].timing, PLANS[request.id].unsure]) assert.ok(paper.includes(text), `${request.id}: ${text}`);
  }
});
