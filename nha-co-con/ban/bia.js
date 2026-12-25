// The picture of each tool: its table in the yard, with its things on it. Never loaded by a page:
// "node tools/nha-co-con.mjs bia" writes each one to the tool's bia.svg. The age is not in the picture; the page puts it on top.
import { circle, shape, stroke, put, lift, chair, table, coin, DRINKS } from "./ve.js";
import { bowl, spoon, EGGS, basket, tomato, onions, pencil, slate, chalk, hat, envelope, omelette } from "./do.js";

const bag = '<rect x="-46" y="-56" width="92" height="116" rx="20" fill="#2f5f96"/><rect x="-36" y="-46" width="72" height="60" rx="10" fill="#17304f"/>' + shape("M-30 -44H-10V8H-30Z", "#e4574c") + shape("M-8 -40H10V8H-8Z", "#f4f6f5") + shape("M12 -44H30V8H12Z", "#e2b33f") + '<rect x="-34" y="20" width="68" height="32" rx="7" fill="#3f78b5"/>' + stroke("M-28 28H28", "#17304f", 3) + stroke("M-14 -58C-14 -74 14 -74 14 -58", "#17304f", 7);
const book = shape("M0 -38C-16 -48 -40 -48 -60 -42V38C-40 32 -16 32 0 42C16 32 40 32 60 38V-42C40 -48 16 -48 0 -38Z", "#fbfaf5") + shape("M0 -38C5 -42 12 -44 18 -45V34C12 35 5 38 0 42Z", "#d9d9d2") + circle(-32, -14, 13, "#e2b33f") + shape("M-50 18C-40 2 -26 2 -14 20Z", "#3f7d5c") + stroke("M26 -24H50M26 -12H50M26 0H44", "#8b95a0", 4);
const pan = shape("M36 -36L88 -92L98 -82L46 -26Z", "#2a2f36") + circle(0, 0, 54, "#2a2f36") + circle(0, 0, 45, "#434b55");

// The table fills 0 to 300; the picture is 24 wider on every side, so no chair is cut off (nha-co-con.css counts on that).
// folder name: [how far the chairs are turned, what lies on a table of radius 100]
export const TABLES = {
  "goi-nuoc": [0, put(-4, 16, 0, 1.25, lift(DRINKS.cam))],
  "don-com": [10, put(-34, -14, 0, .95, lift(bowl)) + put(36, 24, 0, .95, lift(bowl)) + put(-34, 50, 78, .8, lift(spoon, 2, -5)) + put(34, -36, 40, .9, lift(stroke("M-5 -40V44M6 -40L8 44", "#7b4a2b", 5), 7, 2))],
  "di-cho": [18, put(-22, 8, 0, 1, lift(basket) + EGGS) + put(52, 48, 0, .9, lift(tomato)) + put(56, -26, 24, .8, lift(onions))],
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
