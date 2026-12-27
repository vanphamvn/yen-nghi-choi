// Nhờ máy làm giùm (/choi/nho-may/): documented wording, fair rules, hints that never name the answer, no real AI.
// Run without dependencies: node --test tests/nho-may.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { ITEMS, DRINKS, DAY, NIGHT, NAMES, THANKS, LINES, IDEA, BOOK, AUTHOR } from "../choi/nho-may/drinks.js";
import { drinkOf, wrong, ready, nextStep, hintFor, verdict } from "../choi/nho-may/rules.js";
import { offline } from "../tools/offline.mjs";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const dir = "choi/nho-may/";
const doc = read("docs/teen-corner/nho-may.md");

test("the page says what the document says", () => {
  for (const drink of DRINKS) {
    for (const [item, before, words] of drink.needs) assert.ok(doc.includes(`| ${drink.name} | ${ITEMS[item]} before ${ITEMS[before]} | ${words} |`), words);
    for (const item of drink.steps) assert.ok(doc.includes(`| ${drink.name} | ${ITEMS[item]} | ${drink.hints[item]} |`), drink.hints[item]);
  }
  for (const all of Object.values(THANKS)) for (const [who, words] of Object.entries(all)) assert.ok(doc.includes(`${NAMES[who]}: ${words}`), words);
  for (const line of Object.values(LINES)) assert.ok(doc.includes(`| ${line} |`), line);
  assert.ok(doc.includes("> " + IDEA));
  assert.ok(doc.includes(`> Muốn đọc thêm: *${BOOK}*, ${AUTHOR}`));
});

test("whatever a player does, the drink can still be finished", () => {
  for (const drink of DRINKS) {
    const seen = new Set();
    const walk = cup => {
      const key = [...cup].sort().join();
      if (seen.has(key)) return;
      seen.add(key);
      if (ready(drink, cup)) return;
      const open = drink.steps.filter(item => !cup.includes(item) && !wrong(drink, cup, item));
      assert.ok(open.length, drink.id + " is stuck at " + key);
      assert.ok(open.includes(nextStep(drink, cup)), drink.id + ": the hinted thing can go in at " + key);
      for (const item of open) walk([...cup, item]);
    };
    walk([]);
  }
});

test("order matters for a reason, and tea or sugar may go first", () => {
  for (const drink of DRINKS) assert.match(wrong(drink, [], "da"), /./);
  assert.equal(wrong(drinkOf("suada"), [], "phin"), "Phin đậy kín miệng ly rồi. Sữa vô đường nào?");
  for (const first of ["tra", "duong", "nuoc"]) assert.equal(wrong(drinkOf("tratac"), [], first), "");
  assert.equal(wrong(drinkOf("suada"), [], "tac"), "Tắc hả? Khách gọi cà phê sữa đá mà.");
});

test("a hint gives a reason, never the full name of the thing", () => {
  for (const drink of DRINKS) for (const item of drink.steps) {
    assert.ok(!drink.hints[item].toLowerCase().includes(ITEMS[item].toLowerCase()), drink.hints[item]);
  }
  assert.equal(hintFor(drinkOf("suada"), ["sua"]), drinkOf("suada").hints.phin);
});

test("the dark asks for the same drinks, in another order, with other guests", () => {
  assert.deepEqual(DAY.map(([, id]) => id).sort(), NIGHT.map(([, id]) => id).sort());
  DAY.forEach(([who, id], at) => { assert.notEqual(id === NIGHT[at][1] && at < 2, true); assert.ok(!NIGHT.some(([other]) => other === who)); });
  for (const kind of ["tu", "goiy", "may"]) assert.deepEqual(Object.keys(THANKS[kind]).sort(), DAY.map(([who]) => who).sort());
  for (const kind of ["dung", "mo", "nuoc"]) assert.deepEqual(Object.keys(THANKS[kind]).sort(), NIGHT.map(([who]) => who).sort());
});

test("the last line fits what happened, and only blames the machine for its own drinks", () => {
  const night = (suada, tratac, cacao) => ({ suada, tratac, cacao });
  const self = { suada: "tu", tratac: "goiy", cacao: "tu" };
  const one = { suada: "tu", tratac: "may", cacao: "tu" };
  assert.deepEqual(verdict(self, night(0, 0, 0)), [3, LINES.gioi]);
  assert.deepEqual(verdict(one, night(0, 0, 0)), [3, LINES.kheo]);
  assert.deepEqual(verdict(one, night(0, 2, 0)), [2, LINES.may]);
  assert.deepEqual(verdict(one, night(0, null, 0)), [2, LINES.may]);
  assert.deepEqual(verdict(one, night(1, 0, 0)), [2, LINES.lon]);
});

test("the study is told as it was: hints were no better than no AI in the exam", () => {
  const html = read(dir + "index.html");
  assert.match(html, /cao hơn 48%[^<]*thấp hơn 17%/);
  assert.match(html, /cao hơn 127%[^<]*Lúc thi thì ngang/);
  assert.ok(html.includes("https://doi.org/10.1073/pnas.2422633122"));
});

test("no real AI, no product name, nothing stored, sent or typed, and every local file exists", () => {
  const all = readdirSync(new URL(dir, root)).filter(name => /\.(js|html|css)$/.test(name)).map(name => read(dir + name)).join("\n");
  assert.doesNotMatch(all, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|<form|<textarea|<input/);
  assert.doesNotMatch(all, /ChatGPT|OpenAI|GPT|Gemini|Copilot|Claude|cục yên/i);
  const html = read(dir + "index.html");
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]+\.\w+)"/g)) assert.ok(existsSync(new URL(path.slice(1), root)), path);
  for (const [, id] of read(dir + "game.js").matchAll(/element\("([^"]+)"\)/g)) assert.ok(html.includes(`id="${id}"`), "missing #" + id);
  assert.equal(read("choi/index.html").includes('href="/choi/nho-may/"'), !offline("/choi/nho-may/"));
  assert.ok(existsSync(new URL(dir + "may.svg", root)));
});
