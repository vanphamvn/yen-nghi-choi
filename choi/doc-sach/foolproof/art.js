// Foolproof: a bowl of water, and the things behind the other posts.
import { INK, YELLOW, SHOUT, CHAIR, WOOD, box, dot, oval, shape, cord, stroke, put, sign, burst, tranh } from "../ve.js";

const water = shape("M-62 0H62Q56 48 36 54H-36Q-56 48 -62 0Z", "#4fa3ff") + oval(0, 0, 62, 15, "#dff4ff") + stroke("M-30 0q10 -6 20 0t20 0", 4, "#4fa3ff") + sign("Nước", 0, 40, 25, "#fff").replace("<text", `<text stroke="${INK}" stroke-width="6" paint-order="stroke" stroke-linejoin="round"`);
const drops = stroke("M-44 -26q-8 -14 -18 -16M44 -26q8 -14 18 -16M-14 -32l-4 -18M16 -32l5 -18", 6, "#4fa3ff");
/** The bowl. Its burst grows with every trick (.bang in book.css). */
export const bowl = tranh(220, 176, `<g class="bang">${burst(110, 92, 88, YELLOW, 15)}</g>` + put(110, 100, drops + water, 1.15));
export const hero = tranh(320, 210, burst(160, 118, 98, YELLOW, 15) + burst(160, 118, 76, "#fff", 13) + put(160, 118, drops + water));
export const calm = tranh(200, 110, put(100, 44, water));

const at = inner => tranh(220, 160, put(110, 84, inner, 1.4));
/** In the order of TRICKS in book.js, and the plain post last. */
export const POSTS = [
  at([[-18, 4], [16, 4], [0, -8]].map(([x, y]) => oval(x, y, 17, 23, "#fff")).join("") + shape("M-50 12H50Q42 42 0 42T-50 12Z", WOOD) + stroke("M-38 20L-10 34M-20 18L22 36M8 18L36 32M38 20L10 38", 3.5)),
  at(shape("M-46 -4Q-20 -26 10 -8L58 34 -6 24Q-44 22 -46 -4Z", "#ff8a3d") + stroke("M-14 -14l8 12M8 -2l-4 12M22 14l-4 8", 4) + shape("M-42 -8Q-66 -8 -76 -24 -62 -30 -50 -20 -56 -40 -46 -48 -36 -36 -38 -16Z", "#2f9e5f")),
  at(shape("M-54 6A20 20 0 0 1 -40 -28 28 28 0 0 1 10 -40 24 24 0 0 1 50 -16 16 16 0 0 1 48 10Z", "#dfe5f5") + stroke("M-34 22l-8 18M-12 22l-8 18M10 22l-8 18M32 22l-8 18", 6, "#4fa3ff")),
  at(shape("M-62 20Q0 -4 62 20Q40 38 0 38T-62 20Z", YELLOW) + shape("M-34 14Q-28 -36 0 -40 28 -36 34 14 0 4 -34 14Z", YELLOW) + stroke("M-33 6Q0 -8 33 6", 9, SHOUT) + stroke("M-14 -14L-10 -2M12 -16L8 -4", 3.5)),
  at(shape("M-60 14Q-58 -14 -20 -16L34 -14Q60 -10 58 10 54 30 10 32L-30 32Q-60 32 -60 14Z", WOOD) + stroke("M-36 -8l8 16M-12 -12l8 18M14 -12l8 18M36 -8l5 12", 5) + put(50, -30, dot(0, 0, 20, "#fff") + stroke("M0 -10V1L8 6", 4))),
  at(box(-62, -30, 74, 52, "#2f9e5f") + shape("M12 -14H38L54 4V22H12Z", YELLOW) + shape("M22 -6H35L44 5H22Z", "#8fdcff") + stroke("M-46 -18V10M-28 -18V10M-10 -18V10", 4) + dot(-38, 26, 12, INK) + dot(-38, 26, 4, "#fff") + dot(32, 26, 12, INK) + dot(32, 26, 4, "#fff"))
];
