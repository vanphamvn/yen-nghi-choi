// Things more than one tool needs, seen from straight above, about 100 wide around 0 0. Also used by bia.js for the landing page.
// Decoration only: the words say the same thing.
import { circle, ring, shape, stroke, put, plate } from "./ve.js";

export const dots = (points, r, fill) => points.map(([x, y]) => circle(x, y, r, fill)).join("");
export const around = (n, drawing) => Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n})">${drawing}</g>`).join("");
export const box = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
export const oval = (x, y, a, b, fill, turn = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"${turn ? ` transform="rotate(${turn} ${x} ${y})"` : ""}/>`;
const words = (text, x, y, size, fill) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${fill}">${text}</text>`;

export const bowl = plate(40) + circle(0, 0, 25, "#fff") + dots([[-10, -8], [6, -12], [12, 4], [-4, 6], [-14, 8], [3, 16]], 6, "#eceff0");
export const rice = plate(46) + circle(0, 0, 33, "#fff") + dots([[-14, -12], [4, -18], [17, -4], [-4, 2], [-19, 7], [8, 13], [-7, 19]], 7, "#e6eaec") + stroke("M-9 -4l5 2M7 -5l5 -2M-2 11l5 1", "#c3ccd1", 2.4);
export const spoon = stroke("M0 8V52", "#c3ccd1", 6) + '<ellipse cy="-6" rx="11" ry="16" fill="#c3ccd1"/><ellipse cx="-2" cy="-8" rx="6" ry="10" fill="#edf2f4"/>';
export const egg = (x, y, turn) => `<g transform="translate(${x} ${y}) rotate(${turn})"><ellipse rx="13" ry="17" fill="#f2dcc4"/><ellipse cx="-3" cy="-5" rx="6" ry="8" fill="#fff6ea"/></g>`;
export const EGGS = [[-18, -18, 10], [10, -22, -20], [26, 2, 30], [-26, 10, -10], [2, 6, 14], [14, 26, 60], [-12, 30, -50]].map(at => egg(...at)).join("");
export const basket = circle(0, 0, 52, "#c99653") + around(18, stroke("M0 -46V-50", "#80551f", 4)) + circle(0, 0, 43, "#94662c");
export const tomato = circle(0, 0, 22, "#cf3a2c") + circle(-6, -6, 8, "#ea6d58") + around(5, shape("M0 0L-3 -12L3 -12Z", "#3f7d3a"));
export const onions = stroke("M0 44L-10 -30M0 44L0 -38M0 44L11 -30", "#4f9a48", 6) + stroke("M0 44V22", "#f3f6ea", 10) + stroke("M-7 24H8", "#c23a48", 4);
export const pencil = shape("M-6 -34L0 -48L6 -34V34H-6Z", "#e2b33f") + shape("M-2.5 -42L0 -48L2.5 -42Z", "#222") + shape("M-6 28H6V38H-6Z", "#d98f8f");
export const slate = '<rect x="-66" y="-46" width="132" height="92" rx="5" fill="#8a5837"/><rect x="-57" y="-37" width="114" height="74" fill="#26443c"/>';
// 8 + 5 in chalk, drawn as lines, so it looks the same without a font
export const chalk = stroke("M-30 0C-42 -5 -40 -19 -30 -19S-18 -5 -30 0C-44 5 -42 19 -30 19S-16 5 -30 0M-8 0H12M2 -10V10M44 -19H28L26 -3C38 -8 46 0 44 9C42 20 30 21 24 15", "#fff", 5);
export const hat = circle(0, 0, 68, "#ecd9a0") + shape("M0 0L68 0A68 68 0 0 1 0 68A68 68 0 0 1 -48 48Z", "#cfb56f") + [6, 13, 20, 27, 34, 41, 48, 55, 62].map(r => `<g opacity=".75">${ring(r, "#a98842", 1.5)}</g>`).join("") + `<g opacity=".5">${around(16, stroke("M0 0V-67", "#a98842", 1))}</g>` + circle(0, 0, 4, "#8d6d2c");
// a red Tết envelope with a word on it, or without one
export const envelope = (lines = []) => '<rect x="-23" y="-36" width="46" height="72" rx="3" fill="#c5282f"/>' + shape("M-23 -36H23L0 -14Z", "#a21c26") + lines.map((text, i) => words(text, 0, (lines.length > 1 ? 9 : 16) + i * 14, 13, "#ffe9b0")).join("");
export const omelette = shape("M-34 -8C-36 -34 4 -42 24 -28C42 -16 38 22 14 32C-10 42 -34 18 -34 -8Z", "#f2c13d") + shape("M-24 -8C-24 -24 0 -30 14 -20C2 -20 -14 -14 -24 -8Z", "#fbdc7c") + stroke("M-12 4l5 5M8 -8l7 -4M14 14l5 5M-6 20l7 -4M22 0l5 5", "#3f8a45", 4.5);
export const ball = circle(0, 0, 44, "#22303f") + circle(0, 0, 41.5, "#fbfaf5") + shape("M0 -16L15 -5L9 13H-9L-15 -5Z", "#22303f") + around(5, stroke("M0 -16V-34", "#22303f", 3.4) + shape("M-13 -39Q0 -45 13 -39L0 -29Z", "#22303f"));
// felt pens or crayons in a row: [colour, x]
export const crayons = [["#c5282f", -32], ["#e2b33f", -16], ["#4f9a48", 0], ["#3f78b5", 16], ["#7a5a94", 32]].map(([fill, x], i) => put(x, i % 2 * 4, 0, 1, box(-6, -30, 12, 44, fill, 1) + shape("M-6 -30L0 -43L6 -30Z", fill))).join("");
