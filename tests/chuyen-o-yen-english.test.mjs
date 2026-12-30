// The English versions of Chuyện ở Yên (/choi/chuyen-o-yen-english/): node --test tests/chuyen-o-yen-english.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";

const at = p => new URL("../" + p, import.meta.url), read = p => readFileSync(at(p), "utf8");
const DIR = "choi/chuyen-o-yen-english/", html = read(DIR + "index.html"), ids = [...html.matchAll(/data-video="([^"]+)"/g)].map(m => m[1]);

// The owner asked for 80 of these on 29/12/2026 ("publish finished videos") and for the three about hair on 30/12/2026. A new film joins only after the owner has said yes to it.
test("83 films, each with its video, its light cover and its words, and no file left over", () => {
  assert.equal(new Set(ids).size, 83);
  assert.equal(ids.length, 83);
  assert.deepEqual(readdirSync(at(DIR + "video")).sort(), ids.map(id => id + ".mp4").sort());
  assert.deepEqual(readdirSync(at(DIR + "hinh")).sort(), ids.map(id => id + ".jpg").sort());
  const words = [...html.matchAll(/<div class="chu" hidden>(.*?)<\/div>/g)].map(m => m[1]);
  assert.equal(words.length, ids.length);
  for (const text of words) assert.ok(text.includes('<span lang="en">') && !text.includes("|"));
  for (const id of ids) {
    assert.ok(statSync(at(DIR + `hinh/${id}.jpg`)).size < 80_000, id + " cover");
    const start = readFileSync(at(DIR + `video/${id}.mp4`)).toString("latin1");
    assert.ok(start.indexOf("moov") > 0 && start.indexOf("moov") < start.indexOf("mdat"), id + ": the index comes first");
  }
  assert.doesNotMatch(html, /cam-on/);
});

test("the eleven films of the 60-second series wait for the same moment as in Vietnamese", () => {
  const day = s => [...s.matchAll(/<template data-tu="([^"]+)" data-vao="([^"]+)">/g)].map(m => [m[1], m[2]]);
  assert.deepEqual(day(html), day(read("choi/chuyen-o-yen/index.html")));
  const waiting = [...html.matchAll(/<template[^]*?<\/template>/g)].map(m => m[0]), listed = html.replace(/<template[^]*?<\/template>/g, "");
  assert.equal([...waiting.join("").matchAll(/data-video=/g)].length, 11);
  for (const group of ["gio", "viet", "bay"]) assert.ok(!listed.includes(`"${group}"`), group);
});

test("every group on the page has films, and every film has its group", () => {
  const of = [...html.matchAll(/<li data-nhom="([a-z]+)" id="v-([^"]+)">/g)], tiles = [...html.matchAll(/data-chon="([a-z]*)"/g)].map(m => m[1]);
  assert.deepEqual(of.map(m => m[2]), ids);
  assert.deepEqual(new Set(tiles), new Set(["", ...of.map(m => m[1])]));
});

test("the two pages lead to each other, search finds this one, and it says how the voices are made", () => {
  assert.ok(html.includes('<a class="back" href="/choi/chuyen-o-yen/">') && read("choi/chuyen-o-yen/index.html").includes('href="/choi/chuyen-o-yen-english/"'));
  assert.ok(read("sitemap.xml").includes("<loc>https://yencafeday.com/choi/chuyen-o-yen-english/</loc>"));
  assert.ok(html.includes('rel="canonical" href="https://yencafeday.com/choi/chuyen-o-yen-english/"'));
  assert.ok(html.includes("Giọng trong mấy video này do máy tính làm ra."));
  assert.ok(statSync(at(DIR + "chia-se.jpg")).size < 300_000);
  assert.match(html, /<video id="film" controls playsinline preload="none"><\/video>/);
});
