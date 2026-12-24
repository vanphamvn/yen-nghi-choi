// The mother on the mat, the envelopes and the things to save for, in the paper-cut style of Góc chơi.
// Decoration only: the words say the same thing. The play money is plain round tokens, see .token in li-xi.css.
const SKIN = "#e3ae7c", SHADE = "#cf9764", K = "#171a1c", P = "#fffdf6", G = "#40561f", R = "#b8322b", B = "#6a2028", W = "#644629", Y = "#f0c14b";
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const oval = (x, y, a, b, fill) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"/>`;
const ring = (x, y, r, stroke, width) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${width}"/>`;
const card = inner => `<svg viewBox="0 0 64 52" aria-hidden="true">${inner}</svg>`;

// her arms are folded: the money is right there, and she leaves it alone
export const MOTHER = `<svg viewBox="0 0 320 190" preserveAspectRatio="xMinYMax meet">
  <g class="cut">${oval(82, 30, 17, 15, K)}${shape("M50 82q-3-46 32-46t32 46q0 20-8 28H58q-8-8-8-28z", K)}</g>
  <g class="cut">${shape("M14 190v-22q2-36 40-41h56q38 5 40 41v22z", "#3f6f5a")}${shape("M70 108h24v20q-12 12-24 0z", SHADE)}${line("M66 126 82 146 98 126M82 146v12", "#2c5242", 2.6)}</g>
  <g class="cut">${oval(82, 86, 25, 28, SKIN)}</g>${shape("M57 82q0-30 25-30t25 30q-6-18-20-22-20 2-30 22z", K)}
  ${oval(72, 87, 2.7, 2.9, K)}${oval(92, 87, 2.7, 2.9, K)}${oval(64, 95, 4, 2.6, "#d98d6b")}${oval(100, 95, 4, 2.6, "#d98d6b")}${line("M75 100q7 6 14 0", B, 2.6)}
  <g class="cut">${line("M30 176 98 164", "#356050", 22)}${oval(108, 163, 11, 9, SKIN)}</g><g class="cut">${line("M134 178 66 166", "#4a7d67", 22)}${oval(56, 165, 11, 9, SKIN)}</g></svg>`;

const bag = mark => `<svg viewBox="0 0 48 60" aria-hidden="true"><rect x="5" y="3" width="38" height="54" rx="2.500" fill="#c9242e"/>${shape("M5 6q19 18 38 0V3H5z", "#8c1219")}${oval(24, 34, 12, 12, Y)}${mark}</svg>`;
export const BAG_PICTURES = {
  xai: bag(line("M18 31h12l-1.500 9h-9zM21 31q0-5 3-5t3 5", B, 2)),
  "de-danh": bag(line("M24 41v-8M24 34q-7 0-7-6 7 0 7 6M24 36q7 0 7-6-7 0-7 6", G, 2.2)),
  qua: bag(line("M17.500 32h13v8h-13zM24 32v8M24 32q-6-1-4-4t4 4q2-7 4-4t-4 4", B, 2))
};

export const PICTURES = {
  banh: card(oval(32, 27, 22, 22, P) + ring(32, 27, 22, K, 2) + shape("M32 18l9 6.500-3.500 10.500h-11L23 24.500z", K) + line("M32 18V6M41 24.500 52 20M37.500 35 45 44M26.500 35 19 44M23 24.500 12 20", K, 2.2)),
  vot: card(`<g transform="rotate(-38 32 26)">${line("M32 32v20", W, 4)}${oval(32, 14, 12, 16, "#f3ecd8")}${line("M26 2v24M32-1v30M38 2v24M21 8h22M20 14h24M21 20h22", "#a89c80", 1)}<ellipse cx="32" cy="14" rx="12" ry="16" fill="none" stroke="${R}" stroke-width="3"/></g>` + shape("M44 34 58 30 55 45z", P) + line("M46 34.500 55 43M52 32 55.500 42", "#a89c80", 1.4) + oval(54.500, 44.500, 4, 4, R)),
  mau: card(`<rect x="5" y="14" width="54" height="32" rx="4" fill="${W}"/><rect x="9" y="18" width="46" height="24" rx="2" fill="${P}"/>` + [["#b8322b", 17, 24.500], ["#f0c14b", 27, 24.500], ["#40561f", 37, 24.500], ["#3f6f9a", 47, 24.500], ["#d9762b", 17, 35.500], ["#5b4a7a", 27, 35.500], ["#8fb3a0", 37, 35.500], [K, 47, 35.500]].map(([fill, x, y]) => oval(x, y, 4, 4, fill)).join("") + line("M12 9 44 5", "#d08a52", 3.4) + line("M44 5 54 3.700", K, 5)),
  xe: card(ring(15, 36, 12, K, 2.8) + ring(49, 36, 12, K, 2.8) + line("M15 36 25 18H43L31 36ZM25 18 31 36M43 18 49 36", R, 3.2) + line("M43 18 41 10H48", K, 3) + line("M20 14h9M24.500 14 25 18", K, 3.2) + oval(31, 36, 3, 3, K))
};
