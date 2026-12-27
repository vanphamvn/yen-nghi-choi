// Góc chơi (/choi/, /quet-la/, /meo-ngu/, /ve-mai/): the small games keep the promises they make to visitors.
// Run without dependencies: node --test tests/goc-choi.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, statSync } from "node:fs";

const read = p => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const GAMES = [
  { dir: "quet-la", pic: "san.jpg", title: "Quét lá sân Yên" },
  { dir: "meo-ngu", pic: "quan.webp", title: "Mèo ngủ ở đâu?" },
  { dir: "ve-mai", pic: "mai.webp", title: "Vẽ lên mái nhà Yên" },
];
const hub = read("choi/index.html");

test("the play corner links every game, and every game links back", () => {
  // Quét lá left the play corner on 2026-12-23 (owner); the page itself still works.
  assert.ok(!hub.includes('href="/quet-la/"'), "no card for Quét lá");
  for (const href of ["/doc-gi/", ...GAMES.filter(g => g.dir !== "quet-la").map(g => "/" + g.dir + "/")]) assert.ok(hub.includes('href="' + href + '"'), "hub links " + href);
  for (const g of GAMES) assert.ok(read(g.dir + "/index.html").includes('href="/choi/"'), g.dir + " links back to the play corner");
  assert.ok(read("doc-gi/index.html").includes('href="/choi/"'), "the book game links back too");
});

for (const g of GAMES) {
  const html = read(g.dir + "/index.html");
  test(g.title + ": has its picture, a described scene and the shared look", () => {
    assert.ok(html.includes("<title>" + g.title), "title");
    assert.ok(existsSync(new URL("../" + g.dir + "/" + g.pic, import.meta.url)), "picture file exists");
    assert.ok(statSync(new URL("../" + g.dir + "/" + g.pic, import.meta.url)).size < 400_000, "picture stays under 400 kB");
    const img = html.match(/<img class="bg"[^>]*>/);
    assert.ok(img && img[0].includes('src="' + g.pic + '"'), "uses its picture");
    assert.ok(/alt="[^"]{30,}"/.test(img[0]), "the picture is described for people who cannot see it");
    assert.ok(html.includes('href="/choi/choi.css"'), "shared stylesheet");
  });
  test(g.title + ": no score, no clock, no storage, no network calls", () => {
    assert.ok(!/localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket/.test(html), "no storage or network API");
    assert.ok(!/setInterval\(|điểm số|kỷ lục|xếp hạng/i.test(html), "no timer loop, score or ranking");
    assert.ok(/[Kk]hông (tính điểm|lưu)/.test(html), "says so to the visitor");
    assert.ok(html.includes('role="status"'), "speaks its results to screen readers");
  });
}

test("each game can be played without dragging", () => {
  assert.ok(read("quet-la/index.html").includes('id="auto"'), "sweeping has a button that sweeps for you");
  assert.ok(read("meo-ngu/index.html").includes('id="show"'), "the cat game can show the cat");
  assert.ok(read("ve-mai/index.html").includes('id="auto"'), "drawing has a button that draws for you");
});

test("the drawing never leaves the visitor's device", () => {
  const html = read("ve-mai/index.html");
  assert.ok(html.includes("a.download"), "saving is a local download");
  assert.ok(!/<form|method=|action=/.test(html), "nothing is submitted anywhere");
});

test("the cat's hiding places are on the picture and big enough to tap", () => {
  const html = read("meo-ngu/index.html");
  const spots = Array.from(html.matchAll(/\{ x: ([\d.]+), y: ([\d.]+), w: ([\d.]+)/g), m => m.slice(1).map(Number));
  assert.ok(spots.length >= 8, "at least eight hiding places");
  for (const [x, y, w] of spots) { assert.ok(x > .04 && x < .96 && y > .1 && y < .9, "on the picture: " + x + "," + y); assert.ok(w >= .04 && w <= .1, "cat size: " + w); }
  assert.ok(html.includes("max(44px"), "the cat is a button at least 44px across");
});

// The invitation offers the play corner from scene 03 on (#280); the homepage links to it too (#316).
test("the play corner is offered on the homepage and from scene 03 of the invitation", () => {
  const soon = read("soon/index.html");
  assert.ok(soon.includes('<a class="e-more" href="/choi/">'), "the invitation links to the play corner");
  assert.ok(/\.e-more\{[^}]*display:none/.test(soon), "the link is hidden by default");
  assert.ok(soon.includes("#app.play-corner-open + .e-more{display:inline-flex}"), "it shows once the play corner is open");
  const start = soon.match(/playCornerStart = SLIDES\.findIndex\(\(?\w+\)? => \w+\.id === '(\w+)'\)/);
  assert.ok(start, "the opening scene is looked up by its id");
  const scene = soon.slice(soon.indexOf("{ id: '" + start[1] + "'"));
  assert.equal(scene.match(/stamp: \{[^}]*no: '(\d+)'/)[1], "03", "it opens at scene 03");
  assert.ok(soon.includes("classList.toggle('play-corner-open', i >= playCornerStart)"), "it stays from there on");
  assert.ok(read("index.html").includes('<a class="play" href="/choi/">'), "the homepage links to the play corner"); // owner, 2026-12-23
});

test("the cards do not move on hover: they would slip away from a pointer on their bottom edge and flicker", () => {
  for (const css of [hub, read("choi/chua-ai-chi/chua-ai-chi.css")]) {
    assert.match(css, /\.card:hover[^{]*\{/);
    assert.doesNotMatch(css, /\.card:hover[^{]*\{[^}]*(transform|translate|margin|top:)/);
  }
});

// ── four groups by who is here. The list is written out, so a card that is lost, moved or reworded shows up.
const GROUPS = {
  "ca-dam": ["Cả đám", [
    ["/choi/keo-tuan/", "Kèo của tuần", "Hai người trở lên, chừng 30 giây. Thứ Hai đổi kèo."],
    ["/choi/xao/", "Xạo!", "Hai tới sáu người, một điện thoại. Giành cái bánh cuối cùng."]]],
  "hai-dua": ["Hai đứa", [
    ["/choi/hieu-nhau/", "Hiểu nhau cỡ nào?", "Hai người, một điện thoại, khoảng 2 phút."],
    ["/choi/co-ai-thay/", "Có ai thấy không?", "Một người giấu, một người đếm mèo."],
    ["/choi/do-tao-di/", "Đố tao đi", "Mai kiểm tra hả? Năm câu thôi, rồi nghỉ."]]],
  "coi-thoi": ["Lười, coi thôi", [
    ["/choi/chuyen-o-yen/", "Chuyện ở Yên", "Video ngắn: tới sớm, né nắng, gọi nước, đẩy nhầm cửa."],
    ["/choi/chua-ai-chi/", "Chưa ai chỉ hả?", "Video ngắn: nấu cơm, đơm nút áo, gọi điện cho người lạ."]]],
  "mot-minh": ["Đi một mình", [
    ["/choi/xin/", "Xin sao cho được?", "Nói khéo hơn một chút. Được hay không thì chưa biết."],
    ["/choi/tin-hay-xao/", "Tin hay xạo?", "Đoán trước, mở giấy ra sau."],
    ["/choi/mot-tuan/", "Một tuần 200.000đ", "Tiền đi đâu hết rồi ta?"],
    ["/choi/sau-tam-hinh/", "Phía sau tấm hình", "Sao ai cũng hơn mình vậy ta?"],
    ["/choi/con-som-chan/", "Còn sớm chán", "Soạn cặp mất mấy giây? Đoán trước đi."],
    ["/choi/nho-may/", "Nhờ máy làm giùm", "Có máy rồi, học chi nữa ta?"],
    ["/tim-khac/", "Tìm điểm khác nhau", "10 bộ hình giấy, mỗi bộ 5 điểm khác nhau."],
    ["/choi/lam-thu/", "Làm thử một ca", "Lớn lên làm gì? Vô làm thử coi."],
    ["/choi/doc-sach/", "Sách này chơi được", "Mỗi cuốn một trò. Khỏi đọc trước."],
    ["/choi/nhiem-vu-mat/", "Nhiệm vụ mật", "Một việc nhỏ trong nhà. Làm sao đừng ai hay."],
    ["/meo-ngu/", "Mèo ngủ ở đâu?", "Con mèo trốn trong quán. Tìm thử coi."],
    ["/ve-mai/", "Vẽ lên mái nhà Yên", "Mái trắng như tờ giấy. Vẽ rồi bay lên nhìn."],
    ["/doc-gi/", "Hôm nay đọc gì?", "Lắc kệ sách, rớt ra một cuốn."]]],
};
const text = html => html.replace(/<[^>]+>/g, "").trim();
const cardsIn = html => [...html.matchAll(/<a class="card[^"]*" href="([^"]+)">(.*?)<\/a>/gs)].map(([, href, inside]) => { const [, title, words] = inside.match(/<b[^>]*>(.*?)<\/b><span>(.*?)<\/span>$/s); return [href, text(title), text(words)]; });

test("every card is in exactly one group, with its link and words, and none is lost", () => {
  const sections = [...hub.matchAll(/<section class="nhom" aria-labelledby="([^"]+)">(.*?)<\/section>/gs)];
  assert.deepEqual(sections.map(([, id]) => id), Object.keys(GROUPS));
  for (const [, id, inside] of sections) {
    const [name, cards] = GROUPS[id];
    assert.ok(inside.includes(`<h2 id="${id}" tabindex="-1">${name}</h2>`), id);
    assert.deepEqual(cardsIn(inside), cards, name);
  }
  const all = cardsIn(hub).map(([href]) => href);
  assert.equal(all.length, 20, "no card outside a group");
  assert.equal(new Set(all).size, 20, "no card twice");
  for (const href of all) assert.ok(existsSync(new URL(".." + href + "index.html", import.meta.url)), href);
});

test("the links on top are plain links to the groups, in the order of the page", () => {
  const nav = hub.match(/<nav class="jump" aria-label="[^"]+">(.*?)<\/nav>/s)[1];
  assert.deepEqual([...nav.matchAll(/<a href="#([^"]+)">([^<]+)<\/a>/g)].map(([, id, name]) => [id, name]), Object.entries(GROUPS).map(([id, [name]]) => [id, name]));
  assert.ok(hub.indexOf("</nav>") < hub.indexOf('<section class="nhom"'));
});

test("games that are offline are not on the page", () => {
  assert.doesNotMatch(hub, /di-dau-day|\/lab\/|\/tinh-huong\/|\/quet-la\//);
});

test("the cards of a desktop row fill it exactly", () => {
  for (const [, inside] of hub.matchAll(/<ul class="games">(.*?)<\/ul>/gs)) {
    let sum = 0;
    for (const [, attributes] of inside.matchAll(/<li([^>]*)>/g)) {
      if (attributes.includes("hidden")) continue; // "Hôm nay đọc gì?" takes a row of its own
      const place = attributes.match(/class="(?:[LR] )?([abc])"/)?.[1] ?? "a", width = Number(attributes.match(/--wide:(\d+)%/)?.[1] ?? 34); // the very first card gets its 34% in the style sheet
      if (place === "a") assert.equal(sum, 0, "a row starts when the last one is full");
      sum += width;
      if (place === "c") { assert.equal(sum, 100); sum = 0; }
    }
    assert.equal(sum, 0, "the last row is full");
  }
});
