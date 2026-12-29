// Draws the two covers of the trailer, as flyers on the wall: node tools/yen-universilly/bia-phim.mjs (needs Playwright and a connection for the letters)
import { chromium } from "@playwright/test";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { page as campus } from "./build.mjs";

const root = new URL("../../", import.meta.url), badge = campus.match(/<svg class="huy"[^]*?<\/svg>/)[0], letters = campus.match(/<link rel="stylesheet" href="https:\/\/fonts[^>]*>/)[0];
const place = "data:image/webp;base64," + readFileSync(new URL("assets/quan/san-vuon.webp", root)).toString("base64");
const browser = await chromium.launch();
for (const [name, width, height] of [["ngang", 1280, 720], ["doc", 720, 1280]]) {
  const page = await browser.newPage({ viewport: { width, height } }), wide = name === "ngang";
  await page.setContent(`${letters}<style>*{box-sizing:border-box}body{margin:0;width:${width}px;height:${height}px;overflow:hidden;display:grid;place-items:center;padding-bottom:${wide ? 80 : 160}px;background:url(${place}) center/cover}
.to{position:relative;width:${wide ? 860 : 560}px;padding:${wide ? "44px 40px 40px" : "70px 34px 60px"};background:#ffe14d;color:#6a2028;text-align:center;transform:rotate(-2deg);box-shadow:0 20px 40px #0007}.to::before{content:"";position:absolute;left:calc(50% - 80px);top:-24px;width:160px;height:50px;background:#e6dcb6e6}
svg{width:${wide ? 120 : 190}px}h1{margin:${wide ? "6px 0 22px" : "20px 0 34px"};font:900 ${wide ? 118 : 116}px/.95 Fraunces;letter-spacing:-.03em}p{display:inline-block;margin:0;padding:8px 28px 13px;background:#6a2028;color:#ffe14d;font:400 ${wide ? 44 : 50}px/1.25 Anton}</style><div class="to">${badge}<h1>Yên Universilly</h1><p>Phim giới thiệu</p></div>`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(400);
  await page.screenshot({ path: fileURLToPath(new URL(`choi/yen-universilly/phim/yu000-${name}.jpg`, root)), type: "jpeg", quality: 80 });
}
await browser.close();
