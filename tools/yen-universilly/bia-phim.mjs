// Draws the two covers of the trailer in the comic look: node tools/yen-universilly/bia-phim.mjs (needs Playwright and a connection for the letters)
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { page as campus } from "./build.mjs";

const root = new URL("../../", import.meta.url), badge = campus.match(/<svg class="huy"[^]*?<\/svg>/)[0];
const place = "data:image/webp;base64," + readFileSync(new URL("choi/truyen-tranh/tranh/vuon.webp", root)).toString("base64");
const kit = readFileSync(new URL("choi/truyen-tranh/truyen-tranh.css", root), "utf8");
const browser = await chromium.launch();
for (const [name, width, height] of [["ngang", 1280, 720], ["doc", 720, 1280]]) {
  const page = await browser.newPage({ viewport: { width, height } }), wide = name === "ngang";
  await page.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shantell+Sans:wght@500;700;800&display=swap"><style>${kit}
*{box-sizing:border-box}body{margin:0;width:${width}px;height:${height}px;overflow:hidden;display:grid;place-items:center;align-content:center;gap:${wide ? 14 : 44}px;padding-bottom:${wide ? 70 : 150}px;background:linear-gradient(#ffffff55,#ffffff55),url(${place}) 60% 70%/cover}
svg{width:${wide ? 230 : 380}px;transform:rotate(-5deg)}h1{margin:0;font-size:${wide ? 128 : 116}px;text-align:center}p{margin:0;padding:8px 26px 13px;border:5px solid var(--ink);background:#fff;font:800 ${wide ? 40 : 46}px/1.2 var(--font)}</style>${badge}<h1>Yên Universilly</h1><p>Phim giới thiệu</p>`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  await page.screenshot({ path: fileURLToPath(new URL(`choi/yen-universilly/phim/yu000-${name}.jpg`, root)), type: "jpeg", quality: 80 });
}
await browser.close();
