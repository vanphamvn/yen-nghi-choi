// Writes choi/yen-universilly/index.html from lectures.mjs: node tools/yen-universilly/build.mjs
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { contact, SHEET } from "../lien-he.mjs";
import { FACULTIES, WELCOME, LECTURES, OFFICE, LETTER, ENDINGS } from "./lectures.mjs";

const curl = s => s.replace(/(\w)'(\w)/g, "$1’$2");
const id = code => code.toLowerCase();
const faculty = lecture => FACULTIES.find(([code]) => lecture.code.startsWith(code));
const ALL = [...LECTURES, ...OFFICE];
const n = x => Math.round(x * 10) / 10;

// One coffee branch, drawn leaf by leaf along a curve; the other side is its mirror.
function branch() {
  const at = t => [0, 1].map(i => (1 - t) ** 2 * [186, 372][i] + 2 * t * (1 - t) * [44, 352][i] + t * t * [48, 142][i]);
  let out = '<path d="M186 372Q44 352 48 142"/>';
  for (let k = 0; k < 8; k++) {
    const t = .16 + k * .112, [x, y] = at(t), [x2, y2] = at(t + .02);
    const along = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI, long = 37 - k * 1.6;
    for (const side of [-1, 1]) out += `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(along + side * 48)})"><path class="la" d="M0 0Q${n(long * .4)} -13 ${n(long)} 0Q${n(long * .4)} 13 0 0Z"/><path d="M3 0H${n(long - 6)}"/></g>`;
    if (k % 3 === 1) out += `<circle class="hat" cx="${n(x + 5)}" cy="${n(y - 5)}" r="4.6"/><circle class="hat" cx="${n(x - 5)}" cy="${n(y + 4)}" r="4.6"/>`;
  }
  return out;
}

// the engraved crest: only the joke certificate shows it (tools/yen-universilly-thi/build.mjs)
export const crest = `<svg class="huy" viewBox="0 0 400 452" aria-hidden="true" focusable="false">
<defs><path id="cung" d="M44 128A170 170 0 0 1 356 128"/><g id="canh">${branch()}</g></defs>
<text class="ten"><textPath href="#cung" startOffset="50%" text-anchor="middle">YÊN UNIVERSILLY</textPath></text>
<use href="#canh"/><use href="#canh" transform="matrix(-1 0 0 1 400 0)"/>
<path class="khien" d="M92 112Q150 118 200 98Q250 118 308 112V226Q306 312 200 364Q94 312 92 226Z"/>
<path d="M101 121Q152 126 200 108Q248 126 299 121V225Q297 304 200 353Q103 304 101 225Z"/>
<path d="M101 243H299M101 247H299"/>
<path class="hoi" d="M186 142C184 122 216 120 216 140C216 153 200 152 200 166"/><circle class="dac" cx="200" cy="175" r="3.2"/>
<path class="to" d="M160 186H240V196Q240 226 213 226H187Q160 226 160 196Z"/><path class="to" d="M240 191Q259 189 257 203Q254 216 236 215"/><path class="to" d="M148 233H252"/>
<path class="to" d="M200 270Q170 254 138 262V306Q172 300 200 318Q228 300 262 306V262Q230 254 200 270ZM200 270V318"/>
<path d="M148 273Q172 268 190 278M148 283Q172 278 190 288M148 293Q172 288 190 298M252 273Q228 268 210 278M252 283Q228 278 210 288M252 293Q228 288 210 298"/>
<path class="bang" d="M30 388L8 378V412L30 420ZM370 388L392 378V412L370 420Z"/><path class="bang" d="M22 386Q200 406 378 386V420Q200 440 22 420Z"/>
<path id="lung" class="an" d="M26 408Q200 428 374 408"/><text class="phuong"><textPath href="#lung" startOffset="50%" text-anchor="middle">HIGHER EDUCATION. LOWER EXPECTATIONS.</textPath></text>
<text class="nam" x="200" y="450" text-anchor="middle">EST. MMXXVI</text>
</svg>`;

// the school's badge as a rubber stamp; the same drawing is on its card in Góc chơi
const badge = `<svg class="huy" viewBox="0 0 200 220" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M14 26Q62 32 100 10Q138 32 186 26V116Q184 176 100 212Q16 176 14 116Z"/><path d="M58 78H128V90Q126 118 104 118H82Q60 118 58 90ZM128 84Q148 82 145 97Q142 110 125 108"/><path d="M100 146Q74 132 46 138V172Q76 168 100 184Q124 168 154 172V138Q126 132 100 146ZM100 146V184"/><path d="M82 50C80 32 108 30 108 46C108 56 95 55 95 64"/></g></svg>`;

// The same circle twice, cut in four and in eight.
const pizza = [4, 8].map(cuts => `<svg class="pizza" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="46"/><circle cx="50" cy="50" r="40"/>${Array.from({ length: cuts / 2 }, (_, k) => { const a = Math.PI * k * 2 / cuts, x = 46 * Math.cos(a), y = 46 * Math.sin(a); return `<path d="M${n(50 - x)} ${n(50 - y)}L${n(50 + x)} ${n(50 + y)}"/>`; }).join("")}</svg>`).join("");

const sketch = (box, inner, cls = "") => `<svg class="ve${cls}" viewBox="0 0 ${box}" aria-hidden="true" focusable="false">${inner}</svg>`;
const DRAW = {
  pizza,
  duck: sketch("120 100", '<path d="M14 56Q22 64 40 60Q50 57 50 48A21 21 0 1 1 86 48Q104 58 98 74Q90 92 58 92Q20 92 14 56Z"/><path class="to-vang" d="M88 30Q104 30 108 37Q102 44 89 42Z"/><circle class="cham" cx="76" cy="31" r="2.8"/><path d="M42 72Q56 84 74 72"/>'),
  // a thought inside a thought, five times
  bubbles: sketch("240 118", [[60, 1], [180, -1]].map(([x, way]) => [0, 1, 2, 3, 4].map(k => { const s = .66 ** k; return `<ellipse cx="${n(x + way * 22 * (1 - s))}" cy="${n(44 - 9 * (1 - s))}" rx="${n(54 * s)}" ry="${n(40 * s)}"/>`; }).join("") + `<circle cx="${x - way * 22}" cy="95" r="6"/><circle cx="${x - way * 32}" cy="110" r="3.5"/>`).join(""), " rong"),
  ice: sketch("120 100", '<path d="M26 34L62 20L98 34V72L62 88L26 72Z"/><path d="M26 34L62 48L98 34M62 48V88"/><path d="M36 48V62M84 46L74 50"/>'),
  chair: sketch("120 120", '<path d="M36 10H76L74 62H38Z"/><path d="M44 20H68M43 32H69M43 44H69"/><path d="M34 62H78L90 76H28Z"/><path d="M28 76V114M90 76V114M40 76V104M78 76V104"/>'),
};

const pair = ([en, vi], cls = "") => `<p${cls}><span lang="en">${curl(en)}</span> <small>${vi}</small></p>`;

// Both languages are written in the picture. A lecture film reads out the lecture next to it; a talk has its own words.
const lectureFilm = ({ code, title, video, talk }, words = `Hình 2. ${talk ? `Hai người bạn nói về chuyện này, ${talk}` : `Bài giảng này bằng video, ${video}`}`) => `
<figure class="phim-bai"><span class="coi"><video controls playsinline preload="none" width="1080" height="1920" data-bia="/choi/yen-universilly/hinh/${id(code)}.jpg" src="/choi/yen-universilly/video/${id(code)}.mp4" aria-label="Video: ${curl(title)}, tiếng Anh, có chữ hai thứ tiếng"></video></span><figcaption>${words} giây, có tiếng.</figcaption></figure>`;

function row(lecture, at) {
  const next = ALL[(at + 1) % ALL.length], last = lecture.say.length - 1;
  const [end, endVi] = lecture.end === null ? ENDINGS.at(-1) : ENDINGS[lecture.end];
  const lang = lecture.boardLang || "en";
  // colour, letters and tilt of the flyer: different from the ones beside and below it
  const look = `m${(at + 3 * Math.floor(at / 8)) % 8} c${(at + Math.floor(at / 4)) % 4} n${at * 5 % 7}`;
  return `<details class="bai ${look}" name="bai" id="${id(lecture.code)}" data-khoa="${faculty(lecture)?.[0] ?? ""}">
<summary><span class="tua"><em>${lecture.ad}</em><b lang="en">${curl(lecture.title)}</b><span>${lecture.vi}</span>${lecture.video || lecture.talk ? `<span class="co-phim">Có video</span>` : ""}</span><span class="xe"><span class="ma">${lecture.code}</span>${`<i aria-hidden="true">${lecture.code}</i>`.repeat(5)}</span></summary>
<div class="trong">
<figure><div class="bang-den"><div class="bong">${lecture.draw ? `<div class="hai">${DRAW[lecture.draw]}</div>` : ""}${lecture.board.map(line => `<p lang="${lang}">${line}</p>`).join("")}</div></div><figcaption>Hình 1. ${lecture.fig}</figcaption></figure>${lecture.video || lecture.talk ? lectureFilm(lecture) : ""}
<div class="loi">
${lecture.say.slice(0, last).map(p => pair(p)).join("\n")}
<p class="lang">(${lecture.stage})</p>
${pair(lecture.say[last], ' class="chot"')}
</div>
<div class="sau">
<p class="that"><strong>Nói thật thì:</strong> ${lecture.note}</p>
<p class="tan"><span lang="en">${curl(end)}</span> <small>${endVi}</small></p>
<a class="ke" href="#${id(next.code)}">Bài kế: <span lang="en">${curl(next.title)}</span></a>
</div>
</div>
</details>`;
}

// The trailer twice, wide and tall. The css shows the one that fits the screen; nothing loads before somebody presses play.
const film = (name, width, height) => `<span class="coi"><video class="${name}" controls playsinline preload="none" width="${width}" height="${height}" poster="/choi/yen-universilly/phim/yu000-${name}.jpg" src="/choi/yen-universilly/phim/yu000-${name}.mp4" aria-label="Phim giới thiệu Yên Universilly"></video></span>`;

const term = (no, title, name, list) => `<section class="hoc-ky" aria-labelledby="ky-${no}">
<h3 id="ky-${no}">${title} <small>${name}</small></h3>
${list.map(l => row(l, ALL.indexOf(l))).join("\n")}
</section>`;
const english = LECTURES.filter(l => l.code.startsWith("ENG")), others = LECTURES.filter(l => !l.code.startsWith("ENG"));

export const page = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#f2f1ea">
<meta name="description" content="Yên Universilly: một ngu trường học đại. Trường bịa cho vui của Yên Coffee &amp; Tea, với ${LECTURES.length} bài giảng tiếng Anh không ai cần.">
<meta name="referrer" content="no-referrer">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Be+Vietnam+Pro:wght@400;500;600;700;800&family=Fraunces:opsz,wght@144,900&family=Lobster&display=swap">
<link rel="stylesheet" href="/assets/nut-coi.css">
<link rel="stylesheet" href="/choi/yen-universilly/yen-universilly.css">
${SHEET}
<title>Yên Universilly | Một ngu trường học đại.</title>
<link rel="canonical" href="https://yencafeday.com/choi/yen-universilly/">
<link rel="stylesheet" href="/season/season.css">
<script src="/season/season.js" data-buttons="none"></script>
<script src="/choi/yen-universilly/page.js" defer></script>
<script src="/assets/nut-coi.js" defer></script>
</head>
<body>
<!-- Written by tools/yen-universilly/build.mjs. Change the words in tools/yen-universilly/lectures.mjs, not here. -->
<header class="cong page">
<nav class="top" aria-label="Yên"><a class="home" href="/" aria-label="Yên Coffee &amp; Tea, về trang chủ"><span class="logo"></span></a><a class="back" href="/choi/">Góc chơi</a></nav>
<div class="mat">
<div class="chao">
${badge}
<h1>Yên Universilly</h1>
<p class="hieu">Một ngu trường học đại.</p>
<p class="motto" lang="en">Higher education. Lower expectations.</p>
<a class="bat-ky" id="bat-ky" href="#eng102">Học đại một bài</a>
</div>
<section class="phim" aria-label="Phim giới thiệu Yên Universilly">
${film("ngang", 1920, 1080)}
${film("doc", 1080, 1920)}
</section>
</div>
</header>
<main>
<section class="muc-luc" aria-labelledby="bai-giang">
<h2 id="bai-giang">Bài giảng</h2>
<div class="khoa" id="khoa" role="group" aria-label="Chọn khoa" hidden>
<button type="button" data-khoa="" aria-pressed="true">Cả tám khoa</button>
${FACULTIES.map(([code, , vi]) => `<button type="button" data-khoa="${code}" aria-pressed="false">${vi}</button>`).join("\n")}
</div>
<p class="gioi-thieu" id="gioi-thieu" role="status"></p>
${term(1, "Học kỳ 1", "Tiếng Anh không ai hỏi", english)}
${term(2, "Học kỳ 2", "Bảy khoa còn lại", others)}
${term(3, "Văn phòng trường", "Tuyển sinh, bình duyệt, nghiên cứu, tốt nghiệp", OFFICE)}
</section>
<section class="cuoi" aria-labelledby="cuoi-khoa">
<h2 id="cuoi-khoa">Cuối khoá</h2>
<div><a class="cua" href="/choi/yen-universilly/thi/">Thi cuối kỳ</a><a class="cua" href="/choi/yen-universilly/bang/">Bằng Cử nhân Vô tri</a></div>
</section>
<section class="thu" aria-labelledby="thu-ngo">
<h2 id="thu-ngo">Thư nhà trường</h2>${lectureFilm(LETTER, `Hai người bạn nói về lá thư này, ${LETTER.talk}`)}
${WELCOME.map(p => pair(p)).join("\n")}
<dl>
<div><dt>Thành lập</dt><dd>MMXXVI</dd></div>
<div><dt>Kiểm định</dt><dd><span lang="en">Accredited by absolutely nobody.</span> <small>Tuyệt đối không ai kiểm định.</small></dd></div>
<div><dt>Đầu vào</dt><dd><span lang="en">No prior knowledge required.</span> <small>Không cần biết gì trước.</small></dd></div>
<div><dt>Đầu ra</dt><dd><span lang="en">No knowledge guaranteed.</span> <small>Không bảo đảm biết thêm gì.</small></dd></div>
</dl>
</section>
</main>
<footer>
${contact()}
<p class="hieu">Học đại, hiểu gì hiểu.</p>
<p>Yên Universilly là trường tưởng tượng của Yên Coffee &amp; Tea, không phải cơ sở giáo dục và không liên quan tới trường nào có thật. Trang này không lưu gì hết.</p>
</footer>
<script type="application/json" id="ten-khoa">${JSON.stringify(Object.fromEntries(FACULTIES.map(([code, en, , words]) => [code, [en, words]])))}</script>
</body>
</html>
`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(new URL("../../choi/yen-universilly/index.html", import.meta.url), page);
  console.log(`choi/yen-universilly/index.html: ${LECTURES.length} lectures, ${OFFICE.length} office pieces`);
}
