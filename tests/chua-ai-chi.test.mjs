// Chưa ai chỉ hả? (/choi/chua-ai-chi/): node --test tests/chua-ai-chi.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";

const at = p => new URL("../" + p, import.meta.url), read = p => readFileSync(at(p), "utf8");
const DIR = "choi/chua-ai-chi/", html = read(DIR + "index.html"), script = read(DIR + "page.js");
const ids = [...html.matchAll(/data-video="([^"]+)"/g)].map(m => m[1]);

test("every card has its video, its cover and its words, and no file is left over", () => {
  assert.ok(ids.length > 0);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(readdirSync(at(DIR + "video")).sort(), ids.map(id => id + ".mp4").sort());
  assert.deepEqual(readdirSync(at(DIR + "hinh")).sort(), ids.map(id => id + ".jpg").sort());
  const words = [...html.matchAll(/<div class="chu" hidden>(.*?)<\/div>/g)].map(m => m[1]);
  assert.equal(words.length, ids.length);
  for (const text of words) { assert.ok(text.length > 200); assert.ok(!text.includes("*")); }
});

test("videos stay light enough for a phone, and start before they are fully loaded", () => {
  for (const id of ids) {
    assert.ok(statSync(at(DIR + "video/" + id + ".mp4")).size < 4_500_000, id);
    assert.ok(statSync(at(DIR + "hinh/" + id + ".jpg")).size < 80_000, id + " cover");
    const start = readFileSync(at(DIR + "video/" + id + ".mp4")).toString("latin1");
    assert.ok(start.indexOf("moov") > 0 && start.indexOf("moov") < start.indexOf("mdat"), id + ": the index comes first");
  }
});

// Owner's rule, 24/12/2026: no first aid, fire, food safety, medicine, emergency numbers, laws or official steps. Each video is approved by the owner before it is added here.
test("only the videos the owner approved, and no official facts", () => {
  assert.deepEqual([...ids].sort(), ["di-cho", "di-kham", "dung-gio", "dut-nut", "giat-do", "giay-uot", "goi-dien", "ket-day-keo", "mat-do", "muon-tien", "noi-com", "noi-khong", "rua-chen", "tien-bay", "vet-do", "viec-nhe", "vo-quan", "xin-loi"]);
  assert.doesNotMatch(html, /căn cước|công an|nghị định|cấp cứu|kháng sinh|\b11[1345]\b/i);
});

test("nothing loads before a tap, nothing is stored or sent, no mascot", () => {
  assert.match(html, /<video id="film" controls playsinline preload="none"><\/video>/);
  assert.ok(!/autoplay/.test(html));
  assert.ok(!/localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket/.test(html + script));
  assert.ok(!/cục yên/i.test(html));
  assert.ok(html.includes("/season/season.js") && html.includes('href="/choi/"'));
  assert.ok(read("choi/index.html").includes('href="/choi/chua-ai-chi/"'));
});
