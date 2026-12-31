// The homepage after opening day: it says the café is open, shows the way there, and offers the play corner.
// Run: node --test tests/homepage-open.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";

const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("index.html", root), "utf8");

test("no text or script from before opening day is left", () => {
  for (const old of [/sắp khai trương/i, /12\s*[.·]\s*12\s*[.·]\s*2026/, /mở thử/i, /đếm ngược/i, /Date\.UTC/]) assert.ok(!old.test(html), String(old));
  assert.ok(html.includes('<h1 id="words" aria-label="Ghé Yên chơi">'));
  assert.doesNotMatch(html, /mở cửa rồi/i); // owner, 2026-12-29: that was news for the opening, not for later
});

test("the map sits in the block that other pages link to as /#yen-ngoai-doi", () => {
  const block = html.slice(html.indexOf('id="yen-ngoai-doi"'), html.indexOf('class="tape"'));
  assert.match(block, /<b>Láng Dài, Đất Đỏ<\/b> <a class="map" href="https:\/\/maps\.app\.goo\.gl\/ikdsGnpXakZt47of8"/);
  assert.match(block, /<\/svg><span>Đường tới quán<\/span><\/a>/);
});

// the invitation left the homepage and the play corner on 2026-12-29 (owner); /soon/ itself is still online
// owner, 2026-12-31: the menu took the place of the Yên Universilly button
test("the menu and the videos are one tap away and exist, and the invitation is no longer offered", () => {
  assert.match(html, /<a class="cta" href="\/menu\/">\s*<svg[^]*?<\/svg>\s*Coi menu /);
  assert.doesNotMatch(html, /universilly/i);
  for (const page of [html, readFileSync(new URL("choi/index.html", root), "utf8")]) assert.doesNotMatch(page, /thư mời|href="\/soon\//i);
  for (const path of ["menu/", "choi/"]) {
    assert.ok(html.includes('href="/' + path + '"'), path);
    assert.ok(existsSync(new URL(path + "index.html", root)), path);
  }
});

test("the stopped games are not promoted", () => {
  for (const path of ["/lab/", "/tinh-huong/", "/game/"]) assert.ok(!html.includes('href="' + path), path);
});

test("opening hours and a phone link that dials the number shown", () => {
  assert.ok(html.includes("6:00 – 22:00 mỗi ngày"));
  const [, dial, shown] = html.match(/href="tel:\+84(\d+)"[^>]*>([\d ]+)</);
  assert.equal("0" + dial, shown.replaceAll(" ", ""));
});

test("every photo exists, has reserved space, and carries no camera metadata", () => {
  const photos = [...html.matchAll(/<img[^>]*src="\/(assets\/quan\/[^"]+)"[^>]*>/g)];
  assert.equal(photos.length, 5);
  for (const [tag, path] of photos) {
    assert.ok(/width="\d+" height="\d+"/.test(tag) && /alt="/.test(tag), path);
    const file = readFileSync(new URL(path, root));
    assert.ok(file.length < 200_000, path + " is small enough for phones");
    assert.ok(!file.includes("EXIF") && !file.includes("Exif") && !file.includes("XMP "), path + " has no location or camera data");
  }
});

test("the season follows the date: Noel to 25 December, New Year from 26 December to 6 January, then nothing", () => {
  const seasonOf = new Function("return " + readFileSync(new URL("season/season.js", root), "utf8").match(/const seasonOf = (\(d\) => \{.*\});/)[1])();
  const days = { "2026-11-30T23:59": "", "2026-12-01T00:01": "noel", "2026-12-23T12:00": "noel", "2026-12-25T23:59": "noel", "2026-12-26T00:00": "nam-moi", "2026-12-31T23:59": "nam-moi", "2027-01-01T00:00": "nam-moi", "2027-01-06T23:59": "nam-moi", "2027-01-07T00:01": "", "2027-06-15T12:00": "" };
  for (const [day, theme] of Object.entries(days)) assert.equal(seasonOf(new Date(day)), theme, day);
});

// owner, 2026-12-29: New Year is a morning, and the homepage has no switches
test("the homepage has no buttons for music, season or light, and nothing falls or bursts there or on any page with the season", () => {
  assert.doesNotMatch(html, /<button|season-music|Bật nhạc|mặt trời/);
  assert.doesNotMatch(readFileSync(new URL("season/season.js", root), "utf8"), /page === 'home'\) document/);
  const season = ["season.js", "season.css"].map(f => readFileSync(new URL("season/" + f, root), "utf8")).join("");
  assert.doesNotMatch(html + season, /class="(snow|leaves|sky-fire)|season-fall|keyframes [\w-]*(fall|drift|flutter)|firework|flake\.svg/i);
});

test("every visitor page loads the season, in the head, and staff pages do not", () => {
  // every page under choi/ is found by itself, so a new game cannot be released without the season
  const games = readdirSync(new URL("choi/", root), { recursive: true }).filter((f) => f.endsWith("index.html")).map((f) => "choi/" + f.replace(/index\.html$/, ""))
    // the address of a single video only leads on to /choi/chuyen-o-yen/, which has the season (tools/chuyen-o-yen-links.mjs)
    .filter((p) => !readFileSync(new URL(p + "index.html", root), "utf8").includes('<script>location.replace("/choi/chuyen-o-yen/#'));
  assert.ok(games.includes("choi/chuyen-o-yen/"));
  assert.ok(games.length >= 13);
  const pages = [...games, "menu/", "doc-gi/", "meo-ngu/", "quet-la/", "tim-khac/", "ve-mai/", "soon/"];
  const head = (p) => { const s = readFileSync(new URL(p + "index.html", root), "utf8"); return s.slice(0, s.indexOf("</head>")); };
  for (const p of ["", ...pages]) assert.match(head(p), /<script src="\/season\/season\.js"(?! defer| async)/, p);
  for (const p of pages) assert.ok(head(p).includes('href="/season/season.css"'), p);
  for (const p of ["sop/", "admin/hr/"]) assert.ok(!head(p).includes("/season/"), p);
  const css = readFileSync(new URL("season/season.css", root), "utf8");
  for (const [, file] of css.matchAll(/url\(\/(season\/[^)]+)\)/g)) assert.ok(existsSync(new URL(file, root)), file);
});

test("the season music waits for a tap, uses no files, and every bar adds up", () => {
  const code = readFileSync(new URL("season/music.js", root), "utf8"), window = {};
  new Function("window", "document", code)(window, { querySelector: () => null });
  const { SONGS, score } = window.YenMusic;
  assert.deepEqual(Object.keys(SONGS), ["noel", "nam-moi"]);
  for (const song of Object.values(SONGS).flat()) {
    const bars = song.tune.split("|");
    assert.equal(bars.length, song.chords.split(" ").length, song.name);
    bars.forEach((bar, n) => assert.equal(bar.split(" ").reduce((sum, word) => sum + Number(word.slice(1)), 0), song.beats, song.name + " bar " + (n + 1)));
    for (const s of score(song).out) assert.ok(s.at >= 0 && s.long > 0 && (!s.hz || (s.hz > 60 && s.hz < 2000)), song.name);
  }
  assert.doesNotMatch(code, /localStorage|sessionStorage|fetch\(|\.mp3|\.ogg|<audio/);
});

test("the main button does not move on hover: it would slip away from a pointer on its bottom edge and flicker", () => {
  assert.match(html, /\.cta:hover\{/);
  assert.doesNotMatch(html, /\.cta:hover\{[^}]*(transform|translate|margin|top:)/);
});

test("the way down is a link that waits for the script, and shows only while the first photo is below the screen", () => {
  assert.match(html, /<a class="down" href="#photos-title"><span>Kéo xuống coi quán<\/span>/);
  assert.match(html, /\.down\{[^}]*visibility:hidden/);
  assert.match(html, /new IntersectionObserver\([^\n]*'\.down'[^\n]*observe\(\$\('\.shot'\)\)/);
});
