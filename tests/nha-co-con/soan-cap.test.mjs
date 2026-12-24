// Để con soạn cặp (/nha-co-con/soan-cap/): node --test tests/nha-co-con/soan-cap.test.mjs
// Only what is special to this tool. What every tool must do is checked in chung.test.mjs and chung.spec.mjs.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { THINGS, TABLE, MORE, REAL, SUBJECTS, DAYS, SCHOOL_DAYS, TRY, MADE_UP, EMPTY, subject, thing, names, needed, why, carry, tapSubject, tapThing, toHash, fromHash, tomorrow, nextSchoolDay } from "../../nha-co-con/soan-cap/rules.js";
import { PICTURES } from "../../nha-co-con/soan-cap/art.js";

const at = p => new URL("../../nha-co-con/soan-cap/" + p, import.meta.url), html = readFileSync(at("index.html"), "utf8");
const day = (...ids) => ids.reduce(tapSubject, EMPTY);

test("every thing has a picture, every subject only needs things that exist", () => {
  assert.deepEqual(Object.keys(PICTURES).sort(), [...TABLE, ...MORE, { id: "dan" }].map(it => it.id).sort());
  for (const all of [REAL, SUBJECTS, DAYS]) assert.equal(new Set(all.map(it => it.id)).size, all.length);
  for (const it of SUBJECTS) for (const id of it.needs) assert.ok(THINGS.some(one => one.id === id), it.vi);
});

test("the practice can be won: everything needed lies on the table, and something is always too much", () => {
  for (const id of TRY) assert.equal(subject(id).needs.length, 1);
  for (const it of MADE_UP) {
    const need = needed(it.subjects);
    assert.ok(need.length >= 4 && need.length < TABLE.length && need.every(id => TABLE.some(one => one.id === id)), it.day);
    assert.ok(SCHOOL_DAYS.some(one => one.id === it.day));
    for (const id of need) assert.ok(why(id, it.subjects), id);
  }
});

test("subjects bring their things; books and pencil case come with any subject", () => {
  assert.deepEqual(carry(EMPTY), []);
  assert.deepEqual(carry(day("tin-hoc")), ["sach", "viet"]);
  assert.deepEqual(carry(day("the-duc", "toan")), ["sach", "viet", "thuoc", "giay"]);
  assert.deepEqual(carry(day("toan", "toan")), []);
  assert.equal(names(["toan", "the-duc"]), "toán, thể dục");
  assert.equal(why("giay", ["toan", "the-duc"]), "thể dục");
});

test("a family can add and drop things, and a change never turns into its opposite", () => {
  const plan = tapThing(tapThing(day("the-duc", "toan"), "giay"), "nuoc");
  assert.deepEqual(carry(plan), ["sach", "viet", "thuoc", "nuoc"]);
  assert.deepEqual(carry(tapSubject(plan, "the-duc")), ["sach", "viet", "thuoc", "nuoc"], "shoes dropped, then the subject goes: still no shoes");
  assert.deepEqual(carry(tapSubject(tapThing(EMPTY, "mau"), "my-thuat")), ["sach", "viet", "mau"], "crayons added, then the subject comes: still there");
  assert.deepEqual(carry(tapSubject(tapThing(day("toan"), "sach"), "toan")), []);
  assert.deepEqual(EMPTY, { subjects: [], changed: [] });
});

test("the week survives in the address, and a strange address does no harm", () => {
  const week = { hai: tapThing(day("toan", "the-duc"), "nuoc"), sau: day("am-nhac") };
  assert.equal(toHash(week), "#hai=toan.the-duc_nuoc&sau=am-nhac");
  assert.deepEqual(fromHash(toHash(week)), week);
  assert.equal(toHash({}), "");
  assert.equal(toHash({ hai: EMPTY }), "");
  for (const bad of ["", "#", "#khac", "#hai", "#hai=", "#hai=<img>_x", "#cn=toan", "#__proto__=toan", "#hai=_"]) assert.deepEqual(fromHash(bad), {}, bad);
  assert.deepEqual(fromHash("#ba=toan.toan.x_banh.nuoc"), { ba: { subjects: ["toan"], changed: ["nuoc"] } });
  assert.match(toHash(Object.fromEntries(SCHOOL_DAYS.map(it => [it.id, day(...SUBJECTS.map(one => one.id))]))), /^#[a-z0-9.=&_-]+$/);
});

test("the list opens on the next school day", () => {
  const on = (d, week = {}) => nextSchoolDay(new Date(2027, 2, d, 19), week); // 1 March 2027 is a Monday
  assert.equal(on(1), "ba");
  assert.equal(on(4), "sau");
  assert.equal(on(5), "hai", "Friday evening, no school on Saturday");
  assert.equal(on(5, { bay: day("toan") }), "bay");
  assert.equal(on(6), "hai");
  assert.equal(on(7), "hai");
  assert.equal(tomorrow(new Date(2027, 2, 6)), "cn");
});

test("every English sentence has its sound", () => {
  assert.deepEqual(readdirSync(at("tieng")).sort(), [...DAYS, ...TABLE].map(it => it.id + ".m4a").sort());
  assert.ok(existsSync(at("tieng/giay.m4a")) && [...DAYS, ...TABLE].every(it => it.en));
  assert.equal(thing("banh").en, "my ball");
});

test("the page says the list is a guess and the teacher decides", () => {
  assert.match(html, /là Yên đoán, không phải danh sách của trường\. Thầy cô dặn khác thì theo thầy cô\./);
  assert.match(html, /Riêng thuốc với mắt kiếng thì cứ nhắc\./);
});
