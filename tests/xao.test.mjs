// Xạo! (/choi/xao/): the rules, and the promises the page makes. Run: node --test tests/xao.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync, readdirSync } from "node:fs";
import L from "../choi/xao/rules.js";
import { offline } from "../tools/offline.mjs";

const root = new URL("../", import.meta.url), read = p => readFileSync(new URL(p, root), "utf8");
// mulberry32: the same games on every run. A plain linear generator is too regular here and favours one seat.
const seeded = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const at = (vt, la, turn = 0) => Object.assign(L.moi(vt.length, seeded(1)), { vt: [...vt], la, luot: turn });

test("a true claim nobody doubts moves the speaker", () => {
  const v = at([2, 0], 3), q = L.xu(v, 3, null);
  assert.deepEqual(v.vt, [5, 0]); assert.equal(q.doi, false); assert.equal(v.so[0].xao, 0);
});
test("a lie nobody doubts works, and is counted", () => {
  const v = at([2, 0], 0); L.xu(v, 3, null);
  assert.deepEqual(v.vt, [5, 0]); assert.deepEqual(v.so[0], { xao: 1, lot: 1, bat: 0, hut: 0 });
});
test("standing still on purpose is not a lie that got through", () => {
  const v = at([2, 0], 3); L.xu(v, 0, null);
  assert.deepEqual(v.vt, [2, 0]); assert.equal(v.so[0].lot, 0);
});
test("a caught liar stays put and the shouter takes the steps", () => {
  const v = at([2, 1], 0), q = L.xu(v, 2, 1);
  assert.deepEqual(v.vt, [2, 3]); assert.equal(q.ai, 1);
});
test("shouting at the truth sends the shouter back, never past the start", () => {
  const v = at([2, 1], 3); L.xu(v, 3, 1);
  assert.deepEqual(v.vt, [5, 0]);
});
test("special squares count only when walked onto, and reaching the cake wins", () => {
  assert.equal(L.xu(at([1, 0], 3), 3, null).o, "cuoi");
  assert.equal(L.xu(at([4, 0], 3), 3, null).o, "doi");
  const back = at([2, 7], 3), q = L.xu(back, 3, 1); assert.equal(back.vt[1], 4); assert.equal(q.ai, 0); assert.equal(q.o, null);
  const end = at([19, 0], 3); L.xu(end, 3, null); assert.equal(end.thang, 0); assert.equal(end.vt[0], L.DICH);
  const swap = at([7, 12], 1); L.doiCho(swap, 0, 1); assert.deepEqual(swap.vt, [12, 7]);
});
test("the deck is 24 cards and comes back when it runs out", () => {
  const v = L.moi(2, seeded(3)), seen = [0, 0, 0, 0];
  for (let k = 0; k < 48; k++) seen[L.rut(v)]++;
  assert.deepEqual(seen, [10, 14, 14, 10]);
});
test("games end, and no seat has a clear advantage", () => {
  for (const n of [2, 4, 6]) {
    const r = seeded(n * 97), wins = Array(n).fill(0), games = 1500; let turns = 0;
    for (let g = 0; g < games; g++) {
      const v = L.moi(n, r);
      while (v.thang == null) {
        assert.ok(v.luot < 600, "a game never drags on");
        const a = L.nguoi(v), c = L.rut(v), say = c === 0 || r() < .3 ? 1 + Math.floor(r() * 3) : c, others = [...Array(n).keys()].filter(j => j !== a);
        const q = L.xu(v, say, r() < .12 * say ? others[Math.floor(r() * others.length)] : null);
        if (v.thang != null) break;
        if (q.o === "cuoi" && r() < .5) L.cuoi(v, q.ai);
        if (q.o === "doi") { const lead = [...Array(n).keys()].sort((x, y) => v.vt[y] - v.vt[x])[0]; if (lead !== q.ai) L.doiCho(v, q.ai, lead); }
        L.xong(v);
      }
      wins[v.thang]++; turns += v.luot + 1;
    }
    for (const w of wins) assert.ok(Math.abs(w / games - 1 / n) < .06, n + " players: " + wins);
    assert.ok(turns / games < 75, n + " players: " + turns / games + " turns");
  }
});
test("nothing is stored or sent, and the play corner links here", () => {
  const all = ["index.html", "game.js", "art.js", "rules.js"].map(f => read("choi/xao/" + f)).join("\n");
  assert.doesNotMatch(all, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket/);
  assert.ok(read("choi/xao/index.html").includes('href="/choi/"')); assert.equal(read("choi/index.html").includes('href="/choi/xao/"'), !offline("/choi/xao/"));
  for (const f of readdirSync(new URL("choi/xao/anh/", root))) assert.ok(statSync(new URL("choi/xao/anh/" + f, root)).size < 200_000, f);
});
