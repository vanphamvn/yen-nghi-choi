// Đi đâu đây? (/choi/di-dau-day/): the rules, and the promises the page makes. Run: node --test tests/di-dau-day.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import * as R from "../choi/di-dau-day/rules.js";
import * as W from "../choi/di-dau-day/words.js";
import * as art from "../choi/di-dau-day/art.js";
import { rounds, seeded } from "../tools/di-dau-day.mjs";

const root = new URL("../", import.meta.url), read = p => readFileSync(new URL(p, root), "utf8");
const on = (path, places = {}, players = 3) => ({ players, first: 0, places, wants: ["bien", "cho", "che"], path });
const all = "0 1 2 3 4 5".split(" ").map(Number), dot = (x, y) => y * R.SIZE + x;

test("a map has eight places apart from each other and from Yên, and the beach is at the sea", () => {
  for (let seed = 1; seed < 300; seed++) {
    const game = R.deal(3 + seed % 3, 0, seeded(seed)), spots = Object.keys(game.places).map(Number);
    assert.deepEqual(Object.values(game.places).sort(), [...R.PLACES].sort());
    for (const a of spots) for (const b of [...spots, R.START]) if (a !== b) { const [x, y] = R.spot(a), [u, v] = R.spot(b); assert.ok(Math.abs(x - u) + Math.abs(y - v) > 1, seed + ": " + a + " " + b); }
    assert.equal(R.spot(spots.find(at => game.places[at] === "bien"))[0], R.SIZE - 1);
    assert.equal(new Set(game.wants).size, game.players, "nobody wants the same place");
  }
});
test("one dot at a time, never a dot twice", () => {
  const game = on([R.START]); assert.equal(R.moves(game).length, 8);
  assert.equal(R.draw(game, dot(5, 5)), false); assert.equal(R.draw(game, R.moves(game)[0]), true);
  assert.ok(!R.moves(game).includes(R.START)); assert.equal(R.draw(game, R.START), false); assert.equal(game.path.length, 2);
});
test("a slanted step cannot cut through the line, but may pass a corner that is no line", () => {
  const cut = on([dot(1, 0), dot(0, 1), dot(0, 0)]); assert.ok(!R.moves(cut).includes(dot(1, 1)), "crosses 1,0 to 0,1");
  const free = on([dot(1, 0), dot(2, 1), dot(2, 2), dot(1, 2), dot(0, 1), dot(0, 0)]); assert.ok(R.moves(free).includes(dot(1, 1)), "both dots are taken, but no step joins them");
});
test("the last place reached counts; places on the way do not", () => {
  const game = on([20, 14, 8, 7], { 14: "cho", 8: "nha" }); assert.equal(R.last(game), "nha");
  assert.equal(R.ending(game).winner, null); assert.equal(R.ending(on([20, 14], { 14: "cho" })).winner, 1);
  assert.deepEqual(R.ending(on([20, 14])), { place: null, winner: null }, "no place at all: everybody stays at Yên");
});
test("the finger that slipped can go back one step, and the turn goes back too", () => {
  const game = R.deal(4, 2, seeded(4)); assert.equal(R.drawer(game), 2); R.draw(game, R.moves(game)[0]); assert.equal(R.drawer(game), 3);
  R.undo(game); R.undo(game); assert.deepEqual(game.path, [R.START]); assert.equal(R.drawer(game), 2);
});
test("every round ends, everybody gets at least two turns, and until then a way out is always offered", () => {
  for (const players of R.PLAYERS) for (let seed = 1; seed < 400; seed++) {
    const random = seeded(seed), game = R.deal(players, seed % players, random);
    while (!R.stuck(game)) {
      const may = R.moves(game); assert.ok(may.length, "stuck, but the round is not over");
      const dead = may.filter(at => R.isEnd(game, at)), next = dead.length && seed % 2 ? dead[0] : may[Math.floor(random() * may.length)]; // half of them end as soon as they can
      if (dead.includes(next)) assert.ok(R.turn(game) + 1 >= players * R.LAPS);
      R.draw(game, next);
    }
    assert.ok(R.turn(game) >= players * R.LAPS && R.turn(game) < R.SIZE ** 2, players + " players, seed " + seed);
    const { place } = R.ending(game); assert.ok(place === null || R.PLACES.includes(place)); assert.deepEqual(R.closed(game), []);
  }
});
for (const players of R.PLAYERS) test(`${players} players: no seat has a clear advantage, thinking helps, and a round is short`, () => {
  const plain = rounds(players, "random", 1500, seeded(players)), one = rounds(players, "one", 240, seeded(players * 3));
  const seats = plain["wins by order %"].split(" / ").map(Number);
  assert.ok(Math.max(...seats) - Math.min(...seats) <= 7, "seats: " + seats); assert.ok(plain.turns > 12 && plain.turns < 26, "turns: " + plain.turns);
  assert.ok(one["careful one %"] > one["each other %"] + 5, JSON.stringify(one)); assert.ok(plain["Yên %"] < 4);
});

const game = read("choi/di-dau-day/game.js"), html = read("choi/di-dau-day/index.html");
const ONLINE = false; // owner, 26/12/2026: only "Xạo!" stays online. See docs/teen-corner/di-dau-day.md
test("nothing is stored or sent, and the play corner links here only while the game is online", () => {
  const code = ["index.html", "game.js", "art.js", "rules.js", "words.js"].map(f => read("choi/di-dau-day/" + f)).join("\n");
  assert.doesNotMatch(code, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket/);
  assert.ok(html.includes('href="/choi/"')); assert.equal(read("choi/index.html").includes("/choi/di-dau-day/"), ONLINE);
  assert.equal(read("sitemap.xml").includes("<loc>https://yencafeday.com/choi/di-dau-day/</loc>"), ONLINE);
  assert.equal(/^\/choi\/di-dau-day$/m.test(read(".vercelignore")), !ONLINE);
  assert.equal(/from = "\/choi\/di-dau-day\/\*"\n {2}to = "\/404\.html"\n {2}status = 404\n {2}force = true/.test(read("netlify.toml")), !ONLINE);
});
test("the link picture and the panel picture are there and small enough", () => {
  assert.ok(html.includes('content="https://yencafeday.netlify.app/choi/di-dau-day/chia-se.jpg"'));
  const jpg = readFileSync(new URL("choi/di-dau-day/chia-se.jpg", root)); let at = 2;
  while (![0xc0, 0xc2].includes(jpg[at + 1])) at += 2 + jpg.readUInt16BE(at + 2);
  assert.deepEqual([jpg.readUInt16BE(at + 7), jpg.readUInt16BE(at + 5)], [1200, 630]); assert.ok(jpg.length < 300_000);
  assert.ok(statSync(new URL("choi/di-dau-day/the.svg", root)).size < 30_000);
});
test("the drawings are whole: no broken numbers and no attribute twice, which breaks a picture file", () => {
  const at = n => [n % 6 * 50, Math.floor(n / 6) * 50]; at.cell = 50;
  const drawn = [...R.PLACES.map(art.place), ...W.PLAYER.map((_, who) => art.helmet(who)), art.cloud, art.LAND, art.GATE, art.line([20, 14, 8], n => n, at), art.line([20, 14, 8], n => n, at, { fresh: true, only: 1 }), read("choi/di-dau-day/the.svg")].join("");
  assert.doesNotMatch(drawn, /NaN|undefined/);
  for (const [tag] of drawn.matchAll(/<[a-zA-Z][^>]*>/g)) { const names = [...tag.matchAll(/\s([\w:-]+)="/g)].map(m => m[1]); assert.equal(new Set(names).size, names.length, tag); }
  assert.equal(art.HELMET.length, W.PLAYER.length); assert.deepEqual(Object.keys(W.PLACE), R.PLACES); assert.ok(W.PLAYER.length >= Math.max(...R.PLAYERS));
});
test("no id is used twice, also not by the map", () => {
  const ids = [...(html + art.LAND).matchAll(/\sid="([^"$]+)"/g)].map(m => m[1]); assert.equal(new Set(ids).size, ids.length, ids.join(" "));
});
test("every word on the page is in the list for the owner", () => {
  const list = read("docs/teen-corner/di-dau-day.md"), clean = text => text.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  const words = [...W.PLAYER, ...Object.values(W.PLACE).flat(), ...W.SAID, ...Object.values(W.WAY), ...Object.values(W.T)];
  const page = [...html.slice(html.indexOf("<main")).matchAll(/<(h1|h2|p|li|button|a)\b[^>]*>(.*?)<\/\1>/gs)].map(m => clean(m[2]));
  const card = ONLINE ? read("choi/index.html").match(/href="\/choi\/di-dau-day\/".*?<b[^>]*>(.*?)<\/b><span>(.*?)<\/span>/).slice(1) : [], meta = [...html.matchAll(/(?:name="description"|property="og:(?:title|description|image:alt)") content="([^"]+)"/g)].map(m => clean(m[1]));
  assert.ok(page.length > 15 && meta.length === 4);
  for (const line of [...words, ...page, ...card, ...meta].filter(Boolean)) assert.ok(list.includes(line), "not in docs/teen-corner/di-dau-day.md: " + line);
  assert.doesNotMatch(game.replace(/(^|\s)\/\/ .*$/gm, "").replace(/\/\*\*.*?\*\//gs, "").replaceAll("Yên", ""), /[ăâđêôơưạảấầẩậắằẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữự]/i, "words belong in words.js");
});
