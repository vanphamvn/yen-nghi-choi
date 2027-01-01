// The menu page: only drinks the owner confirmed, and the café's own facts. Run: node --test tests/menu.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { NAMES, render } from "../tools/menu.mjs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const page = read("menu/index.html"), home = read("index.html");

test("the menu is the list the owner confirmed, in the same groups", () => {
  const confirmed = JSON.parse(read("sop/checklist/nguyen-lieu/index.html").match(/const menu=(\[.*?\]);\n/s)[1]);
  const shown = [...page.matchAll(/<h2[^>]*>([^<]+)<\/h2>([^]*?)<\/section>/g)].map(([, name, list]) => [name, [...list.matchAll(/<span>([^<]+)<\/span><\/button>/g)].map((m) => m[1])]);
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
test("the menu has no drink illustrations or season or music buttons", () => {
  assert.equal(page.match(/<li><button type="button" class="mon"><span>/g).length, page.match(/<li>/g).length);
  assert.doesNotMatch(page, /class="khuon"|class="hinh"|class="mon"><svg/);
  assert.doesNotMatch(read("menu/menu.js"), /cloneNode|\.hinh/);
  assert.match(page, /<script src="\/season\/season\.js" data-buttons="none">/);
  assert.match(read("season/music.js"), /const ours = [^\n]*\|menu\)/);
});

// owner, 2026-12-31: the owner checked every line
test("every drink has its line in the page, and a page without scripts shows them", () => {
  const lines = [...page.matchAll(/<p class="cau" hidden>([^<]+)<\/p><\/li>/g)].map((m) => m[1]);
  assert.equal(lines.length, page.match(/<li>/g).length);
  assert.equal(new Set(lines).size, lines.length);
  for (const line of lines) assert.doesNotMatch(line, /dị ứng|chữa|trị bệnh|giảm cân|sức khỏe|tốt cho/i, "no health claims: " + line);
  for (const drink of ["Trà thạch đào macchiato", "Oreo đá xay"]) assert.match(page.slice(page.indexOf(`<span>${drink}</span>`)).match(/hidden>([^<]+)</)[1], /Không có cà phê\./);
  assert.match(page, /<noscript><style>\.cau\{display:block!important\}/);
  assert.doesNotMatch(read("menu/menu.js"), /localStorage|sessionStorage|fetch\(|cookie/);
});
