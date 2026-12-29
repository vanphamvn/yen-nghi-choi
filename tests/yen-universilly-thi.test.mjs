// Yên Universilly, final exam and joke certificate: node --test tests/yen-universilly-thi.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { QUESTIONS, IMPOSSIBLE, RESULTS } from "../tools/yen-universilly-thi/questions.mjs";
import { LECTURES } from "../tools/yen-universilly/lectures.mjs";
import { thi, bang } from "../tools/yen-universilly-thi/build.mjs";

const read = p => readFileSync(new URL("../choi/yen-universilly/" + p, import.meta.url), "utf8");
const pages = { thi: read("thi/index.html"), bang: read("bang/index.html") }, code = read("thi/thi.js") + read("bang/bang.js");

test("the pages are what the builder writes: node tools/yen-universilly-thi/build.mjs", () => {
  assert.equal(pages.thi, thi);
  assert.equal(pages.bang, bang);
});

test("every question is complete, comes from a real lecture, and has one right answer", () => {
  for (const q of QUESTIONS) {
    assert.ok(LECTURES.some(l => l.code === q.from), q.from);
    assert.ok(q.ask && q.why && q.say.length === 3 && q.say.every(([text, reply]) => text && reply), q.from);
    q.say.forEach(([, reply], k) => assert.equal(reply.startsWith("Đúng"), k === q.right, `${q.from}: ${reply}`));
  }
  assert.equal(new Set(QUESTIONS.map(q => q.right)).size, 3, "the right answer is not always at the same place");
  assert.equal(IMPOSSIBLE.say.length, 4);
  IMPOSSIBLE.say.forEach(([, , reply], k) => assert.equal(reply.startsWith("Đúng"), k === IMPOSSIBLE.right));
  assert.equal(RESULTS.at(-1)[0], 0, "there are words for every mark");
});

test("both pages say they are not real, and Google may list them", () => {
  for (const html of Object.values(pages)) {
    assert.ok(html.includes("không phải cơ sở giáo dục") && html.includes("Một ngu trường học đại."));
    assert.doesNotMatch(html, /noindex/); // tests/search-pages.test.mjs checks the sitemap and the address
    assert.doesNotMatch(html, /oxford|harvard|cambridge|cộng hoà|cộng hòa|bộ giáo dục/i);
  }
});

test("the certificate says inside its own picture that it is a joke without credit", () => {
  const drawn = read("bang/bang.js");
  for (const words of ["Bằng đùa cho vui của Yên Coffee & Tea", "Không phải văn bằng. Không có giá trị học thuật.", "A joke by Yên Coffee & Tea. No academic credit."]) assert.ok(drawn.includes(`line("${words}"`), words);
});

test("family edition: no swear words", () => {
  assert.doesNotMatch(pages.thi + pages.bang + code, /shit|fuck|damn|bitch|\bass\b|cứt|địt|đéo|\blồn\b|\bcặc\b/i);
});

test("nothing is stored or sent, and the name never reaches the address", () => {
  assert.doesNotMatch(pages.thi + pages.bang + code, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|<form|<iframe|pushState|replaceState|location\./);
  assert.doesNotMatch(pages.thi, /<input/);
});
