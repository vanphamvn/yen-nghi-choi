// How Charts Lie: glasses for the cups sold, paper strips for the months. The height of a glass is always count minus base.
import { INK, YELLOW, SHOUT, WOOD, box, dot, shape, cord, stroke, put, sign, tranh } from "../ve.js";

export const CUPS = [["Trà chanh", 98, "#ffe24a", "#b7e34a"], ["Trà đào", 100, "#ff9d3d", "#ff8fb1"]];
export const MARKS = [["T9", 8], ["T10", 9], ["T11", 4], ["T12", 6], ["T1", 7]];
const big = (words, x, y, size, fill = "#fff") => sign(words, x, y, size, fill).replace("<text", `<text text-anchor="middle" font-weight="800" stroke="${INK}" stroke-width="${size * .3}" paint-order="stroke" stroke-linejoin="round"`);
const FOOT = 222, TALL = 168;

/** Two glasses. The first two rects are the drinks: exactly as high as the numbers say, counted from `base`. */
export function cups(base) {
  const at = index => 74 + index * 112, height = count => (count - base) / (100 - base) * TALL;
  return CUPS.map(([, count, fill], index) => `<rect x="${at(index)}" y="${FOOT - height(count)}" width="68" height="${height(count)}" fill="${fill}" stroke="${INK}" stroke-width="5"/>`).join("")
    + CUPS.map(([, count, fill, slice], index) => { const x = at(index), top = FOOT - height(count); return cord(`M${x + 44} ${top + 4}L${x + 60} ${top - 40}`, "#2f9e5f", 5) + stroke(`M${x + 11} ${top + 12}V${FOOT - 12}`, 6, "#ffffffcc") + dot(x + 4, top + 1, 13, slice) + big(count, x + 38, top + Math.min(44, height(count) * .5 + 12), 28); }).join("")
    + (base ? shape(`M-300 ${FOOT}${"q9 -11 18 0t18 0".repeat(26)}V600H-300Z`, "#fff") : box(-300, FOOT, 920, 420, WOOD))
    + CUPS.map(([name], index) => sign(name, at(index) + 34, FOOT + 27, 17)).join("")
    + box(4, FOOT - 16, 46, 32, "#fff") + sign(base, 27, FOOT + 8, 22);
}
export const hero = tranh(320, 260, cups(96).replace(/<text(?=[^>]*>Trà)[^<]*<\/text>/g, "").replace(/<rect x="4"[\s\S]*$/, ""));

/** The end, as a picture that pulls back: first the piece that was posted, then the whole glass. */
export const wholeCups = base => ({
  near: [0, 100, base, 100 + (100 - base) * .5], far: [0, 100, -16, 126], up: true,
  draw({ X, Y, t, W, H }) {
    const wide = X(34) - X(8), foot = Y(0), size = Math.min(17, wide * .3, (H - foot) * .6);
    return `<rect x="0" y="${foot}" width="${W}" height="${Math.max(0, H - foot)}" fill="${WOOD}" stroke="${INK}" stroke-width="4"/>` + CUPS.map(([name, count, fill, slice], index) => { const x = X(18 + index * 40), top = Y(count);
      return cord(`M${x + wide * .6} ${top + 4}L${x + wide * .85} ${top - 28}`, "#2f9e5f", 5) + box(x, top, wide, foot - top, fill) + stroke(`M${x + 10} ${top + 14}V${foot - 12}`, 5, "#ffffffcc") + dot(x + 4, top + 2, wide * .2, slice) + big(count, x + wide / 2, top + (foot - top) * .5 * t + 30 * (1 - t), wide * .42) + sign(name, x + wide / 2, (foot + H) / 2 + size * .35, size); }).join("")
      + (t > .15 && base ? `<rect x="6" y="${Y(100) - 12}" width="${W - 12}" height="${Y(base) - Y(100) + 12}" fill="none" stroke="${SHOUT}" stroke-width="4" stroke-dasharray="10 7" opacity="${Math.min(1, t * 2)}"/>` : "");
  }
});
/** The months that were folded away open again. */
export const wholeMarks = hidden => ({
  near: [0, 1, 0, 1], far: [0, 1, 0, 1],
  draw({ t, W, H }) {
    const share = MARKS.map((_, at) => hidden.has(at) ? .12 + .88 * t : 1), sum = share.reduce((a, b) => a + b), foot = H - 34;
    let x = 10;
    return MARKS.map(([month, mark], at) => { const w = (W - 20) / sum * share[at], tall = mark / 10 * (foot - 34), left = x; x += w; const lost = hidden.has(at);
      return `<rect x="${left}" y="8" width="${w}" height="${H - 16}" fill="${lost ? "#ffc2de" : "#fff"}" stroke="${INK}" stroke-width="4"/>` + (w > 15 ? box(left + w * .2, foot - tall, w * .6, tall, lost ? SHOUT : "#2f9e5f") + big(mark, left + w / 2, foot - tall - 5, Math.min(27, w * .55), INK).replace(/ stroke="[^"]*"/, "") + sign(month, left + w / 2, foot + 21, Math.min(17, w * .38)) : ""); }).join("");
  }
});
