// What every family tool must do, published or draft. A new folder is covered without changing this file.
// node --test tests/nha-co-con/*.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { tools, landing, sitemap } from "../../tools/nha-co-con.mjs";
import { TET } from "../../nha-co-con/chung.js";
import { TABLES, picture } from "../../nha-co-con/ban/bia.js";

const at = p => new URL("../../" + p, import.meta.url), read = p => readFileSync(at(p), "utf8");
const all = tools(), hub = read("nha-co-con/index.html"), map = read("sitemap.xml");

test("the cards and the sitemap are what the script writes", () => {
  assert.equal(hub, landing(), "run: node tools/nha-co-con.mjs the");
  assert.equal(map, sitemap(), "run: node tools/nha-co-con.mjs the");
});

test("many tools are put in groups by age, a few stay in one list, drafts stay out", () => {
  const some = (n, group, draft = false) => Array.from({ length: n }, (_, i) => ({ folder: `nha-co-con/${group}-${i}/`, group, draft, title: group + i, words: "", age: "", order: i }));
  const many = landing(hub, [...some(2, "nho"), ...some(2, "hoc"), ...some(1, "lon"), ...some(1, "nho", true).map(it => ({ ...it, folder: "nha-co-con/an/" }))]);
  assert.ok(many.indexOf("Con nhỏ</h2>") < many.indexOf("/nho-1/") && many.indexOf("/nho-1/") < many.indexOf("Con đi học</h2>") && many.indexOf("/hoc-1/") < many.indexOf("Con lớn rồi?</h2>") && many.indexOf("Con lớn rồi?</h2>") < many.indexOf("/lon-0/"));
  assert.ok(!many.includes("/an/"));
  assert.ok(!landing(hub, some(3, "nho")).includes("Con nhỏ</h2>"));
});

test("every tool has its table in the yard, drawn by the script, and its age is one number", () => {
  assert.deepEqual(Object.keys(TABLES).sort(), all.map(it => it.folder.split("/").at(-2)).sort());
  for (const it of all) {
    assert.equal(read(it.folder + "bia.svg"), picture(it.folder.split("/").at(-2)), "run: node tools/nha-co-con.mjs bia");
    assert.match(it.age, /^\D*\d+ tuổi\D*$/, it.title);
  }
});

test("on the page the tables of a group stand by age, youngest first", () => {
  for (const group of ["nho", "hoc", "lon"]) { const ages = all.filter(it => it.group === group).map(it => parseInt(it.age.match(/\d+/)[0])); assert.deepEqual(ages, [...ages].sort((a, b) => a - b), group); }
});

for (const it of all) {
  const files = readdirSync(at(it.folder), { recursive: true }).map(String);
  const words = files.filter(name => /\.(html|js|json|css|svg)$/.test(name)).map(name => read(it.folder + name)).join("\n");
  const name = it.folder.split("/").at(-2);

  test(`${it.title}: a draft stays hidden, a published tool has its card`, () => {
    assert.equal(hub.includes(`href="/${it.folder}"`), !it.draft && !it.offline);
    assert.equal(map.includes(`https://yencafeday.com/${it.folder}<`), !it.draft && !it.offline);
    assert.ok(["nho", "hoc", "lon"].includes(it.group) && it.words && it.age);
    if (!it.draft) assert.ok(!words.includes("@@"), "unfinished words");
  });

  test(`${it.title}: a shared link shows its own title and picture`, { skip: words.includes("@@") && "still being written" }, () => {
    for (const [key, value] of [["title", it.title], ["url", `https://yencafeday.com/${it.folder}`], ["image", `https://yencafeday.netlify.app/${it.folder}chia-se.jpg`]])
      assert.ok(it.html.includes(`property="og:${key}" content="${value}"`), key);
    assert.ok(it.html.includes(`rel="canonical" href="https://yencafeday.com/${it.folder}"`));
    assert.ok(existsSync(at(it.folder + "bia.svg")));
    const picture = readFileSync(at(it.folder + "chia-se.jpg"));
    assert.ok(picture.length < 300_000);
    let i = 2; while (picture[i + 1] < 0xc0 || picture[i + 1] > 0xc2) i += 2 + picture.readUInt16BE(i + 2);
    assert.deepEqual([picture.readUInt16BE(i + 7), picture.readUInt16BE(i + 5)], [1200, 630]);
  });

  test(`${it.title}: nothing stored or sent, no sound by itself, no mascot, no promises`, () => {
    assert.doesNotMatch(words, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|autoplay/);
    assert.doesNotMatch(words, /cục yên|giỏi hơn|điểm cao|cam kết|đảm bảo|chắc chắn/i);
    assert.doesNotMatch(it.html, /\/lab\/|\/tinh-huong\//);
  });

  test(`${it.title}: uses the kit, the season and the way back`, () => {
    // the yard is the whole look: nothing of the older paper look comes back, neither its sheet nor its colour names
    assert.ok(it.html.includes("/nha-co-con/ban/ban.css"));
    assert.doesNotMatch(it.html, /choi\.css|chung\.css|Fraunces|Be\+Vietnam/);
    const known = new Set([...(read("nha-co-con/ban/ban.css") + words).matchAll(/(--[a-z][\w-]*)["']?\s*:/g)].map(([, name]) => name));
    for (const [, name] of words.matchAll(/var\((--[\w-]+)/g)) assert.ok(known.has(name), name + " is not a colour or size of this look");
    for (const part of ["/season/season.css", "/season/season.js", 'href="/nha-co-con/"', "<noscript>", 'id="share"', 'id="sent"']) assert.ok(it.html.includes(part), part);
    assert.ok(words.includes("/nha-co-con/chung.js"));
  });

  test(`${it.title}: every sound is small and is used`, () => {
    if (!existsSync(at(it.folder + "tieng"))) return;
    for (const file of readdirSync(at(it.folder + "tieng"))) {
      assert.match(file, /^[a-z-]+\.m4a$/);
      assert.ok(statSync(at(it.folder + "tieng/" + file)).size < 40_000, file);
      assert.ok(words.includes(`"${file.replace(".m4a", "")}"`) || words.includes(`${file.replace(".m4a", "")}:`), file + " is never played");
    }
  });

  test(`${it.title}: has its own test`, () => assert.ok(existsSync(at(`tests/nha-co-con/${name}.test.mjs`))));
}

// Checked in Vietnamese calendars on 24/12/2026. Do not compute them here: the JavaScript lunar calendar is a day off in 2027.
test("the first days of Tết are right", () => assert.deepEqual(TET.map(day => day.toDateString()), ["Sat Feb 06 2027", "Wed Jan 26 2028", "Tue Feb 13 2029"]));
