// A parent with both hands around a cup of tea, and the things for the bag, in the paper-cut style of Góc chơi.
// Decoration only: the words say the same thing.
const SKIN = "#dca577", K = "#171a1c", P = "#fffdf6", G = "#40561f", L = "#7d8f3a", R = "#b8322b", O = "#d9762b", W = "#644629", B = "#6a2028", Y = "#eab93a", U = "#3f6f9a", S = "#c9bd9c";
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const oval = (x, y, a, b, fill, turn = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"${turn ? ` transform="rotate(${turn} ${x} ${y})"` : ""}/>`;
const box = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const turned = (degrees, inner) => `<g transform="rotate(${degrees} 32 26)">${inner}</g>`;
const card = inner => `<svg viewBox="0 0 64 52" aria-hidden="true">${inner}</svg>`;

// evening: the moon in the window. Lips together, hands busy, eyes on the bag.
export const PARENT = `<svg viewBox="0 0 320 190" preserveAspectRatio="xMinYMax meet">
  <g class="cut">${box(8, 22, 62, 84, P, 2)}${box(14, 28, 50, 72, "#22304a")}${oval(32, 48, 10, 10, "#f4e3a8")}${oval(37, 45, 9, 9, "#22304a")}${line("M39 28v72M14 66h50", P, 4)}</g>
  <g class="cut">${shape("M34 190v-24q0-32 36-36h48q36 4 36 36v24z", L)}${shape("M82 112h24v20q-12 12-24 0z", "#c58c5d")}${line("M79 129q15 16 30 0", G, 4)}</g>
  <g class="cut">${shape("M64 92q-4-38 30-38t30 38l-4 8H68z", K)}${oval(94, 96, 25, 27, SKIN)}${shape("M68 88q2-20 20-22 26-2 32 22-14-4-20-12-12 12-32 12z", K)}${oval(68, 98, 4, 6, SKIN)}${oval(120, 98, 4, 6, SKIN)}</g>
  <g class="cut">${line("M50 178 78 162M138 178 110 162", SKIN, 15)}</g>
  <g class="cut">${box(80, 144, 28, 32, P, 4)}${box(80, 151, 28, 6, B)}</g>
  ${oval(79, 162, 6, 9, SKIN)}${oval(109, 162, 6, 9, SKIN)}${line("M88 138q-5-6 0-11M99 138q-5-6 0-11", P, 2.5)}
  ${oval(87, 98, 2.7, 2.9, K)}${oval(107, 98, 2.7, 2.9, K)}${line("M80 89q5-4 10-1M103 87q6-3 11 2", K, 2.4)}${oval(79, 106, 4, 2.6, "#cf8360")}${oval(113, 106, 4, 2.6, "#cf8360")}${line("M91 111h12", B, 3)}</svg>`;

export const PICTURES = {
  sach: card(box(10, 30, 44, 11, U, 2) + box(14, 32, 40, 6, P) + box(6, 40, 48, 10, B, 2) + box(10, 42, 44, 5, P) + turned(-8, box(16, 5, 32, 23, L, 2) + box(22, 10, 20, 8, P, 1) + line("M25 14h13", G, 2))),
  viet: card(turned(18, box(34, 0, 6, 20, Y) + shape("M34 0h6l-3-7z", "#f3dcc0")) + turned(-6, box(22, 0, 6, 20, U) + shape("M22 0h6l-3-6z", P)) + box(5, 18, 54, 28, O, 10) + line("M12 25h40", W, 2.500) + oval(50, 25, 3, 3, Y) + oval(32, 36, 6, 5, "#f0b27c")),
  thuoc: card(turned(-24, box(2, 18, 60, 16, Y, 2) + line("M8 19v7M14 19v4M20 19v7M26 19v4M32 19v7M38 19v4M44 19v7M50 19v4M56 19v7", W, 1.8))),
  mau: card([[12, R], [21, Y], [30, L], [39, U], [48, "#7a5a94"]].map(([x, fill], i) => box(x, 10 + i % 2 * 3, 7, 24, fill) + shape(`M${x} ${10 + i % 2 * 3}h7l-3.500-8z`, fill)).join("") + box(8, 24, 50, 25, "#efad32", 2) + box(14, 31, 38, 11, P, 1) + line("M19 37q5-6 9 0t9 0 9 0", R, 2.4)),
  giay: card(shape("M7 14q8 5 16-1l5-4q8 13 20 17 13 2 13 13H6q-3-12 1-25z", R) + shape("M42 25q17 2 19 14H46q1-8-4-14z", "#f0dcc0") + box(4, 38, 58, 8, "#e6dcc4", 4) + line("M6 45h54", W, 2) + line("M27 18l7-4M32 23l7-4M37 27l6-4", P, 2.6) + line("M10 30q9 3 16-4", "#f4d98a", 3)),
  sao: card(turned(-36, box(12, 21, 48, 10, "#f0e4c4", 4) + shape("M14 21 1 24v4l13 3z", W) + box(48, 20, 5, 12, W, 1) + [21, 27, 33, 39, 44].map(x => oval(x, 26, 1.8, 1.8, W)).join(""))),
  keo: card(line("M12 36 32 8M24 36 6 9", "#8b979c", 5) + oval(9, 41, 6, 6, R) + oval(9, 41, 2.6, 2.6, P) + oval(27, 41, 6, 6, R) + oval(27, 41, 2.6, 2.6, P) + box(42, 20, 16, 29, "#efe2bd", 2) + box(42, 28, 16, 13, L) + box(45, 11, 10, 10, S, 2) + box(43, 4, 14, 10, G, 2)),
  banh: card(oval(32, 27, 23, 23, K) + oval(32, 27, 21.500, 21.500, P) + shape("M32 18l8 6-3 10H27l-3-10z", K) + line("M32 18V6M40 24l12-5M37 34l8 10M27 34l-8 10M24 24l-12-5", K, 2.4) + shape("M25 6q7-2 14 0l-7 5zM53 20l1 12-6-6zM11 20l-1 12 6-6zM40 47l8-5-1-6zM24 47l-8-5 1-6z", K)),
  nuoc: card(box(23, 14, 18, 36, "#7fb0c4", 5) + box(23, 24, 18, 13, P) + line("M28 31q4-4 8 0", U, 2.4) + box(26, 4, 12, 9, U, 2) + line("M27 42v3", P, 2.4)),
  "ao-mua": card(shape("M32 3q11 0 12 13l13 27-9 3v4H16v-4l-9-3 13-27Q21 3 32 3z", Y) + shape("M32 8q7 0 7 8 0 7-7 7t-7-7q0-8 7-8z", "#b98a22") + line("M32 24v25", "#b98a22", 2.4) + oval(36, 32, 1.6, 1.6, W) + oval(36, 40, 1.6, 1.6, W)),
  khan: card(shape("M4 10q28 20 56 0l-6 12q-22 12-44 0z", "#c9242e") + shape("M28 24 18 49l10-5 4-18zM36 24l10 25-10-5-4-18z", "#a3202b") + oval(32, 25, 6, 5, "#c9242e")),
  bang: card(box(5, 6, 54, 38, W, 3) + box(9, 10, 46, 30, "#26443a", 1) + line("M17 31V19h7q6 6 0 6h-7M34 31l5-12 5 12M36 27h6", P, 2.4) + turned(-4, box(36, 44, 20, 5, P, 2))),
  ao: card(shape("M20 5 5 15l6 11 7-4v27h28V22l7 4 6-11L44 5q-12 9-24 0z", "#a9c4dc") + shape("M20 5q12 9 24 0l4 3q-16 13-32 0z", U) + line("M23 28h18M23 34h18", P, 2.6)),
  compa: card(line("M31 12 18 47M33 12l13 31", "#8b979c", 4) + shape("M18 47l1-6 3 1z", K) + line("M43 36l5 12", Y, 5) + oval(32, 10, 5, 5, U) + line("M32 5V2", U, 4) + line("M12 47q20 7 42 0", S, 2)),
  "may-tinh": card(box(16, 2, 32, 48, K, 4) + box(20, 7, 24, 10, "#b9cbb0", 1) + [23, 31, 39].map(y => [21, 28.500, 36].map(x => box(x, y, 7, 5, x === 36 && y === 39 ? O : P, 1)).join("")).join("")),
  dan: card(turned(-5, box(12, 4, 36, 44, P, 2) + box(12, 4, 7, 44, B, 2) + line("M24 14h18M24 21h18M24 28h12", U, 2)) + turned(28, box(44, 12, 6, 26, Y) + shape("M44 38h6l-3 8z", "#f3dcc0")))
};
