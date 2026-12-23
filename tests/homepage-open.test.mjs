// The homepage after opening day: it says the café is open, shows the way there, and offers the bookshelf.
// Run: node --test tests/homepage-open.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("index.html", root), "utf8");

test("no text or script from before opening day is left", () => {
  for (const old of [/sắp khai trương/i, /12\s*[.·]\s*12\s*[.·]\s*2026/, /mở thử/i, /đếm ngược/i, /Date\.UTC/]) assert.ok(!old.test(html), String(old));
  assert.ok(html.includes('<h1 id="words" aria-label="Mở cửa rồi">'));
});

test("the map sits in the block that other pages link to as /#yen-ngoai-doi", () => {
  const block = html.slice(html.indexOf('id="yen-ngoai-doi"'), html.indexOf('class="tape"'));
  assert.ok(block.includes('href="https://maps.app.goo.gl/ikdsGnpXakZt47of8"'));
});

test("the bookshelf and the invitation are one tap away and exist", () => {
  for (const path of ["choi/doc-sach/", "soon/"]) {
    assert.ok(html.includes('href="/' + path + '"'), path);
    assert.ok(existsSync(new URL(path + "index.html", root)), path);
  }
});

test("the stopped games are not promoted", () => {
  for (const path of ["/lab/", "/tinh-huong/", "/game/"]) assert.ok(!html.includes('href="' + path), path);
});

test("opening hours and a phone link that dials the number shown", () => {
  assert.ok(html.includes("6:00 – 22:00 mỗi ngày"));
  const [, dial, shown] = html.match(/href="tel:\+84(\d+)"[^>]*>([\d ]+)</);
  assert.equal("0" + dial, shown.replaceAll(" ", ""));
});

test("every photo exists, has reserved space, and carries no camera metadata", () => {
  const photos = [...html.matchAll(/<img[^>]*src="\/(assets\/quan\/[^"]+)"[^>]*>/g)];
  assert.equal(photos.length, 5);
  for (const [tag, path] of photos) {
    assert.ok(/width="\d+" height="\d+"/.test(tag) && /alt="/.test(tag), path);
    const file = readFileSync(new URL(path, root));
    assert.ok(file.length < 200_000, path + " is small enough for phones");
    assert.ok(!file.includes("EXIF") && !file.includes("Exif") && !file.includes("XMP "), path + " has no location or camera data");
  }
});

test("Bật Noel: off by default, labelled, and only offered from 1 December to 6 January", () => {
  assert.match(html, /<button class="noel-btn" id="noel" type="button" aria-pressed="false" hidden>/);
  assert.ok(!/<body[^>]*noel/.test(html));
  const rule = html.match(/btn\.hidden = (.+);/)[1];
  const shown = (iso) => { const now = new Date(iso); return !new Function("now", "m", "return " + rule)(now, now.getMonth()); };
  for (const day of ["2026-12-01T00:01", "2026-12-24T20:00", "2027-01-06T23:59"]) assert.ok(shown(day), day);
  for (const day of ["2026-11-30T23:59", "2027-01-07T00:01", "2027-06-15T12:00"]) assert.ok(!shown(day), day);
  assert.match(html, /prefers-reduced-motion:reduce\)\{[^@]*\.snow\{display:none!important\}/);
});
