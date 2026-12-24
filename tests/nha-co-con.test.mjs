// Nhà có con (/nha-co-con/), the place for family tools: node --test tests/nha-co-con.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";

const at = p => new URL("../" + p, import.meta.url), read = p => readFileSync(at(p), "utf8");
const html = read("nha-co-con/index.html"), tools = html.match(/<ul class="cards tools">([\s\S]*?)<\/ul>/)[1];
const links = part => [...part.matchAll(/class="card" href="\/([^"]+)"/g)].map(m => m[1]);

test("every card opens a page that exists and has its picture", () => {
  assert.ok(links(html).length >= 4);
  for (const path of links(html)) assert.ok(existsSync(at(path + "index.html")), path);
  for (const [, path] of html.matchAll(/--img:url\(\/([^)]+)\)/g)) assert.ok(existsSync(at(path)), path);
});

test("every family tool has a card here and leads back", () => {
  assert.ok(links(tools).includes("goi-nuoc/"));
  for (const path of links(tools)) assert.ok(read(path + "index.html").includes('href="/nha-co-con/"'), path);
  for (const folder of readdirSync(at("nha-co-con/"), { withFileTypes: true }).filter(entry => entry.isDirectory())) assert.ok(links(tools).includes(`nha-co-con/${folder.name}/`), folder.name + " has no card");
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
