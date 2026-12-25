// Solving the Procrastination Puzzle: the thing under the blanket, and what its parts really are.
import { INK, YELLOW, SHOUT, WOOD, box, dot, oval, shape, cord, stroke, put, tranh } from "../ve.js";

const pencil = shape("M-34 -7H18V7H-34Z", YELLOW) + shape("M18 -7L38 0 18 7Z", "#fff1cf") + dot(35, 0, 2, INK) + box(-42, -7, 10, 14, "#ff8fb1");
const button = dot(0, 0, 15, YELLOW) + [[-4, -4], [4, -4], [-4, 4], [4, 4]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${INK}"/>`).join("");
const comb = box(-32, -12, 64, 11, "#7be0a0", 3) + shape("M-30 -1H30V16H24V3H18V16H12V3H6V16H0V3H-6V16H-12V3H-18V16H-24V3H-30Z", "#7be0a0");
const cable = cord("M-34 6C-34 -18 -8 -18 -4 0S16 14 16 -4 26 -14 34 -4", "#fff", 5) + box(32, -12, 18, 14, "#d9d6e2", 2);
/** In the order of PARTS in book.js, where each one lies once it has been pulled out. */
const LEFT_OVER = [put(262, 246, button) + put(292, 236, button), put(72, 246, pencil, 1, -8) + put(78, 226, pencil, 1, 7), put(262, 268, cable), put(66, 270, comb)];

const cloth = "M-84 0Q-92 -64 -54 -92 0 -124 54 -92 92 -64 84 0 70 -10 56 0 42 -10 28 0 14 -10 0 0-14 -10-28 0-42 -10-56 0-70 -10-84 0Z";
// shown: how many parts still hide under the blanket. The more there are, the bigger it stands.
function lump(shown) {
  if (!shown) return put(90, 262, shape("M-62 14Q-68 -10 -32 -12 0 -26 36 -12 66 -10 60 14Z", "#ff5a3d") + stroke("M-44 4Q-10 -12 44 4M-20 -10l-6 20M14 -14l4 24", 4));
  const horns = shape("M-52 -82Q-78 -104 -66 -136 -54 -108 -24 -102ZM52 -82Q78 -104 66 -136 54 -108 24 -102Z", YELLOW);
  const tail = cord("M70 -14C118 -8 110 -66 90 -56 80 -48 96 -38 104 -50", "#fff", 7);
  const eyes = [-21, 21].map(x => dot(x, -62, 14, YELLOW) + `<circle cx="${x + 3}" cy="-60" r="6" fill="${INK}"/>`).join("") + (shown > 2 ? stroke("M-40 -86L-12 -76M40 -86L12 -76", 7) : "");
  const teeth = shape("M-34 -38H34L27 -20 20 -36 13 -18 6 -36 0 -18-6 -36-13 -18-20 -36-27 -20Z", "#fff");
  const folds = stroke("M-82 -36Q-60 -44 -44 -44M82 -36Q60 -44 44 -44M-44 -96Q-52 -50 -46 -8M44 -96Q52 -50 46 -8", 4);
  const spots = [[-64, -22], [0, -94], [64, -22], [-30, -10], [30, -10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#ffd9a8"/>`).join("");
  return put(170, 276, `<g class="lump" style="--k:${shown}">${(shown > 1 ? horns : "") + (shown > 2 ? tail : "") + shape(cloth, "#ff5a3d") + spots + folds + eyes + (shown > 3 ? teeth : "")}</g>`, [0, .86, 1.16, 1.46, 1.74][shown]);
}
const sheet = signed => put(172, 190, box(-46, -62, 92, 124, "#fff") + stroke("M-34 -48H-6", 5) + (signed ? stroke("M4 -46q5 -11 9 -1t9 0 9 -1 5 1", 4, SHOUT) : stroke("M4 -44H36", 2.5)) + stroke("M-34 -26H34M-34 -8H34M-34 10H34M-34 28H34M-34 46H8", 3, "#8a7fa0"), 1, 4);

/** grown: how often it was put off. open: how many parts have been explained. */
export function scene(grown, open, signed) {
  const shown = grown + 1 - open;
  return tranh(310, 290, put(-24, 0, (shown ? "" : sheet(signed)) + lump(shown) + LEFT_OVER.filter((_, which) => which <= grown && which >= shown).join("")));
}
/** What you did instead, on each evening. */
export const INSTEAD = ["",
  shape("M-20 4H20L0 48Z", WOOD) + stroke("M-12 10L6 32M10 10L-8 28", 3) + dot(-12, -8, 16, "#ff8fb1") + dot(12, -8, 16, "#fff") + dot(0, -26, 16, "#7be0a0"),
  stroke("M-12 -30L-24 -46M12 -30L24 -46", 5) + box(-42, -32, 84, 64, INK, 8) + `<rect x="-33" y="-23" width="54" height="46" fill="#8fdcff"/>` + dot(-6, 0, 11, YELLOW) + dot(31, -10, 3, SHOUT) + dot(31, 4, 3, "#fff"),
  cord("M22 -48L-2 10", WOOD, 6) + shape("M-20 4L16 18 2 46 -40 30Z", YELLOW) + stroke("M-18 16l-10 14M-6 20l-8 16M6 24l-6 14", 3.5)
].map(inner => inner && `<svg viewBox="-50 -52 100 104" aria-hidden="true">${inner}</svg>`);
