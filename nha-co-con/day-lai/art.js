// The lessons and the words, seen from straight above. Decoration only: the words say the same thing.
import { circle, ring, shape, stroke, put, thing, DRINKS } from "../ban/ve.js";
import { box, rice, spoon, slate, chalk, pencil } from "../ban/do.js";

// a steel bowl
const steel = circle(0, 0, 40, "#b7c2c8") + ring(38, "#87959d", 3) + circle(0, 0, 32, "#dbe2e5") + circle(0, 0, 20, "#c6d0d5") + stroke("M-27 -10A29 29 0 0 1 -10 -27", "#fff", 5);
export const PICTURES = {
  cong: thing(put(0, 0, -5, .78, slate + chalk)),
  // a drawer where everything has its place
  "ngan-nap": thing(box(-48, -40, 96, 80, "#8a5837", 5) + [[-42, -34, 40, 68], [4, -34, 38, 30], [4, 2, 38, 32]].map(([x, y, w, h]) => box(x, y, w, h, "#4a2c18", 2)).join("") + [-33, -22, -11].map((x, i) => put(x, 4, 0, .62, i === 1 ? shape("M-6 -34L0 -48L6 -34V34H-6Z", "#3f78b5") : pencil)).join("") + box(9, -28, 28, 18, "#c5282f", 2) + box(9, -13, 28, 4, "#f4f6f5", 1) + circle(14, 13, 5, "#e2b33f") + circle(27, 13, 5, "#6da34f") + circle(14, 25, 5, "#8fcbe2") + circle(27, 25, 5, "#e79aa6")),
  // a tub of water: the bowl floats, the spoon lies on the ground
  "to-noi": thing(circle(0, 0, 49, "#c5282f") + circle(0, 0, 42, "#8fcbe2") + `<g opacity=".5">${put(19, 6, 24, .72, spoon)}</g>` + stroke("M-34 14A37 37 0 0 0 -10 35M36 -9A37 37 0 0 0 22 -30", "#d6eef6", 3.4) + circle(-9, -5, 25, "#6fb2cd") + put(-10, -7, 0, .56, steel)),
  to: thing(steel),
  muong: thing(put(16, -20, 42, 1.06, spoon)),
  com: thing(rice),
  nuoc: thing(DRINKS.loc)
};
