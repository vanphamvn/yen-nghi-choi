// The menu page: only drinks the owner confirmed, and the café's own facts. Run: node --test tests/menu.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const page = read("menu/index.html"), home = read("index.html");

test("the menu is the list the owner confirmed, in the same groups", () => {
  const confirmed = JSON.parse(read("sop/checklist/nguyen-lieu/index.html").match(/const menu=(\[.*?\]);\n/s)[1]);
  const shown = [...page.matchAll(/<h2[^>]*>([^<]+)<\/h2>([^]*?)<\/section>/g)].map(([, name, list]) => [name, [...list.matchAll(/<li>([^<]+)<\/li>/g)].map((m) => m[1])]);
  assert.deepEqual(shown, confirmed);
});

test("no price is shown: the owner has not confirmed any", () => {
  assert.doesNotMatch(page.replace(/<[^>]+>/g, " "), /\d[.,]\d{3}|\d+\s?(k|đ)(?![\p{L}])/u);
});

test("hours, directions and phone are the homepage's", () => {
  for (const fact of [/6:00 – 22:00 mỗi ngày/, /https:\/\/maps\.app\.goo\.gl\/\w+/, /tel:\+\d+/, />0[\d ]{9,}</]) assert.ok(page.includes(home.match(fact)[0]), String(fact));
});
