#!/usr/bin/env node
// Draws the two pictures of "Đi đâu đây?" from the game's own drawings: the.svg (its panel in Góc chơi) and chia-se.jpg (link picture).
//   node tools/di-dau-day-hinh.mjs
import { chromium } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";
import { LAND, place, helmet, line } from "../choi/di-dau-day/art.js";

const out = new URL("../choi/di-dau-day/", import.meta.url), W = 640, H = 480;
const at = dot => [55 + dot % 7 * 80, 50 + Math.floor(dot / 7) * 76]; at.cell = 90;
const inner = (svg, x, y, size) => svg.replace("<svg ", `<svg x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" `);
// seven columns by six rows; the names have no font inside a picture, so there are none
const path = [30, 22, 14, 15, 23, 24, 17, 10, 18, 26, 34, 40, 39, 31];
const places = { 22: "cho", 15: "xeo", 9: "phim", 26: "bien", 31: "che", 36: "banh", 28: "nha" };
const map = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${LAND.replace("<svg ", `<svg width="${W}" height="${H}" `)}`
  + Array.from({ length: 42 }, (_, dot) => path.includes(dot) || places[dot] ? "" : `<circle cx="${at(dot)[0]}" cy="${at(dot)[1]}" r="8" fill="#fff" stroke="#1a0e2c" stroke-width="3"/>`).join("")
  + line(path, step => step % 5, at) + Object.entries(places).map(([dot, name]) => inner(place(name), ...at(Number(dot)), 74)).join("") + inner(helmet(2), at(31)[0] + 38, at(31)[1] - 34, 52) + "</svg>";
writeFileSync(new URL("the.svg", out), map + "\n");

const data = (file, type) => `data:${type};base64,${readFileSync(new URL(file, out)).toString("base64")}`;
const css = readFileSync(new URL("../truyen-tranh/truyen-tranh.css", out), "utf8"), own = readFileSync(new URL("di-dau-day.css", out), "utf8");
const browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Shantell+Sans:wght@800&display=swap"><style>${css}${own}
  body{margin:0}.tam{position:relative;box-sizing:border-box;width:1200px;height:630px;overflow:hidden;border:10px solid var(--ink);background:url(${data("../truyen-tranh/tranh/ngay.webp", "image/webp")}) 0 100%/690px auto no-repeat,radial-gradient(#fff 24%,#0000 28%) 0 0/16px 16px,#2b93f7}
  h1{position:absolute;left:22px;top:0;font-size:172px!important;line-height:1.02;transform:rotate(-4deg);margin:0}h1 span{display:block;margin-left:.5em}
  .noi{position:absolute!important;font-size:36px!important}.m{position:absolute;right:-14px;top:-14px;width:560px;height:660px;border-left:10px solid var(--ink);transform:rotate(3deg);overflow:hidden}.m svg{height:660px;width:880px}</style>
  <div class="tam"><div class="m">${map}</div><h1>Đi đâu <span>đây?</span></h1><p class="noi n1" style="left:30px;bottom:150px">Đâu cũng được.</p><p class="noi n2" style="left:330px;bottom:70px">Sao cũng được.</p><p class="noi" style="left:120px;bottom:36px">Tùy.</p></div>`);
await page.evaluate(() => document.fonts.ready);
if (!await page.evaluate(() => [...document.fonts].some(font => font.status === "loaded"))) throw new Error("The comic font did not arrive. Try again.");
await page.screenshot({ path: new URL("chia-se.jpg", out).pathname, type: "jpeg", quality: 82 });
await browser.close();
