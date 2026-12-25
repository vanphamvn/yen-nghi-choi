// Ink for small things: the kit draws with a line of 4, which is too thick for a cat of 30 pixels.
// Shared by /choi/co-ai-thay/, /choi/con-som-chan/ and /choi/sau-tam-hinh/, the three games where the player has to look at an animal.
import { INK, box, dot, oval, shape, stroke, put } from "../truyen-tranh/truyen-tranh.js";

/** The same drawing with a thinner ink edge. */
export const thin = (inner, width = 2.5) => inner.replaceAll('stroke-width="4"', `stroke-width="${width}"`);
/** A spot without an edge: an eye, a pattern on a shirt. */
export const spot = (x, y, r, fill = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
/** A flat patch without an edge: a stripe, a shadow, a belly. */
export const patch = (d, fill) => `<path d="${d}" fill="${fill}"/>`;

const G = "#40561f", W = "#644629", P = "#fffdf6", K = INK;
const eyes = (x, y, r = 2.8) => spot(-x, y, r) + spot(x, y, r);

// Heads, drawn around 0,0 and about 44 wide.
const toad = dot(-13, -14, 9, "#8fae3c") + dot(13, -14, 9, "#8fae3c") + oval(0, 2, 26, 18, "#8fae3c") + patch("M-18 -8Q0 -17 18 -8L14 -2H-14Z", "#8fae3c") + dot(-13, -15, 5.5, P) + dot(13, -15, 5.5, P) + eyes(13, -15) + stroke("M-15 6Q0 15 15 6", 2.4) + spot(-20, 0, 2, G) + spot(20, -2, 2, G);
const duck = shape("M-4 -17Q0 -31 8 -26 3 -23 4 -17Z", "#f6c93c") + dot(0, 0, 20, "#f6c93c") + eyes(7, -4) + oval(0, 6, 12, 5.5, "#e0701c") + stroke("M-9 6H9", 1.6);
const cat = shape("M-19 -5 -18 -27 -4 -16ZM19 -5 18 -27 4 -16Z", "#e98b34") + oval(0, 0, 21, 18, "#e98b34") + stroke("M0 -16V-10M-7 -15V-11M7 -15V-11", 2.4, "#8f4414") + eyes(8, -2) + patch("M-3.5 3.500H3.500L0 7.500Z", "#7a1520") + stroke("M0 7Q-4 12 -8 9M0 7Q4 12 8 9", 1.8) + stroke("M-14 4-26 2M-14 8-25 11M14 4 26 2M14 8 25 11", 1.4);
const hen = dot(-7, -20, 6, "#c41f2e") + dot(0, -23, 6.5, "#c41f2e") + dot(7, -20, 6, "#c41f2e") + dot(0, 0, 20, P) + eyes(7, -4) + shape("M-4 11Q0 23 4 11Z", "#c41f2e") + shape("M-6 2H6L0 12Z", "#e0701c");
const dog = oval(0, 0, 20, 19, "#dda562") + shape("M-15 -14Q-32 -12 -27 12 -17 10 -14 -4ZM15 -14Q32 -12 27 12 17 10 14 -4Z", W) + eyes(7, -4) + oval(0, 6, 9, 7, P) + `<ellipse cx="0" cy="3" rx="4" ry="3" fill="${K}"/>` + stroke("M0 6V9Q-4 12 -6 9M0 9Q4 12 6 9", 1.5);
const rabbit = [-9, 9].map(x => oval(x, -29, 6, 17, "#f3e6c8") + `<ellipse cx="${x}" cy="-28" rx="2.600" ry="10" fill="#f0a9a6"/>`).join("") + oval(0, 0, 20, 18, "#f3e6c8") + eyes(7, -3) + patch("M-3.500 4H3.500L0 7.500Z", "#c41f2e") + box(-4, 8, 8, 6, P, 1) + stroke("M0 8V14", 1);
const turtle = oval(0, 8, 31, 20, "#8a5a2c") + stroke("M-26 5Q-20 -8 -14 -11M26 5Q20 -8 14 -11M-29 14H-18M29 14H18", 2) + oval(0, 0, 18, 17, "#b4c86a") + spot(-9, -11, 2.5, G) + spot(6, -13, 2, G) + eyes(6, -4) + stroke("M-7 6Q0 11 7 6", 2.4);
const snail = shape("M-34 20Q-30 12 -10 12L16 12Q24 10 24 -6 24 -14 32 -14 40 -14 40 -4 40 20 18 20Z", "#e2b878") + dot(-4, -2, 20, "#a3323c") + stroke("M-4 -2Q2 -8 6 0 6 10 -6 10 -18 6 -16 -6 -12 -18 2 -16", 2.6) + stroke("M29 -14 26 -26M36 -14 39 -26", 2.6) + spot(26, -27, 3.4) + spot(39, -27, 3.4) + stroke("M32 0Q36 2 38 -1", 2);

export const FACES = Object.fromEntries(Object.entries({ toad, duck, cat, hen, dog, rabbit, turtle, snail }).map(([name, face]) => [name, thin(face)]));
export const head = (name, x, y, size, turn = 0) => put(x, y, FACES[name], size, turn);
