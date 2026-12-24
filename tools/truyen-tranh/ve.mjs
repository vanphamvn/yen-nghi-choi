#!/usr/bin/env node
// Paints the café's photos as comic panels for /choi/.
//   node tools/truyen-tranh/ve.mjs            every picture
//   node tools/truyen-tranh/ve.mjs vuon ngay  only these two
// Photos: tools/truyen-tranh/anh-goc/. Finished pictures: choi/truyen-tranh/tranh/. How to add one: docs/teen-corner/TRUYEN-TRANH.md.
import { chromium } from "@playwright/test";
import { readFileSync, writeFileSync } from "node:fs";

const here = new URL("./", import.meta.url), out = new URL("../../choi/truyen-tranh/tranh/", import.meta.url);
const COUNTER = "quay-ke-sach.webp", GARDEN = "san-vuon.webp", DAY = "truoc-quan-ngay.webp", NIGHT = "truoc-quan-dem.webp", GATE = "cong-quan.webp", TILES = "san.jpg", ROOF = "mai.jpg";

// The options go to paint() in loc.js as text, because they run in the browser. x and y are pixels of the photo.
const DAY_SKY = `skyColours:[[.13,.55,.97],[.72,.92,1]], skyEnd:230, sky:(x,y,l,r,b)=>{ const house=x>369&&x<966&&y>97-(x-369)*.108; return house||y>260||x>966&&y>100 ? 0 : smooth(140,165,l)*smooth(-22,-6,b-r) }`;
const NIGHT_SKY = `skyColours:[[.05,.07,.3],[.16,.2,.62]], skyEnd:240, sky:(x,y,l,r,b)=> x>366&&x<966&&y>58-(x-366)*.075 ? 0 : y<130&&x>240&&l<70&&b>r-4 ? 1 : 0`;
const GARDEN_SKY = `skyColours:[[.13,.55,.97],[.72,.92,1]], skyEnd:260, sky:(x,y,l)=> y<240&&(x-533)/(900-533)<1-(y-22)/221 ? smooth(165,190,l) : 0`;
const PLANT = `(x<372&&y<480&&h>.05&&h<.24&&(x>235||y<390)) ? [.27+(.12-h)*.25,.8]`; // the dry leaves by the gate turn green

export const PICTURES = {
  ngay: [DAY, [20, 20, 850, 760], `${DAY_SKY}, recolour:(x,y,h,s,v)=> ${PLANT} : 0`],
  // the same view with two things changed: yellow flowers and a blue sign
  khac: [DAY, [20, 20, 850, 760], `${DAY_SKY}, recolour:(x,y,h,s,v)=> x>30&&x<255&&y>495&&y<665&&(h>.9||h<.06)&&v<.62&&s>.55 ? [.135,.98] : x>112&&x<224&&y>400&&y<482&&(h>.9||h<.06)&&v<.62 ? [.6,.85] : ${PLANT} : 0`],
  dem: [NIGHT, [60, 0, 880, 780], `${NIGHT_SKY}, gamma:.85`],
  den: [NIGHT, [60, 0, 980, 780], `${NIGHT_SKY}, gamma:.85`],
  hoa: [GATE, [40, 20, 860, 640]],
  vuon: [GARDEN, [0, 20, 900, 600], GARDEN_SKY],
  ban: [GARDEN, [290, 330, 480, 340]],
  "ban-tra": [GARDEN, [300, 215, 420, 460]],
  quay: [COUNTER, [70, 225, 350, 252], `wall:[.47,.62], wallAt:(x,y)=>y<300&&x<272, wallWarm:-6, wallDark:.02`],
  "quay-keo": [COUNTER, [20, 200, 310, 280], `wall:[.13,.9], wallAt:(x,y)=>y<300&&x<272, wallWarm:-6, wallDark:.06`],
  may: [COUNTER, [290, 0, 340, 245], `wall:[.955,.85], wallAt:(x,y)=>y<90&&x<545`],
  xay: [COUNTER, [62, 48, 330, 238], `wall:[.54,.8], wallAt:x=>x<395, wallDark:.06`],
  sach: [COUNTER, [105, 5, 260, 187], `wall:[.13,.95], wallAt:(x,y)=>!(x>265&&y>82&&x<382), wallDark:.12`],
  ke: [COUNTER, [105, 5, 200, 150], `wall:[.13,.95], wallDark:.1`],
  san: [TILES, [228, 190, 300, 400], `ink:1.4, gamma:.7`],
  mai: [ROOF, [0, 250, 900, 640], `width:1400, recolour:(x,y,h,s,v)=> h>.5&&h<.68&&v>.7 ? [.56,1] : x>400&&x<655&&y<750 ? [.12,.9] : 0`]
};

const asked = process.argv.slice(2), unknown = asked.filter(name => !PICTURES[name]);
if (unknown.length) { console.error("No such picture: " + unknown.join(", ") + ". There are: " + Object.keys(PICTURES).join(", ")); process.exit(1); }
const browser = await chromium.launch();
await Promise.all((asked.length ? asked : Object.keys(PICTURES)).map(async name => {
  const [photo, cut, options = ""] = PICTURES[name];
  const page = await browser.newPage();
  page.on("pageerror", error => { console.error(name, error.message); process.exitCode = 1; });
  await page.addScriptTag({ path: new URL("loc.js", here).pathname });
  const src = `data:image/${photo.endsWith("jpg") ? "jpeg" : "webp"};base64,` + readFileSync(new URL("anh-goc/" + photo, here)).toString("base64");
  const [width, height, data] = await page.evaluate(`paint({ src: ${JSON.stringify(src)}, cut: ${JSON.stringify(cut)}, ${options} }).then(c => [c.width, c.height, c.toDataURL("image/webp", .5)])`);
  const file = Buffer.from(data.split(",")[1], "base64");
  writeFileSync(new URL(name + ".webp", out), file);
  console.log(`${name}.webp ${width}x${height} ${Math.round(file.length / 1024)} kB`);
  await page.close();
}));
await browser.close();
