// The table from above and the things for it. Decoration only: the words say the same thing.
import { TABLE } from "./rules.js";
import { circle, ring, shape, stroke, put, chair, table, plate, thing } from "../ban/ve.js";
import { oval, bowl, spoon, hat as nonla } from "../ban/do.js";
const P = "#fbfaf5", RED = "#c5282f", G = "#3f7d3a", BLUE = "#2f5f96", STEEL = "#edf2f4", EDGE = "#8b99a1", DARK = "rgba(12,22,34,.34)";

// on the shelf and in the child's hands
const empty = plate(40) + circle(0, 0, 25, "#fff"), chilli = stroke("M-12 -5l9 6M7 -10l8 5M-2 12l9 -6", RED, 5);
export const BOWL = `<svg viewBox="-42 -42 90 90" aria-hidden="true">${put(4, 6, 0, 1, circle(0, 0, 40, DARK))}${empty}</svg>`;
export const STACK = thing(put(12, 11, 0, .92, empty) + put(4, 4, 0, .92, empty) + put(-4, -3, 0, .92, empty) + put(-12, -10, 0, .92, bowl));
export const PICTURES = {
  chen: thing(bowl),
  dua: thing(put(0, 0, 24, 1, stroke("M-7 -46L-9 48M7 -46L9 48", "#7b4a2b", 7) + stroke("M-8.500 26L-9 48M8.500 26L9 48", RED, 7))),
  muong: thing(put(14, -19, 38, 1.1, spoon)),
  "nuoc-mam": thing(plate(38) + circle(0, 0, 27, "#a8552c") + circle(-5, -5, 17, "#bb6a38") + chilli)
};

// one place, smaller: the bowl in the middle, the spoon left, the chopsticks right; "out" is towards the person
export const TOP = {
  chen: oval(1.500, 2.500, 15.500, 15.500, DARK) + circle(0, 0, 15, "#f4f6f5") + ring(14, BLUE, 1.700) + circle(0, 0, 9.500, "#dfe5e8"),
  dua: stroke("M22 18 21-16M26 18 27-16", DARK, 3.600, 'transform="translate(1 1.500)"') + stroke("M22 18 21-16M26 18 27-16", "#f0dfb8", 3) + stroke("M22 18v-7M26 18v-7", RED, 3),
  muong: small(DARK, DARK, 'transform="translate(1 1.500)"') + small(STEEL, EDGE)
};
function small(fill, edge, more = "") {
  return `<g ${more}>${stroke("M0 0V17", edge, 5)}${stroke("M0 0V17", fill, 3)}<ellipse cy="-8" rx="6.500" ry="9" fill="${fill}" stroke="${edge}" stroke-width="1.400"/></g>`;
}
export const EMPTY = shape("M-2.600 17V1Q-7.500-1-7.500-8 -7-18 0-18 7-18 7.500-8 7.500-1 2.600 1V17Q0 20-2.600 17z", "rgba(255,255,255,.16)", 'stroke="#fff" stroke-width="1.700" stroke-dasharray="3.500 3"');

// the first chair, at the bottom, is the child's: a small one
export const seat = (x, y, turn, size) => chair(+x.toFixed(1), +y.toFixed(1), +turn.toFixed(1), size);
// the guest's nón lá lies on the chair
export const hat = circle(7, 10, 68, DARK) + nonla;

const { x, y } = TABLE;
export const tabletop = table(x, y, 118);
export const tray = circle(x + 3, y + 4, 40, DARK) + circle(x, y, 40, EDGE) + circle(x, y, 37, "#dfe5e8") + `<circle cx="${x}" cy="${y}" r="32" fill="none" stroke="#c3cdd1" stroke-width="2"/>`;
export const middle = {
  "nuoc-mam": put(x + 19, y - 13, 0, .3, plate(38) + circle(0, 0, 28, "#a8552c") + chilli),
  canh: put(x - 8, y + 7, 0, 1, circle(0, 0, 22, P) + ring(20, BLUE, 1.800) + circle(0, 0, 17, "#e88f45") + oval(-6, -5, 5, 3.500, RED) + oval(6, 5, 5, 3.500, RED) + shape("M2-12q9 1 9 8-8 0-9-8zM-12 3q8-1 9 6-8 2-9-6z", G))
};

// what the last meal left behind: [x, y, picture]
export const DIRT = [
  [116, 124, [[-9, -4, 20], [2, -8, -30], [10, 2, 60], [-3, 6, 80], [-13, 7, -15]].map(([u, v, turn]) => oval(u, v, 5.500, 2.800, P, turn)).join("")],
  [236, 118, shape("M-17 0q-2-13 11-12 13-8 19 4 9 8-3 13-8 9-15 2-11 3-12-7z", "#5a2a12") + oval(18, 12, 3.500, 3, "#5a2a12") + oval(-17, 11, 2.600, 2.600, "#5a2a12")],
  [180, 176, shape("M-18 8Q-14-14 16-13 14 12-18 8z", "#7d8f3a") + stroke("M-22 11Q-4 2 12-9", G, 2.600)],
  [124, 230, shape("M-18 1q0-12 14-10 8-7 15 2 10 9-3 13-12 7-19 3-7-3-7-8z", "#cfe3ec") + oval(-6, -1, 5, 2.600, P)],
  [236, 228, shape("M-14 3-6-9 5-7 13 1 6 9-6 9z", "#e8912d") + shape("M6-15 14-12 11-6z", "#e8912d") + oval(-17, 11, 2.800, 2.400, "#e8912d")]
];
export const CLOTH = `<svg viewBox="0 0 84 66" aria-hidden="true">${shape("M9 12q32-9 66 0 5 22 0 44-34 8-66 0-6-22 0-44z", "rgba(40,18,10,.25)", 'transform="translate(0 4)"')}${shape("M9 10q32-9 66 0 5 22 0 44-34 8-66 0-6-22 0-44z", "#f6b4a6")}${stroke("M24 7.500v49M59 7.500v49M7 21q34-6 70 0M7 43q34 7 70 0", P, 3)}</svg>`;
