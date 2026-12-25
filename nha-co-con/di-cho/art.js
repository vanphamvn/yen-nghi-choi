// The goods, seen from straight above. Decoration only: the words say the same thing.
import { circle, ring, shape, stroke, put, thing } from "../ban/ve.js";
import { basket, EGGS, tomato, onions, envelope, oval, dots, around } from "../ban/do.js";

const LEAF = "#3f7d3a", LIGHT = "#6da34f";
// one stem of water spinach: long, with narrow leaves
const spinach = (turn, fill) => `<g transform="translate(0 44) rotate(${turn})">${stroke("M0 0V-62", "#8bb463", 5)}${shape("M0 -52C-13 -64 -9 -80 0 -92C9 -80 13 -64 0 -52Z", fill)}${shape("M0 -34C-16 -38 -20 -50 -20 -62C-8 -58 0 -48 0 -34Z", fill)}${shape("M0 -26C16 -30 20 -42 20 -54C8 -50 0 -40 0 -26Z", fill)}</g>`;
const carrot = turn => `<g transform="translate(0 -24) rotate(${turn})">${stroke("M0 0L-9 -20M0 0V-24M0 0L9 -20", LEAF, 5)}${shape("M-10 0Q0 -8 10 0L2 66Q0 71 -2 66Z", "#e57a26")}${stroke("M-7 14H0M8 28H1M-4 42H1", "#b9540f", 2.4)}</g>`;
const banana = (turn, fill) => `<g transform="translate(-20 -34) rotate(${turn})">${stroke("M2 4C16 24 18 50 6 76", "#b98718", 20)}${stroke("M2 4C16 24 18 50 6 76", fill, 16)}${stroke("M-1 8C9 28 11 50 2 72", "#fbe08a", 3)}${stroke("M5 80L4 84", "#5f4323", 6)}</g>`;
const mango = (x, y, turn, fill, side) => put(x, y, turn, 1, shape("M-30 4C-32 -18 -8 -26 12 -20C32 -14 34 8 18 18C2 27 -28 24 -30 4Z", fill) + shape("M-22 -2C-20 -14 -6 -19 6 -16C-6 -12 -14 -6 -22 -2Z", side) + stroke("M-30 3L-36 0", "#5f4323", 5));
const sweet = ["#c5282f", "#f8a93c", "#6da34f", "#e79aa6", "#e2b33f", "#8fcbe2"];
export const PICTURES = {
  trung: thing(put(0, 0, 0, .96, basket + EGGS)),
  "ca-chua": thing(put(-23, 14, 10, 1.05, tomato) + put(24, 19, 40, .98, tomato) + put(3, -23, -20, 1, tomato)),
  rau: thing([[-24, LEAF], [24, LEAF], [-12, LIGHT], [13, LIGHT], [0, LEAF]].map(([turn, fill]) => spinach(turn, fill)).join("") + stroke("M-13 18H13", "#c23a48", 6)),
  hanh: thing(put(0, 0, 14, 1.12, onions)),
  ca: thing(put(0, 0, -24, 1, shape("M26 0L52 -22C47 -6 47 8 52 24Z", "#4d7286") + shape("M-8 -22L14 -34L18 -16ZM-2 22L14 33L16 16Z", "#4d7286") + shape("M-50 2C-38 -24 6 -30 34 -2C8 30 -36 28 -50 2Z", "#7fa3b5") + shape("M-48 6C-28 14 6 16 34 -2C10 28 -34 28 -48 6Z", "#dfeaee") + stroke("M-24 -18C-16 -6 -16 8 -24 20", "#4d7286", 3.4) + stroke("M-8 -12q6 6 0 12M6 -12q6 6 0 12M-8 4q6 6 0 11M19 -8q5 5 0 10", "#5f8799", 2.6) + circle(-35, -4, 5, "#fff") + circle(-35, -4, 2.8, "#222"))),
  "ca-rot": thing(carrot(24) + carrot(-24) + carrot(0)),
  chuoi: thing(banana(-52, "#e2b33f") + banana(-26, "#efc744") + banana(0, "#e9bb3a") + shape("M-32 -46L-14 -50L-8 -30L-26 -24Z", "#7a5a2c")),
  xoai: thing(mango(-8, -14, -14, "#f2a92e", "#fbd277") + mango(12, 20, 24, "#a9b944", "#d3dc86")),
  "dua-hau": thing(circle(0, 0, 47, "#2f6b35") + around(9, stroke("M0 -8C7 -18 -6 -28 2 -43", "#79ab55", 6)) + circle(0, 0, 5, "#8d6d2c") + stroke("M0 0C7 -3 9 -9 6 -15", "#8d6d2c", 4)),
  mut: thing(circle(0, 0, 48, "#8c1f2c") + ring(44, "#e2b33f", 2.5) + sweet.map((fill, i) => `<g transform="rotate(${i * 60})">${shape("M0 -12L-15 -37A40 40 0 0 1 15 -37Z", "#fbf7ea")}${dots([[-7, -33], [6, -34], [0, -25]], 4.8, fill)}</g>`).join("") + circle(0, 0, 11, "#fbf7ea") + dots([[-3, -2], [4, 1], [-1, 5]], 3.4, "#5f4323")),
  "li-xi": thing(put(-15, 2, -14, 1.12, envelope()) + put(16, 3, 12, 1.12, envelope() + circle(0, 12, 9, "#e2b33f")))
};
