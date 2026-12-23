// Đọc sách (/choi/doc-sach/): the books are complete, their links resolve, and they store and send nothing.
// Run without dependencies: node --test tests/doc-sach.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");

test("play corner and shelf link to each other, and the shelf holds only books that exist", () => {
  const shelf = read("choi/doc-sach/index.html");
  assert.ok(read("choi/index.html").includes('href="/choi/doc-sach/"'), "play corner to shelf");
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
