// Things that more than one book draws, in the ink of the comic kit. Text only: tests load this without a browser.
import { INK, YELLOW, SHOUT, box, dot, oval, shape, cord, stroke, put, sign } from "../truyen-tranh/truyen-tranh.js";
export * from "../truyen-tranh/truyen-tranh.js";

/** A drawing that stands on the floor of its panel. `more` is put on the <svg>. */
export const tranh = (width, height, inner, more = "") => `<svg viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMax meet" aria-hidden="true" ${more}>${inner}</svg>`;
/** Somebody is asleep. */
export const zed = (x, y, size = 26) => [[0, 0, 1], [.85, -.75, .75], [1.5, -1.35, .55]].map(([dx, dy, k]) => `<text x="${x + dx * size}" y="${y + dy * size}" font-size="${size * k}" fill="#fff" stroke="${INK}" stroke-width="5" paint-order="stroke" stroke-linejoin="round">z</text>`).join("");
/** A sandal lying on its side, toes to the right, about 100 wide around 0,0. */
export const sandal = (fill = "#4fa3ff") => shape("M-48 2Q-50 -15 -28 -15 -8 -15 6 -11 48 -16 48 3 48 22 6 15 -8 20 -28 19 -48 18 -48 2Z", fill) + cord("M34 2Q14 -2 -6 -12M34 2Q14 8 -6 17", YELLOW, 6);
/** A phone standing up; `screen` is drawn from 0,0 to w,h inside its edge. */
export const phone = (x, y, w, h, screen = "", glass = "#8fdcff") => put(x, y, box(0, 0, w, h, INK, w * .16) + `<rect x="${w * .08}" y="${w * .13}" width="${w * .84}" height="${h - w * .26}" rx="3" fill="${glass}"/>` + put(w * .08, w * .13, screen));
/** The marks of something that shakes, left and right of a thing `w` wide around x. */
export const shake = (x, y, w, h = 34, colour = SHOUT) => [-1, 1].map(side => [0, 1].map(at => stroke(`M${x + side * (w + 9 + at * 12)} ${y - h / 2 + at * -4}q${side * 9} ${h / 2} 0 ${h + at * 8}`, 5, colour)).join("")).join("");
/** Speed: a few lines that something leaves behind it. */
export const dash = (x, y, w, way = -1) => stroke([[0, 0, 1], [8, 13, .7], [2, 26, .85]].map(([dx, dy, k]) => `M${x + way * dx} ${y + dy}h${way * w * k}`).join(""), 5, "#fff") + "";
/** A leaf of paper with a few lines on it, around 0,0. */
export const paper = (w, h, lines = 4, fill = "#fff") => box(-w / 2, -h / 2, w, h, fill) + stroke(Array.from({ length: lines }, (_, at) => `M${-w * .34} ${-h * .3 + at * h * .6 / Math.max(1, lines - 1)}h${w * (at === lines - 1 ? .42 : .68)}`).join(""), 3, "#8a83a0");
export { dot, oval, sign };

// ── things from the neighbourhood, each about 100 wide around 0,0
export const cooker = box(-34, -8, 68, 42, "#fff", 10) + shape("M-34 -8Q-32 -34 0 -34T34 -8Z", SHOUT) + box(-9, -44, 18, 11, INK, 4) + box(-40, -13, 80, 11, "#d9d6e2", 4) + dot(0, 14, 8, YELLOW);
export const cactus = shape("M-13 22V-34a13 13 0 0 1 26 0V22Z", "#2f9e5f") + shape("M-13 0Q-36 0 -36 -20 -36 -30 -28 -30 -21 -30 -21 -20 -21 -13 -13 -13ZM13 -6Q35 -6 35 -26 35 -34 28 -34 21 -34 21 -26 21 -19 13 -19Z", "#2f9e5f") + stroke("M-4 -30v8M5 -14v8M-4 2v8", 3) + shape("M-9 -46L0 -40 9 -46 5 -34H-5Z", "#ff5fa8") + shape("M-26 18H26V28H21L17 48H-17L-21 28H-26Z", "#ff8a3d");
/** A bowl with something hot in it. */
export const bowl = (fill = SHOUT, soup = "#ffb46b") => shape("M-44 0H44Q38 38 0 38T-44 0Z", fill) + oval(0, 0, 44, 11, soup);
export const steam = (x, y, colour = "#fff") => stroke(`M${x - 14} ${y}q9 -9 0 -18t0 -18M${x + 6} ${y}q9 -9 0 -18t0 -18`, 5, colour);
