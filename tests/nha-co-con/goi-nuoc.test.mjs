// Để con gọi nước (/goi-nuoc/): node --test tests/nha-co-con/goi-nuoc.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { note } from "../../goi-nuoc/art.js";
import { DRINKS, TABLES, SUMS, money, orderOne, orderEnglish, orderAll } from "../../goi-nuoc/rules.js";

const at = p => new URL("../../goi-nuoc/" + p, import.meta.url), read = p => readFileSync(at(p), "utf8");
const html = read("index.html"), script = read("page.js") + read("rules.js") + read("art.js") + read("../nha-co-con/chung.js");

test("what the child says is whole and polite", () => {
  assert.equal(orderOne(DRINKS[0]), "Dạ, cho con một ly nước cam ạ.");
  assert.equal(orderEnglish(DRINKS[1]), "One coconut water, please.");
  assert.equal(orderAll(TABLES[0]), "Dạ, cho con một ly nước dừa với một ly nước cam ạ.");
  assert.equal(orderAll(TABLES[1]), "Dạ, cho con một ly nước lọc, một ly sữa với một ly nước dừa ạ.");
});

test("every table orders drinks that exist, one each, and the child orders last", () => {
  for (const table of TABLES) {
    assert.ok(table.every(([name, drink]) => name && DRINKS[drink]));
    assert.equal(new Set(table.map(([, drink]) => drink)).size, table.length);
    assert.equal(table.at(-1)[0], "Con");
  }
});

test("the amount handed over is a real one and always gives change", () => {
  for (const [price, paid] of SUMS) { assert.ok([20000, 50000, 100000].includes(paid)); assert.ok(paid > price && price % 1000 === 0); }
  assert.equal(money(5000), "5.000");
  assert.equal(money(100000), "100.000");
});

test("money is a round token, never a banknote (DESIGN.md)", () => {
  assert.match(note("20.000"), /<circle/);
  assert.doesNotMatch(note("20.000"), /<rect/);
  const wallet = read("../choi/mot-tuan/vi.svg"), amounts = [...wallet.matchAll(/<g transform="[^"]*">((?:(?!<\/g>).)*)<text[^>]*>(\d+)<\/text>/g)];
  assert.deepEqual(amounts.map(m => m[2]), ["100", "50", "20", "10"]);
  for (const [, shape] of amounts) assert.doesNotMatch(shape, /<rect/);
  assert.match(read("../choi/doc-sach/dollars-and-sense/book.css"), /\.bank\{[^}]*border-radius:50%/);
});

test("drinks for children: no coffee, no tea", () => {
  for (const { vi, en } of DRINKS) assert.ok(!/cà phê|trà|ca cao|coffee|tea|cocoa|cola/i.test(vi + " " + en), vi);
  assert.match(html, /không có cà phê, không có trà/);
  assert.match(html, /Món với giá trong trò này là Yên bịa/);
});

test("one small English sound for each drink and for thanks, none left over", () => {
  assert.deepEqual(readdirSync(at("tieng")).sort(), [...DRINKS.map(d => d.id), "cam-on"].map(id => id + ".m4a").sort());
  for (const file of readdirSync(at("tieng"))) assert.ok(statSync(at("tieng/" + file)).size < 40_000, file);
});

test("a shared link shows its own title and picture", () => {
  for (const tag of ["og:title", "og:description", "og:image:alt"]) assert.match(html, new RegExp(`property="${tag}" content="[^"]+"`));
  assert.ok(html.includes('property="og:url" content="https://yencafeday.com/goi-nuoc/"'));
  assert.ok(html.includes('property="og:image" content="https://yencafeday.netlify.app/goi-nuoc/chia-se.jpg"')); // the host Facebook can reach, see #297
  assert.ok(statSync(at("chia-se.jpg")).size < 300_000);
});

test("nothing is stored or sent, nothing plays by itself, no mascot", () => {
  assert.ok(!/localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|autoplay/.test(html + script));
  assert.ok(!/cục yên/i.test(html + script));
  assert.ok(html.includes("/season/season.js"));
});
