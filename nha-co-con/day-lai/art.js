// The pupil (a father who raises his hand), the lessons and the words, in the paper-cut style of Góc chơi.
// Decoration only: the words say the same thing.
const SKIN = "#e3ae7c", SHADE = "#cf9764", K = "#171a1c", P = "#fffdf6", G = "#40561f", R = "#b8322b", B = "#6a2028", S = "#b9c4c8", D = "#8a9aa1";
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const oval = (x, y, a, b, fill) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"/>`;
const card = inner => `<svg viewBox="0 0 64 52" aria-hidden="true">${inner}</svg>`;

export const PUPIL = `<svg viewBox="0 0 320 190" preserveAspectRatio="xMinYMax meet">
  <g class="cut">${line("M36 176 26 122 30 74", "#a9572b", 21)}${line("M30 74 31 56", SKIN, 15)}${oval(31, 46, 10, 11, SKIN)}${line("M27 40 25 24M33 39 34 22", SKIN, 6)}</g>
  <g class="cut">${shape("M22 190v-20q2-34 36-38h56q36 4 38 38v20z", "#c26a35")}${shape("M75 112h22v22q-11 11-22 0z", SHADE)}${line("M70 132 86 148 102 132M86 148v16", "#8f4520", 2.6)}</g>
  <g class="cut">${oval(60, 92, 5, 7, SHADE)}${oval(112, 92, 5, 7, SHADE)}${oval(86, 90, 25, 29, SKIN)}</g>
  <g class="cut">${shape("M60 84q-5-32 27-33 31 0 25 33-4-12-12-17-20 6-34 1-5 6-6 16z", K)}</g>
  ${line("M71 82q5-4 9-1M92 81q5-3 9 1", K, 2.4)}${oval(76, 91, 2.7, 2.9, K)}${oval(96, 91, 2.7, 2.9, K)}${oval(68, 100, 4, 2.6, "#d98d6b")}${oval(104, 100, 4, 2.6, "#d98d6b")}${line("M78 103q5-4 8-1 3-3 8 1", K, 3)}${line("M81 109q5 3 10 0", B, 2.4)}
  <g class="cut">${line("M140 178 98 176", "#a9572b", 21)}${oval(88, 176, 11, 9, SKIN)}</g></svg>`;

const digits = (words, size) => `<text x="32" y="35" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="900" font-size="${size}" fill="${P}">${words}</text>`;
const bowl = (y, inner = "") => inner + shape(`M8 ${y}h48q-2 22-17 24H25Q10 ${y + 22} 8 ${y}z`, S) + line(`M8 ${y}h48`, D, 3);
export const PICTURES = {
  cong: card(`<rect x="2" y="5" width="60" height="42" rx="3" fill="#644629"/><rect x="6" y="9" width="52" height="34" fill="#2c5242"/>` + digits("8+5", 23)),
  "ngan-nap": card(`<rect x="6" y="4" width="4" height="46" fill="#644629"/><rect x="54" y="4" width="4" height="46" fill="#644629"/>` + [[22, R], [44, "#3f6f9a"]].map(([y, fill]) => `<rect x="6" y="${y}" width="52" height="4" fill="#8a6038"/>` + [18, 25.500, 39, 46.500].map((x, i) => `<rect x="${x - 3}" y="${y - 14}" width="6" height="14" rx="3" fill="${i < 2 ? fill : G}"/>` + line(`M${x - 2} ${y - 8}h4`, P, 1.6)).join("")).join("")),
  "to-noi": card(bowl(11) + shape("M0 27q8-5 16 0t16 0 16 0 16 0v25H0z", "#8fbfd2") + `<g opacity=".35">${shape("M10 27h44q-5 8-15 8H25q-10 0-15-8z", S)}</g>` + `<g transform="rotate(12 32 45)">${oval(18, 45, 7, 4, D)}${line("M24 45h24", D, 2.6)}</g>`),
  to: card(bowl(18)),
  muong: card(`<g transform="rotate(-32 32 26)">${line("M24 26h32", D, 4.6)}${oval(16, 26, 12, 8, S)}${oval(15, 25.500, 8, 4.800, "#dfe6e8")}</g>`),
  com: card(shape("M11 22q2-17 21-17t21 17z", P) + line("M20 15l3 2M30 10l3 1M40 15l-3 2M27 18h3M37 20h3", "#d8ceb4", 1.800) + shape("M8 22h48q-2 20-17 22v4H25v-4Q10 42 8 22z", "#3f6f9a") + line("M14 30q18 7 36 0", P, 2)),
  nuoc: card(shape("M17 4h30l-4 45H21z", "#dbe6ea") + shape("M18.500 16h27l-3 31H21.500z", "#8fc0d8") + `<path d="M17 4h30l-4 45H21z" fill="none" stroke="${D}" stroke-width="2" stroke-linejoin="round"/>`)
};
