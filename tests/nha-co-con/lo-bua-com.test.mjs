// Để con lo bữa cơm (/nha-co-con/lo-bua-com/): node --test tests/nha-co-con/lo-bua-com.test.mjs
// Only what is special to this tool. What every tool must do is checked in chung.test.mjs and chung.spec.mjs.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { MAINS, GREENS, GOODS, OFF, START, PEOPLE, BUDGET, DINNER, shopping, total, verdict, swaps, cheapest, cups, clock, timeline, toHash, fromHash } from "../../nha-co-con/lo-bua-com/rules.js";
import { PICTURES } from "../../nha-co-con/lo-bua-com/art.js";

const at = p => new URL("../../nha-co-con/lo-bua-com/" + p, import.meta.url), read = p => readFileSync(at(p), "utf8");
const html = read("index.html"), words = html + read("page.js") + read("rules.js");
const every = act => { for (const main of MAINS) for (const green of GREENS) for (let people = PEOPLE.least; people <= PEOPLE.most; people++) act({ ...START, main: main.id, green: green.id, people }); };

test("the first dinner is a little too expensive, so there is something to change", () => {
  assert.equal(total(START), 84000);
  assert.equal(verdict(START), "Thiếu 4.000đ.");
  assert.deepEqual(swaps(START).map(it => it.to), [{ green: "rau-luoc" }, { green: "canh-trung" }, { main: "trung-chien" }].filter(it => total({ ...START, ...it }) <= START.budget).sort((a, b) => total({ ...START, ...b }) - total({ ...START, ...a })));
  assert.equal(verdict({ ...START, budget: 90000 }), "Còn dư 6.000đ.");
  assert.equal(verdict({ ...START, green: "rau-luoc" }), "Vừa đủ.");
});

test("things for two dishes are added together, and what is at home costs nothing", () => {
  const plan = { ...START, main: "trung-chien", green: "canh-trung" }, eggs = shopping(plan).find(it => it.id === "trung"), scallion = shopping(plan).filter(it => it.id === "hanh-la");
  assert.equal(eggs.amount, "7 trứng");
  assert.deepEqual(scallion.map(it => it.cost), [5000]);
  assert.equal(total({ ...plan, home: [] }), total(plan) + 10000);
  assert.equal(total({ ...plan, home: GOODS.map(it => it.id) }), 0);
});

test("every change offered really fits and really saves; with too little money none is offered", () => every(plan => {
  for (let budget = BUDGET.least; budget <= BUDGET.most; budget += BUDGET.step) {
    const it = { ...plan, budget };
    if (total(it) <= budget) continue;
    const offers = swaps(it);
    assert.equal(offers.length > 0, cheapest(it) <= budget);
    for (const offer of offers) { assert.ok(total({ ...it, ...offer.to }) <= budget); assert.ok(offer.less > 0); assert.equal(total(it) - offer.less, total({ ...it, ...offer.to })); }
  }
}));

test("the clock: rice first, an hour or more ahead; one burner is enough; the omelette last", () => every(plan => {
  const times = timeline(plan), [rice, , a, b, table, dinner] = times.map(it => it.at);
  assert.deepEqual(times.map(it => it.at), [...times.map(it => it.at)].sort((x, y) => x - y));
  assert.ok(dinner - rice >= 60 && dinner - rice <= 75);
  const mins = name => [...MAINS, ...GREENS].find(it => name.endsWith(it.vi)).mins;
  assert.ok(a + mins(times[2].vi) <= b && b + mins(times[3].vi) <= table);
  if (plan.main === "trung-chien") assert.match(times[3].vi, /trứng chiên/);
}));

test("clock and cups are written as people say them", () => {
  assert.equal(clock(18 * 60 + 5), "18:05");
  assert.deepEqual([2, 3, 4, 5, 6].map(cups), ["1 cốc", "1 cốc rưỡi", "2 cốc", "2 cốc rưỡi", "3 cốc"]);
});

test("recipes are four short steps, whole for every number of people, and end with a look inside", () => every(plan => {
  for (const it of [...MAINS, ...GREENS]) {
    const how = it.how(plan.people);
    assert.equal(how.length, 4);
    for (const step of how) { assert.doesNotMatch(step, /undefined|NaN|\d\.\d/); assert.ok(step.length < 150, step); }
    assert.ok(it.done.length);
    assert.equal(Boolean(it.raw), Object.keys(it.needs(4)).some(id => ["ba-roi", "thit-bam"].includes(id)));
    if (it.raw) assert.match(it.done[0], /Còn hồng thì nấu thêm/);
  }
}));

test("the dinner survives in the address, and a strange address does no harm", () => {
  const plan = { main: "dau-hu-sot-ca", green: "canh-trung", people: 6, budget: 120000, home: ["trung", "gao"], dinner: 19 * 60, step: "nau" };
  assert.deepEqual(fromHash(toHash(plan)), plan);
  assert.deepEqual(fromHash(toHash({ ...plan, home: [] })).home, []);
  assert.equal(fromHash(""), null);
  assert.equal(fromHash("#khac"), null);
  assert.deepEqual(fromHash("#lo=<img>.x&nguoi=99&tien=1.5&nha=vang.gao&an=7&buoc=x"), { ...START, step: "mua" });
  assert.ok(DINNER.least < DINNER.most);
});

test("every dish has a picture, every English line its sound", () => {
  assert.deepEqual(Object.keys(PICTURES).sort(), ["com", ...MAINS, ...GREENS].map(it => it.id || it).sort());
  const files = [...MAINS.flatMap(it => it.en), OFF].map(([file]) => file + ".m4a");
  assert.deepEqual(readdirSync(at("tieng")).sort(), files.sort());
});

test("the page speaks to the young person, blames nobody and never talks about bodies or diets", () => {
  assert.doesNotMatch(words, /giảm cân|ăn kiêng|calo|béo|mập|ốm yếu|dinh dưỡng|healthy|con gái phải/i);
  assert.match(html, /Phần của ba mẹ/);
  assert.match(html, /Giá ở đây là Yên bịa/);
});

test("the safety lines are there, also without JavaScript", () => {
  const safe = html.match(/<section class="paper safe"[\s\S]+?<\/section>/)[0];
  for (const part of ["Trong nhà phải có người lớn", "khóa van gas", "đừng tạt nước", "bằng xà bông", "20 phút"]) assert.ok(safe.includes(part), part);
  assert.ok(html.includes("/choi/chua-ai-chi/#noi-com") && existsSync(new URL("../../choi/chua-ai-chi/video/noi-com.mp4", import.meta.url)));
});
