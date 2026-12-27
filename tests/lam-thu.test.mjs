// Làm thử một ca: its rules, words and promises. Run: node --test tests/lam-thu.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { FAST_MS, FULL, LEVEL, ending, poured, straight, stroke } from "../choi/lam-thu/rules.js";
import { offline } from "../tools/offline.mjs";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
// The page loads its modules from the site root, so the test reads the jobs with that one import pointed at the file.
const source = read("choi/lam-thu/jobs.js").replace('"/choi/lam-thu/rules.js"', JSON.stringify(new URL("../choi/lam-thu/rules.js", import.meta.url).href));
const { JOBS } = await import("data:text/javascript," + encodeURIComponent(source));
const files = readdirSync(new URL("../choi/lam-thu/", import.meta.url)).map(name => read("choi/lam-thu/" + name)).join("\n");

test("the tea has three results", () => {
  assert.deepEqual([1, 4, 5, FULL, FULL + 1].map(poured), ["low", "low", "deep", "deep", "over"]);
});

test("slow always calms, only fast makes it worse", () => {
  for (const gap of [FAST_MS, 5_000, 600_000, Infinity]) assert.equal(stroke(4, gap), 3);
  assert.equal(stroke(4, FAST_MS - 1), 5);
  assert.equal(stroke(6, 0), 6, "it has a ceiling");
});

test("both tables can be levelled on the slider, and neither starts level", () => {
  for (const [second, level] of [[false, LEVEL.first], [true, LEVEL.second]]) {
    assert.ok(level > 1 && level < 19);
    assert.ok(!straight(JOBS.table.turn(second).lift, level));
  }
});

test("the ending compares the two choices", () => {
  assert.equal(ending(["tea", "board"], "tea"), "same");
  assert.equal(ending(["tea", "board"], "calm"), "changed");
  assert.equal(ending(["tea", "board"], ""), "unsure");
});

test("four jobs, each with two different jokes, and every way of playing ends in one", () => {
  assert.equal(Object.keys(JOBS).length, 4);
  const jokes = new Set();
  for (const [id, job] of Object.entries(JOBS)) for (const second of [false, true]) {
    const now = job.turn(second);
    let time = 0;
    for (let press = 0; press < 40 && !now.done; press++) now.press(now.ready() ? "other" : "do", time += 1_000);
    assert.ok(now.done, id + " ends");
    assert.ok(now.result().length > 20 && now.result().length < 90, now.result());
    jokes.add(now.result());
  }
  assert.equal(jokes.size, 8);
});

test("no verdict on what suits anyone, no mascot, no storage, no clock on the page", () => {
  assert.doesNotMatch(files, /hợp với bạn|bạn hợp|năng khiếu|tài năng|điểm số|kỷ lục|xếp hạng/i);
  assert.doesNotMatch(files, /Cục Yên/i);
  assert.doesNotMatch(files, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|setInterval/);
});

test("Góc chơi links to it, and it links back", () => {
  assert.equal(read("choi/index.html").includes('href="/choi/lam-thu/"'), !offline("/choi/lam-thu/"));
  assert.match(read("choi/lam-thu/index.html"), /href="\/choi\/"/);
});
