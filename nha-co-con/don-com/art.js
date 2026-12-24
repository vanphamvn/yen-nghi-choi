// The table from above and the things for it, in the paper-cut style of Góc chơi. Decoration only: the words say the same thing.
import { TABLE } from "./rules.js";
const P = "#fffdf6", K = "#171a1c", R = "#b8322b", G = "#40561f", BLUE = "#3f6f9a", STEEL = "#dfe5e7", EDGE = "#8a9aa1", RICE = "#fffdf6", STRAW = "#ead9a6";
const shape = (d, fill, more = "") => `<path d="${d}" fill="${fill}" ${more}/>`;
const line = (d, stroke, width = 3, more = "") => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const oval = (x, y, a, b, fill, more = "") => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}" ${more}/>`;
const card = inner => `<svg viewBox="0 0 64 52" aria-hidden="true">${inner}</svg>`;

// seen from the side: on the shelf and in the child's hands
const bowl = (y, x = 32) => `<g transform="translate(${x} ${y})">${shape("M-21 0h42q-1 17-13 20v4H-8v-4Q-20 17-21 0z", P, `stroke="${EDGE}" stroke-width="1.600" stroke-linejoin="round"`)}${line("M-18.500 6q18.500 6 37 0", BLUE, 2.6)}</g>`;
export const BOWL = `<svg viewBox="8 9 48 30" aria-hidden="true">${bowl(12)}</svg>`;
export const STACK = card(bowl(3) + bowl(11) + bowl(19) + bowl(27));
export const PICTURES = {
  chen: card(bowl(15)),
  dua: card(line("M24 46 33 5M34 47 39 5", "#8a5a2b", 4.4) + line("M25 41 26.500 34M34.700 41 35.500 34", R, 4.4)),
  muong: card(oval(20, 33, 10, 13, STEEL, `transform="rotate(42 20 33)" stroke="${EDGE}" stroke-width="2"`) + line("M28 24 50 5", EDGE, 6.500) + line("M28 24 50 5", STEEL, 3) + oval(20.500, 32.500, 6, 9, "#c3cdd1", 'transform="rotate(42 20.500 32.500)"')),
  "nuoc-mam": card(shape("M14 24h36q-3 17-11 19H25q-8-2-11-19z", P, `stroke="${EDGE}" stroke-width="1.600"`) + line("M16 30q16 5 32 0", BLUE, 2.4) + oval(32, 24, 18, 6, "#b5642a", `stroke="${EDGE}" stroke-width="2"`) + line("M25 23l5 2M36 22l5 2M31 26l3-3", R, 2.6))
};

// seen from above, one place: the bowl in the middle, the spoon left, the chopsticks right; "out" is towards the person
export const TOP = {
  chen: oval(0, 1.500, 15.500, 15.500, "rgba(40,18,10,.28)") + oval(0, 0, 15, 15, P) + oval(0, 0, 13, 13, "none", `stroke="${BLUE}" stroke-width="1.800"`) + oval(0, 0, 9.500, 9.500, "#ece6d3"),
  dua: line("M22 18 21-16M26 18 27-16", "rgba(40,18,10,.35)", 3.600, 'transform="translate(1 1.500)"') + line("M22 18 21-16M26 18 27-16", "#f0dfb8", 3) + line("M22 18v-7M26 18v-7", R, 3),
  muong: spoon("rgba(40,18,10,.3)", "rgba(40,18,10,.3)", 'transform="translate(1 1.500)"') + spoon(STEEL, EDGE)
};
function spoon(fill, edge, more = "") {
  return `<g ${more}>${line("M0 0V17", edge, 5)}${line("M0 0V17", fill, 3)}${oval(0, -8, 6.500, 9, fill, `stroke="${edge}" stroke-width="1.400"`)}</g>`;
}
export const EMPTY = shape("M-2.600 17V1Q-7.500-1-7.500-8 -7-18 0-18 7-18 7.500-8 7.500-1 2.600 1V17Q0 20-2.600 17z", "rgba(255,253,246,.13)", `stroke="${P}" stroke-width="1.500" stroke-dasharray="3.500 3"`);

const STOOLS = ["#c8443a", "#3f6f9a", "#e0a63a", "#5b7a3a"], DARK = ["#972d25", "#2d5273", "#b27d1f", "#40561f"];
export const stool = i => `<rect x="-22" y="-20" width="44" height="44" rx="11" fill="rgba(40,18,10,.2)"/><rect x="-22" y="-22" width="44" height="44" rx="11" fill="${STOOLS[i % 4]}"/><rect x="-16" y="-16" width="32" height="32" rx="7" fill="none" stroke="${DARK[i % 4]}" stroke-width="2"/>${oval(0, 0, 4.500, 4.500, DARK[i % 4])}`;
// the guest's nón lá lies on the stool
export const hat = oval(0, 2, 25, 25, "rgba(40,18,10,.25)") + oval(0, 0, 25, 25, STRAW) + [19.500, 13.500, 7.500].map(r => oval(0, 0, r, r, "none", 'stroke="#c9b06f" stroke-width="1.800"')).join("") + oval(0, 0, 2.600, 2.600, "#a98d4a");

const { x, y } = TABLE;
export const table = oval(x, y + 7, 131, 110, "rgba(40,18,10,.3)") + oval(x, y, 131, 110, "#7b4c26") + oval(x, y - 2, 126, 105, "#ad7544") + line(`M${x - 96} ${y - 58}q92-14 190 2M${x - 117} ${y - 22}q104-12 236 3M${x - 120} ${y + 18}q124 12 238-2M${x - 100} ${y + 56}q96 12 196 0`, "#9c6637", 2);
export const tray = oval(x, y + 2, 41, 41, "rgba(40,18,10,.3)") + oval(x, y, 40, 40, EDGE) + oval(x, y, 37, 37, STEEL) + oval(x, y, 32, 32, "none", 'stroke="#c3cdd1" stroke-width="2"');
export const middle = {
  "nuoc-mam": `<g transform="translate(${x + 19} ${y - 13})">${oval(0, 0, 11.500, 11.500, P)}${oval(0, 0, 8.500, 8.500, "#b5642a")}${line("M-4-2l3 2M2 1l3-2M-1 4l2-1", R, 2)}</g>`,
  canh: `<g transform="translate(${x - 8} ${y + 7})">${oval(0, 0, 22, 22, P)}${oval(0, 0, 20, 20, "none", `stroke="${BLUE}" stroke-width="1.800"`)}${oval(0, 0, 17, 17, "#d8a44c")}${oval(-6, -5, 5, 3.500, R)}${oval(6, 5, 5, 3.500, R)}${shape("M2-12q9 1 9 8-8 0-9-8zM-12 3q8-1 9 6-8 2-9-6z", G)}</g>`
};

// what the last meal left behind: [x, y, picture]
export const DIRT = [
  [112, 108, [[-9, -4, 20], [2, -8, -30], [10, 2, 60], [-3, 6, 80], [-13, 7, -15]].map(([u, v, turn]) => oval(u, v, 5.500, 2.800, RICE, `transform="rotate(${turn} ${u} ${v})"`)).join("")],
  [238, 100, shape("M-17 0q-2-13 11-12 13-8 19 4 9 8-3 13-8 9-15 2-11 3-12-7z", "#5a2a12") + oval(18, 12, 3.500, 3, "#5a2a12") + oval(-17, 11, 2.600, 2.600, "#5a2a12")],
  [180, 158, shape("M-18 8Q-14-14 16-13 14 12-18 8z", "#7d8f3a") + line("M-22 11Q-4 2 12-9", G, 2.600)],
  [120, 212, shape("M-18 1q0-12 14-10 8-7 15 2 10 9-3 13-12 7-19 3-7-3-7-8z", "#cfe3ec") + oval(-6, -1, 5, 2.600, P)],
  [240, 210, shape("M-14 3-6-9 5-7 13 1 6 9-6 9z", "#e8912d") + shape("M6-15 14-12 11-6z", "#e8912d") + oval(-17, 11, 2.800, 2.400, "#e8912d")]
];
export const CLOTH = `<svg viewBox="0 0 84 66" aria-hidden="true">${shape("M9 12q32-9 66 0 5 22 0 44-34 8-66 0-6-22 0-44z", "rgba(40,18,10,.25)", 'transform="translate(0 4)"')}${shape("M9 10q32-9 66 0 5 22 0 44-34 8-66 0-6-22 0-44z", "#f6b4a6")}${line("M24 7.500v49M59 7.500v49M7 21q34-6 70 0M7 43q34 7 70 0", P, 3)}</svg>`;
