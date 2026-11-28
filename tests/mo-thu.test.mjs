// Thư mời mở thử (/mo-thu/): the facts the owner confirmed on 29.11.2026 and the promises the page makes.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const page = read("mo-thu/index.html");
const MAP = "https://maps.app.goo.gl/e17fvkNJsagMkmWj6";

test("the soft opening runs from 05.12 to the official opening on 12.12.2026", () => {
  assert.match(page, /05\.12\.2026/);
  assert.match(page, /12\.12\.2026/);
  assert.match(page, /Date\.UTC\(2026, 11, 5\)/, "the day counter starts on 5 December");
  assert.match(page, /Date\.UTC\(2026, 11, 12\)/, "and ends on 12 December");
  assert.equal((page.match(/<li data-d="\d+"/g) || []).length, 8, "eight days on the card, 05 to 12");
});

test("every way to get directions opens the pin the owner gave", () => {
  const links = [...page.matchAll(/href="(https:\/\/maps[^"]+)"/g)].map((m) => m[1]);
  assert.ok(links.length >= 2, "a floating button and one on the stub");
  for (const l of links) assert.equal(l, MAP);
  assert.ok(!/maps\.app\.goo\.gl\/(?!e17fvkNJsagMkmWj6)/.test(page), "no older pin");
});

test("it offers only what the café serves that week", () => {
  for (const mon of ["Cà phê", "Matcha", "Trà"]) assert.ok(page.includes(`<b>${mon}</b>`), mon);
  assert.equal((page.match(/class="item ln"/g) || []).length, 3);
});

test("hours stay 'Yên báo sau' until the owner fills them in", () => {
  const ctx = { window: {} };
  vm.runInNewContext(read("mo-thu/thong-tin.js"), ctx);
  assert.equal(typeof ctx.window.YEN_MO_THU.gio, "string");
  assert.ok(Array.isArray(ctx.window.YEN_MO_THU.anh));
  assert.ok(page.includes('id="gio">Yên báo sau<'), "the page's own default when gio is empty");
  assert.ok(!/\d{1,2}:\d{2}/.test(page.replace(/<script[\s\S]*?<\/script>/g, "")), "no opening hours are written into the page itself");
});

test("nothing is stored, sent or played", () => {
  for (const banned of ["localStorage", "sessionStorage", "indexedDB", "document.cookie", "fetch(", "XMLHttpRequest", "sendBeacon", "<audio", "new Audio"]) {
    assert.ok(!page.includes(banned), banned);
  }
});

test("the page reads without scripts and without motion", () => {
  assert.ok(page.includes("document.documentElement.classList.add('js')"), "hidden-until-printed states apply only when scripts run");
  assert.ok(!/(?<!\.js )\.ln\{clip-path:inset/.test(page), "lines are never clipped without the .js class");
  assert.match(page, /@media \(prefers-reduced-motion:reduce\)/);
});

test("the model picture is labelled as a model", () => {
  assert.ok(page.includes("Hình: mô hình giấy của quán"));
});
