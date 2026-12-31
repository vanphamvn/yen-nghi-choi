// The menu page: only drinks the owner confirmed, and the café's own facts. Run: node --test tests/menu.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { NAMES, render } from "../tools/menu.mjs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const page = read("menu/index.html"), home = read("index.html");

test("the menu is the list the owner confirmed, in the same groups", () => {
  const confirmed = JSON.parse(read("sop/checklist/nguyen-lieu/index.html").match(/const menu=(\[.*?\]);\n/s)[1]);
  const shown = [...page.matchAll(/<h2[^>]*>([^<]+)<\/h2>([^]*?)<\/section>/g)].map(([, name, list]) => [name, [...list.matchAll(/<span>([^<]+)<\/span><\/li>/g)].map((m) => m[1])]);
  assert.deepEqual(shown, confirmed);
  assert.deepEqual(NAMES, confirmed);
  assert.equal(render(page), page, "run node tools/menu.mjs");
});

test("no price is shown: the owner has not confirmed any", () => {
  assert.doesNotMatch(page.replace(/<[^>]+>/g, " "), /\d[.,]\d{3}|\d+\s?(k|đ)(?![\p{L}])/u);
});

test("hours, directions and phone are the homepage's", () => {
  for (const fact of [/6:00 – 22:00 mỗi ngày/, /https:\/\/maps\.app\.goo\.gl\/\w+/, /tel:\+\d+/, />0[\d ]{9,}</]) assert.ok(page.includes(home.match(fact)[0]), String(fact));
});

// owner, 2026-12-31
test("the menu has a drawn glass for every drink, and no buttons for the season or the music", () => {
  assert.equal(page.match(/<li><svg /g).length, page.match(/<li>/g).length);
  assert.match(page, /<script src="\/season\/season\.js" data-buttons="none">/);
  assert.match(read("season/music.js"), /const ours = [^\n]*\|menu\)/);
});
