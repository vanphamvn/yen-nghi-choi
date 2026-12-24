// Make It Stick: six things that somebody forgot, on tables seen from above. The names carry the meaning.
import { INK, YELLOW, SHOUT, PLAQUE, WOOD, box, dot, oval, shape, cord, stroke, put, tranh, sandal, cooker, cactus } from "../ve.js";

const thing = (inner, scale = 1, turn = 0, x = 50, y = 50) => `<svg viewBox="0 0 100 100" aria-hidden="true">${put(x, y, inner, scale, turn)}</svg>`;
const duck = shape("M-38 8Q-26 16 -14 6 -12 -6 0 -4 -6 -32 16 -32 36 -32 34 -12 33 -4 26 0 40 8 34 24 26 36 0 36 -36 34 -38 8Z", YELLOW) + shape("M33 -22L50 -16 34 -8Z", "#ff8a3d") + dot(20, -18, 3, INK) + stroke("M-14 16Q2 28 14 12", 4);
const bread = shape("M-42 8Q-40 -16 -10 -18L26 -16 20 -6 28 0 20 8 26 18 -8 24Q-40 26 -42 8Z", WOOD) + shape("M26 -16L20 -6 28 0 20 8 26 18 38 12 33 1 39 -8Z", "#fff1cf") + stroke("M-26 -8L-18 12M-10 -12L-2 10", 5) + cord("M22 -4Q34 -10 44 -2", "#6cc24a", 4);
const racket = cord("M10 12L36 40", PLAQUE, 7) + `<ellipse cx="-9" cy="-12" rx="22" ry="29" transform="rotate(-42 -9 -12)" fill="#fff" stroke="${INK}" stroke-width="10"/><ellipse cx="-9" cy="-12" rx="22" ry="29" transform="rotate(-42 -9 -12)" fill="none" stroke="#4fa3ff" stroke-width="4"/>` + stroke("M-26 -22L4 6M-16 -32L12 -4M-30 -8L-8 12M4 -28L-26 -2M12 -18L-14 6", 2, "#8a83a0");
export const THINGS = [
  { name: "Con vịt cao su", art: thing(duck) },
  { name: "Một chiếc dép", art: thing(sandal(), .88, -58) },
  { name: "Cái nồi cơm điện", art: thing(cooker, 1, 0, 50, 54) },
  { name: "Cây xương rồng", art: thing(cactus, .94) },
  { name: "Nửa ổ bánh mì", art: thing(bread, 1, -14) },
  { name: "Vợt cầu lông", art: thing(racket) }
];

/** A food cover (lồng bàn) from above: it hides what is on the table. */
export const lid = `<svg class="lid" viewBox="0 0 100 100" aria-hidden="true">${dot(50, 50, 45, "#ff5b6e")}${stroke("M50 6V94M6 50H94M19 19L81 81M81 19L19 81", 3)}<circle cx="50" cy="50" r="30" fill="none" stroke="${INK}" stroke-width="3"/><path d="M20 36Q26 20 42 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>${dot(50, 50, 9, YELLOW)}</svg>`;

const dome = (x, y, turn) => put(x, y, shape("M-62 0Q-60 -62 0 -64 60 -62 62 0 0 16 -62 0Z", "#ff5b6e") + stroke("M-38 5Q-36 -44 -2 -62M38 5Q36 -44 2 -62M0 -64V8M-55 -26Q0 -12 55 -26", 3.5) + dot(0, -67, 8, YELLOW), 1, turn);
/** The cover: somebody lifts one food cover, and there is a thing under it. */
export const hero = tranh(320, 200, oval(160, 164, 150, 30, "#8a4a1f") + oval(160, 156, 150, 30, WOOD) + dome(66, 150, 0) + put(168, 128, duck, .95) + dome(252, 92, 24));
