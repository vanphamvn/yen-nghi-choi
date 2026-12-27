// Có ai thấy không? (/choi/co-ai-thay/): documented wording, fair rooms, honest results, nothing stored.
// Run without dependencies: node --test tests/co-ai-thay.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { THINGS, NONE, FEAR, RESULTS, ENDINGS, IDEA, STUDY, CHEAT } from "../choi/co-ai-thay/words.js";
import { cafe, spotlight } from "../choi/co-ai-thay/art.js";
import { CAST, PLACES, PERCHES, room, numbers, result, ending } from "../choi/co-ai-thay/rules.js";
import { offline } from "../tools/offline.mjs";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const dir = "choi/co-ai-thay/";
const doc = read("docs/teen-corner/co-ai-thay.md");

test("the page says what the document says", () => {
  for (const [id, name] of Object.entries(THINGS)) assert.ok(doc.includes(`| ${id} | ${name} |`), id);
  for (const [id, [title, words]] of Object.entries(RESULTS)) assert.match(doc, new RegExp(`\\| ${id} \\|[^|]+\\| ${title.replace(/[?!.]/g, "\\$&")} \\| ${words.replace(/[?!.]/g, "\\$&")} \\|`), id);
  for (const [id, words] of Object.entries(ENDINGS)) assert.match(doc, new RegExp(`\\| ${id} \\|[^|]+\\| ${words.replace(/[?!.]/g, "\\$&")} \\|`), id);
  for (const words of [IDEA, STUDY, CHEAT]) assert.ok(doc.includes("> " + words), words);
  for (const words of [NONE, ...FEAR]) assert.ok(doc.includes(`"${words}"`), words);
});

test("every room is fair: one guest has the thing, cats are different and more each turn, none covers a guest", () => {
  for (let turn = 0; turn < 4; turn++) {
    const places = new Set();
    for (let again = 0; again < 300; again++) {
      const made = room(turn, "giay");
      assert.equal(made.guests.length, 3);
      assert.equal(new Set(made.guests.map(guest => guest.name)).size, 3);
      assert.deepEqual(made.guests.filter(guest => guest.thing).map(guest => guest.name), [CAST[turn]]);
      assert.ok([4 + turn, 5 + turn].includes(made.cats.length));
      assert.equal(new Set(made.cats).size, made.cats.length);
      places.add(made.place);
    }
    assert.equal(places.size, 3);
  }
  // a guest is 24 wide on the left and, with paper on the sandal, 49 on the right; a cat on the floor reaches 13 to its left and 20 to its right
  for (const [x, y] of PERCHES) if (y > 130) for (const place of PLACES) assert.ok(x - 13 > place + 49 || x + 11 < place - 24, `cat at ${x} and guest at ${place}`);
});

test("the right number of cats is always offered, and not always in the same position", () => {
  for (let count = 4; count <= 8; count++) {
    const positions = new Set();
    for (let again = 0; again < 200; again++) {
      const list = numbers(count);
      assert.ok(list.includes(count) && list[0] >= 1 && list.length === 4);
      positions.add(list.indexOf(count));
    }
    assert.equal(positions.size, 4);
  }
});

test("results are honest: noticing counts, a wrong thing does not", () => {
  assert.equal(result({ feared: true, thing: "dep", said: null }), "safe");
  assert.equal(result({ feared: false, thing: "dep", said: null }), "calm");
  assert.equal(result({ feared: true, thing: "dep", said: "mac" }), "blur");
  assert.equal(result({ feared: true, thing: "dep", said: "dep" }), "caught");
  assert.equal(result({ feared: false, thing: "dep", said: "dep" }), "surprise");
  const turns = (...list) => list.map(([feared, said]) => ({ feared, thing: "dep", said }));
  assert.deepEqual(ending(turns([true, null], [true, "mac"], [true, "dep"])), { feared: 3, seen: 1, kind: "fewer" });
  assert.equal(ending(turns([true, null])).kind, "none");
  assert.equal(ending(turns([false, null])).kind, "cool");
  assert.equal(ending(turns([true, "dep"])).kind, "same");
  assert.equal(ending(turns([false, "dep"])).kind, "more");
});

test("the picture shows what the rules say: every cat once, the thing as the only difference, a ring only at the end", () => {
  for (let turn = 0; turn < 4; turn++) for (const thing of Object.keys(THINGS)) {
    const made = room(turn, thing), drawn = cafe(made);
    assert.equal(drawn.split('class="cat"').length - 1, made.cats.length);
    assert.ok(!drawn.includes('class="ring"') && cafe(made, true).includes('class="ring"'));
    // without the thing the same room comes back, but for that one guest
    const plain = cafe({ ...made, guests: made.guests.map(guest => ({ ...guest, thing: null })) });
    let from = 0, back = 0;
    while (drawn[from] === plain[from]) from++;
    while (drawn.at(-1 - back) === plain.at(-1 - back)) back++;
    const guest = drawn.indexOf(`translate(${PLACES[made.place]} 231)`);
    const next = made.place < 2 ? drawn.indexOf(`translate(${PLACES[made.place + 1]} 231)`) : drawn.length;
    assert.ok(from > guest && drawn.length - back <= next, thing);
    assert.ok(!spotlight(made.star, thing).includes('class="cat"'), "the dark says nothing about cats");
  }
});

test("nothing stored, sent or typed, and every local file exists", () => {
  const all = readdirSync(new URL(dir, root)).filter(name => /\.(js|html|css)$/.test(name)).map(name => read(dir + name)).join("\n");
  assert.doesNotMatch(all, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|<form|<textarea|type="text"/);
  assert.doesNotMatch(all, /(?<!\p{L})anh(?!\p{L})|cục yên/iu);
  const html = read(dir + "index.html");
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]+\.\w+)"/g)) assert.ok(existsSync(new URL(path.slice(1), root)), path);
  for (const [, id] of read(dir + "game.js").matchAll(/element\("([^"]+)"\)/g)) assert.ok(html.includes(`id="${id}"`), "missing #" + id);
  assert.equal(read("choi/index.html").includes('href="/choi/co-ai-thay/"'), !offline("/choi/co-ai-thay/"));
  assert.ok(existsSync(new URL(dir + "den.svg", root)));
  assert.ok(html.includes('id="try" href="/choi/doc-sach/wisest-one-in-the-room/"') && existsSync(new URL("choi/doc-sach/wisest-one-in-the-room/index.html", root)));
});
