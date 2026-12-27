// Phía sau tấm hình (/choi/sau-tam-hinh/): documented wording, a fair puzzle, no camera and nothing stored.
// Run without dependencies: node --test tests/sau-tam-hinh.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { MINE, THEIRS, NAMES, IDEA, BOOK, AUTHOR } from "../choi/sau-tam-hinh/scenes.js";
import { photo, scene as picture, sketch } from "../choi/sau-tam-hinh/art.js";
import { WIDE, HIGH, FRAME, clamp, inside, found, comments, share } from "../choi/sau-tam-hinh/rules.js";
import { offline } from "../tools/offline.mjs";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const dir = "choi/sau-tam-hinh/";
const doc = read("docs/teen-corner/sau-tam-hinh.md");
const everywhere = [];
for (let x = 0; x <= WIDE - FRAME; x += 2) for (let y = 0; y <= HIGH - FRAME; y += 2) everywhere.push([x, y]);

test("the page says what the document says", () => {
  for (const scene of MINE) {
    assert.ok(doc.includes(`| ${scene.id} | ${scene.ask} | ${NAMES[scene.envy[0]]}: ${scene.envy[1]} | ${scene.wall} |`), scene.id);
    for (const thing of scene.mess) assert.ok(doc.includes(`| ${scene.id} | ${thing.name} | ${NAMES[thing.who]}: ${thing.says} |`), thing.name);
  }
  for (const scene of THEIRS) assert.ok(doc.includes(`| ${scene.id} | ${scene.name} | ${scene.post} | ${scene.out.name} | ${scene.truth} |`), scene.id);
  assert.ok(doc.includes("> " + IDEA));
  assert.ok(doc.includes(`> Muốn đọc thêm: *${BOOK}*, ${AUTHOR}`));
});

test("a clean photo is always possible, never where the frame starts, and takes some looking", () => {
  for (const scene of MINE) {
    const clean = everywhere.filter(spot => inside(scene, spot).nice.length && !inside(scene, spot).mess.length);
    assert.ok(clean.length / everywhere.length > .05, scene.id + " is not a pixel hunt");
    assert.ok(clean.length / everywhere.length < .4, scene.id + " is not free");
    assert.ok(inside(scene, scene.start).mess.length, scene.id + " starts on the mess");
  }
});

test("every messy thing can get into a photo, and every hidden thing can be found", () => {
  for (const scene of MINE) for (const thing of scene.mess) assert.ok(everywhere.some(spot => inside(scene, spot).mess.includes(thing)), thing.name);
  for (const scene of THEIRS) {
    assert.ok(everywhere.some(spot => found(scene, spot)), scene.id);
    assert.equal(share(scene.out.at, scene.start), 0, scene.id + " gives nothing away at the start");
  }
});

test("the neighbours comment on what the photo shows", () => {
  const [room] = MINE;
  assert.deepEqual(comments(room, [96, 30]), [room.envy]);
  assert.deepEqual(comments(room, room.start), [[room.mess[0].who, room.mess[0].says]]);
  for (const scene of MINE) for (const spot of everywhere) assert.ok(comments(scene, spot).length <= 2);
  assert.deepEqual(clamp([-50, 999]), [0, HIGH - FRAME]);
});

test("outside the frame is only paper and ink; the photo has the colours", () => {
  const colours = svg => [...new Set([...svg.matchAll(/(?:fill|stroke)="(#[0-9a-f]+)"/g)].map(([, colour]) => colour))].sort();
  for (const { id } of [...MINE, ...THEIRS]) {
    assert.deepEqual(colours(sketch(id)).filter(colour => !["#1a0e2c", "#fff", "#cbc6d8"].includes(colour)), [], id);
    assert.ok(colours(picture(id)).length > 6, id);
    assert.ok(photo(id, [10, 20], FRAME).startsWith('<svg viewBox="10 20 120 120"'));
  }
});

test("no camera, nothing stored, sent or typed, and every local file exists", () => {
  const all = readdirSync(new URL(dir, root)).filter(name => /\.(js|html|css)$/.test(name)).map(name => read(dir + name)).join("\n");
  assert.doesNotMatch(all, /getUserMedia|mediaDevices|type="file"|localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|<form|<textarea|type="text"/);
  assert.doesNotMatch(all, /(?<!\p{L})anh(?!\p{L})|cục yên/iu);
  const html = read(dir + "index.html");
  for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]+\.\w+)"/g)) assert.ok(existsSync(new URL(path.slice(1), root)), path);
  for (const [, id] of read(dir + "game.js").matchAll(/element\("([^"]+)"\)/g)) assert.ok(html.includes(`id="${id}"`), "missing #" + id);
  assert.equal(read("choi/index.html").includes('href="/choi/sau-tam-hinh/"'), !offline("/choi/sau-tam-hinh/"));
  assert.ok(existsSync(new URL(dir + "khung.svg", root)));
  const art = read(dir + "art.js");
  for (const scene of [...MINE, ...THEIRS]) assert.match(art, new RegExp(`^  ${scene.id}: `, "m"));
});

test("the end screen opens the shelf page of the book it names", () => {
  assert.ok(read("choi/sau-tam-hinh/index.html").includes('href="/choi/doc-sach/behind-their-screens/"'));
  assert.ok(read("choi/doc-sach/behind-their-screens/index.html").includes("<title>Behind Their Screens "));
  assert.ok(read("choi/sau-tam-hinh/scenes.js").includes('BOOK = "Behind Their Screens"'));
});
