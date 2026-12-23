// The bedroom floor and the things on it, as paper cut-outs. Decoration only: every button also has a name.
import { FACES } from "/choi/tin-hay-xao/art.js";
const B = "#6a2028", R = "#a3202b", O = "#b3682d", G = "#40561f", L = "#7d8f3a", K = "#171a1c", W = "#644629", C = "#efe3c8", P = "#fffdf6", Y = "#f0c14b", U = "#8fb3d4", D = "#3f6f9a", S = "#47525a", F = "#d0813a";
const box = (x, y, w, h, fill, r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const oval = (x, y, a, b, fill) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"/>`;
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const turn = (deg, x, y, inner) => `<g transform="rotate(${deg} ${x} ${y})">${inner}</g>`;
const svg = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><g class="cut">${inner}</g></svg>`;
const pencil = (x, y, deg, fill) => turn(deg, x, y, box(x - 22, y - 4, 36, 8, fill, 2) + shape(`M${x + 14} ${y - 4}L${x + 24} ${y}L${x + 14} ${y + 4}Z`, C) + dot(x + 22, y, 1.800, K));
const head = (x, y, size) => `<g transform="translate(${x} ${y}) scale(${size})">${FACES.cat}</g>`;

export const cat = (pats = 0) => svg(104, 72,
  line(pats === 1 ? "M92 54Q106 40 94 26" : "M92 54Q106 58 98 66 84 72 70 66", F, 9) + oval(62, 50, 38, 20, F) + (pats === 2 ? oval(66, 52, 24, 12, C) + oval(50, 34, 5, 8, F) + oval(82, 34, 5, 8, F) : line("M56 33V41M68 32V41M80 36V43", "#9a5522", 4)) + head(26, 36, .72));

export const bag = ({ cat: where, done }) => svg(120, 116,
  line("M42 20Q42 4 60 4T78 20", B, 7) + (where === "cap" ? head(60, 22, 1.080) : "") +
  box(14, done ? 18 : 34, 92, done ? 92 : 76, R, 18) + (done ? line("M22 44H98", Y, 4) + box(90, 42, 7, 14, Y, 2) : shape("M14 48Q14 34 32 34H88Q106 34 106 48L98 52H22Z", K) + line("M18 50 24 40H96L102 50", Y, 3)) +
  box(28, 66, 64, 36, B, 8) + line("M36 76H84", Y, 3) + dot(60, 90, 5, C) + box(6, 60, 10, 38, B, 5) + box(104, 60, 10, 38, B, 5));

const book = svg(84, 66, turn(-7, 42, 33, box(8, 8, 68, 50, D, 3) + box(8, 8, 9, 50, "#2c5273", 2) + box(26, 18, 42, 14, P, 2) + line("M32 25H40M36 21V29M46 25H54M59 22L64 28M64 22L59 28", K, 2) + dot(47, 45, 7, Y)));
const pad = svg(90, 66, turn(4, 45, 33, box(8, 7, 74, 52, P, 3) + box(8, 7, 74, 12, L, 3) + line("M18 29H72M18 38H72M18 47H54", U, 2) + box(26, 10, 38, 6, P, 1)));
const bottle = full => svg(56, 80, box(18, 4, 20, 12, G, 3) + shape("M16 18H40Q48 24 48 34V68Q48 76 40 76H16Q8 76 8 68V34Q8 24 16 18Z", "#dce9ee") + (full ? shape("M8 38Q18 32 28 38T48 38V68Q48 76 40 76H16Q8 76 8 68Z", U) : line("M17 36V60", P, 4)) + box(16, 48, 24, 12, P, 2));
const coat = folds => folds === 0
  ? svg(90, 84, shape("M34 8Q45 0 56 8L82 26 74 44 66 40V80H24V40L16 44 8 26Z", Y) + shape("M34 8Q45 24 56 8 45 0 34 8Z", "#c99a2c") + line("M45 22V78", "#c99a2c", 2) + dot(50, 38, 2.500, W) + dot(50, 54, 2.500, W))
  : folds === 1 ? svg(90, 84, box(18, 16, 54, 58, Y, 6) + shape("M18 22L72 42V56L18 38Z", "#c99a2c") + dot(60, 66, 2.500, W))
  : svg(90, 84, shape("M66 34 84 24 78 46Z", "#c99a2c") + box(14, 34, 60, 34, Y, 6) + line("M14 46H74M14 56H74", "#c99a2c", 2));
const pillow = svg(100, 66, shape("M10 12Q50 2 90 12 98 33 90 54 50 64 10 54 2 33 10 12Z", P) + shape("M18 18Q50 10 82 18 88 33 82 48 50 56 18 48 12 33 18 18Z", "#eac3b4") + [30, 50, 70].map(x => dot(x, 27, 3, R) + dot(x - 8, 40, 3, R)).join(""));
const hat = svg(88, 62, shape("M44 6 84 50Q44 62 4 50Z", "#e2c39d") + line("M44 8 24 52M44 8 44 55M44 8 64 52M30 24Q44 30 58 24M18 38Q44 48 70 38", "#b98b55", 2) + line("M22 52Q44 66 66 52", R, 3));
const shoes = svg(92, 62, [[-12, 24, 34], [10, 66, 30]].map(([deg, x, y]) => turn(deg, x, y, box(x - 16, y - 26, 32, 52, D, 15) + line(`M${x - 11} ${y + 4} ${x} ${y - 14} ${x + 11} ${y + 4}`, Y, 5))).join(""));
const paints = spill => svg(92, 66, box(14, 22, 60, 38, B, 4) + (spill ? turn(-24, 14, 20, box(12, 10, 60, 11, R, 3)) + box(20, 28, 48, 26, C, 2) + [[62, 20, 24, G], [74, 42, 70, D], [30, 58, -8, O]].slice(spill - 1).map(at => pencil(...at)).join("") + [G, D].slice(0, spill - 1).map((fill, at) => pencil(42, 35 + at * 11, 0, fill)).join("") : box(14, 14, 60, 14, R, 4) + [dot(30, 44, 6, Y), dot(44, 44, 6, U), dot(58, 44, 6, L)].join("")));
export const pen = svg(84, 40, turn(-14, 42, 20, box(10, 14, 52, 12, D, 4) + shape("M62 14 76 20 62 26Z", C) + dot(74, 20, 2, K) + box(10, 14, 12, 12, K, 4) + line("M22 11H42", S, 3)));

export const draw = { sach: () => book, tap: () => pad, binh: s => bottle(s.full), ao: s => coat(s.folds), mau: s => paints(s.spill), goi: () => pillow, non: () => hat, dep: () => shoes, meo: s => cat(s.pats), cap: bag };
export const floor = `<svg viewBox="0 0 320 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${box(0, 0, 320, 270, "#d9b183", 0)}${line("M0 45H320M0 90H320M0 135H320M0 180H320M0 225H320M70 0V45M210 45V90M120 90V135M260 135V180M50 180V225M190 225V270", "#c4976a", 2)}${oval(160, 140, 146, 116, "#9fb0a0")}${oval(160, 140, 134, 105, "#b9c6b0")}${oval(160, 140, 112, 86, "#a9b99f")}</svg>`;
export const cover = `<svg viewBox="0 0 280 150" aria-hidden="true">${box(-400, 0, 1080, 150, "#b9c6b0", 0)}${box(-400, 118, 1080, 32, "#d9b183", 0)}<g transform="translate(76 14) scale(1.080)">${bag({ cat: "cap" })
  .replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g><g transform="translate(6 80) scale(.8)">${pad.replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g><g transform="translate(204 72) scale(.8)">${bottle(false).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g></svg>`;
