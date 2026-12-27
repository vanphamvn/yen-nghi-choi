// node --test tests/xin/*.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { ART } from "../../choi/xin/hinh.js";
import { PEOPLE, REQUESTS, TOOLS, address, chosen, say } from "../../choi/xin/chung.js";
import { offline } from "../../tools/offline.mjs";

const root = new URL("../../choi/xin/", import.meta.url), read = path => readFileSync(new URL(path, root), "utf8");
const files = readdirSync(root, { recursive: true }).map(String).filter(path => /\.(html|js|css)$/.test(path));

test("the choice travels in the address, and a strange address is harmless", () => {
  for (const request of REQUESTS) for (const person of PEOPLE) assert.deepEqual(chosen(address("noi-thu", { request, person }).split("?")[1]), { request, person });
  assert.deepEqual(chosen("?xin=<b>&ai="), { request: REQUESTS[0], person: PEOPLE[0] });
  assert.equal(say("{Ai} ơi, {ai} lo gì?", PEOPLE[1]), "Ba ơi, ba lo gì?");
  for (const request of REQUESTS) assert.match(ART[request.id], /^<svg/);
});
test("every tool has its page, its own files and the way back", () => {
  for (const tool of TOOLS) {
    const html = read(tool.id + "/index.html");
    for (const part of [`/choi/xin/${tool.id}/page.js`, `/choi/xin/${tool.id}/${tool.id}.css`, 'data-tool=""', "/season/season.js", "/season/season.css"]) assert.ok(html.includes(part), tool.id + ": " + part);
    assert.ok(read("index.html").includes(`data-tool="${tool.id}"`), "the first page offers " + tool.id);
  }
});
test("every page loads the comic kit after the shared look and before its own, and one font", () => {
  for (const path of ["index.html", ...TOOLS.map(tool => tool.id + "/index.html")]) {
    const order = ["/choi/choi.css", "/choi/hieu-nhau/hieu-nhau.css", "/choi/truyen-tranh/truyen-tranh.css", "/choi/xin/xin.css"].map(sheet => read(path).indexOf(`href="${sheet}"`));
    assert.ok(order[0] > 0 && order.every((at, step) => !step || at > order[step - 1]), path);
    assert.doesNotMatch(read(path), /Fraunces|Vietnam/, path);
  }
});
test("nothing is stored, sent, timed or scored, and no mascot", () => {
  for (const path of files) {
    assert.doesNotMatch(read(path), /localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket|setInterval\(|<form|<textarea|type="text"/, path);
    assert.doesNotMatch(read(path), /cục yên|cuc-yen|xếp hạng|điểm số/i, path);
  }
});
test("the play corner offers the set, and Google may show every page", () => {
  const site = path => readFileSync(new URL("../../" + path, import.meta.url), "utf8");
  assert.equal(site("choi/index.html").includes('href="/choi/xin/"'), !offline("/choi/xin/"));
  for (const path of ["", ...TOOLS.map(tool => tool.id + "/")]) {
    assert.equal(site("sitemap.xml").includes(`https://yencafeday.com/choi/xin/${path}</loc>`), !offline("/choi/xin/" + path), path);
    assert.doesNotMatch(read(path + "index.html"), /noindex/, path);
  }
});
