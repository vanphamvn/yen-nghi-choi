// "Nhắn thầy cô": every combination of choices, for thầy and cô, em and con, in both lengths.
//   node --test tests/nhan-thay-co.test.mjs
// After a change to a sentence, write the list of messages again:  NHAN_THAY_CO_WRITE=1 node --test tests/nhan-thay-co.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { LENGTHS, SELVES, SITUATIONS, TEACHERS, blanks, compose, fill } from "../choi/nhan-thay-co/rules.js";
import { ART, phone } from "../choi/nhan-thay-co/hinh.js";

const root = new URL("../", import.meta.url), read = path => readFileSync(new URL(path, root), "utf8");
const combinations = questions => questions.reduce((all, ask) => all.flatMap(answers => ask.options.map(option => ({ ...answers, [ask.id]: option.id }))), [{}]);
const whole = (word, flags = "iu") => new RegExp(`(?<!\\p{L})${word}(?!\\p{L})`, flags);
const situation = id => SITUATIONS.find(item => item.id === id);
const me = { teacher: TEACHERS[0], self: SELVES[0] };

const every = [];
for (const item of SITUATIONS) for (const answers of combinations(item.questions)) for (const teacher of TEACHERS) for (const self of SELVES) {
  const made = compose(item, { teacher, self }, answers);
  for (const { id } of LENGTHS) every.push({ item, answers, teacher, self, length: id, text: made[id], made, where: `${item.id} ${JSON.stringify(answers)} ${teacher.id} ${self.id} ${id}: ${made[id]}` });
}
// what the page itself says around the messages
const page = SITUATIONS.flatMap(item => [item.name, item.urgent, ...item.tips, ...item.questions.flatMap(ask => [ask.name, ask.ask, ask.note, ...ask.options.map(option => option.label)])]).filter(Boolean);

test("every combination gives clean sentences", () => {
  console.log("messages checked:", every.length);
  assert.equal(every.length, 54 * 2 * 2 * 2);
  for (const { text, where } of every) {
    assert.doesNotMatch(text, /[{}$@<>[\]]|undefined|null|NaN/, where);
    assert.doesNotMatch(text, /\s{2}|\s[,.?!:]|[,.?!:]{2}|^\s|\s$/, "spacing or punctuation, " + where);
    assert.doesNotMatch(text.replaceAll("___", ""), /_/, "a blank is always ___, " + where);
    assert.doesNotMatch(text, /___\s+___/, "two blanks need a word between them, " + where);
    assert.doesNotMatch(text, /(?<!\p{L})(\p{L}+)[\s,.]+\1(?!\p{L})/iu, "doubled word, " + where);
    assert.match(text, /[.?]$/, where);
    for (const part of text.split(/[.?] /)) {
      assert.match(part, /^\p{Lu}/u, "every sentence starts with a capital, " + where);
      assert.doesNotMatch(part.replace(/^\p{L}+/u, ""), /\p{Lu}/u, "no capital inside a sentence, " + where);
    }
  }
});

test("only the chosen teacher and the chosen word for oneself are used", () => {
  for (const { text, teacher, self, where } of every) {
    for (const other of TEACHERS) assert.equal(whole(other.word).test(text), other === teacher, where);
    for (const other of SELVES) assert.equal(whole(other.word).test(text), other === self, where);
    assert.doesNotMatch(text, whole("(?:tôi|tui|tớ|bạn)"), where);
  }
});

test("each message greets, leaves name and class blank, and asks one question", () => {
  for (const { text, teacher, self, length, where } of every) {
    assert.ok(text.startsWith(length === "ngan" ? `Dạ ${teacher.word} ơi, ${self.word} là ___, lớp ___.` : `Dạ ${self.word} chào ${teacher.word}. ${self.word[0].toUpperCase() + self.word.slice(1)} là ___, lớp ___.`), where);
    assert.equal(text.split("?").length, 2, where);
    assert.ok(text.includes(` ${teacher.word}?`), where);
    assert.ok(blanks(text) >= 2, where);
    if (length === "du") assert.ok(text.endsWith(`cám ơn ${teacher.word}.`), where);
  }
});

test("two lengths that really differ, short enough for a phone, and no two choices give the same text", () => {
  for (const { made, where } of every) assert.ok(made.du.length > made.ngan.length + 25 && made.ngan.length < 220 && made.du.length < 330, where);
  assert.equal(new Set(every.map(item => item.text)).size, every.length);
});

test("no excuse is suggested: a reason is one blank, and only when the pupil asks for it", () => {
  for (const { item, answers, text, where } of every) {
    assert.doesNotMatch(text, whole("(?:bệnh|bịnh|sốt|đau|ốm|mệt|nhà|xe|hư|mất|quên|mạng|máy|bận|đám)"), where);
    assert.equal(/Lý do là ___\./.test(text), item.id === "nop-tre" && answers.sao === "co", where);
    if (item.id !== "nop-tre") assert.doesNotMatch(text, /lý do|vì /iu, where);
  }
  assert.equal(situation("nop-tre").questions.find(ask => ask.id === "sao").options[0].id, "khong", "saying nothing comes first");
  assert.match(page.join("\n"), /đừng bịa/);
});

test("nothing says that the teacher will agree", () => {
  for (const { text, where } of every) assert.doesNotMatch(text, /chắc chắn|thế nào (?:cô|thầy) cũng|hứa|cảm thông|đồng ý/iu, where);
  assert.match(situation("nop-tre").tips.join(), /có thể không cho/);
  assert.doesNotMatch(page.join("\n"), /chắc chắn|đảm bảo|bảo đảm|thế nào (?:cô|thầy|\{ai\}) cũng/iu);
});

test("an absence only asks for the lesson; asking for leave stays with the adults, and no school rule is claimed", () => {
  for (const { item, text, where } of every) if (item.id === "nghi-hoc") assert.doesNotMatch(text, /xin phép|xin nghỉ|cho (?:em|con) nghỉ|ba mẹ|phụ huynh|có phép/iu, where);
  assert.match(situation("nghi-hoc").tips.join(), /xin phép nghỉ học thì để người lớn trong nhà nói với trường/);
  assert.doesNotMatch(page.join("\n"), /quy định|nội quy|điều lệ|luật|bắt buộc|được quyền|hạnh kiểm/iu);
});

test("Muốn nói riêng: asks for a time at school, never what it is about, and says when not to wait", () => {
  const item = situation("noi-rieng");
  assert.deepEqual(item.questions.map(ask => ask.ask), ["Muốn gặp {ai} bữa nào?", "Lúc nào thì dễ nói?"]);
  for (const { item: which, text, where } of every) if (which === item) { assert.equal(blanks(text), 2, "only name and class, " + where); assert.match(text, /gặp một chút ở trường được không/, where); }
  assert.match(item.urgent, /nguy hiểm thì nói liền với một người lớn/);
  assert.match(item.urgent, /đừng đợi/);
  assert.deepEqual(SITUATIONS.filter(other => other.urgent), [item]);
  assert.doesNotMatch(page.join("\n"), /\d{3}/, "no phone numbers");
});

test("southern words, and nothing outside the owner's limits", () => {
  for (const text of [...every.map(item => item.text), ...page]) assert.doesNotMatch(text, /nhé|(?<!\p{L})(?:vâng|muộn|bố|thế|ạ|đấy|cảm ơn|đúng không ạ)(?!\p{L})|Cục Yên/iu, text);
  for (const text of page) for (const teacher of TEACHERS) for (const self of SELVES) assert.doesNotMatch(fill(text, { teacher, self }), /[{}]|undefined/);
});

test("a missing or unknown answer never breaks a message", () => {
  for (const item of SITUATIONS) {
    const first = compose(item, me, Object.fromEntries(item.questions.map(ask => [ask.id, ask.options[0].id])));
    assert.deepEqual(compose(item, me, {}), first);
    assert.deepEqual(compose(item, me, { [item.questions[0].id]: "xyz" }), first);
  }
});

test("the drawings are complete", () => {
  assert.deepEqual(Object.keys(ART), SITUATIONS.map(item => item.id));
  for (const drawing of [...Object.values(ART), phone(["full", "now", ""]), phone(["now", ""])]) assert.doesNotMatch(drawing, /NaN|undefined|(?:width|height|r)="-/);
});

test("the page has no storage, no request, no form and no link in what it shares", () => {
  const code = readdirSync(new URL("choi/nhan-thay-co/", root)).filter(name => name.endsWith(".js")).map(name => read("choi/nhan-thay-co/" + name)).join("\n"), html = read("choi/nhan-thay-co/index.html");
  assert.doesNotMatch(code + html, /localStorage|sessionStorage|indexedDB|document\.cookie|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|<form|<iframe|history\.|location/);
  assert.match(code, /navigator\.share\(\{ text: text\.value \}\)/);
  assert.match(html, /<textarea id="text"[^>]*autocomplete="off"[^>]*spellcheck="false"/);
  assert.doesNotMatch(html, /<textarea[^>]*name=/);
  assert.match(html, /<meta name="robots" content="noindex">/); // until the owner opens it: then the sitemap gets its line
});

// ── the list the owner approves
const NOTE = "docs/teen-corner/nhan-thay-co.md", START = "<!-- messages: written by tests/nhan-thay-co.test.mjs -->", END = "<!-- end of messages -->";
function list() {
  const out = [];
  SITUATIONS.forEach((item, at) => {
    out.push(`### ${at + 1}. ${item.name}`, "");
    for (const ask of item.questions) out.push(`- **${fill(ask.ask, me)}** ${ask.options.map(option => fill(option.label, me)).join(" · ")}${ask.note ? ` (note: ${fill(ask.note, me)})` : ""}`);
    for (const tip of item.tips) out.push(`- Tip at the end: ${fill(tip, me)}`);
    if (item.urgent) out.push(`- In red, on every step: ${item.urgent}`);
    out.push("");
    for (const answers of combinations(item.questions)) {
      const made = compose(item, me, answers);
      out.push(`**${item.questions.map(ask => fill(ask.options.find(option => option.id === answers[ask.id]).label, me)).join(" + ")}**`, "", `- Ngắn: ${made.ngan}`, `- Đủ hơn: ${made.du}`, "");
    }
  });
  return out.join("\n");
}
test("the note shows every message the page can make", () => {
  const paper = read(NOTE), from = paper.indexOf(START), to = paper.indexOf(END);
  assert.ok(from > 0 && to > from);
  const fresh = paper.slice(0, from) + START + "\n\n" + list() + "\n" + paper.slice(to);
  if (process.env.NHAN_THAY_CO_WRITE) writeFileSync(new URL(NOTE, root), fresh); else assert.equal(paper, fresh);
});
