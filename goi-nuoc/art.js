// The puppy behind the counter, in the paper-cut style of Góc chơi. Decoration only: the words say the same thing.
import { FACES } from "/choi/tin-hay-xao/art.js";
const W = "#644629", B = "#6a2028", K = "#171a1c";
const box = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const books = [[30, 20, "#8c1219"], [41, 24, "#e4d9bf"], [50, 18, "#40561f"], [61, 23, "#3f6f9a"], [96, 21, "#b3682d"], [106, 25, "#fffdf6"]];
export const SELLER = `<svg viewBox="0 0 320 190" preserveAspectRatio="xMinYMax meet">
  <g class="cut">${box(18, 8, 116, 46, W, 2)}${box(23, 13, 50, 36, "#3f2b18")}${box(78, 13, 51, 36, "#3f2b18")}${books.map(([x, h, fill]) => box(x, 49 - h, 9, h, fill, 1)).join("")}</g>
  <g class="cut"><path d="M42 190v-38q0-34 40-34t40 34v38z" fill="#d9a066"/><path d="M58 190v-52h48v52z" fill="${B}"/><path d="M58 140Q60 122 70 120M106 140Q104 122 94 120" fill="none" stroke="${B}" stroke-width="4"/>${box(70, 158, 24, 15, "#7d2a34", 3)}
  <g transform="translate(82 92) scale(1.5)">${FACES.dog}</g></g></svg>`;
export const glass = color => `<svg viewBox="0 -3 44 58" aria-hidden="true"><path d="M5 4h34l-5 48H10z" fill="#dbe6ea"/><path d="M7.500 16h29l-4 34H11.500z" fill="${color}"/><path d="M5 4h34l-5 48H10z" fill="none" stroke="#8a9aa1" stroke-width="2" stroke-linejoin="round"/><path d="M25 24 31 1l6-1" fill="none" stroke="#8c1219" stroke-width="3" stroke-linecap="round"/></svg>`;
// Money is a plain scalloped token, never a banknote: the rules on images of Vietnamese money also cover its layout (DESIGN.md).
export const note = words => `<svg viewBox="-34 -34 68 68" aria-hidden="true"><path d="M29 0A8.2 8.2 0 0 1 25.1 14.5A8.2 8.2 0 0 1 14.5 25.1A8.2 8.2 0 0 1 0 29A8.2 8.2 0 0 1 -14.5 25.1A8.2 8.2 0 0 1 -25.1 14.5A8.2 8.2 0 0 1 -29 0A8.2 8.2 0 0 1 -25.1 -14.5A8.2 8.2 0 0 1 -14.5 -25.1A8.2 8.2 0 0 1 -0 -29A8.2 8.2 0 0 1 14.5 -25.1A8.2 8.2 0 0 1 25.1 -14.5A8.2 8.2 0 0 1 29 0Z" fill="#40561f"/><text y="5" text-anchor="middle" font-size="15" font-weight="700" fill="#fffdf6" font-family="Be Vietnam Pro,system-ui,sans-serif">${words}</text></svg>`;
