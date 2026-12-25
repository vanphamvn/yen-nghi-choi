// Nhà có con (/nha-co-con/), the place for family tools: node --test tests/nha-co-con/trang.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, statSync } from "node:fs";

const at = p => new URL("../../" + p, import.meta.url), read = p => readFileSync(at(p), "utf8");
const html = read("nha-co-con/index.html");
const links = part => [...part.matchAll(/class="card" href="\/([^"]+)"/g)].map(m => m[1]);

test("every card opens a page that exists and has its picture", () => {
  assert.ok(links(html).length >= 4);
  for (const path of links(html)) assert.ok(existsSync(at(path + "index.html")), path);
  for (const [, path] of html.matchAll(/<img src="\/([^"]+)"/g)) assert.ok(existsSync(at(path)), path);
});

// Owner, 24/12/2026: a separate landing page, reached by its own link.
test("the homepage and the play corner do not link here", () => { for (const page of ["index.html", "choi/index.html"]) assert.ok(!read(page).includes("/nha-co-con/"), page); });

test("a shared link shows its own title and picture", () => {
  assert.ok(html.includes('property="og:url" content="https://yencafeday.com/nha-co-con/"'));
  assert.ok(html.includes('property="og:image" content="https://yencafeday.netlify.app/nha-co-con/chia-se.jpg"'));
  assert.ok(statSync(at("nha-co-con/chia-se.jpg")).size < 300_000);
});

test("no stopped pages, no mascot, nothing stored, and the season is on", () => {
  assert.ok(!/\/lab\/|\/tinh-huong\/|cục yên|localStorage|fetch\(/i.test(html));
  assert.ok(html.includes("/season/season.js") && html.includes("/season/season.css"));
});

test("the page has its own look: the yard, and nothing from Góc chơi", () => {
  assert.ok(html.includes("/nha-co-con/ban/ban.css") && !html.includes("/choi/choi.css"));
});

test("the cards do not move on hover: they would slip away from a pointer on their bottom edge and flicker", () => {
  const css = read("nha-co-con/nha-co-con.css");
  assert.match(css, /\.card:hover[^{]*\{/);
  assert.doesNotMatch(css, /\.card:hover[^{]*\{[^}]*(transform|translate|margin|top:)/);
});
