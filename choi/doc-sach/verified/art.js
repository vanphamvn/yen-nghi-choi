// Verified: the two pages, drawn, and the same pages seen from outside.
import { INK, YELLOW, SHOUT, PLAQUE, WOOD, box, dot, oval, shape, cord, stroke, put, burst, tranh, sandal } from "../ve.js";

const stars = [[-62, -8, 9], [60, -20, 11], [48, 26, 7], [-50, 30, 7]].map(([x, y, r]) => burst(x, y, r, "#fff", 5)).join("");
const shell = dot(0, 0, 30, "#ff8fb1") + stroke("M0 0q7 -7 12 1t-5 13q-16 6 -20 -10t12 -23q23 -3 27 18", 5) + stroke("M-46 -32H50", 5);
/** The picture on each page: a sandal with a prize for being a sandal, and a snail's house that hangs upside down. */
export const MARKS = {
  shiny: `<svg viewBox="-90 -52 180 104" aria-hidden="true">${burst(0, 0, 50, YELLOW, 15)}${put(0, -2, sandal(), .86, -8)}${stars}</svg>`,
  plain: `<svg viewBox="-90 -40 180 76" aria-hidden="true">${shell}</svg>`
};
const page = box(0, 0, 178, 138, "#fff") + box(0, 0, 178, 24, PLAQUE) + dot(14, 12, 5, SHOUT) + dot(30, 12, 5, YELLOW) + put(54, 78, burst(0, 0, 36, YELLOW, 12) + put(0, 0, sandal(), .56, -8)) + stroke("M108 52h52M108 70h52M108 88h34M22 124h134", 7, "#b9a9c9");
/** The cover: a page in a frame, and the way out of it. */
export const hero = tranh(320, 200, put(26, 16, page, 1.1, -3) + cord("M190 150H292M262 122L294 150 262 178", YELLOW, 13));
/** The end: from here the page is one small thing among others. */
export const small = tranh(320, 150, stroke("M66 62V150M150 62V150", 11) + box(28, 20, 160, 84, WOOD) + put(40, 30, page, .44, -3) + box(132, 32, 42, 54, "#8fdcff") + stroke("M140 46h26M140 58h26M140 70h16", 4) + dot(153, 32, 5, SHOUT) + put(250, 128, sandal(), 1, -8) + oval(218, 146, 7, 4, INK));
