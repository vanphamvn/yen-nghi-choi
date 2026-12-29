// The menu page: what may be shown, and the facts it shares with the homepage.
// Run: node --test tests/thuc-don.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { QUESTIONS, canShow, menu, missing, noCaffeine, priceText } from "../thuc-don/rules.js";
import * as facts from "../thuc-don/drinks.js";
import * as sample from "./fixtures/thuc-don-mau.js";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const page = read("thuc-don/index.html"), home = read("index.html");
const ok = { group: "g", name: "n", price: 20000, sold: true };

test("a drink needs a confirmed price and a confirmed 'still sold'", () => {
  assert.ok(canShow(ok));
  for (const price of [null, undefined, 0, -5000, 25, 25.5, "25000", "25k", NaN]) assert.ok(!canShow({ ...ok, price }), "price " + price);
  for (const sold of [false, null, undefined, "có", "không", 1]) assert.ok(!canShow({ ...ok, sold }), "sold " + sold);
  for (const bad of [{ name: "" }, { name: " " }, { name: undefined }, { group: "" }]) assert.ok(!canShow({ ...ok, ...bad }));
  assert.ok(!canShow(undefined));
});

test("the caffeine mark needs an exact no from the owner", () => {
  assert.ok(noCaffeine({ caffeine: false }));
  for (const caffeine of [true, null, undefined, "", 0, "không"]) assert.ok(!noCaffeine({ caffeine }), String(caffeine));
});

test("the cheapest drink is first, whatever order the list is written in", () => {
  for (const list of [sample.DRINKS, [...sample.DRINKS].reverse()]) {
    const shown = menu(list, sample.EXTRAS);
    assert.deepEqual(shown.map((g) => g.name), ["Nhóm mẫu A", "Nhóm mẫu D", "Nhóm mẫu B", "Nhóm mẫu C tên hơi dài", "Đồ thêm mẫu"]);
    assert.deepEqual(shown.map((g) => g.drinks.map((d) => d.price)), [[11000, 22000, 33000], [15000, 16000, 17000], [25000, 26000], [38000, 39000, 1250000], [5000]]);
    assert.ok(shown.every((g) => g.drinks.every((d) => d.name.startsWith("MẪU"))), "a drink that is not sold stays out, even the cheapest");
  }
  const same = menu([{ ...ok, name: "một" }, { ...ok, name: "hai" }, { ...ok, group: "h", name: "ba" }]);
  assert.deepEqual(same.map((g) => g.drinks.map((d) => d.name)), [["một", "hai"], ["ba"]], "equal prices keep the written order");
  assert.deepEqual(menu([]), []);
});

test("anything the owner has not confirmed is named as missing", () => {
  assert.deepEqual(missing(sample), []);
  const answers = QUESTIONS.flatMap((q) => q.needs);
  assert.deepEqual(answers.toSorted(), Object.keys(facts.ANSWERS).toSorted(), "the data file asks for exactly what the page shows");
  for (const key of answers) for (const none of ["", "  ", null, undefined, true])
    assert.deepEqual(missing({ ...sample, ANSWERS: { ...sample.ANSWERS, [key]: none } }), ["answer: " + key]);
  const plus = (d) => missing({ ...sample, DRINKS: [...sample.DRINKS, { ...ok, ...d }] });
  assert.deepEqual(plus({}), []);
  assert.deepEqual(plus({ sold: false, price: null }), [], "not sold is an answer, and needs no price");
  for (const bad of [{ price: null }, { price: "25k" }, { sold: null }, { sold: null, price: null }]) assert.deepEqual(plus(bad), ['price or "still sold": n'], JSON.stringify(bad));
  assert.equal(plus({ name: "" }).length, 1);
  const noDrinks = ["drinks with a price"];
  assert.deepEqual(missing({ ...sample, DRINKS: [] }), noDrinks);
  assert.deepEqual(missing({ ...sample, DRINKS: sample.DRINKS.filter((d) => sample.EXTRAS.includes(d.group)) }), noDrinks, "toppings alone are not a menu");
  assert.equal(missing({}).length, 1 + answers.length);
  assert.equal(missing().length, 1 + answers.length);
});

test("prices read the Vietnamese way", () => {
  assert.deepEqual([9000, 25000, 125000, 1250000].map(priceText), ["9.000đ", "25.000đ", "125.000đ", "1.250.000đ"]);
});

test("the live list is well formed and holds no sample", () => {
  const seen = new Set();
  if (facts.DRINKS.length) for (const name of facts.EXTRAS) assert.ok(facts.DRINKS.some((d) => d.group.trim() === name), `EXTRAS names "${name}", but no drink is in that group`);
  const words = Object.values(facts.ANSWERS).join(" ");
  assert.doesNotMatch(words, /MẪU|mẫu/, "sample answer");
  assert.doesNotMatch(words, /(mật khẩu|password|pass)\s*(là|:|=)/i, "no wifi password in a public file");
  for (const d of facts.DRINKS) {
    const at = JSON.stringify(d);
    assert.deepEqual(Object.keys(d).sort(), ["about", "caffeine", "group", "name", "photo", "price", "sold"], at);
    assert.ok(d.name.trim() && d.group.trim(), at);
    assert.ok(d.price === null || (Number.isInteger(d.price) && d.price >= 1000), "price in whole đồng: " + at);
    for (const key of ["sold", "caffeine"]) assert.ok([true, false, null].includes(d[key]), key + ": " + at);
    assert.ok(!/MẪU|mẫu/.test(d.name + d.group + d.about), "sample data: " + at);
    assert.ok(!seen.has(d.group + d.name), "twice: " + at); seen.add(d.group + d.name);
    assert.doesNotMatch(d.about, /dị ứng|chữa|trị bệnh|giảm cân|sức khỏe|tốt cho/i, "no allergy or health claims: " + at);
    if (d.photo) {
      const file = readFileSync(new URL("thuc-don/anh/" + d.photo, root));
      assert.ok(file.length < 200_000, d.photo + " is small enough for phones");
      assert.ok(!file.includes("EXIF") && !file.includes("Exif") && !file.includes("XMP "), d.photo + " has no location or camera data");
    }
  }
});

test("hours, place, directions and phone are the homepage's", () => {
  const map = home.match(/href="(https:\/\/maps\.app\.goo\.gl\/[^"]+)"/)[1], tel = home.match(/href="(tel:[^"]+)"[^>]*>([\d ]+)</);
  const place = home.match(/<p class="when"><b>([^<]+)<\/b><br><b>([^<]+)<\/b>/);
  assert.ok(page.includes(`href="${map}"`));
  assert.ok(page.includes(`href="${tel[1]}"`) && page.includes(`>${tel[2]}</a>`));
  const shown = page.match(/<p class="when">([^<]+)<br><b>([^<]+)<\/b>/);
  assert.deepEqual([shown[1], shown[2]], [place[1], place[2]]);
  assert.ok(page.match(/name="description" content="([^"]+)"/)[1].includes(place[2]));
});

test("it is a visitor page: season files, canonical address, frameable, nothing stored or sent", () => {
  const head = page.slice(0, page.indexOf("</head>"));
  assert.match(head, /<script src="\/season\/season\.js"><\/script>/);
  assert.ok(head.includes('href="/season/season.css"'));
  assert.ok(head.includes('<link rel="canonical" href="https://yencafeday.com/thuc-don/">'));
  const code = readdirSync(new URL("thuc-don/", root)).filter((f) => /\.(js|html)$/.test(f)).map((f) => read("thuc-don/" + f)).join("\n");
  assert.doesNotMatch(code, /localStorage|sessionStorage|cookie|fetch\(|sendBeacon|<form|innerHTML|frame-ancestors|window\.top|Cục Yên/);
  assert.ok(existsSync(new URL("choi/index.html", root)));
});

test("closed until the owner has confirmed everything, and opened in all places together", (t) => {
  const left = missing(facts), open = !/name="robots"[^>]+noindex/.test(page);
  if (left.length) t.diagnostic("still needed from the owner: " + left.join(" | "));
  if (open) assert.deepEqual(left, [], "the page must stay closed while anything is missing");
  assert.equal(read("sitemap.xml").includes("https://yencafeday.com/thuc-don/"), open, "sitemap.xml");
  assert.equal(home.includes('href="/thuc-don/"'), open, "homepage link");
  assert.equal(read("robots.txt").includes("Allow: /thuc-don/"), open, "robots.txt");
  assert.equal(/[|:]thuc-don[|)]/.test(read("vercel.json")), open, "vercel.json");
  if (open) return;
  const files = execFileSync("git", ["ls-files", "*.html", "*.js", "*.mjs"], { cwd: root, encoding: "utf8" }).split("\n").filter((f) => f && !/^(thuc-don|tests|docs|tools)\/|^playwright/.test(f) && existsSync(new URL(f, root)));
  assert.deepEqual(files.filter((f) => /\/thuc-don\b/.test(read(f))), [], "no page may link to it yet");
});
