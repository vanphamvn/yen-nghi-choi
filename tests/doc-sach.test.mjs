// Đọc sách (/choi/doc-sach/): the book data is complete, its links resolve, and it stores and sends nothing.
// Run without dependencies: node --test tests/doc-sach.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { lessons, capstone } from "../choi/doc-sach/the-laws-of-simplicity/lessons.js";
import { presentation } from "../choi/doc-sach/the-laws-of-simplicity/presentation.js";
import { sceneCaptions } from "../choi/doc-sach/the-laws-of-simplicity/motion.js";

const root = new URL("../", import.meta.url);
const book = "choi/doc-sach/the-laws-of-simplicity/";
const read = path => readFileSync(new URL(path, root), "utf8");
const filled = (value, where) => assert.ok(typeof value === "string" && value.trim().length > 0, where + " is empty");
const scripts = readdirSync(new URL(book, root)).filter(name => name.endsWith(".js"));

test("15 lessons, each with three different choices that all answer back", () => {
  assert.equal(lessons.length, 15);
  let choices = 0;
  lessons.forEach((lesson, index) => {
    const where = "lesson " + (index + 1);
    assert.equal(lesson.length, 8, where + " has every field");
    const [group, law, page, title, situation, question, options, takeaway] = lesson;
    Object.entries({ group, law, page, title, situation, question, takeaway }).forEach(([key, value]) => filled(value, where + " " + key));
    assert.equal(options.length, 3, where + " has three choices");
    assert.equal(new Set(options.map(option => option[0])).size, 3, where + " choices differ");
    options.forEach((option, choice) => {
      assert.equal(option.length, 3, where + " choice " + (choice + 1));
      option.forEach(value => filled(value, where + " choice " + (choice + 1)));
      choices++;
    });
  });
  assert.equal(choices, 45);
});

test("every lesson has a slide with four texts and a before and after caption", () => {
  assert.equal(presentation.length, lessons.length);
  assert.equal(sceneCaptions.length, lessons.length);
  presentation.forEach((slide, index) => { assert.equal(slide.length, 4); slide.forEach(value => filled(value, "slide " + (index + 1))); });
  sceneCaptions.forEach((pair, index) => { assert.equal(pair.length, 2); pair.forEach(value => filled(value, "caption " + (index + 1))); });
});

test("the final exercise has three decisions with three commented options each", () => {
  assert.equal(capstone.length, 3);
  capstone.forEach(([label, options]) => {
    filled(label, "decision");
    assert.equal(options.length, 3, label);
    options.forEach(option => { assert.equal(option.length, 2); option.forEach(value => filled(value, label)); });
  });
});

// Checked on 22.12.2026 against the table of contents on Google Books (id lh9gRQ4i_zwC). The opening chapter is not listed there.
test("laws, keys and page numbers follow the 2006 edition", () => {
  assert.deepEqual(lessons.slice(1).map(([, law, page]) => law + " " + page), [
    "Reduce 1", "Organize 11", "Time 23", "Learn 33", "Differences 45", "Context 53", "Emotion 63", "Trust 73",
    "Failure 83", "The One 89", "Away 90", "Open 92", "Power 95", "Life 99"
  ]);
});

test("the reader is addressed as bạn, never as anh", () => {
  for (const name of scripts) assert.doesNotMatch(read(book + name), /(?<!\p{L})anh(?!\p{L})/iu, name);
});

test("play corner, shelf and book link to each other, and every local file exists", () => {
  assert.ok(read("choi/index.html").includes('href="/choi/doc-sach/"'), "play corner to shelf");
  assert.ok(read("choi/doc-sach/index.html").includes('href="/choi/"'), "shelf to play corner");
  assert.ok(read("choi/doc-sach/index.html").includes('href="/' + book + '"'), "shelf to book");
  assert.ok(read(book + "index.html").includes('href="/choi/doc-sach/"'), "book to shelf");
  for (const page of ["choi/doc-sach/index.html", book + "index.html"]) {
    for (const [, link] of read(page).matchAll(/(?:href|src)="([^"]+)"/g)) {
      const url = new URL(link, "https://yen.test/" + page);
      if (url.host !== "yen.test") { assert.equal(url.protocol, "https:", link); continue; }
      const path = url.pathname.slice(1) + (url.pathname.endsWith("/") ? "index.html" : "");
      assert.ok(existsSync(new URL(path, root)), page + " links to a missing file: " + link);
    }
  }
  for (const name of scripts) {
    for (const [, target] of read(book + name).matchAll(/from "\.\/([^"]+)"/g)) assert.ok(scripts.includes(target), name + " imports " + target);
  }
});

test("the page has every element the reader looks up", () => {
  const html = read(book + "index.html");
  for (const [, id] of read(book + "reader.js").matchAll(/element\("([^"]+)"\)/g)) assert.ok(html.includes('id="' + id + '"'), "missing #" + id);
});

test("the book names its sources", () => {
  const html = read(book + "index.html");
  for (const text of ["John Maeda", "MIT Press, 2006", "https://mitpress.mit.edu/9780262260954/", "https://lawsofsimplicity.com/"]) assert.ok(html.includes(text), text);
});

test("nothing is stored and nothing is sent", () => {
  assert.ok(scripts.length >= 5, "scripts found");
  for (const path of [...scripts.map(name => book + name), book + "index.html", "choi/doc-sach/index.html"]) {
    assert.doesNotMatch(read(path), /localStorage|sessionStorage|document\.cookie|indexedDB|\bcaches\b|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|<form/, path);
  }
});

const PLAYABLE = { "mindwise": ["Mindwise", "Nicholas Epley", "behavioralscientist.org"], "make-it-stick": ["Make It Stick", "Peter C. Brown", "retrievalpractice.org"], "irresistible": ["Irresistible", "Adam Alter", "ted.com"] };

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
    assert.doesNotMatch(code + shared, /localStorage|sessionStorage|document\.cookie|fetch\(|sendBeacon|XMLHttpRequest/, name);
    assert.doesNotMatch(html, /<input|<textarea|contenteditable/i, name + " asks for nothing typed");
    assert.doesNotMatch(html + code, /(?<!\p{L})anh(?!\p{L})|cục yên/iu, name);
  }
});
