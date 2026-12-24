// The market seller and her goods, in the paper-cut style of Góc chơi. Decoration only: the words say the same thing.
const SKIN = "#e3ae7c", K = "#171a1c", P = "#fffdf6", G = "#40561f", L = "#7d8f3a", R = "#b8322b", O = "#d9762b", W = "#644629", B = "#6a2028";
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const oval = (x, y, a, b, fill, turn = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"${turn ? ` transform="rotate(${turn} ${x} ${y})"` : ""}/>`;
const card = inner => `<svg viewBox="0 0 64 52" aria-hidden="true">${inner}</svg>`;

// nón lá, a dark blouse and a checked scarf (khăn rằn), as at any market here
const scarf = `<pattern id="ran" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="${P}"/><path d="M0 0h4v4H0zM4 4h4v4H4z" fill="${K}"/><path d="M4 0h4v4H4zM0 4h4v4H0z" fill="${K}" opacity=".35"/></pattern>`;
export const SELLER = `<svg viewBox="0 0 320 190" preserveAspectRatio="xMinYMax meet"><defs>${scarf}</defs>
  <g class="cut">${shape("M24 190v-28q0-32 38-34h40q38 2 38 34v28z", "#5b4a7a")}${line("M82 140v50", "#46395f", 2)}${shape("M72 112h20v20q-10 9-20 0z", "#cf9764")}</g>
  <g class="cut">${shape("M52 90q0-30 30-30t30 30v14q0 14-8 16H60q-8-2-8-16z", K)}${oval(82, 94, 23, 25, SKIN)}</g>
  <g class="cut">${shape("M60 126q22 16 44 0l9 9q-31 20-62 0z", "url(#ran)")}${shape("M60 134l16 6-5 34-17-3z", "url(#ran)")}</g>
  <g class="cut">${shape("M82 28 134 78q-52 17-104 0z", "#ead9a6")}${line("M66 44q16 5 32 0M51 58q31 9 62 0M39 70q43 12 86 0", "#c9b06f", 2)}</g>
  ${oval(73, 95, 2.7, 2.9, K)}${oval(91, 95, 2.7, 2.9, K)}${oval(66, 102, 4, 2.6, "#d98d6b")}${oval(98, 102, 4, 2.6, "#d98d6b")}${line("M74 105q8 8 16 0", B, 2.6)}</svg>`;

const leaf = (x, y, turn, fill = G) => `<path transform="translate(${x} ${y}) rotate(${turn})" d="M0 0Q-7-8 0-19 7-8 0 0z" fill="${fill}"/>`;
const carrot = (x, turn) => `<g transform="translate(${x} 18) rotate(${turn}) scale(.88)">${leaf(0, 3, -22, L)}${leaf(0, 3, 22, L)}${leaf(0, 2, 0)}${shape("M-6 0h12L1 35h-2z", O)}${line("M-3 9h4M0 17h3", "#a8551a", 1.6)}</g>`;
const tomato = (x, y, r) => oval(x, y, r, r * .9, R) + `<path transform="translate(${x} ${y - r * .8})" d="M0-3 2 0 8 0 3 3 4 8 0 5-4 8-3 3-8 0-2 0z" fill="${G}"/>`;
const egg = (x, y, fill) => oval(x, y, 9.5, 12, fill);
export const PICTURES = {
  trung: card(egg(20, 24, "#e9c39a") + egg(44, 24, "#e9c39a") + egg(32, 21, "#f3dcc0") + shape("M5 30h54l-6 19H11z", "#b98a55") + line("M9 37h46M12 43h40", "#8f6637", 2)),
  "ca-chua": card(tomato(21, 33, 14) + tomato(45, 34, 13) + tomato(33, 20, 12)),
  rau: card(line("M26 48 20 24M31 48 30 18M36 48 42 22", L, 3.6) + leaf(20, 26, -34) + leaf(20, 25, 14, L) + leaf(30, 20, -10) + leaf(31, 24, 26, L) + leaf(42, 25, 34) + leaf(42, 24, -14, L) + line("M22 38h18", R, 4)),
  hanh: card(line("M27 40 18 6M31 40 29 3M34 40 40 4M37 40 49 9", G, 4) + line("M27 42 25 33M37 42 40 31", "#a9b86a", 5) + [25, 32, 39].map(x => oval(x, 43, 4.6, 5.6, "#c9bd9c") + oval(x, 42.6, 3.4, 4.5, P)).join("") + line("M25 48v3M32 48v3M39 48v3", "#a99b73", 1.6) + line("M23 31h20", R, 3.6)),
  ca: card(shape("M44 27 61 13q-3 14 0 28z", "#4f7f96") + shape("M22 14q10-9 18 1z", "#4f7f96") + oval(28, 27, 24, 14, "#7fb0c4") + shape("M6 32q20 12 42 0-14 16-34 6z", "#d7e6ea") + line("M18 17q6 10 0 20", "#4f7f96", 2.4) + line("M28 22q4 5 0 10M36 22q4 5 0 10", "#5f93a9", 2) + oval(12, 24, 2.6, 2.6, K)),
  "ca-rot": card(carrot(18, 12) + carrot(32, 0) + carrot(46, -12)),
  chuoi: card(shape("M30 6h9l-1 9h-7z", W) + shape("M32 12Q10 18 8 44q18 0 28-28z", "#eab93a") + shape("M33 12Q22 26 26 49q14-8 12-35z", "#f0c14b") + shape("M35 12q18 8 21 30-17-2-23-28z", "#eab93a") + oval(9, 43, 2, 2.6, W) + oval(26, 48, 2, 2.4, W) + oval(55, 41, 2, 2.6, W)),
  xoai: card(shape("M12 36Q4 14 26 11q22-2 22 18-2 20-21 19-11-1-15-12z", "#efad32") + shape("M12 36Q4 14 26 11q-9 12-2 36-8-2-12-11z", "#dc8b2c") + shape("M36 40q-6-16 9-22 16-4 15 13-1 15-13 16-8 0-11-7z", "#a3ad3c") + line("M26 11 28 4", W, 3) + leaf(28, 8, 82)),
  "dua-hau": card(oval(24, 25, 22, 18, G) + line("M12 11q-7 14 0 28M24 7q-5 18 0 36M36 11q7 14 0 28", L, 4) + shape("M22 48 42 18 62 48z", P) + shape("M26 46 42 22 58 46z", R) + shape("M22 48h40l-2 4H24z", G) + [[38, 38], [46, 38], [42, 32]].map(([x, y]) => oval(x, y, 1.5, 2.2, K)).join("")),
  mut: card(oval(32, 34, 28, 14, B) + oval(32, 31, 28, 14, R) + oval(32, 31, 23, 10.500, P) + line("M32 21v20M12 28 52 35M52 27 12 35", R, 2) + [[23, 27, "#efad32"], [41, 27, "#a3ad3c"], [19, 33, "#e7a6a0"], [45, 33, O], [28, 36, "#8fb3a0"], [37, 36, "#efad32"]].map(([x, y, fill]) => oval(x, y, 4, 2.6, fill)).join("") + oval(32, 31, 3, 2.2, R)),
  "li-xi": card([[-14, "#a3202b"], [10, "#c9242e"]].map(([turn, fill]) => `<g transform="rotate(${turn} 32 44)"><rect x="19" y="5" width="26" height="42" rx="2" fill="${fill}"/>${shape("M19 7q13 13 26 0V5H19z", B)}${oval(32, 29, 7.500, 7.500, "#f0c14b")}${line("M28.5 29h7M32 25.500v7", fill, 2)}</g>`).join(""))
};
