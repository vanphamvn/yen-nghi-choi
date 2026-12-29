// The comic kit of Góc chơi (/choi/truyen-tranh/): its helpers, its pictures and the pages that use it.
// Run without dependencies: node --test tests/truyen-tranh.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import * as kit from "../choi/truyen-tranh/truyen-tranh.js";
import { table, PLACES } from "../choi/keo-tuan/art.js";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const KIT = "/choi/truyen-tranh/truyen-tranh.css";
const css = read("choi/truyen-tranh/truyen-tranh.css");
const guide = read("docs/teen-corner/TRUYEN-TRANH.md");
const pictures = readdirSync(new URL("choi/truyen-tranh/tranh/", root)).sort();
const pages = ["choi/index.html", ...readdirSync(new URL("choi/", root)).map(name => `choi/${name}/index.html`)].filter(path => existsSync(new URL(path, root)));
const comic = pages.filter(path => read(path).includes(KIT));

test("a page that opts in loads the kit after the shared sheets and before its own", () => {
  for (const path of ["choi/index.html", "choi/tin-hay-xao/index.html", "choi/keo-tuan/index.html"]) assert.ok(comic.includes(path), path);
  for (const path of comic) {
    const sheets = [...read(path).matchAll(/<link rel="stylesheet" href="(\/choi\/[^"]+)"/g)].map(match => match[1]), at = sheets.indexOf(KIT);
    for (const shared of ["/choi/choi.css", "/choi/ky-niem.css", "/choi/hieu-nhau/hieu-nhau.css"]) assert.ok(sheets.indexOf(shared) < at, path + " " + shared);
    assert.match(read(path), /family=Shantell\+Sans/, path);
    // the play corner itself has a card style, and letters, for every kind of content (owner, 2026-12-29)
    if (path !== "choi/index.html") assert.doesNotMatch(read(path), /Fraunces|Be\+Vietnam/, path + " loads only the comic font");
  }
});

test("the shared sheets know nothing of the kit, so other games keep their look", () => {
  for (const path of ["choi/choi.css", "choi/hieu-nhau/hieu-nhau.css", "choi/ky-niem.css"]) assert.doesNotMatch(read(path), /truyen-tranh|\.tt-/, path);
  assert.match(css, /:root\{--truyen-tranh:1;/); // the picture to keep looks for this
  assert.doesNotMatch(css, /!important/);
});

test("every painted picture is a web file of sensible size, can be painted again, and is in the guide", () => {
  const recipe = read("tools/truyen-tranh/ve.mjs");
  for (const file of pictures) {
    const name = file.replace(".webp", "");
    assert.match(file, /^[a-z-]+\.webp$/);
    assert.ok(statSync(new URL("choi/truyen-tranh/tranh/" + file, root)).size < 150_000, file);
    assert.match(recipe, new RegExp(`["'\\s{\\[]${name}["'\\s:,]`), file);
    assert.ok(guide.includes("`" + name + "`"), file);
  }
  const used = [css, ...comic.map(read), ...comic.flatMap(path => { const dir = path.replace("index.html", ""); return dir === "choi/" ? [] : readdirSync(new URL(dir, root)).filter(name => /\.(js|css)$/.test(name)).map(name => read(dir + name)); })].join("\n");
  for (const [, name] of used.matchAll(/truyen-tranh\/tranh\/([a-z-]+)\.webp/g)) assert.ok(pictures.includes(name + ".webp"), name);
});

test("every helper and every new class is in the guide", () => {
  for (const name of Object.keys(kit)) assert.ok(guide.includes("`" + name), name);
  for (const name of new Set([...css.matchAll(/\.(tt-[a-z]+)/g)].map(match => match[1]))) assert.ok(guide.includes(name), name);
});

test("the shapes draw without a browser, also when they shrink to nothing", () => {
  const drawn = [kit.box(0, 0, -5, 3, "#fff"), kit.dot(0, 0, -1, "#fff"), kit.oval(0, 0, 4, -4, "#fff"), kit.glass(0, 0, 80, 40, "#f90", "#fc0"), kit.tableTop(10, 10, 90), kit.lamp(5, 5, "7"), kit.speech(0, 0, 40, "#fff"), kit.burst(0, 0, 80, "#fd0"), kit.coin(0, 0, 30, "50K"), kit.cord("M0 0L9 9", "#0a0"), kit.stroke("M0 0L9 9"), kit.put(1, 2, "")].join("");
  assert.doesNotMatch(drawn, /NaN|undefined|(?:width|height|r|rx|ry)="-/);
  assert.equal(kit.later(.5, "x"), "");
  assert.match(kit.later(1, "x"), /x/);
});

test("the window moves from near to far; with fit nothing is stretched", () => {
  const chart = { near: [0, 10, 90, 100], far: [0, 10, 0, 100], up: true };
  assert.equal(kit.windowAt(chart, 0, 200, 100).Y(90), 100);
  assert.equal(kit.windowAt(chart, 1, 200, 100).Y(90), 10);
  const view = kit.windowAt({ near: [0, 100, 0, 100], fit: true }, 0, 300, 100);
  assert.equal(view.X(50), 150);
  assert.equal(view.X(100) - view.X(0), view.Y(100) - view.Y(0));
});

test("Kèo của tuần has a drawing for each dare, and one for dares added later", () => {
  for (let at = 0; at < 7; at++) {
    assert.doesNotMatch(table(at), /NaN|undefined/);
    assert.match(table(at), /id="count"/);
  }
  assert.equal(new Set([0, 1, 2, 3, 4].map(table)).size, 5);
  for (const [place] of PLACES) assert.ok(pictures.includes(place + ".webp"), place);
});
