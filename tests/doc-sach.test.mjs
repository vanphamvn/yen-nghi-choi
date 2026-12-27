// Đọc sách (/choi/doc-sach/): the books are complete, their links resolve, and they store and send nothing.
// Run without dependencies: node --test tests/doc-sach.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { offline } from "../tools/offline.mjs";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");

test("play corner and shelf link to each other, and the shelf holds only books that exist", () => {
  const shelf = read("choi/doc-sach/index.html");
  assert.equal(read("choi/index.html").includes('href="/choi/doc-sach/"'), !offline("/choi/doc-sach/"), "play corner to shelf");
  assert.ok(shelf.includes('href="/choi/"'), "shelf to play corner");
  const books = [...shelf.matchAll(/class="book" href="\/([^"]+)"/g)].map(([, path]) => path);
  assert.deepEqual(books, Object.keys(PLAYABLE).map(name => "choi/doc-sach/" + name + "/"));
  for (const path of books) assert.ok(existsSync(new URL(path + "index.html", root)), path);
});

const PLAYABLE = { "mindwise": ["Mindwise", "Nicholas Epley", "behavioralscientist.org"], "make-it-stick": ["Make It Stick", "Peter C. Brown", "retrievalpractice.org"], "irresistible": ["Irresistible", "Adam Alter", "ted.com"], "how-charts-lie": ["How Charts Lie", "Alberto Cairo", "ijnet.org"], "verified": ["Verified", "Mike Caulfield", "aft.org"], "foolproof": ["Foolproof", "Sander van der Linden", "xap0000315"], "dollars-and-sense": ["Dollars and Sense", "Jeff Kreisler", "j.jretai.2024.05.003"], "behind-their-screens": ["Behind Their Screens", "Emily Weinstein", "gse.harvard.edu"], "youre-not-listening": ["You're Not Listening", "Kate Murphy", "nextbigideaclub.com"], "solving-the-procrastination-puzzle": ["Solving the Procrastination Puzzle", "Timothy A. Pychyl", "psychologytoday.com"], "wisest-one-in-the-room": ["The Wisest One in the Room", "Thomas Gilovich", "simonandschuster.net"], "co-intelligence": ["Co-Intelligence", "Ethan Mollick", "oneusefulthing.org"], "range": ["Range", "David Epstein", "knowledge.wharton.upenn.edu"], "the-ritual-effect": ["The Ritual Effect", "Michael Norton", "greatergood.berkeley.edu"] };

test("each playable book is on the shelf, complete, unofficial, sourced, and stores and sends nothing", () => {
  const shared = readFileSync(new URL("choi/doc-sach/sach.js", root), "utf8");
  for (const [name, texts] of Object.entries(PLAYABLE)) {
    const dir = "choi/doc-sach/" + name + "/";
    const html = read(dir + "index.html");
    const code = read(dir + "book.js");
    assert.ok(read("choi/doc-sach/index.html").includes('href="/' + dir + '"'), name + " on the shelf");
    assert.ok(html.includes('href="/choi/doc-sach/"'), name + " back to the shelf");
    for (const text of [...texts, "không phải ấn phẩm của tác giả hay nhà xuất bản", "<noscript>"]) assert.ok(html.includes(text), name + ": " + text);
    for (const [, id] of (code + shared).matchAll(/element\("([^"]+)"\)/g)) assert.ok(html.includes('id="' + id + '"'), name + " is missing #" + id);
    for (const [, path] of (html + code).matchAll(/(?:href="|src="|from ")(\/[^"]*\.(?:css|js|svg))"/g)) assert.ok(existsSync(new URL(path.slice(1), root)), name + ": " + path);
    assert.doesNotMatch(html + code + shared, /localStorage|sessionStorage|document\.cookie|indexedDB|\bcaches\b|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|<form/, name);
    assert.doesNotMatch(html, /<input(?![^>]*type="range")|<textarea|contenteditable/i, name + " asks for nothing typed");
    assert.doesNotMatch(html + code, /(?<!\p{L})anh(?!\p{L})|cục yên/iu, name);
  }
});

test("every book is a comic with drawings of its own: the kit, then the shelf's rules, then the book's", async () => {
  const kit = ["/choi/truyen-tranh/truyen-tranh.css", "/choi/doc-sach/sach.css"];
  for (const name of Object.keys(PLAYABLE)) {
    const dir = "choi/doc-sach/" + name + "/";
    const html = read(dir + "index.html"), code = read(dir + "book.js") + read(dir + "art.js");
    const order = [...kit, "/" + dir + "book.css"].map(path => html.indexOf(path));
    assert.ok(order.every((at, i) => at > (order[i - 1] ?? 0)), name + " loads its styles in the order that lets the book win");
    assert.ok(read(dir + "bia.svg").startsWith("<svg"), name + " has a cover of its own");
    assert.doesNotMatch(read(dir + "bia.svg"), /<text|<image/, name + ": a cover is a drawing, without lettering or a picture of the real one");
    assert.doesNotMatch(code, /\/choi\/(?:tin-hay-xao|nho-may|mot-tuan)\/art\.js/, name + " borrows no picture from another game");
    for (const [, path] of (html + code + read(dir + "book.css")).matchAll(/(\/choi\/truyen-tranh\/tranh\/[a-z-]+\.webp)/g)) assert.ok(existsSync(new URL(path.slice(1), root)), name + ": " + path);
    for (const [what, drawn] of Object.entries(await import(new URL(dir + "art.js", root)))) {
      const text = typeof drawn === "string" ? drawn : typeof drawn === "object" ? JSON.stringify(drawn) : "";
      assert.doesNotMatch(text, /NaN|undefined|\[object/, name + ": " + what);
    }
  }
});

test("the drawings that change while you play stay whole in every state", async () => {
  const art = name => import(new URL("choi/doc-sach/" + name + "/art.js", root));
  const whole = (svg, what) => { assert.ok(svg.startsWith("<svg") && svg.endsWith("</svg>"), what); assert.doesNotMatch(svg, /NaN|undefined|\[object/, what); };
  const [blanket, tea, road, market, evening] = await Promise.all(["solving-the-procrastination-puzzle", "the-ritual-effect", "wisest-one-in-the-room", "dollars-and-sense", "behind-their-screens"].map(art));
  for (let grown = 0; grown < 4; grown++) for (let open = 0; open <= grown + 1; open++) for (const signed of [false, true]) {
    const svg = blanket.scene(grown, open, signed);
    whole(svg, `blanket ${grown} ${open}`);
    assert.equal(svg.includes('class="lump"'), open <= grown, "the thing is gone once every part has been explained");
  }
  for (const move of ["", "go", "xoay", "chao", "nap", "uong"]) for (const duck of [false, true]) whole(tea.scene(move, duck), "tea " + move);
  for (const id of ["turtle", "rabbit", "toad", "hen"]) for (const [faster, same] of [[true, false], [false, true], [false, false]]) whole(road.passing(id, faster, same), "road " + id);
  for (const id of Object.keys(market.ART)) for (const phoned of [false, true]) whole(market.stall(id, phoned), "market " + id);
  for (const at of [0, 1, 2]) for (const held of [false, true]) whole(evening.seen(held, at), "evening " + at);
});
