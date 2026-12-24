// Để con đọc cho nghe (/nha-co-con/doc-cho-nghe/): node --test tests/nha-co-con/doc-cho-nghe.test.mjs
// Only what is special to this tool. What every tool must do is checked in chung.test.mjs and chung.spec.mjs.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { STORIES, turn, credits } from "../../nha-co-con/doc-cho-nghe/rules.js";

const at = p => new URL("../../nha-co-con/doc-cho-nghe/" + p, import.meta.url), read = p => readFileSync(at(p), "utf8");
const html = read("index.html"), plain = words => words.replaceAll("&amp;", "&");
const books = await Promise.all(STORIES.map(async it => ({ ...it, book: (await import(at(`truyen/${it.id}.js`))).default })));

test("pages turn one by one and stop at both ends", () => {
  assert.equal(turn(0, -1, 8), 0);
  assert.equal(turn(0, 1, 8), 1);
  assert.equal(turn(7, 1, 8), 8, "after the last page comes the question");
  assert.equal(turn(8, 1, 8), 8);
});

const spoken = new Map(); // over all stories: two may share a sentence, never a sound with other words
for (const { id, vi, en, pages, credit, from, book } of books) {
  test(`${vi}: short pages, both languages, one question`, () => {
    assert.equal(book.pages.length, pages, "the number on the shelf");
    assert.ok(vi && en && pages <= 24);
    for (const [i, page] of book.pages.entries()) {
      assert.ok(page.art.startsWith("<"), "a picture on page " + (i + 1));
      for (const lines of [page.vi, page.en]) assert.ok(lines.length >= 1 && lines.length <= 3, "one to three lines on page " + (i + 1));
      assert.ok([...page.vi, ...page.en.map(([words]) => words)].every(words => words.length <= 60), "a line a child can finish, page " + (i + 1));
    }
    assert.ok(book.ask.vi.endsWith("?") && book.ask.en[0].endsWith("?"));
  });
  test(`${vi}: every English sentence has its sound`, () => {
    for (const [words, sound] of [...book.pages.flatMap(page => page.en), book.ask.en]) {
      assert.ok(existsSync(at(`tieng/${sound}.m4a`)), sound);
      const said = words.replace(/[“”]/g, ""); // quotation marks are not heard
      assert.equal(spoken.get(sound) ?? said, said, sound + " belongs to two sentences");
      spoken.set(sound, said);
    }
  });
  test(`${vi}: light enough for mobile data, and a story from someone else has its credit`, () => {
    assert.ok(statSync(at(`truyen/${id}.js`)).size < 60_000 && statSync(at(`truyen/${id}.svg`)).size < 20_000);
    assert.ok(credit);
    if (!/^Yên /.test(credit)) assert.ok(from?.some(([, href]) => href.startsWith("https://creativecommons.org/licenses/")) && from.length >= 2, "links to the source and the licence");
  });
}

test("the hen has as many eggs in each picture as the words say", () => {
  const eggs = page => (page.art.match(/fill="#f3dcc0"/g) || []).length, { pages } = books[0].book;
  assert.match(pages[5].vi.join(" "), /năm cái trứng/);
  assert.deepEqual([eggs(pages[5]), eggs(pages[6])], [5, 5]);
});

test("shoes and bananas can be counted: the pictures agree with the words", () => {
  const many = (id, thing) => books.find(it => it.id === id).book.pages.map(page => page.art.split(`data-one="${thing}"`).length - 1);
  assert.deepEqual(many("mua-toi", "shoe"), [0, 0, 0, 0, 5, 0, 0, 1], "five shoes, the last one under the table");
  assert.deepEqual(many("trai-chuoi", "banana"), [6, 5, 0, 0, 0, 0, 0, 5], "six, then five; at the end one of the five is in Na's hand");
});

test("each credit stands once, with the names of its stories and every link", () => {
  const link = ["StoryWeaver", "https://storyweaver.org.in/"];
  assert.deepEqual(credits([{ vi: "A", credit: "Yên viết." }, { vi: "B", credit: "Ai đó viết.", from: [link] }, { vi: "C", credit: "Yên viết." }]), [{ words: "“A”, “C”: Yên viết.", from: [] }, { words: "“B”: Ai đó viết.", from: [link] }]);
});

test("without JavaScript the first story is there, word for word", () => {
  const none = plain(html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1]), { book, vi, en } = books[0];
  for (const words of [vi, en, book.ask.vi, book.ask.en[0], ...book.pages.flatMap(page => [page.vi.join(" "), page.en.map(([line]) => line).join(" ")])]) assert.ok(none.includes(words), words);
});

test("the page itself does not load any story", () => {
  for (const file of ["index.html", "page.js", "rules.js"]) assert.doesNotMatch(read(file), /(from|import)\s*\(?\s*["'][^"']*(truyen\/|art\.js)/, file);
  assert.deepEqual(readdirSync(at("truyen")).sort(), STORIES.flatMap(it => [it.id + ".js", it.id + ".svg"]).sort(), "no story file without a place on the shelf");
});

test("no claim that this improves reading or marks", () => {
  assert.doesNotMatch(html + read("page.js") + read("the.json"), /đọc (tốt|nhanh|lẹ|giỏi) hơn|giỏi tiếng|tiến bộ|khoa học|nghiên cứu|biết đọc sớm/i);
});
