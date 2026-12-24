// Mindwise: what stands behind each of the six windows. Nobody is in the picture; the things tell it.
import { INK, YELLOW, SHOUT, CHAIR, WOOD, box, dot, oval, shape, cord, stroke, put, sign, tranh, phone, bowl, steam } from "../ve.js";

const sill = box(-300, 100, 700, 200, WOOD);
const inside = (wall, inner) => `<svg viewBox="0 0 100 116" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><rect x="-300" y="-500" width="700" height="700" fill="${wall}"/>${sill}${inner}</svg>`;
const typing = [22, 38, 54].map(x => `<circle cx="${x}" cy="14" r="5.5" fill="${INK}"/>`).join("");
export const WINDOWS = [
  inside("#ffb46b", put(44, 72, bowl(SHOUT, "#ffe08a") + stroke("M-26 -2q8 -7 16 0t16 0 16 0", 4, WOOD) + cord("M18 -6L42 -44M8 -6L34 -48", WOOD, 3), .92) + steam(34, 52) + put(78, 80, phone(-12, -22, 26, 44, "", "#fff"), 1, 10) + dot(78, 74, 5, YELLOW)),
  inside("#5b4fc4", phone(24, 18, 54, 88, "", "#8fdcff") + put(18, 40, box(0, -4, 76, 36, "#fff", 16) + typing)),
  inside("#7be0a0", dot(28, 98, 5, "#fff") + dot(36, 86, 7, "#fff") + oval(54, 48, 46, 38, "#fff") + put(54, 54, bowl("#4fa3ff", "#ff6a3d") + dot(-14, -5, 7, SHOUT) + dot(10, -6, 7, SHOUT) + stroke("M-4 -2q6 -6 12 0", 4, YELLOW), .68) + steam(52, 42, "#b9a9c9")),
  inside("#ff9ac0", put(52, 58, phone(-30, -46, 60, 94, "", "#fff"), 1, -8) + put(52, 56, [["#ffd21a", -13, -20], ["#7be0a0", 13, -20], ["#ff5b6e", -13, 6], ["#4fa3ff", 13, 6]].map(([fill, x, y]) => box(x - 11, y - 11, 22, 22, fill) + dot(x, y, 4, "#fff")).join(""), 1, -8)),
  inside("#8fdcff", put(48, 70, shape("M-28 -22H28L22 30H-22Z", "#fff") + cord("M28 -14Q50 -16 46 4T24 18", "#fff", 6) + stroke("M-8 -22L0 -8 -8 2 2 16", 4) + put(-3, 0, box(-17, -6, 34, 13, "#ffb46b", 6) + stroke("M-3 -2v5M3 -2v5", 2.5), 1, -18)) + steam(48, 40)),
  inside("#2c2466", shape("M-300 -500H60Q64 40 40 116H-300Z", SHOUT) + stroke("M8 -10Q14 50 4 112M30 -10Q36 50 20 112", 4) + put(70, 74, `<path d="M-22 10V-4A22 22 0 0 1 22 -4V10" fill="none" stroke="${INK}" stroke-width="13"/><path d="M-22 10V-4A22 22 0 0 1 22 -4V10" fill="none" stroke="${YELLOW}" stroke-width="6"/>` + box(-31, 2, 17, 26, YELLOW, 7) + box(14, 2, 17, 26, YELLOW, 7), .8))
];

const slats = (x, y, w, h) => box(x, y, w, h, CHAIR) + stroke(Array.from({ length: Math.floor(h / 13) - 1 }, (_, at) => `M${x + 6} ${y + 14 + at * 13}h${w - 12}`).join(""), 4);
/** The cover: one shutter still closed, and light behind it. */
export const hero = tranh(320, 200, box(74, 16, 172, 150, "#2c2466") + put(200, 116, bowl(SHOUT, "#ffe08a"), 1) + steam(196, 92) + slats(74, 16, 86, 150) + shape("M246 16L296 2V178L246 166Z", CHAIR) + stroke([34, 54, 74, 94, 114, 134, 152].map((y, at) => `M254 ${y}L288 ${y - 7 + at * 2.4}`).join(""), 4) + box(60, 164, 200, 16, WOOD) + sign("?", 117, 112, 74, YELLOW).replace("<text", `<text stroke="${INK}" stroke-width="9" paint-order="stroke" stroke-linejoin="round"`));
/** The end: the shutters are open, and somebody put a glass on the sill for whoever asks. */
export const opened = tranh(320, 184, put(0, 12, box(96, 14, 128, 122, "#ffe08a") + shape("M96 14L52 0V150L96 136ZM224 14L268 0V150L224 136Z", CHAIR) + stroke([34, 54, 74, 94, 114].map((y, at) => `M60 ${y - 6 + at * 3}L88 ${y}M232 ${y}L260 ${y - 6 + at * 3}`).join(""), 4) + put(132, 104, bowl(), .7) + steam(132, 90, INK) + put(190, 108, shape("M-15 -26H15L11 26H-11Z", "#7be0a0") + dot(-13, -25, 7, YELLOW)) + box(80, 134, 160, 16, WOOD) ));
