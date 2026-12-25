// The picture of each tool: its table in the yard, with its things on it. Never loaded by a page:
// "node tools/nha-co-con.mjs bia" writes each one to the tool's bia.svg. The age is not in the picture; the page puts it on top.
import { circle, ring, shape, stroke, put, lift, chair, table, plate, coin, DRINKS } from "./ve.js";

const dots = (points, r, fill) => points.map(([x, y]) => circle(x, y, r, fill)).join("");
const around = (n, drawing) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n})">${drawing}</g>`).join("");
const words = (text, x, y, size, fill) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}">${text}</text>`;

const bowl = plate(40) + circle(0, 0, 25, "#fff") + dots([[-10, -8], [6, -12], [12, 4], [-4, 6], [-14, 8], [3, 16]], 6, "#eceff0");
const spoon = stroke("M0 8V52", "#c3ccd1", 6) + '<ellipse cy="-6" rx="11" ry="16" fill="#c3ccd1"/><ellipse cx="-2" cy="-8" rx="6" ry="10" fill="#edf2f4"/>';
const egg = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})"><ellipse rx="13" ry="17" fill="#f2dcc4"/><ellipse cx="-3" cy="-5" rx="6" ry="8" fill="#fff6ea"/></g>`;
const basket = circle(0, 0, 52, "#c99653") + around(18, stroke("M0 -46V-50", "#80551f", 4)) + circle(0, 0, 43, "#94662c");
const tomato = circle(0, 0, 22, "#cf3a2c") + circle(-6, -6, 8, "#ea6d58") + around(5, shape("M0 0L-3 -12L3 -12Z", "#3f7d3a"));
const onions = stroke("M0 44L-10 -30M0 44L0 -38M0 44L11 -30", "#4f9a48", 6) + stroke("M0 44V22", "#f3f6ea", 10) + stroke("M-7 24H8", "#c23a48", 4);
const bag = '<rect x="-46" y="-56" width="92" height="116" rx="20" fill="#2f5f96"/><rect x="-36" y="-46" width="72" height="60" rx="10" fill="#17304f"/>' + shape("M-30 -44H-10V8H-30Z", "#e4574c") + shape("M-8 -40H10V8H-8Z", "#f4f6f5") + shape("M12 -44H30V8H12Z", "#e2b33f") + '<rect x="-34" y="20" width="68" height="32" rx="7" fill="#3f78b5"/>' + stroke("M-28 28H28", "#17304f", 3) + stroke("M-14 -58C-14 -74 14 -74 14 -58", "#17304f", 7);
const pencil = shape("M-6 -34L0 -48L6 -34V34H-6Z", "#e2b33f") + shape("M-2.5 -42L0 -48L2.5 -42Z", "#222") + shape("M-6 28H6V38H-6Z", "#d98f8f");
const slate = '<rect x="-66" y="-46" width="132" height="92" rx="5" fill="#8a5837"/><rect x="-57" y="-37" width="114" height="74" fill="#26443c"/>';
// 8 + 5 in chalk, drawn as lines, so it looks the same without a font
const chalk = stroke("M-30 0C-42 -5 -40 -19 -30 -19S-18 -5 -30 0C-44 5 -42 19 -30 19S-16 5 -30 0M-8 0H12M2 -10V10M44 -19H28L26 -3C38 -8 46 0 44 9C42 20 30 21 24 15", "#fff", 5);
const hat = circle(0, 0, 68, "#ecd9a0") + shape("M0 0L68 0A68 68 0 0 1 0 68A68 68 0 0 1 -48 48Z", "#cfb56f") + [6, 13, 20, 27, 34, 41, 48, 55, 62].map(r => `<g opacity=".75">${ring(r, "#a98842", 1.5)}</g>`).join("") + `<g opacity=".5">${around(16, stroke("M0 0V-67", "#a98842", 1))}</g>` + circle(0, 0, 4, "#8d6d2c");
const book = shape("M0 -38C-16 -48 -40 -48 -60 -42V38C-40 32 -16 32 0 42C16 32 40 32 60 38V-42C40 -48 16 -48 0 -38Z", "#fbfaf5") + shape("M0 -38C5 -42 12 -44 18 -45V34C12 35 5 38 0 42Z", "#d9d9d2") + circle(-32, -14, 13, "#e2b33f") + shape("M-50 18C-40 2 -26 2 -14 20Z", "#3f7d5c") + stroke("M26 -24H50M26 -12H50M26 0H44", "#8b95a0", 4);
const envelope = lines => '<rect x="-23" y="-36" width="46" height="72" rx="3" fill="#c5282f"/>' + shape("M-23 -36H23L0 -14Z", "#a21c26") + lines.map((text, i) => words(text, 0, (lines.length > 1 ? 9 : 16) + i * 14, 13, "#ffe9b0")).join("");
const pan = shape("M36 -36L88 -92L98 -82L46 -26Z", "#2a2f36") + circle(0, 0, 54, "#2a2f36") + circle(0, 0, 45, "#434b55");
const omelette = shape("M-34 -8C-36 -34 4 -42 24 -28C42 -16 38 22 14 32C-10 42 -34 18 -34 -8Z", "#f2c13d") + shape("M-24 -8C-24 -24 0 -30 14 -20C2 -20 -14 -14 -24 -8Z", "#fbdc7c") + stroke("M-12 4l5 5M8 -8l7 -4M14 14l5 5M-6 20l7 -4M22 0l5 5", "#3f8a45", 4.5);

// The table fills 0 to 300; the picture is 24 wider on every side, so no chair is cut off (nha-co-con.css counts on that).
// folder name: [how far the chairs are turned, what lies on a table of radius 100]
export const TABLES = {
  "goi-nuoc": [0, put(-4, 16, 0, 1.25, lift(DRINKS.cam))],
  "don-com": [10, put(-34, -14, 0, .95, lift(bowl)) + put(36, 24, 0, .95, lift(bowl)) + put(-34, 50, 78, .8, lift(spoon, 2, -5)) + put(34, -36, 40, .9, lift(stroke("M-5 -40V44M6 -40L8 44", "#7b4a2b", 5), 7, 2))],
  "di-cho": [18, put(-22, 8, 0, 1, lift(basket) + [[-18, -18, 10], [10, -22, -20], [26, 2, 30], [-26, 10, -10], [2, 6, 14], [14, 26, 60], [-12, 30, -50]].map(at => egg(...at)).join("")) + put(52, 48, 0, .9, lift(tomato)) + put(56, -26, 24, .8, lift(onions))],
  "soan-cap": [-20, put(-6, 6, -8, 1, lift(bag)) + put(66, 20, 22, .9, lift(pencil))],
  "day-lai": [0, put(-2, 4, -5, 1, lift(slate) + chalk) + put(24, 68, -14, 1, lift('<rect x="-20" y="-5" width="40" height="10" rx="4" fill="#fff"/>', 3, 4))],
  "doc-cho-nghe": [-4, put(-36, -16, 0, .82, lift(hat)) + put(26, 34, 8, .92, lift(book))],
  "li-xi": [-18, put(-50, 4, -12, 1, lift(envelope(["Xài"]))) + put(2, -10, 2, 1, lift(envelope(["Để", "dành"]))) + put(52, 8, 14, 1, lift(envelope(["Quà"]))) + put(-26, 62, 0, .7, lift(coin("20.000"))) + put(30, 66, 0, .6, lift(coin("10.000")))],
  "lo-bua-com": [6, put(-24, 18, 0, 1, lift(pan) + omelette) + put(56, 52, 0, .72, lift(bowl))]
};
export function picture(name) {
  const [turn, things] = TABLES[name], seat = (angle, size, far) => { const a = angle * Math.PI / 180; return chair(+(150 + Math.sin(a) * far).toFixed(1), +(152 - Math.cos(a) * far).toFixed(1), angle, size); };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-24 -24 348 348" font-family="Podkova,Rockwell,'Roboto Slab',Georgia,serif">${seat(turn - 38, 1, 127)}${seat(turn + 146, .62, 112)}${table(150, 152, 100)}${put(150, 152, 0, .92, things)}</svg>\n`;
}
