// The dishes, seen from straight above. Decoration only: the words say the same thing.
import { circle, ring, shape, stroke, put, plate, thing } from "../ban/ve.js";
import { box, oval, dots, rice, omelette } from "../ban/do.js";

const GREEN = "#3f7d3a", LIGHT = "#6da34f", RED = "#cf3a2c";
const dish = plate(48), bowl = soup => plate(47) + circle(0, 0, 37, "#e3e8ea") + circle(0, 0, 34, soup);
const cube = (x, y, turn, top, side) => put(x, y, turn, 1, box(-11, -9, 23, 21, side, 3) + box(-11, -11, 22, 19, top, 3));
export const PICTURES = {
  com: thing(rice),
  "trung-chien": thing(dish + put(2, 0, 0, .98, omelette)),
  "dau-hu-sot-ca": thing(dish + shape("M-35 2C-37 -20 -16 -33 4 -33C26 -32 38 -16 35 3C33 22 14 34 -4 33C-22 32 -34 20 -35 2Z", RED) + shape("M-24 14C-14 26 8 28 22 16C12 22 -10 24 -24 14Z", "#ea6d58") + cube(-14, -11, -12, "#f3d08c", "#b9782c") + cube(14, -12, 14, "#efc67c", "#b9782c") + cube(-1, 14, 5, "#f6d99c", "#b9782c") + dots([[-27, 9], [24, 11], [1, -25], [-2, 0], [28, -3]], 3.4, LIGHT)),
  "thit-kho": thing(stroke("M-50 0H50", "#5b2e18", 13) + circle(0, 0, 43, "#7a4022") + circle(0, 0, 35, "#4d2512") + circle(0, 0, 32, "#8a4a22") + [[-13, -10, -20], [12, -12, 16], [-10, 13, 24], [14, 12, -12]].map(([x, y, turn]) => put(x, y, turn, 1, box(-10, -9, 21, 19, "#5b2712", 3) + box(-10, -10, 20, 17, "#a8552c", 3) + box(-10, -10, 20, 5, "#f0cda3", 2))).join("") + dots([[0, 0], [-24, 2], [24, 1], [1, -22], [2, 24], [-3, -9]], 2, "#1d120b")),
  "rau-luoc": thing(dish + stroke("M-30 8C-18 -22 10 -30 30 -10M-28 -8C-10 14 14 20 32 6M-22 22C-6 0 16 -6 28 -20M-12 -28C-16 -4 0 18 18 27M-32 0C-12 -10 12 4 26 18", GREEN, 5.4) + stroke("M-20 -20C-2 -14 14 4 14 26M-26 16C-8 10 14 -12 20 -26M-6 30C2 12 20 4 33 -2", LIGHT, 4) + [[-20, -14, -40], [18, -20, 50], [22, 15, 120], [-14, 20, -140], [2, -2, 10]].map(([x, y, turn]) => oval(x, y, 5, 11, GREEN, turn)).join("")),
  "canh-cai": thing(bowl("#e6e2b4") + [[-14, -12, -50], [12, -14, 40], [18, 10, 110], [-10, 16, -120], [0, 0, 20]].map(([x, y, turn], i) => put(x, y, turn, 1, shape("M0 14C-12 6 -11 -10 0 -17C11 -10 12 6 0 14Z", i % 2 ? LIGHT : GREEN) + stroke("M0 16V-8", "#e4efcf", 3))).join("") + dots([[0, -24], [-25, 3], [3, 25], [26, -4], [4, 13]], 4.4, "#a5643c")),
  "canh-trung": thing(bowl("#e88f45") + [[-15, -12, -30], [15, -8, 50], [-3, 17, 160]].map(([x, y, turn]) => put(x, y, turn, 1, shape("M-12 5A13 13 0 0 1 12 5Z", RED) + shape("M-7 3A8 8 0 0 1 7 3Z", "#f0907c"))).join("") + stroke("M-28 6q8 -8 14 0t12 0M2 -24q8 6 14 2M10 14q8 -6 14 0M-10 -1q8 -6 14 0", "#f9dc7e", 5) + dots([[-24, -6], [2, 4], [25, 6], [-16, 22], [2, -14]], 3.2, LIGHT))
};
