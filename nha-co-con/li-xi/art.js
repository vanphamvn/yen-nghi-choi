// The three envelopes and the things to save for, seen from straight above. Decoration only: the words say the same thing.
// The play money is plain round tokens, see .token in li-xi.css.
import { circle, shape, stroke, put, thing } from "../ban/ve.js";
import { box, envelope, ball } from "../ban/do.js";

const bag = mark => thing(put(0, 0, 0, 1.3, envelope() + circle(0, 12, 14, "#ffe9b0") + put(0, 12, 0, 1, mark)));
export const BAG_PICTURES = {
  xai: bag(stroke("M-7 -3H7L5 8H-5ZM-4 -3Q-4 -9 0 -9T4 -3", "#8c1f2c", 2.4)),
  "de-danh": bag(stroke("M0 9V-3M0 0Q-9 0 -9 -8Q0 -8 0 0M0 2Q9 2 9 -6Q0 -6 0 2", "#2f6b35", 2.6)),
  qua: bag(stroke("M-8 -2H8V8H-8ZM0 -2V8M0 -2Q-7 -4 -5 -8T0 -2Q3 -11 5 -8T0 -2", "#8c1f2c", 2.4))
};

const wheel = x => `<circle cx="${x}" cy="16" r="19" fill="none" stroke="#22303f" stroke-width="5"/>` + stroke(`M${x - 17} 16H${x + 17}M${x} -1V33`, "#aab6bd", 1.6) + circle(x, 16, 3.4, "#22303f");
export const PICTURES = {
  banh: thing(ball),
  vot: thing(put(-8, 0, -34, 1, stroke("M0 6V50", "#8a5837", 6) + stroke("M0 32V50", "#22303f", 9) + '<ellipse cy="-20" rx="20" ry="27" fill="#fbfaf5" stroke="#c5282f" stroke-width="5"/>' + stroke("M-10 -40V0M0 -45V5M10 -40V0M-17 -30H17M-18 -20H18M-17 -10H17", "#a5aeb4", 1.6)) + put(32, 26, 40, 1, shape("M-13 -20L13 -20L6 6H-6Z", "#fff") + stroke("M-7 -19L-3 5M0 -19V5M7 -19L3 5", "#a5aeb4", 1.8) + circle(0, 9, 7, "#c5282f"))),
  // a paint box: eight round colours and a brush
  mau: thing(box(-48, -30, 96, 66, "#8a5837", 7) + box(-42, -24, 84, 54, "#fbfaf5", 3) + ["#c5282f", "#e2b33f", "#4f9a48", "#3f78b5", "#e57a26", "#7a5a94", "#8fcbe2", "#22303f"].map((fill, i) => circle(-30 + i % 4 * 20, i < 4 ? -9 : 13, 8, fill)).join("") + put(6, -39, 84, 1, stroke("M0 -40V28", "#d9a15a", 5) + shape("M-4 28H4L0 44Z", "#c5282f"))),
  xe: thing(wheel(-28) + wheel(28) + stroke("M-28 16L-12 -18H16L-2 16ZM-12 -18L-2 16M16 -18L28 16", "#c5282f", 5) + stroke("M16 -18L12 -32H24", "#22303f", 5) + stroke("M-20 -25H-5M-13 -25L-11 -16", "#22303f", 5) + circle(-2, 16, 5, "#22303f"))
};
