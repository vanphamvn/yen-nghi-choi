// Góc chơi (/choi/, /quet-la/, /meo-ngu/, /ve-mai/): the small games keep the promises they make to visitors.
// Run without dependencies: node --test tests/goc-choi.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, statSync } from "node:fs";

const read = p => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const GAMES = [
  { dir: "quet-la", pic: "san.jpg", title: "Quét lá sân Yên" },
  { dir: "meo-ngu", pic: "quan.webp", title: "Mèo ngủ ở đâu?" },
  { dir: "ve-mai", pic: "mai.webp", title: "Vẽ lên mái nhà Yên" },
];
const hub = read("choi/index.html");

test("the play corner links every game, and every game links back", () => {
  // Quét lá left the play corner on 2026-12-23 (owner); the page itself still works.
  assert.ok(!hub.includes('href="/quet-la/"'), "no card for Quét lá");
  for (const href of ["/doc-gi/", ...GAMES.filter(g => g.dir !== "quet-la").map(g => "/" + g.dir + "/")]) assert.ok(hub.includes('href="' + href + '"'), "hub links " + href);
  for (const g of GAMES) assert.ok(read(g.dir + "/index.html").includes('href="/choi/"'), g.dir + " links back to the play corner");
  assert.ok(read("doc-gi/index.html").includes('href="/choi/"'), "the book game links back too");
});

for (const g of GAMES) {
  const html = read(g.dir + "/index.html");
  test(g.title + ": has its picture, a described scene and the shared look", () => {
    assert.ok(html.includes("<title>" + g.title), "title");
    assert.ok(existsSync(new URL("../" + g.dir + "/" + g.pic, import.meta.url)), "picture file exists");
    assert.ok(statSync(new URL("../" + g.dir + "/" + g.pic, import.meta.url)).size < 400_000, "picture stays under 400 kB");
    const img = html.match(/<img class="bg"[^>]*>/);
    assert.ok(img && img[0].includes('src="' + g.pic + '"'), "uses its picture");
    assert.ok(/alt="[^"]{30,}"/.test(img[0]), "the picture is described for people who cannot see it");
    assert.ok(html.includes('href="/choi/choi.css"'), "shared stylesheet");
  });
  test(g.title + ": no score, no clock, no storage, no network calls", () => {
    assert.ok(!/localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket/.test(html), "no storage or network API");
    assert.ok(!/setInterval\(|điểm số|kỷ lục|xếp hạng/i.test(html), "no timer loop, score or ranking");
    assert.ok(/[Kk]hông (tính điểm|lưu)/.test(html), "says so to the visitor");
    assert.ok(html.includes('role="status"'), "speaks its results to screen readers");
  });
}

test("each game can be played without dragging", () => {
  assert.ok(read("quet-la/index.html").includes('id="auto"'), "sweeping has a button that sweeps for you");
  assert.ok(read("meo-ngu/index.html").includes('id="show"'), "the cat game can show the cat");
  assert.ok(read("ve-mai/index.html").includes('id="auto"'), "drawing has a button that draws for you");
});

test("the drawing never leaves the visitor's device", () => {
  const html = read("ve-mai/index.html");
  assert.ok(html.includes("a.download"), "saving is a local download");
  assert.ok(!/<form|method=|action=/.test(html), "nothing is submitted anywhere");
});

test("the cat's hiding places are on the picture and big enough to tap", () => {
  const html = read("meo-ngu/index.html");
  const spots = Array.from(html.matchAll(/\{ x: ([\d.]+), y: ([\d.]+), w: ([\d.]+)/g), m => m.slice(1).map(Number));
  assert.ok(spots.length >= 8, "at least eight hiding places");
  for (const [x, y, w] of spots) { assert.ok(x > .04 && x < .96 && y > .1 && y < .9, "on the picture: " + x + "," + y); assert.ok(w >= .04 && w <= .1, "cat size: " + w); }
  assert.ok(html.includes("max(44px"), "the cat is a button at least 44px across");
});

// The invitation offers the play corner from scene 03 on (#280); the homepage links to it too (#316).
test("the play corner is offered on the homepage and from scene 03 of the invitation", () => {
  const soon = read("soon/index.html");
  assert.ok(soon.includes('<a class="e-more" href="/choi/">'), "the invitation links to the play corner");
  assert.ok(/\.e-more\{[^}]*display:none/.test(soon), "the link is hidden by default");
  assert.ok(soon.includes("#app.play-corner-open + .e-more{display:inline-flex}"), "it shows once the play corner is open");
  const start = soon.match(/playCornerStart = SLIDES\.findIndex\(\(?\w+\)? => \w+\.id === '(\w+)'\)/);
  assert.ok(start, "the opening scene is looked up by its id");
  const scene = soon.slice(soon.indexOf("{ id: '" + start[1] + "'"));
  assert.equal(scene.match(/stamp: \{[^}]*no: '(\d+)'/)[1], "03", "it opens at scene 03");
  assert.ok(soon.includes("classList.toggle('play-corner-open', i >= playCornerStart)"), "it stays from there on");
  assert.ok(read("index.html").includes('<a class="play" href="/choi/">'), "the homepage links to the play corner"); // owner, 2026-12-23
});

test("the cards do not move on hover: they would slip away from a pointer on their bottom edge and flicker", () => {
  for (const css of [hub, read("choi/chua-ai-chi/chua-ai-chi.css")]) {
    assert.match(css, /\.card:hover[^{]*\{/);
    assert.doesNotMatch(css, /\.card:hover[^{]*\{[^}]*(transform|translate|margin|top:)/);
  }
});
