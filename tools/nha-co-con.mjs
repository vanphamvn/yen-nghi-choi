// The family tools (/nha-co-con/): start, picture, publish. How they fit together: docs/nha-co-con/BUILD-GUIDE.md
//   node tools/nha-co-con.mjs moi <name> "<Để con …>"   start a tool as a hidden draft
//   node tools/nha-co-con.mjs bia                       draw every bia.svg again from nha-co-con/ban/bia.js
//   node tools/nha-co-con.mjs hinh <name>               make its link picture from bia.svg (needs Playwright); hinh trang: the landing page's
//   node tools/nha-co-con.mjs dang <name>               publish it: only after the owner approved the wording
//   node tools/nha-co-con.mjs the                       write the cards and the sitemap again
//   node tools/nha-co-con.mjs xem                       list the tools and their state
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { TABLES, picture } from "../nha-co-con/ban/bia.js";
import { offline } from "./offline.mjs";

const root = new URL("../", import.meta.url), at = p => new URL(p, root);
const read = p => readFileSync(at(p), "utf8"), write = (p, words) => writeFileSync(at(p), words);
const HIDE = '<meta name="robots" content="noindex">\n';
const GROUPS = [["nho", "Con nhỏ"], ["hoc", "Con đi học"], ["lon", "Con lớn rồi?"]];

// every tool: its folder, its title and card, whether it is still a draft, and whether it was taken offline (docs/OFFLINE.md)
export function tools() {
  const folders = readdirSync(at("nha-co-con/"), { withFileTypes: true }).filter(it => it.isDirectory() && existsSync(at(`nha-co-con/${it.name}/index.html`))).map(it => `nha-co-con/${it.name}/`);
  return ["goi-nuoc/", ...folders].map(folder => {
    const html = read(folder + "index.html");
    return { folder, html, draft: html.includes(HIDE), offline: offline(folder), title: html.match(/<h1>([^<]+)<\/h1>/)[1], ...JSON.parse(read(folder + "the.json")) };
  }).sort((a, b) => a.order - b.order);
}

// one table: the picture, the words, and the age as the number on the table. "heading" is the group's name above its first table
const card = (it, heading) => `    <li>${heading}<a class="card" href="/${it.folder}"><img src="/${it.folder}bia.svg" alt="" width="300" height="300"><span class="words"><b>${it.title}</b><span>${it.words}</span></span><small class="age">${it.age.replace(/^(.*?)(\d+) tuổi(.*)$/, "<i>$1</i><b>$2</b> tuổi<i>$3</i>")}</small></a></li>\n`;
const between = (words, name, inner) => {
  const start = `<!-- ${name} -->\n`, end = `  <!-- /${name} -->`, a = words.indexOf(start), b = words.indexOf(end);
  if (a < 0 || b < a) throw new Error("missing marks: " + name);
  return words.slice(0, a + start.length) + inner + words.slice(b);
};
// the landing page: one plain list while there are only a few tools, groups by age after that
export function landing(html = read("nha-co-con/index.html"), all = tools()) {
  const shown = all.filter(it => !it.draft && !it.offline), plain = shown.length < 4;
  const list = (its, heading = "") => `  <ul class="tables">\n${its.map((it, at) => card(it, at ? "" : heading)).join("")}  </ul>\n`;
  const groups = GROUPS.map(([group, title]) => [group, title, shown.filter(it => it.group === group)]).filter(([, , its]) => its.length);
  return between(html, "tools", plain ? list(shown) : groups.map(([group, title, its]) => `  <section class="group" aria-labelledby="${group}">\n${list(its, `<h2 id="${group}">${title}</h2>`)}  </section>\n`).join(""));
}
export function sitemap(xml = read("sitemap.xml"), all = tools()) {
  const line = path => `  <url><loc>https://yencafeday.com/${path}</loc></url>\n`;
  const rest = xml.replace(/ {2}<url><loc>https:\/\/yencafeday\.com\/nha-co-con\/[^<]+<\/loc><\/url>\n/g, "");
  return rest.replace(line("nha-co-con/"), line("nha-co-con/") + all.filter(it => !it.draft && !it.offline && it.folder !== "goi-nuoc/").map(it => it.folder).sort().map(line).join(""));
}
const rewrite = () => { write("nha-co-con/index.html", landing()); write("sitemap.xml", sitemap()); };

const PAGE = (name, title) => `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#4b6883">
${HIDE}<meta name="description" content="@@ một câu: con làm gì, ba mẹ khoan làm gì">
<meta name="referrer" content="no-referrer">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="@@ như trên">
<meta property="og:url" content="https://yencafeday.com/nha-co-con/${name}/">
<meta property="og:site_name" content="Yên Coffee &amp; Tea">
<meta property="og:locale" content="vi_VN">
<meta property="og:image" content="https://yencafeday.netlify.app/nha-co-con/${name}/chia-se.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="@@ tả tấm hình">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bevan&family=Podkova:wght@500;700;800&display=swap">
<link rel="stylesheet" href="/nha-co-con/ban/ban.css">
<link rel="stylesheet" href="/nha-co-con/${name}/${name}.css">
<title>${title} | Yên Coffee &amp; Tea</title>
<link rel="canonical" href="https://yencafeday.com/nha-co-con/${name}/">
<link rel="stylesheet" href="/season/season.css">
<script src="/season/season.js" data-buttons="none"></script>
</head>
<body>
<main class="page">
  <header class="top"><a class="home" href="/" aria-label="Yên Coffee &amp; Tea, về trang chủ"><span class="logo"></span></a><a class="back" href="/nha-co-con/">Nhà có con</a></header>
  <div class="intro">
    <h1>${title}</h1>
    <p class="lede">@@ … ba mẹ khoan … Để con.</p>
  </div>

  <section class="play" id="play" aria-label="Chơi thử ở nhà" hidden>
    <fieldset class="steps" style="--steps:2">
      <legend>@@ ai làm gì trong trò này</legend>
      <label><input type="radio" name="step" value="mot" checked><span><b>@@ <i>tuổi</i></b>@@</span></label>
      <label><input type="radio" name="step" value="anh"><span><b>mọi <i>tuổi</i></b>Tiếng Anh</span></label>
    </fieldset>
    <div class="stage" id="stage">
      <div class="scene" id="scene" aria-hidden="true"></div>
      <p class="bubble" id="bubble" role="status"></p>
      <div id="things"></div>
    </div>
    <div class="paper">
      <p class="who" id="who"></p>
      <div id="line" aria-live="polite"></div>
      <div class="row" id="actions"></div>
      <p class="hint" id="hint"></p>
    </div>
  </section>

  <noscript>
    <div class="paper">
      <p class="who">Mấy câu để con tập</p>
      <p class="line">“@@”</p>
      <p class="line" lang="en">“@@”</p>
    </div>
  </noscript>

  <section class="advice" aria-labelledby="real">
    <h2 id="real">@@ làm thiệt, vầy nè</h2>
    <ul>
      <li>@@</li>
    </ul>
  </section>

  <section class="send">
    <div class="row"><button class="go" id="share" type="button" hidden>Gửi cho nhà khác</button></div>
    <p class="fine" id="sent" role="status"></p>
    <p class="fine">Giọng tiếng Anh là giọng máy. Trang này không lưu gì hết.</p>
  </section>
</main>
<script type="module" src="/nha-co-con/${name}/page.js"></script>
</body>
</html>
`;
const SCRIPT = (name, title) => `// ${title}: @@
import { YARD } from "/nha-co-con/ban/ve.js";
import { $, line, make, button, stage, voice, shareButton } from "/nha-co-con/chung.js";

const HINTS = { mot: "@@", anh: "Ba mẹ không biết tiếng Anh cũng được. Bấm nghe, rồi cả nhà nói theo. Tuổi nào thích thì thử." };
const { listen, silence } = voice("/nha-co-con/${name}/tieng/");
const { now, speak, show, then, open } = stage({ hints: HINTS, paint: step => DRAW[step](), silence });

const DRAW = {
  mot() {
    speak("@@");
    show("Con nói", [line("@@")], now.said ? button("Làm lại", then(() => { now.said = false; }), true) : button("Con nói rồi", then(() => { now.said = true; })));
  },
  anh() {
    speak("@@");
    show("Con nói", [line("@@", "en"), make("p", { className: "means" }, "@@")], button("Nghe", node => listen("@@", node), true));
  }
};

$("scene").innerHTML = YARD; // made-up prices? Then $("stage").dataset.at = "home"
open();
shareButton({ title: "${title}", text: "@@", url: "https://yencafeday.com/nha-co-con/${name}/" });
`;
const TEST = (name, title) => `// ${title} (/nha-co-con/${name}/): node --test tests/nha-co-con/${name}.test.mjs
// Only what is special to this tool. What every tool must do is checked in chung.test.mjs and chung.spec.mjs.
import test from "node:test";
import assert from "node:assert/strict";
`;

const [command, name, title] = process.argv[1] === fileURLToPath(import.meta.url) ? process.argv.slice(2) : [];
const folder = name === "goi-nuoc" ? "goi-nuoc/" : `nha-co-con/${name}/`;
if (command && !["the", "xem", "bia"].includes(command) && !/^[a-z]+(-[a-z]+)*$/.test(name || "")) throw new Error("name: small letters and dashes, no accents");
if (command === "moi") {
  if (existsSync(at(folder))) throw new Error(folder + " already exists");
  if (!title) throw new Error("the title is missing");
  mkdirSync(at(folder + "tieng"), { recursive: true });
  write(folder + "index.html", PAGE(name, title));
  write(folder + "page.js", SCRIPT(name, title));
  write(folder + "rules.js", `// ${title}: the words, things and sums, with nothing about the page, so the tests can read them.\n`);
  write(folder + "art.js", `// The things on the table, seen from straight above. Decoration only: the words say the same thing.\n// Helpers: nha-co-con/ban/ve.js. The picture for the landing page is in nha-co-con/ban/bia.js.\n`);
  write(folder + `${name}.css`, `/* ${title}: only its own things. The steps, the table and the words come from /nha-co-con/ban/ban.css. */\n`);
  write(folder + "the.json", `{ "group": "@@ nho, hoc or lon", "order": 9, "words": "@@", "age": "Chừng @@ tuổi là thử được" }\n`);
  write(`tests/nha-co-con/${name}.test.mjs`, TEST(name, title));
  console.log(`Started ${folder} as a draft. Replace every @@.`);
} else if (command === "hinh") {
  const { chromium } = await import("@playwright/test"), hub = name === "trang", home = hub ? "nha-co-con/" : folder;
  const art = read((hub ? "goi-nuoc/" : folder) + "bia.svg"), title = hub ? "Nhà có con" : tools().find(tool => tool.folder === folder).title;
  const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  const words = title.replace(/^(Để con) /, "$1<br>");
  await page.setContent(`<!doctype html><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bevan&family=Podkova:wght@700&display=swap"><style>body{margin:0;height:630px;display:grid;grid-template-columns:620px 1fr;align-items:center;overflow:hidden;color:#fff;background:linear-gradient(#3c566f 3px,transparent 3px) 0 40px/157px 157px,linear-gradient(90deg,#3c566f 3px,transparent 3px) 70px 0/157px 157px,#4b6883}.p svg{display:block;width:690px;margin:0 0 0 -46px}h1{margin:0;font:400 84px/1.08 Bevan,serif}p{margin:24px 0 0;font:700 31px/1.3 Podkova,serif}</style><div class="p">${art}</div><div><h1>${words}</h1><p>Yên Coffee &amp; Tea,<br>Láng Dài</p></div>`);
  await page.evaluate(() => document.fonts.ready);
  // not fonts.check(): that also says yes when the page knows no such font at all
  if (!await page.evaluate(() => ["Bevan", "Podkova"].every(name => [...document.fonts].some(font => font.family.replaceAll('"', "") === name && font.status === "loaded")))) throw new Error("the web font did not load; try again online");
  await page.screenshot({ path: fileURLToPath(at(home + "chia-se.jpg")), type: "jpeg", quality: 86 });
  await browser.close();
  console.log("Made " + home + "chia-se.jpg");
} else if (command === "dang") {
  const it = tools().find(tool => tool.folder === folder);
  if (!it) throw new Error("no such tool: " + folder);
  if (JSON.stringify(it).includes("@@")) throw new Error("unfinished words (@@) in " + folder);
  write(folder + "index.html", read(folder + "index.html").replace(HIDE, ""));
  rewrite();
  console.log(`${folder} now has a card and is in the sitemap. It is public after the merge.`);
} else if (command === "the") rewrite();
else if (command === "bia") for (const tool of Object.keys(TABLES)) write(tool === "goi-nuoc" ? "goi-nuoc/bia.svg" : `nha-co-con/${tool}/bia.svg`, picture(tool));
else if (command === "xem") for (const it of tools()) console.log(`${it.offline ? "offline  " : it.draft ? "draft    " : "published"} ${it.group} ${it.folder} ${it.title}`);
