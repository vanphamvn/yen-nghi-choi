// "Ai làm gì?" (/choi/ai-lam-gi/): the split, the swaps, and the promises the page makes. Run: node --test tests/ai-lam-gi.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import * as C from "../choi/ai-lam-gi/chia.js";

const root = new URL("../", import.meta.url), read = p => readFileSync(new URL(p, root), "utf8");
// mulberry32: the same draws on every run
const seeded = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const some = n => [...C.JOBS, "Mua đồ", "Thuyết minh"].slice(0, n);
const PEOPLE = [3, 4, 5, 6], COUNTS = Array.from({ length: C.MAX_JOBS - C.MIN_JOBS + 1 }, (_, at) => at + C.MIN_JOBS);
/** Everybody takes slips, picking any closed one. */
function draw(jobs, people, rnd) {
  const d = C.deal(jobs, people, rnd);
  while (C.turn(d) !== null) { const open = d.slips.flatMap((slip, at) => slip.who === null ? [at] : []); C.take(d, open[Math.floor(rnd() * open.length)]); }
  return { d, plan: C.plan(d, jobs) };
}
const sizes = plan => plan.map(mine => mine.length), gap = list => Math.max(...list) - Math.min(...list);

test("every job has someone, everyone has a job, and the split is even: 3 to 6 people, 2 to 12 jobs", () => {
  const rnd = seeded(7);
  for (const people of PEOPLE) for (const count of COUNTS) for (let k = 0; k < 60; k++) {
    const jobs = some(count), { d, plan } = draw(jobs, people, rnd), at = `${people} people, ${count} jobs: ${JSON.stringify(plan)}`;
    const on = jobs.map(job => C.holders(plan, job).length);
    assert.equal(plan.length, people); assert.equal(d.slips.length, Math.max(count, people), at);
    assert.ok(Math.min(...on) >= 1, at); assert.ok(Math.min(...sizes(plan)) >= 1, at); assert.ok(gap(sizes(plan)) <= 1, at);
    if (count >= people) assert.deepEqual(on, jobs.map(() => 1), at);
    else { assert.deepEqual(sizes(plan), plan.map(() => 1), at); assert.ok(gap(on) <= 1, at); assert.equal(Math.max(...on), C.holders(plan, C.SPEAK).length || Math.max(...on), at); }
  }
});
test("chance is the same for every cup: speaking, and the one job more", () => {
  for (const [people, count] of [[3, 5], [4, 5], [5, 5], [6, 5], [6, 10], [4, 7]]) {
    const rnd = seeded(people * 100 + count), jobs = some(count), speak = Array(people).fill(0), more = Array(people).fill(0), rounds = 6000; let speakers = 0, extra = 0;
    for (let k = 0; k < rounds; k++) {
      const { plan } = draw(jobs, people, rnd), least = Math.min(...sizes(plan));
      for (const who of C.holders(plan, C.SPEAK)) { speak[who]++; speakers++; }
      plan.forEach((mine, who) => { if (mine.length > least) { more[who]++; extra++; } });
    }
    for (const n of speak) assert.ok(Math.abs(n / speakers - 1 / people) < .02, `${people}/${count} speaking: ${speak}`);
    if (extra) for (const n of more) assert.ok(Math.abs(n / extra - 1 / people) < .02, `${people}/${count} one more: ${more}`);
  }
});
test("the slips are fixed before the first pick, and an open slip cannot be taken again", () => {
  const d = C.deal(some(5), 3, seeded(1)), before = d.slips.map(slip => slip.job);
  const first = C.turn(d); assert.equal(C.take(d, 2), first); assert.equal(C.take(d, 2), null); assert.equal(C.take(d, 99), null);
  assert.equal(d.slips[2].who, first); assert.equal(C.drawn(d), 1); assert.equal(C.turn(d), (first + 1) % 3);
  assert.deepEqual(d.slips.map(slip => slip.job), before);
});
test("fewer jobs than people: speaking is shared first, handing in last", () => {
  for (let s = 0; s < 40; s++) {
    assert.equal(C.deal(some(5), 6, seeded(s)).slips.filter(x => x.job === C.SPEAK).length, 2);
    assert.equal(C.deal(["Tìm bài", C.SPEAK, C.HAND_IN], 5, seeded(s)).slips.filter(x => x.job === C.HAND_IN).length, 1);
  }
});
test("a swap keeps every job and every count, and a shared job is still shared by two different people", () => {
  const rnd = seeded(3); let done = 0;
  for (const people of PEOPLE) for (const count of COUNTS) {
    const jobs = some(count), { plan } = draw(jobs, people, rnd), before = JSON.stringify(plan);
    plan.forEach((mine, who) => { for (const job of mine) for (const { other, give } of C.swaps(plan, who, job)) {
      const next = C.swap(plan, who, job, other, give); done++;
      assert.deepEqual(sizes(next), sizes(plan)); assert.ok(next[other].includes(job) && next[who].includes(give) && !next[who].includes(job));
      for (const x of jobs) assert.equal(C.holders(next, x).length, C.holders(plan, x).length);
      for (const row of next) assert.equal(new Set(row).size, row.length, "nobody holds the same job twice");
    } });
    assert.equal(JSON.stringify(plan), before, "the old plan is still there for “undo”");
  }
  assert.ok(done > 1000);
});
test("there is always a way out of speaking: a swap, a second speaker or the whole group", () => {
  const rnd = seeded(11);
  for (const people of PEOPLE) for (const count of COUNTS) {
    const { plan } = draw(["Đứng nói", ...some(count + 1).filter(x => x !== C.SPEAK).slice(0, count - 1)], people, rnd);
    for (const who of C.holders(plan, C.SPEAK)) assert.ok(C.swaps(plan, who, C.SPEAK).length, "somebody to swap with");
    const free = C.helpers(plan, C.SPEAK); assert.ok(free.length);
    assert.equal(C.holders(C.join(plan, C.SPEAK, [free[0]]), C.SPEAK).length, C.holders(plan, C.SPEAK).length + 1);
    const all = C.join(plan, C.SPEAK, free); assert.equal(C.holders(all, C.SPEAK).length, people); assert.match(C.list(all), /Đứng nói \(cả nhóm\)/);
  }
});
test("the list is plain text with a blank for the name, one line for each cup", () => {
  assert.equal(C.list([["Tìm bài", "Nộp bài"], ["Đứng nói"], ["Đứng nói"]]), "Ai làm gì?\nLy đỏ (___): Tìm bài, Nộp bài\nLy vàng (___): Đứng nói (chung với Ly xanh dương)\nLy xanh dương (___): Đứng nói (chung với Ly vàng)");
});
test("the rule said before the draw is the rule of the draw", () => {
  assert.equal(C.rule(5, 6), "5 việc, 6 người: mỗi người bốc 1 lá. Có việc hai người trở lên làm chung.");
  assert.equal(C.rule(6, 3), "6 việc, 3 người: mỗi người bốc 2 lá.");
  assert.equal(C.rule(5, 4), "5 việc, 4 người: 1 người bốc 2 lá, còn lại 1 lá.");
  for (const people of PEOPLE) for (const count of COUNTS.filter(n => n >= people)) {
    const s = sizes(draw(some(count), people, seeded(count)).plan), said = C.rule(count, people).split(": ")[1].match(/\d+/g).map(Number);
    if (count % people) { assert.equal(s.filter(x => x === said[1]).length, said[0]); assert.equal(s.filter(x => x === said[2]).length, people - said[0]); } else assert.ok(s.every(x => x === said[0]));
  }
});
test("a typed job is tidied and never twice in the list", () => {
  assert.equal(C.tidy("  Mua   giấy \n bìa "), "Mua giấy bìa"); assert.equal(C.tidy("   "), ""); assert.equal(C.tidy("x".repeat(80)).length, C.MAX_LETTERS);
  assert.equal(C.same(C.JOBS, "ĐỨNG NÓI"), "Đứng nói"); assert.equal(C.same(C.JOBS, C.tidy("Đứng nói".normalize("NFD"))), "Đứng nói"); assert.equal(C.same(C.JOBS, "Mua đồ"), undefined);
  for (const job of C.JOBS) assert.equal(C.tidy(job), job);
});

const files = readdirSync(new URL("choi/ai-lam-gi/", root)), all = files.filter(f => /\.(html|js|css)$/.test(f)).map(f => read("choi/ai-lam-gi/" + f)).join("\n"), html = read("choi/ai-lam-gi/index.html"), page = read("choi/ai-lam-gi/page.js");
test("nothing is stored or sent, and typed words are never read as code", () => {
  assert.doesNotMatch(all, /localStorage|sessionStorage|document\.cookie|indexedDB|caches\.|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|EventSource|<form|location\.(?:hash|search)|(?:push|replace)State/);
  assert.match(html, /Không lưu, không gửi gì hết\./);
  assert.doesNotMatch(page, /insertAdjacentHTML|outerHTML|document\.write/);
  for (const [line] of page.matchAll(/.*innerHTML.*/g)) assert.match(line, /cup\(/, "only our own drawings are written as code");
});
test("no names, no scores, nobody is called lazy, no mascot", () => {
  const words = html.replace(/<script[\s\S]*?<\/script>|<link[^>]*>/g, "") + page + read("choi/ai-lam-gi/chia.js");
  assert.doesNotMatch(words, /lười|điểm số|xếp hạng|kỷ lục|giỏi nhất|dở nhất|Cục Yên|cuc-yen/i);
  assert.equal((html.match(/<input/g) || []).length, 1, "one field: a job of the group's own");
  assert.match(html, /<input[^>]+autocomplete="off"/);
});
test("the page links back to the play corner and stays out of search until it is opened", () => {
  assert.ok(html.includes('href="/choi/"')); assert.match(html, /<meta name="robots" content="noindex">/);
});
