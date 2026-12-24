// The hungry one at the table and the dishes, in the paper-cut style of Góc chơi. Decoration only: the words say the same thing.
const SKIN = "#e3ae7c", SHADE = "#cf9764", K = "#171a1c", P = "#fffdf6", G = "#40561f", L = "#7d8f3a", R = "#b8322b", Y = "#f0c14b", W = "#644629", C = "#7a3b1c", E = "#b9ad90", BLUE = "#3f6f9a", CLAY = "#d3dddb";
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const oval = (x, y, a, b, fill, turn = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"${turn ? ` transform="rotate(${turn} ${x} ${y})"` : ""}/>`;
const card = inner => `<svg viewBox="0 0 64 52" aria-hidden="true">${inner}</svg>`;

// one hand over the mouth: whatever there is to say about the food stays in there
export const HUNGRY = `<svg viewBox="0 0 320 190" preserveAspectRatio="xMinYMax meet">
  <g class="cut">${shape("M10 190v-20q2-36 42-41h60q40 5 42 41v20z", BLUE)}${shape("M70 106h24v22q-12 12-24 0z", SHADE)}${shape("M58 126 82 150 66 160 50 130zM106 126 82 150 98 160 114 130z", "#cfe0ea")}</g>
  <g class="cut">${oval(55, 86, 6, 9, SHADE)}${oval(109, 86, 6, 9, SHADE)}${oval(82, 84, 27, 31, SKIN)}</g>
  <g class="cut">${shape("M54 80q-6-40 28-40 36 0 28 40-3-14-9-19-18 6-39-2-6 7-8 21z", K)}</g>
  ${line("M64 73q7-5 13-2M88 71q7-3 13 2", K, 2.8)}${oval(71, 83, 2.9, 3.1, K)}${oval(94, 83, 2.9, 3.1, K)}
  <g class="cut">${line("M138 182 104 122", "#356084", 23)}${line("M108 129 102 116", SKIN, 15)}${shape("M66 96q18-7 36-2 9 4 9 13 0 11-13 12-20 2-32-7-7-9 0-16z", SKIN)}${line("M68 103h22M69 109h21", SHADE, 1.8)}</g>
  <g class="cut">${line("M26 186 74 178", "#356084", 22)}${oval(82, 177, 11, 9, SKIN)}</g></svg>`;

const plate = inner => oval(32, 36, 29, 12, E) + oval(32, 34, 29, 12, P) + oval(32, 33.500, 22, 8, "#e9e2cd") + inner;
const bowl = (soup, inner) => shape("M6 24h52q-2 24-18 25H24Q8 48 6 24z", CLAY) + line("M11 34q21 9 42 0", BLUE, 2.4) + oval(32, 24, 26, 9, "#f4f6f2") + oval(32, 24.500, 22.500, 6.800, soup) + inner;
const bit = (x, y, w, h, fill, turn = 0) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="2.200" fill="${fill}" transform="rotate(${turn} ${x} ${y})"/>`;
const dots = (list, fill, r = 1.500) => list.map(([x, y]) => oval(x, y, r, r, fill)).join("");
export const PICTURES = {
  com: card(shape("M12 24Q14 5 32 5t20 19z", "#f1ead4") + line("M22 14l3-1M31 10l3 1M38 16l3-1M27 19l3 1M44 20l2-1", "#d8ceb4", 1.800) + shape("M6 24h52q-2 24-18 25H24Q8 48 6 24z", CLAY) + line("M6.500 25h51", "#a9b8b8", 1.500) + line("M11 34q21 9 42 0", BLUE, 2.4)),
  "trung-chien": card(plate(shape("M9 31Q10 18 30 17q24-1 25 12 0 11-24 12Q9 41 9 31z", "#d99a2c") + shape("M9 29Q11 16 30 15q24 0 25 12 0 10-24 11Q9 38 9 29z", Y) + line("M20 23q5-3 9 0M36 30q6 2 11-2", "#d08a2a", 2.4) + [[17, 30], [27, 28], [33, 20], [42, 22], [47, 27], [24, 34]].map(([x, y], i) => bit(x, y, 4.500, 2.400, G, i * 50)).join(""))),
  "dau-hu-sot-ca": card(plate(shape("M9 34q3-10 24-10t23 9q-2 9-24 9T9 34z", R) + bit(20, 28, 14, 11, "#d99a4a", -10) + bit(20, 26, 12, 8, "#efc98d", -10) + bit(42, 28, 14, 11, "#d99a4a", 9) + bit(42, 26, 12, 8, "#efc98d", 9) + bit(31, 20, 14, 11, "#d99a4a", 3) + bit(31, 18, 12, 8, "#f3d6a3", 3) + shape("M25 34q7-5 14 0-6 6-14 0z", "#d9503f") + dots([[15, 35], [47, 35], [32, 27]], G, 1.700))),
  "thit-kho": card(line("M4 25h7M53 25h7", W, 5) + shape("M8 22h48q1 26-14 27H22Q7 48 8 22z", "#8a4a2a") + line("M12 38q20 8 40 0", "#6f351c", 2) + oval(32, 22, 24, 9, "#5d2c17") + oval(32, 23, 20, 6.500, "#a4572a") + bit(22, 21, 13, 8, C, -8) + bit(22, 18.500, 13, 3, "#e8bd8c", -8) + bit(41, 21, 13, 8, C, 10) + bit(41, 18.500, 13, 3, "#e8bd8c", 10) + bit(32, 17, 13, 8, "#8f4722", 0) + bit(32, 14, 13, 3, "#f0cda3", 0) + dots([[20, 23], [26, 22], [31, 19], [38, 22], [44, 23], [35, 17]], K, 1)),
  "rau-luoc": card(plate(line("M12 33Q24 16 46 22M14 36Q30 22 52 30M16 28Q32 12 48 27M22 38Q36 30 50 34M12 31Q28 34 42 18", G, 3.800) + line("M14 34Q30 18 50 26M20 37Q34 24 46 20M18 26Q34 24 52 33", L, 3) + [[20, 21, 30], [33, 15, -8], [46, 20, 40], [51, 31, 80], [14, 30, -30]].map(([x, y, turn]) => oval(x, y, 3.600, 7, G, turn)).join(""))),
  "canh-cai": card(bowl("#e6dfae", line("M16 24q6-7 12-2M34 27q8-7 15-3", "#cfdca0", 4) + [[17, 21, 60], [28, 19, 80], [44, 20, 105], [49, 25, 70], [24, 27, 95]].map(([x, y, turn], i) => oval(x, y, 3.800, 7, i % 2 ? L : G, turn)).join("") + dots([[35, 21], [39, 26.500], [31, 25], [17, 26]], "#a8653f", 3.200))),
  "canh-trung": card(bowl("#e59a55", shape("M14 24q7-7 13 0-6 5-13 0zM39 21q7-6 12 2-7 4-12-2z", R) + line("M27 20q5-4 9 0t7 6M22 28q7-3 13 0M17 20q3-2 6-1", "#f7d976", 3) + dots([[33, 25], [44, 27], [24, 21], [37, 18]], G, 1.700)))
};
