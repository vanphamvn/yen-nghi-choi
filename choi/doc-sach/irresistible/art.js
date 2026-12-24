// Irresistible: ten small things for the feed, one for each of its news items, and a phone that has no bottom edge.
import { INK, YELLOW, SHOUT, CHAIR, WOOD, box, dot, oval, shape, cord, stroke, put, tranh, sandal, cooker, cactus, bowl } from "../ve.js";

const thing = (ground, inner, y = 52) => `<svg viewBox="0 0 220 104" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="-200" y="-60" width="620" height="230" fill="${ground}"/>${put(110, y, inner, .92)}</svg>`;
const fish = shape("M-20 -12Q0 -28 20 -12L32 -22V2L20 -8Q0 6 -20 -12Z", "#4fa3ff") + dot(-10, -13, 2, INK);
const fan = stroke("M0 -60V-14", 7) + shape("M-8 -6Q-50 -26 -78 -10 -76 10 -8 4ZM8 -6Q50 -26 78 -10 76 10 8 4Z", WOOD) + shape("M-6 4Q-4 34 0 40 4 34 6 4Z", WOOD) + dot(0, 0, 14, YELLOW) + stroke("M-60 26q12 8 26 6M60 26q-12 8 -26 6", 4);
const snail = dot(0, -2, 34, "#ff8fb1") + stroke("M0 -2q8 -8 13 1t-6 15q-18 7 -23 -11t14 -26q26 -4 30 20", 5) + stroke("M-54 34H60", 5);
const helmet = shape("M-42 20Q-46 -34 0 -36 46 -34 44 14Q20 10 6 20Z", SHOUT) + shape("M6 20Q20 8 52 16L50 26Q26 22 6 28Z", INK) + stroke("M-28 -8Q-20 -26 0 -28", 5, "#fff") + cord("M-34 22Q-20 46 4 34", YELLOW, 4);
const nest = [[-18, -8], [16, -8], [0, -18]].map(([x, y]) => oval(x, y, 17, 22, "#fff")).join("") + shape("M-50 0H50Q42 34 0 34T-50 0Z", WOOD) + stroke("M-38 8L-10 24M-20 6L22 26M8 6L36 20M38 8L10 28", 3.5);
const umbrella = cord("M0 -30V32Q0 44 12 42T20 30", WOOD, 5) + shape("M-54 2Q-48 -44 0 -46 48 -44 54 2 42 -10 28 2 14 -10 0 2 -14 -10 -28 2 -42 -10 -54 2Z", "#7b5cff") + stroke("M0 -46Q-22 -26 -28 2M0 -46Q22 -26 28 2", 3);
const lamp = box(-8, -58, 16, 14, INK) + shape("M-34 -14Q-30 -46 0 -46T34 -14Z", CHAIR) + shape("M-34 -12H34L62 48H-62Z", "#ffe56b99") + dot(0, -8, 11, YELLOW) + stroke("M-34 22l8 -7M36 14l-9 -5M12 32l5 -9", 4);
/** In the order of WHO in book.js. */
export const THINGS = [
  thing("#ffd21a", fish + put(0, 4, bowl("#ff5b6e", WOOD), .9)), thing("#8fdcff", fan, 44), thing("#7be0a0", snail), thing("#ffc2de", cactus), thing("#ffe08a", helmet),
  thing("#ff9d5c", nest), thing("#8fdcff", umbrella), thing("#ffd21a", cooker, 56), thing("#7be0a0", put(-34, -4, sandal("#ff5b6e"), .72, -14) + put(30, 10, sandal("#ff5b6e"), .72, 8)), thing("#3b2f82", lamp)
];

const post = (y, fill) => box(112, y, 96, 58, "#fff", 4) + box(112, y, 96, 30, fill, 4) + stroke(`M122 ${y + 40}h66M122 ${y + 49}h42`, 4, "#8a83a0");
const feed = (from, to) => ["#ff8fb1", "#ffd21a", "#7be0a0", "#ff9d5c", "#8fdcff", "#c2a6ff", "#ff8fb1", "#ffd21a"].slice(0, Math.ceil((to - from) / 66)).map((fill, at) => post(from + at * 66, fill)).join("");
const down = [54, 266].map(x => cord(`M${x} 74V136M${x - 20} 116L${x} 138 ${x + 20} 116`, YELLOW, 8)).join("");
/** The cover: a phone that starts at the top and never ends. */
export const hero = tranh(320, 200, box(98, 6, 124, 600, INK, 18) + box(142, 14, 36, 5, "#5b5670", 2) + feed(28, 420) + down);
/** You stopped. The phone still runs on, above and below. */
export const running = tranh(320, 160, box(98, -500, 124, 1200, INK) + feed(-104, 300) + down);
/** The end: it lies face down, and it has an edge all around. */
export const resting = tranh(320, 170, oval(160, 142, 128, 22, "#8a4a1f") + oval(160, 134, 128, 22, WOOD) + put(158, 122, shape("M-74 0L-46 -26H78L56 0Z", "#ff8fb1") + shape("M-74 0H56V8H-74Z", INK) + stroke("M56 8L78 -18", 5) + put(-38, -13, shape("M-12 7L-2 -7H18L10 7Z", INK) + dot(-1, 1, 3, "#8fdcff") + dot(8, -2, 3, "#8fdcff"))) + put(256, 104, shape("M-17 -36H17L12 26H-12Z", "#ffb46b") + shape("M-16 -12H16L12 26H-12Z", "#ff8a3d") + dot(-15, -35, 8, YELLOW)));
