// Chuyện ở Yên: every story has its own address, /choi/chuyen-o-yen/<name>/, so a link sent to a friend shows that story's
// title and picture. A phone goes straight on to the player; Zalo, Messenger and other apps only read the page's head.
// node tools/chuyen-o-yen-links.mjs            writes the pages, and the pictures that are missing (needs Google Chrome and the network for the font)
// node tools/chuyen-o-yen-links.mjs --all      draws every picture again
import fs from "node:fs";

const ROOT = new URL("../", import.meta.url), DIR = "choi/chuyen-o-yen/", at = p => new URL(DIR + p, ROOT);
const SITE = "https://yencafeday.com/" + DIR, PICTURES = "https://yencafeday.netlify.app/" + DIR; // the same two hosts as the list page
const RESERVED = ["video", "hinh", "nhom", "gui"];

export const stories = () => [...fs.readFileSync(at("index.html"), "utf8").matchAll(/data-video="([^"]+)"[^>]*>.*?<b>(.*?)<\/b><span>(\d+) giây<\/span>/g)].map(([, id, title, seconds]) => ({ id, title, seconds })); // title stays HTML text
const quote = s => s.replaceAll('"', "&quot;");
export const page = ({ id, title, seconds }) => `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#ffffff">
<meta name="robots" content="noindex">
<meta name="referrer" content="no-referrer">
<title>${title} | Chuyện ở Yên</title>
<meta name="description" content="Chuyện nhỏ ở Yên, ${seconds} giây.">
<meta property="og:type" content="website">
<meta property="og:title" content="${quote(title)}">
<meta property="og:description" content="Chuyện nhỏ ở Yên, ${seconds} giây.">
<meta property="og:url" content="${SITE}${id}/">
<meta property="og:site_name" content="Yên Coffee &amp; Tea">
<meta property="og:locale" content="vi_VN">
<meta property="og:image" content="${PICTURES}gui/${id}.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Hình trong video “${quote(title)}”.">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<script>location.replace("/${DIR}#${id}")</script>
<style>body{margin:0;padding:16px;font:18px/1.4 system-ui,sans-serif;text-align:center;color:#1a0e2c}video{display:block;margin:0 auto 12px;max-width:100%;height:78vh}a{color:#7a1520}</style>
</head>
<body>
<h1>${title}</h1>
<video controls playsinline preload="none" poster="/${DIR}hinh/${id}.jpg" src="/${DIR}video/${id}.mp4"></video>
<a href="/${DIR}">Coi mấy chuyện khác ở Yên</a>
</body>
</html>
`;

const picture = ({ title, seconds }, cover, yard) => `<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shantell+Sans:wght@700;800&display=block">
<style>*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;overflow:hidden;font-family:"Shantell Sans";color:#1a0e2c;background:#fff url(${yard}) 50% 62%/cover}
.c{position:absolute;left:44px;top:28px;height:574px;width:auto;border:7px solid #1a0e2c}
.t{position:absolute;left:420px;right:36px;top:28px;bottom:28px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:26px}
h1{margin:0;font:800 104px/1.06 "Shantell Sans";color:#ffd21a;text-wrap:balance;-webkit-text-stroke:18px #1a0e2c;paint-order:stroke fill;filter:drop-shadow(8px 8px 0 #d8102b)}
p{margin:0;padding:6px 20px 11px;border:5px solid #1a0e2c;background:#ffec8a;font:700 38px/1.2 "Shantell Sans"}</style>
<img class="c" src="${cover}"><div class="t"><h1>${title}</h1><p>Chuyện ở Yên, ${seconds} giây</p></div>`;

async function draw(todo) {
  const { chromium } = await import("@playwright/test");
  const data = (file, type) => `data:image/${type};base64,` + fs.readFileSync(at(file)).toString("base64"), yard = data("san.webp", "webp");
  const browser = await chromium.launch({ channel: "chrome" });
  await Promise.all([0, 1, 2, 3, 4, 5].map(async () => {
    const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    for (let one; (one = todo.shift());) {
      await tab.setContent(picture(one, data(`hinh/${one.id}.jpg`, "jpeg"), yard), { waitUntil: "load" });
      await tab.evaluate(async () => {
        await document.fonts.load('800 104px "Shantell Sans"', "ở");
        await document.fonts.ready;
        if (!document.fonts.check('800 104px "Shantell Sans"', "ở")) throw new Error("the font did not load");
        const h = document.querySelector("h1"), box = document.querySelector(".t");
        for (let size = 104; size > 50 && (h.scrollWidth > box.clientWidth || h.offsetHeight > 430); size -= 4) h.style.fontSize = size + "px";
      });
      let quality = 80, shot;
      do shot = await tab.screenshot({ type: "jpeg", quality }); while (shot.length > 110_000 && (quality -= 6) > 40);
      fs.writeFileSync(at(`gui/${one.id}.jpg`), shot);
    }
  }));
  await browser.close();
}

if (process.argv[1] && import.meta.url === new URL("file://" + process.argv[1]).href) {
  const all = stories();
  for (const { id } of all) if (RESERVED.includes(id)) throw new Error(`"${id}" is the name of a folder`);
  fs.mkdirSync(at("gui"), { recursive: true });
  // a story that was taken down takes its page and picture with it
  for (const entry of fs.readdirSync(at("."), { withFileTypes: true })) if (entry.isDirectory() && !RESERVED.includes(entry.name) && !all.some(one => one.id === entry.name)) fs.rmSync(at(entry.name), { recursive: true });
  for (const file of fs.readdirSync(at("gui"))) if (!all.some(one => one.id + ".jpg" === file)) fs.rmSync(at("gui/" + file));
  for (const one of all) { fs.mkdirSync(at(one.id), { recursive: true }); fs.writeFileSync(at(one.id + "/index.html"), page(one)); }
  const todo = all.filter(one => process.argv.includes("--all") || !fs.existsSync(at(`gui/${one.id}.jpg`))), count = todo.length;
  await draw(todo);
  console.log(`${all.length} pages written, ${count} pictures drawn`);
}
