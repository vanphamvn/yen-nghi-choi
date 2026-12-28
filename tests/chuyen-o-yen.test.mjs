// Chuyện ở Yên (/choi/chuyen-o-yen/): node --test tests/chuyen-o-yen.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { page, stories } from "../tools/chuyen-o-yen-links.mjs";

const at = p => new URL("../" + p, import.meta.url), read = p => readFileSync(at(p), "utf8");
const DIR = "choi/chuyen-o-yen/", html = read(DIR + "index.html"), script = read("choi/chua-ai-chi/page.js") + read(DIR + "nhom.js"); // the player is shared
const ids = [...html.matchAll(/data-video="([^"]+)"/g)].map(m => m[1]);

test("every card has its video, its cover and its words, and no file is left over", () => {
  assert.ok(ids.length > 0);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(readdirSync(at(DIR + "video")).sort(), ids.map(id => id + ".mp4").sort());
  assert.deepEqual(readdirSync(at(DIR + "hinh")).sort(), ids.map(id => id + ".jpg").sort());
  const words = [...html.matchAll(/<div class="chu" hidden>(.*?)<\/div>/g)].map(m => m[1]);
  assert.equal(words.length, ids.length);
  for (const text of words) { assert.ok(text.length > 200); assert.ok(!text.includes("*")); }
});

test("covers stay light, and videos start before they are fully loaded", () => {
  for (const id of ids) {
    assert.ok(statSync(at(DIR + "hinh/" + id + ".jpg")).size < 80_000, id + " cover");
    const start = readFileSync(at(DIR + "video/" + id + ".mp4")).toString("latin1");
    assert.ok(start.indexOf("moov") > 0 && start.indexOf("moov") < start.indexOf("mdat"), id + ": the index comes first");
  }
});

// The owner asked to put these online on 25/12/2026, and to keep the five thank-you videos ("cam-on") offline.
// "Đi đâu đây?" was taken down on 26/12/2026, because its game is offline too.
// Eight more came on 26/12/2026 ("Put all online").
// "Nó đi làm rồi", "Máy chung với má" and "Một tập nữa thôi" were approved, videos and words, on 27/12/2026.
// Six about guests and an umbrella came on 28/12/2026 ("put all six online").
// Eleven more came later that day ("put finished videos online").
// 17 more came on 28/12/2026 ("Publish the 17").
// 6 more came on 28/12/2026 ("publish created videos").
// 30 more came on 28/12/2026 ("put 30 films online").
// 15 more, the three 60-second series, came on 28/12/2026 and stay hidden until 4/1/2027 ("merge and publish video too, but hide them for now. show them in a week").
// A new video joins this list only after the owner has said yes to it.
test("only the 116 videos the owner released, and no thank-you video", () => {
  assert.deepEqual([...ids].sort(), ["ai-ngoi-day", "ai-xin-loi-ai", "alo-ra-yen-ne", "ba-cai-ly", "ba-dua-ke", "ba-mua", "bach-duong-ru-di", "ban-cu", "ban-ke-ben", "ban-toc-dai", "bang-cham-cong", "bao-binh-hoi-thiet", "bao-nhieu-khach", "be-ly", "bo-cap-biet-roi", "bon-nguoi", "cai-ghe", "cai-ghe-de-trong", "cam-tay-ngoai", "cau-nay-hay", "cay-du", "chay-cham", "chiec-la-di-ke", "chieu-chu-nhat", "cho-cai-cong", "chu-minh-ma", "chu-yen-nguoc", "chua-muon-ve", "chup-gium", "chuyen-thu-101", "co-len-nha", "co-ra-ma", "coi-guong", "con-gi-day", "con-hac", "cu-giai-mang-theo", "da-lang-nghe", "dang-dong", "day-cot-toc", "day-hay-keo", "doan-coi", "don-hang-dau-tien", "dong-cua-roi", "dua-ban-toc-dai", "dua-chup-hinh-nhom", "dua-giu-bi-mat", "dua-khong-uong", "dua-nho-ngay", "dung-quay-lai", "giay-lot-ly", "goi-nuoc", "hac-ngoi-do", "hai-cai-bong", "hai-mon", "hai-muoi-bay-giay", "het-bao-doi", "hoc-nghe", "hoc-nhom", "khoan-dung-ngoi", "khong-co-chuyen-gi", "khong-duoc-noi", "kim-nguu-giu-ghe", "lan-cuoi-coi-gio", "len-cap-ba", "ma-hoi", "ma-ket-nghi-giai-lao", "mat-cai-gi", "may-chung-voi-ma", "may-con-gau", "may-len-ghe", "mon-chua-ten", "mon-it-tien", "mot-ngan-cai-ly", "mot-tap-nua", "mua-roi", "muoi-ky-ca-phe", "muoi-nam-nua", "muoi-tam-gram", "nang-dep", "ne-nang", "nghi-mot-ngay", "ngo-len", "nha-ai-day", "nhan-ma-co-ke-hoach", "nhin-day-ne", "nhu-cu", "no-di-lam-roi", "no-ten-loc", "noi-tu-khuc-cuoi", "pin-4", "qua-gop", "quan-ten-yen", "quat-quay", "sang-chieu", "soan-roi-xoa", "song-ngu-tuong-tuong", "song-tu-ke-chuyen", "su-tu-chup-hinh", "tac-nha-tui", "tan-het-da", "ten-cho-cay", "thien-binh-chon-cho", "thu-bay-nay", "tien-le", "toc-ai-day", "toi-som", "tra-da-thoi", "ua-chu-quan-ha", "uong-truoc-di", "ve-thiet-nha", "vong-tron-tren-ban", "vua-mo-cua", "xao", "xau-cung-duoc", "xu-nu-ngoi-khong-yen", "yen-roi"]);
  assert.doesNotMatch(html, /cam-on|tri ân/i);
});

test("open questions stay open: the written version does not give the last answer away", () => {
  const words = id => html.match(new RegExp(`id="v-${id}">.*?<div class="chu" hidden>(.*?)</div>`, "s"))[1];
  assert.doesNotMatch(words("mat-cai-gi"), /máy lạnh/i);
  assert.doesNotMatch(words("sang-chieu"), /số bàn/i);
  assert.doesNotMatch(words("con-gi-day"), /ba đứa/i);
  assert.doesNotMatch(words("doan-coi"), /lavabo|bồn|rửa|đá hoa|cẩm thạch/i);
});

test("every video is in one group, and every group has its tile and picture", () => {
  const of = [...html.matchAll(/<li data-nhom="([a-z]+)" id="v-([^"]+)">/g)], tiles = [...html.matchAll(/data-chon="([a-z]*)"/g)].map(m => m[1]);
  assert.deepEqual(of.map(m => m[2]), ids);
  assert.deepEqual(new Set(tiles), new Set(["", "moi", ...of.map(m => m[1])]));
  assert.equal(new Set(tiles).size, tiles.length);
  for (const tile of tiles) assert.ok(statSync(at(DIR + `nhom/${tile || "tat-ca"}.jpg`)).size < 20_000, tile);
});

test("every video has its own address with its own title and picture: node tools/chuyen-o-yen-links.mjs", () => {
  assert.deepEqual(stories().map(one => one.id), ids);
  for (const one of stories()) assert.equal(read(DIR + one.id + "/index.html"), page(one), one.id);
  assert.deepEqual(readdirSync(at(DIR + "gui")).sort(), ids.map(id => id + ".jpg").sort());
  for (const id of ids) assert.ok(statSync(at(DIR + `gui/${id}.jpg`)).size < 120_000, id);
  // no page is left behind by a video that was taken down
  const pages = readdirSync(at(DIR), { withFileTypes: true }).filter(e => e.isDirectory() && existsSync(at(DIR + e.name + "/index.html"))).map(e => e.name);
  assert.deepEqual(pages.sort(), [...ids].sort());
});

test("a shared link has its picture, and search can find the page", () => {
  assert.ok(html.includes('content="https://yencafeday.netlify.app/choi/chuyen-o-yen/chia-se.jpg"'));
  assert.ok(statSync(at(DIR + "chia-se.jpg")).size < 300_000 && statSync(at(DIR + "san.webp")).size < 100_000);
  assert.ok(read("sitemap.xml").includes("<loc>https://yencafeday.com/choi/chuyen-o-yen/</loc>"));
});

test("nothing loads before a tap, nothing is stored or sent, no mascot", () => {
  assert.match(html, /<video id="film" controls playsinline preload="none"><\/video>/);
  assert.ok(!/autoplay/.test(html));
  assert.ok(!/localStorage|sessionStorage|document\.cookie|indexedDB|fetch\(|XMLHttpRequest|sendBeacon|WebSocket/.test(html + script));
  assert.ok(!/cục yên/i.test(html));
  assert.ok(html.includes("/season/season.js") && html.includes('href="/choi/"'));
  assert.ok(read("choi/index.html").includes('href="/choi/chuyen-o-yen/"'));
});

// The owner, 28/12/2026: "hide them for now. show them in a week".
test("the three series wait for 4 January 2027, cards and group buttons together", () => {
  const waiting = [...html.matchAll(/<template data-tu="([^"]+)" data-vao="([^"]+)">([^]*?)<\/template>/g)], listed = html.replace(/<template[^]*?<\/template>/g, "");
  assert.deepEqual(waiting.map(m => [m[1], m[2]]), [["2027-01-04T00:00:00+07:00", ".nhom"], ["2027-01-04T00:00:00+07:00", ".videos"]]);
  const groups = [...waiting[0][3].matchAll(/data-chon="([a-z]+)"/g)].map(m => m[1]);
  assert.deepEqual(groups, ["gio", "viet", "bay"]);
  assert.deepEqual([...waiting[1][3].matchAll(/<li data-nhom="([a-z]+)"/g)].map(m => m[1]), Array(6).fill("gio").concat(Array(5).fill("viet"), Array(4).fill("bay")));
  for (const group of groups) assert.ok(!listed.includes(`"${group}"`), group);
  assert.ok(html.indexOf("template[data-tu]") < html.indexOf("/choi/chua-ai-chi/page.js"), "they join the list before the player starts");
});
