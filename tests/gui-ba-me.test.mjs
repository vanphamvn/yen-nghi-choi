// Gửi ba mẹ coi (/choi/gui-ba-me/): node --test tests/gui-ba-me.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { clock, message, times } from "../choi/gui-ba-me/rules.js";

const at = path => new URL("../" + path, import.meta.url), read = path => readFileSync(at(path), "utf8");
const DIR = "choi/gui-ba-me/", html = read(DIR + "index.html"), all = html + read(DIR + "page.js") + read(DIR + "rules.js");

test("every time makes a whole sentence, inside opening hours", () => {
  const day = times(0);
  assert.equal(day[0].minutes, 6 * 60 + 30);
  assert.equal(day.at(-1).minutes, 22 * 60);
  for (const { said } of day) assert.match(message(said), /^Con đang ở Yên, Láng Dài, với bạn\. Khoảng ([1-9]|1[0-2]) giờ( rưỡi)?( sáng| tối)? con về\.$/);
  assert.deepEqual([clock(630), clock(660), clock(1050), clock(1080), clock(1320)].map(time => time.words + " " + time.part), ["10 giờ rưỡi Sáng", "11 giờ Trưa", "5 giờ rưỡi Chiều", "6 giờ Tối", "10 giờ Tối"]);
});
test("only times still to come are offered, and never an empty list", () => {
  assert.equal(times(15 * 60 + 10)[0].words, "3 giờ rưỡi");
  assert.equal(times(15 * 60 + 30)[0].words, "4 giờ");
  assert.equal(times(21 * 60 + 45).length, 1);
  assert.equal(times(22 * 60).length, times(0).length);
  // a parent can never take the evening for the morning, and the part of the day is said only when it is needed
  for (let now = 0; now < 1440; now += 15) assert.equal(new Set(times(now).map(time => time.said)).size, times(now).length);
  assert.equal(times(7 * 60).find(time => time.minutes === 1290).said, "9 giờ rưỡi tối");
  for (const { words, said } of times(12 * 60)) assert.equal(said, words);
});
test("the sentence on the page is the one that is sent, with and without JavaScript", () => {
  const plain = html.replace(/<select.*?<\/select>/s, "__ giờ");
  assert.equal(plain.split(message("__ giờ")).length, 3);
});
test("hours, phone, map, place and the two ways are the ones the site already gives", () => {
  const home = read("index.html"), invitation = read("soon/index.html");
  for (const fact of ["6:00 – 22:00 mỗi ngày", "Láng Dài, Đất Đỏ", 'href="tel:+84775722586"', "0775 722 586", "https://maps.app.goo.gl/ikdsGnpXakZt47of8"]) {
    assert.ok(html.includes(fact), fact);
    assert.ok(home.includes(fact), "homepage: " + fact);
  }
  const steps = [...html.matchAll(/<ol>(.*?)<\/ol>/gs)].flatMap(list => [...list[1].matchAll(/<li>.*?<\/li>/g)].map(step => step[0]));
  assert.equal(steps.length, 6);
  for (const step of steps) assert.ok(invitation.includes(step), "invitation: " + step);
});
test("plain photos of the café, described, and not the two pictures of the front that look rendered", () => {
  const photos = [...html.matchAll(/<img src="([^"]+)"[^>]*alt="([^"]+)"/g)];
  assert.deepEqual(photos.map(photo => photo[1]), ["cong-quan", "san-vuon", "quay-ke-sach"].map(name => `/assets/quan/${name}.webp`));
  for (const [, file, alt] of photos) { assert.ok(existsSync(at(file.slice(1)))); assert.ok(alt.length > 30); }
});
test("the teenager's own choice: no promise of safety, watching or confirming, and no mascot", () => {
  assert.doesNotMatch(html, /an toàn|an tâm|yên tâm|giám sát|trông chừng|trông coi|theo dõi|kiểm tra|xác nhận|bảo đảm|đảm bảo|camera|nhân viên|cục yên/i);
});
test("nothing is stored, typed or sent to Yên", () => {
  assert.doesNotMatch(all, /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|setInterval\(|<form|<input|<textarea|geolocation/);
  assert.ok(html.includes("Yên không nhận, không lưu gì hết."));
});
test("“Xin sao cho được?” leads here once; the page is not offered to search", () => {
  assert.equal(read("choi/xin/index.html").split('href="/choi/gui-ba-me/"').length, 2);
  assert.match(html, /<meta name="robots" content="noindex">/);
});
