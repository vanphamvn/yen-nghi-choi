// The things for the bag, lying flat and seen from straight above. Decoration only: the words say the same thing.
import { circle, ring, shape, stroke, put, thing } from "../ban/ve.js";
import { box, oval, pencil, crayons, ball, slate } from "../ban/do.js";

const NAVY = "#17304f", BLUE = "#2f5f96", RED = "#c5282f", YELLOW = "#e2b33f", STEEL = "#aab6bd", WOOD = "#8a5837", PAPER = "#fbfaf5";
// one shoe from above: the toe up, the dark opening down, white laces between
const shoe = shape("M0 -46C17 -46 20 -28 18 -8C17 6 18 22 16 34C14 46 -14 46 -16 34C-18 22 -17 6 -18 -8C-20 -28 -17 -46 0 -46Z", RED) + shape("M0 -46C17 -46 20 -30 18 -20C8 -28 -8 -28 -18 -20C-20 -30 -17 -46 0 -46Z", PAPER) + oval(0, 23, 10, 15, "#5a1219") + stroke("M-9 -14H9M-9 -5H9M-9 4H9", "#fff", 4);
export const PICTURES = {
  sach: thing(put(-13, 8, -12, 1, box(-28, -36, 56, 74, BLUE, 3) + box(-28, -36, 9, 74, NAVY, 3) + box(-10, -24, 28, 20, PAPER)) + put(16, -2, 10, 1, box(-25, -33, 50, 66, "#4f9a48", 3) + box(-25, -33, 8, 66, "#2f6b35", 3) + box(-9, -22, 26, 17, PAPER) + stroke("M-5 -16H13M-5 -10H7", "#2f6b35", 2.4))),
  viet: thing(put(-18, -18, -10, .74, pencil) + put(2, -23, 4, .74, pencil) + put(20, -20, 14, .74, shape("M-6 -30L0 -48L6 -30V34H-6Z", BLUE) + shape("M-2 -42L0 -48L2 -42Z", NAVY)) + box(-46, -8, 92, 46, "#e57a26", 15) + stroke("M-36 3H34", "#7a3508", 4) + circle(35, 3, 5, YELLOW) + box(-16, 13, 32, 15, "#f8c08d", 4)),
  thuoc: thing(put(0, 0, -36, 1, box(-54, -13, 108, 26, YELLOW, 2) + stroke(Array.from({ length: 11 }, (_, i) => `M${i * 9.6 - 48} -12v${i % 2 ? 8 : 13}`).join(""), "#5f4323", 2.4))),
  mau: thing(put(0, -4, 0, 1.05, crayons) + box(-46, 0, 92, 42, "#f8a93c", 3) + box(-30, 10, 60, 21, PAPER, 2) + stroke("M-22 21q7 -9 14 0t14 0 14 0", RED, 3.4)),
  giay: thing(put(-21, 2, -5, 1, shoe) + put(21, -2, 5, 1, shoe)),
  sao: thing(put(0, 0, -44, 1, box(-54, -8, 108, 16, "#efe6cf", 8) + shape("M-54 -8H-36V8H-54L-60 0Z", WOOD) + box(30, -9, 7, 18, WOOD, 1) + [-22, -11, 0, 11, 22, 44].map(x => circle(x, 0, 3.4, "#4a2c18")).join(""))),
  keo: thing(put(-14, 0, 0, 1, stroke("M12 22L-9 -44M-12 22L9 -44", STEEL, 8) + circle(0, -8, 3, "#5d6a72") + `<circle cx="-15" cy="33" r="10" fill="none" stroke="${RED}" stroke-width="7"/><circle cx="15" cy="33" r="10" fill="none" stroke="${RED}" stroke-width="7"/>`) + put(33, 6, 8, 1, box(-11, -18, 22, 54, "#f4f1e4", 4) + box(-11, -4, 22, 25, "#4f9a48") + shape("M-7 -18L-4 -34H4L7 -18Z", YELLOW))),
  banh: thing(ball),
  nuoc: thing(put(0, 0, -28, 1, box(-16, -30, 32, 78, "#8fcbe2", 9) + box(-10, -24, 7, 66, "#cfe9f3", 3) + box(-16, -6, 32, 30, PAPER) + stroke("M-9 10q5 -8 9 0t9 0", BLUE, 3.4) + box(-10, -44, 20, 15, BLUE, 3))),
  "ao-mua": thing(shape("M-14 -42C-6 -50 6 -50 14 -42L24 -34L50 4L34 16L27 6V46H-27V6L-34 16L-50 4L-24 -34Z", "#f2c13d") + oval(0, -32, 13, 13, "#b98718") + oval(0, -30, 8, 8, "#8a6212") + stroke("M0 -16V44", "#b98718", 3) + circle(7, 0, 2.6, "#5f4323") + circle(7, 17, 2.6, "#5f4323")),
  khan: thing(shape("M-52 -26C-20 -10 20 -10 52 -26L8 20L2 46L-8 22Z", RED) + shape("M-52 -26C-20 -10 20 -10 52 -26L44 -17C16 -4 -16 -4 -44 -17Z", "#e4574c") + stroke("M-6 0L0 22L10 2", "#8c1f2c", 3)),
  bang: thing(put(0, 0, -6, .76, slate + stroke("M-34 18V-16H-18Q-6 -4 -18 4H-34M10 18L22 -18L34 18M14 6H30", "#fff", 5)) + put(18, 40, -6, 1, box(-14, -4, 28, 8, "#fff", 3))),
  ao: thing(shape("M-18 -42L-50 -22L-40 2L-27 -5V44H27V-5L40 2L50 -22L18 -42C8 -32 -8 -32 -18 -42Z", "#a9cbe4") + shape("M-18 -42C-8 -32 8 -32 18 -42L24 -38C10 -22 -10 -22 -24 -38Z", BLUE) + stroke("M-15 6H15M-15 17H15", "#fff", 5)),
  compa: thing(put(0, 0, 14, 1, stroke("M-2 -34L-22 40M2 -34L20 26", STEEL, 7) + shape("M-26 38L-18 40L-25 52Z", "#222") + put(24, 34, -16, .5, pencil) + circle(0, -36, 9, BLUE) + stroke("M0 -44V-52", BLUE, 7))),
  "may-tinh": thing(put(0, 0, 8, 1, box(-30, -48, 60, 96, "#2a3643", 7) + box(-22, -40, 44, 20, "#bfd2b4", 2) + stroke("M4 -34V-26M12 -34V-26", "#2a3643", 3.4) + [-10, 6, 22].map(y => [-22, -6, 10].map(x => box(x, y, 12, 11, x === 10 && y === 22 ? "#e57a26" : "#e9eef1", 2)).join("")).join(""))),
  dan: thing(put(-6, 0, -5, 1, box(-32, -44, 64, 88, PAPER, 2) + box(-32, -44, 11, 88, RED, 2) + stroke("M-12 -26H22M-12 -12H22M-12 2H8", BLUE, 3.4)) + put(28, 14, 24, .8, pencil))
};
