// Facebook, Zalo and TikTok on every page a visitor can open: node --test tests/lien-he.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { LINKS, contact, SHEET } from "../tools/lien-he.mjs";
import { offline } from "../tools/offline.mjs";

const root = new URL("../", import.meta.url), read = path => readFileSync(new URL(path, root), "utf8");
const pages = ["index.html", "404.html", "menu/index.html", "soon/index.html", ...["choi", "nha-co-con"].flatMap(dir => readdirSync(new URL(dir + "/", root), { recursive: true }).filter(f => f.endsWith("index.html")).map(f => dir + "/" + f))]
  .filter(path => !offline("/" + path.replace(/index\.html$/, "")) || path === "404.html")
  // the address of a single video only leads on to the page with all of them
  .filter(path => !read(path).includes('<script>location.replace("/choi/chuyen-o-yen/#'));

test("every visitor page that is online has the three links, by their names", () => {
  assert.ok(pages.length >= 11, String(pages));
  for (const path of pages) {
    const html = read(path);
    assert.ok(html.includes(SHEET), path + " style sheet");
    assert.ok(html.includes('aria-label="Nhắn cho quán"'), path);
    for (const [name, href] of Object.entries(LINKS)) assert.match(html, new RegExp(`href="${href.replace(/[.?]/g, "\\$&")}" target="_blank" rel="noopener noreferrer"[^>]*><svg`), path + " " + name);
  }
});

test("the pages have the addresses of tools/lien-he.mjs and no older ones", () => {
  for (const path of pages) for (const [, href] of read(path).matchAll(/href="(https:\/\/(?:[a-z.]*facebook\.com|zalo\.me|[a-z.]*tiktok\.com)[^"]*)"/g)) assert.ok(Object.values(LINKS).includes(href), path + " " + href);
});

test("the links carry no tracking codes, and nothing of these companies loads by itself", () => {
  for (const href of Object.values(LINKS)) assert.doesNotMatch(href, /[?&#]/);
  assert.doesNotMatch(contact() + contact("gon"), /<script|<iframe|<img/);
});

// owner, 2026-12-29: a video that waits has a big play button in the middle (assets/nut-coi.js)
test("every video on a visitor page has the play button", () => {
  for (const path of pages.filter(path => /<video[ >]/.test(read(path)))) {
    const html = read(path);
    assert.equal(html.match(/<video[ >]/g).length, (html.match(/<span class="coi"><video /g) ?? []).length, path);
    assert.ok(html.includes("/assets/nut-coi.js") && html.includes("/assets/nut-coi.css"), path);
  }
});
