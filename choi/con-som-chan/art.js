// The things on the floor in ink, seen from above, and the strip in which a panel is as wide as the step was long.
// Decoration only: every button also has a name. The cat is here because the player has to look at it, and to touch it.
import { INK, YELLOW, PLAQUE, SHOUT, CAPTION, box, dot, oval, shape, stroke, cord, put, tableTop } from "../truyen-tranh/truyen-tranh.js";
import { thin, spot, patch, head } from "../co-ai-thay/muc.js";
const SKY = "#8fdcff", PINK = "#ffb3d1", BLUE = "#3f8df0", GREEN = "#2f9e5f", FUR = "#e98b34", MARK = "#8f4414", RED = "#d8323f";
const svg = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${thin(inner, 3)}</svg>`;
const inside = picture => picture.replace(/^<svg[^>]*>|<\/svg>$/g, "");
const turn = (deg, x, y, inner) => `<g transform="rotate(${deg} ${x} ${y})">${inner}</g>`;
const pencil = (x, y, deg, fill) => turn(deg, x, y, box(x - 22, y - 5, 36, 10, fill, 2) + shape(`M${x + 14} ${y - 5}L${x + 26} ${y}L${x + 14} ${y + 5}Z`, "#ffe3bd") + spot(x + 23, y, 1.8));

export const cat = (pats = 0) => svg(104, 72,
  cord(pats === 1 ? "M88 54Q104 42 93 24" : "M88 54Q104 58 97 65 84 70 70 65", FUR, 7) + oval(62, 50, 36, 19, FUR)
  + (pats === 2 ? patch("M44 52Q66 38 90 50 80 63 62 63 48 62 44 52Z", "#ffe9c9") + shape("M46 38Q44 25 51 24 57 25 55 38ZM78 37Q77 24 84 24 90 26 87 40Z", FUR) : stroke("M56 34V42M68 33V41M80 37V44", 4, MARK))
  + head("cat", 27, 36, .74));

export const bag = ({ cat: where, done }) => svg(120, 116,
  cord("M42 38V22Q42 7 60 7T78 22V38", PLAQUE, 6) + (where === "cap" ? head("cat", 60, 24, 1.05) : "")
  + box(14, done ? 18 : 34, 92, done ? 94 : 78, RED, 18)
  + (done ? stroke("M22 44H98", 7) + stroke("M24 44H96", 3, YELLOW) + box(89, 42, 8, 16, YELLOW, 2) : shape("M14 50Q14 34 32 34H88Q106 34 106 50L98 54H22Z", INK) + stroke("M22 50 27 41H93L98 50", 3, YELLOW))
  + box(28, 66, 64, 38, "#a81c2b", 8) + stroke("M36 77H84", 3, YELLOW) + dot(60, 91, 5, YELLOW) + box(5, 60, 11, 40, "#a81c2b", 5) + box(104, 60, 11, 40, "#a81c2b", 5));

const book = svg(84, 66, turn(-7, 42, 33, box(8, 8, 68, 50, BLUE, 3) + box(8, 8, 10, 50, "#1f5fb5", 2) + box(26, 17, 42, 17, "#fff", 2) + stroke("M32 25.500H40M36 21.500V29.500M46 25.500H54M59 22 64 29M64 22 59 29", 2.2) + dot(47, 46, 6, YELLOW)));
const pad = svg(90, 66, turn(4, 45, 33, box(8, 7, 74, 52, "#fff", 3) + box(8, 7, 74, 13, GREEN, 3) + stroke("M18 30H72M18 39H72M18 48H54", 2.2, "#7fb6e8") + box(26, 10, 38, 7, "#fff", 1)));
const bottle = full => svg(56, 80, box(17, 4, 22, 13, GREEN, 3) + shape("M16 18H40Q48 24 48 34V68Q48 76 40 76H16Q8 76 8 68V34Q8 24 16 18Z", "#f2fbff") + (full ? patch("M10 40Q18 34 28 40T46 40V68Q46 74 40 74H16Q10 74 10 68Z", BLUE) + stroke("M10 40Q18 34 28 40T46 40", 2) : stroke("M17 34V62", 4, "#b5dcf0")) + box(17, 49, 22, 12, "#fff", 2));
const coat = folds => folds === 0
  ? svg(90, 84, shape("M34 8Q45 1 56 8L83 26 74 45 66 41V80H24V41L16 45 7 26Z", YELLOW) + shape("M34 8Q45 25 56 8 45 1 34 8Z", "#e0a500") + stroke("M45 21V79", 2.4) + spot(51, 38, 2.8) + spot(51, 54, 2.8))
  : folds === 1 ? svg(90, 84, box(18, 16, 54, 58, YELLOW, 6) + shape("M18 22L72 42V56L18 38Z", "#e0a500") + spot(60, 65, 2.8))
  : svg(90, 84, shape("M66 38 85 25 79 48Z", "#e0a500") + box(14, 34, 60, 34, YELLOW, 6) + stroke("M15 46H73M15 57H73", 2.4));
const pillow = svg(100, 66, shape("M10 12Q50 3 90 12 97 33 90 54 50 63 10 54 3 33 10 12Z", "#fff") + shape("M19 19Q50 12 81 19 87 33 81 47 50 54 19 47 13 33 19 19Z", PINK) + [30, 50, 70].map(x => spot(x, 27, 3.2, SHOUT) + spot(x - 8, 40, 3.2, SHOUT)).join(""));
const hat = svg(88, 62, shape("M44 5 85 50Q44 62 3 50Z", "#ffe0a8") + stroke("M44 8 24 53M44 8 44 56M44 8 64 53M30 24Q44 30 58 24M18 38Q44 48 70 38", 1.8, "#a8651d") + stroke("M22 54Q44 66 66 54", 3.5, SHOUT));
const shoes = svg(92, 62, [[-12, 24, 33], [10, 66, 30]].map(([deg, x, y]) => turn(deg, x, y, box(x - 15, y - 25, 30, 51, SKY, 14) + cord(`M${x - 9} ${y + 3} ${x} ${y - 13} ${x + 9} ${y + 3}`, SHOUT, 2))).join(""));
const paints = spill => svg(92, 66, box(14, 22, 60, 38, "#a81c2b", 4) + (spill ? turn(-24, 14, 20, box(12, 10, 60, 11, SHOUT, 3)) + box(20, 28, 48, 26, "#ffe9c9", 2) + [[60, 20, 24, GREEN], [66, 42, 70, BLUE], [30, 57, -8, "#ff8a1f"]].slice(spill - 1).map(at => pencil(...at)).join("") + [GREEN, BLUE].slice(0, spill - 1).map((fill, at) => pencil(42, 35 + at * 12, 0, fill)).join("") : box(14, 14, 60, 14, SHOUT, 4) + [dot(30, 44, 6, YELLOW), dot(44, 44, 6, SKY), dot(58, 44, 6, "#54cf7c")].join("")));
export const pen = svg(84, 40, turn(-14, 42, 20, box(10, 13, 52, 14, BLUE, 4) + shape("M62 13 78 20 62 27Z", "#fff") + spot(75, 20, 2.2) + box(10, 13, 13, 14, INK, 4) + stroke("M27 17H46", 3, "#fff")));

export const draw = { sach: () => book, tap: () => pad, binh: s => bottle(s.full), ao: s => coat(s.folds), mau: s => paints(s.spill), goi: () => pillow, non: () => hat, dep: () => shoes, meo: s => cat(s.pats), cap: bag };

// One panel per step. The colour comes back in the list next to it.
export const COLOURS = { sach: "#9fc6ff", meo: "#ffc48a", but: "#d3b8ff", binh: "#c4f0ff", ao: "#fff3b0", mau: PINK, khoa: "#ff9a9a" };
const STEP = { sach: book, meo: cat(0), but: pen, binh: bottle(true), ao: coat(0), mau: paints(1), khoa: bag({ cat: "di", done: true }) };
const panel = (step, seconds) => `<i class="${seconds == null ? "unknown" : ""}" style="--s:${seconds ?? 0};--c:${COLOURS[step]}">${STEP[step]}</i>`;
/** The steps as a strip of panels on one scale: a long step is a wide panel. */
export const strip = rows => rows.map(({ step, seconds }) => panel(step, seconds)).join("");
export const guessed = `<i style="--s:1;--c:${CAPTION}">${bag({ cat: "di" })}</i>`;

const still = (view, inner) => `<svg viewBox="${view}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${inner}</svg>`;
const at = (picture, x, y, size, deg = 0) => put(x, y, inside(picture), size, deg);
/** The start: a bag that is still empty, and what has to go in. */
export const cover = still("0 0 320 190", tableTop(160, 168, 154) + at(bottle(false), 236, 74, 1.25) + at(bag({ cat: "di" }), 84, 22, 1.28) + at(pad, 14, 106, .95, 4) + at(pen, 60, 146, .7));
/** The end of a morning: the bag is shut. */
export const packed = still("0 0 320 190", tableTop(160, 168, 154) + at(bag({ cat: "di", done: true }), 76, 6, 1.4));
