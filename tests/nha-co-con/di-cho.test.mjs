// Để con đi chợ (/nha-co-con/di-cho/): node --test tests/nha-co-con/di-cho.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { GOODS, TET, TRIPS, BUDGET, beforeTet, total, askPrice, buyAll, verdict, toHash, fromHash } from "../../nha-co-con/di-cho/rules.js";
import { PICTURES } from "../../nha-co-con/di-cho/art.js";

const at = p => new URL("../../nha-co-con/di-cho/" + p, import.meta.url), read = p => readFileSync(at(p), "utf8");
const html = read("index.html"), script = read("page.js") + read("rules.js") + read("art.js") + read("../chung.js");
const all = [...GOODS, ...TET];

test("what the child says is whole and polite", () => {
  assert.equal(askPrice(GOODS[2]), "Dạ, bó rau muống này nhiêu vậy cô?");
  assert.equal(buyAll(TRIPS[0]), "Mua trứng, cà chua với hành lá.");
  assert.equal(buyAll([GOODS[0]]), "Mua trứng.");
});

test("every thing has its own name and picture, and none is left over", () => {
  assert.equal(new Set(all.map(it => it.id)).size, all.length);
  assert.deepEqual(Object.keys(PICTURES).sort(), all.map(it => it.id).sort());
});

test("every made-up trip has three things, costs less than the banknote and leaves change", () => {
  for (const trip of TRIPS) { assert.equal(new Set(trip).size, 3); assert.ok(trip.every(Boolean)); assert.ok(total(trip) < BUDGET, buyAll(trip)); }
  assert.ok(total(GOODS) > BUDGET, "the child can also run out of money");
  for (const it of GOODS) assert.equal(it.price % 1000, 0);
});

test("the seller counts right: change, exactly enough, too little", () => {
  const priced = price => [{ price }];
  assert.equal(verdict(priced(65000)), "Hết 65.000đ.\nCòn dư 35.000đ.");
  assert.equal(verdict(priced(100000)), "Hết 100.000đ.\nVừa đủ.");
  assert.equal(verdict(priced(110000)), "Hết 110.000đ.\nThiếu 10.000đ.");
});

test("the list to carry survives in the address, and a strange address does no harm", () => {
  assert.deepEqual(fromHash(toHash(["dua-hau", "ca"]), all), ["dua-hau", "ca"]);
  assert.equal(toHash([]), "");
  assert.deepEqual(fromHash("#lo=ca.ca.<img>.trung.rau.xoai", all), ["ca", "trung", "rau"]);
  assert.deepEqual(fromHash("#khac", all), []);
  assert.deepEqual(fromHash("#lo=dua-hau.ca", GOODS), ["ca"], "after Tết its things leave the list");
});

test("the Tết things show until the first day of Tết, 6 February 2027", () => {
  assert.equal(beforeTet(new Date(2026, 11, 24)), true);
  assert.equal(beforeTet(new Date(2027, 1, 5, 23, 59)), true);
  assert.equal(beforeTet(new Date(2027, 1, 6)), false);
});

test("the page says the prices are made up, and promises nothing", () => {
  assert.match(html, /Giá trong trò này là Yên bịa/);
  assert.ok(!/giỏi hơn|điểm cao|cam kết|đảm bảo|chắc chắn/i.test(html + script));
});

test("a shared link shows its own title and picture; sounds stay small", () => {
  assert.ok(html.includes('property="og:title" content="Để con đi chợ"'));
  assert.ok(html.includes('property="og:url" content="https://yencafeday.com/nha-co-con/di-cho/"'));
  assert.ok(html.includes('property="og:image" content="https://yencafeday.netlify.app/nha-co-con/di-cho/chia-se.jpg"'));
  assert.ok(statSync(at("chia-se.jpg")).size < 300_000);
  assert.deepEqual(readdirSync(at("tieng")).sort(), ["bao-nhieu.m4a", "cam-on.m4a"]);
  for (const file of readdirSync(at("tieng"))) assert.ok(statSync(at("tieng/" + file)).size < 40_000, file);
});

test("nothing is stored or sent, nothing plays by itself, no mascot, and the season is on", () => {
  assert.ok(!/localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|autoplay/.test(html + script));
  assert.ok(!/cục yên/i.test(html + script));
  assert.ok(html.includes("/season/season.js") && html.includes('href="/nha-co-con/"'));
});
