// Behind Their Screens: the room around the phone, first from its screen side, then from behind it.
import { INK, YELLOW, SHOUT, CHAIR, WOOD, box, dot, oval, shape, cord, stroke, put, tranh, bowl, steam } from "../ve.js";

const lampAbove = cord("M160 -300V-22", INK, 2) + shape("M118 16Q124 -24 160 -26T202 16Z", CHAIR) + shape("M118 16H202L260 200H60Z", "#fff3");
/** Around the phone: supper, the film, the bed. */
export const ROOMS = {
  dinner: tranh(320, 120, shape("M-300 78H620V400H-300Z", WOOD) + put(52, 72, bowl("#4fa3ff", "#fff"), .95) + steam(52, 56) + put(270, 72, bowl(SHOUT, "#ffe08a"), .95) + steam(270, 56)),
  film: tranh(320, 120, box(-14, 4, 92, 62, INK) + `<rect x="-6" y="12" width="76" height="46" fill="#8fdcff"/>` + shape("M74 14L900 -230V300L74 58Z", "#8fdcff44").replace(/stroke="[^"]*"/, 'stroke="none"') + shape("M22 32l20 12 -20 12Z", "#fff") + box(20, 66, 24, 14, INK) + shape("M-300 80H620V400H-300Z", "#7a1520") + shape("M246 84L254 40H302L310 84Z", "#fff") + stroke("M262 42l-4 40M278 42v40M294 42l4 40", 6, SHOUT) + [[258, 36], [272, 28], [288, 30], [300, 38], [280, 40]].map(([x, y]) => dot(x, y, 10, "#ffe08a")).join("")),
  bed: tranh(320, 120, box(-6, -30, 78, 82, "#17206f") + dot(34, 4, 17, "#ffe56b") + stroke("M-6 12H72M34 -30V52", 4) + shape("M-300 96Q-80 60 60 82T320 74 620 84V400H-300Z", "#4fa3ff") + stroke("M-20 100q60 -16 120 -4M180 104q50 -14 120 -8", 4) + box(236, 30, 78, 44, "#fff", 16))
};

const glow = shape("M-8 0L50 58 108 0V-300H-8Z", "#8fdcff").replace(/stroke="[^"]*"/, 'stroke="none"');
const back = box(29, 26, 42, 66, "#ff8fb1", 9) + box(33, 31, 17, 21, INK, 5) + dot(41, 37, 3.5, "#8fdcff") + dot(41, 46, 3.5, "#8fdcff");
const flat = shape("M24 92H70L80 106H16Z", "#ff8fb1") + shape("M16 106H80V111H16Z", INK) + shape("M29 95H43L41 102H25Z", INK) + dot(33, 98, 2, "#8fdcff");
const GROUND = [["#ffb46b", shape("M-200 104H300V400H-200Z", WOOD)], ["#5b4fc4", shape("M-200 104H300V400H-200Z", "#7a1520")], ["#2c2466", shape("M-200 108Q20 90 50 104T300 100V400H-200Z", "#4fa3ff")]];
/** What the mother saw: the back of a phone, held up with the light on the other side, or lying face down. */
export const seen = (held, at) => { const [wall, ground] = GROUND[at]; return `<svg viewBox="8 14 84 106" aria-hidden="true"><path d="M-200 -300H300V400H-200Z" fill="${wall}"/>${held ? glow + stroke("M18 44q-8 14 0 28M82 44q8 14 0 28", 5, YELLOW) + back + ground : ground + flat}</svg>`; };

export const hero = tranh(320, 210, shape("M40 -40L104 60H216L280 -40Z", "#8fdcff").replace(/stroke="[^"]*"/, 'stroke="none"') + box(98, 34, 124, 260, "#ff8fb1", 24) + box(110, 46, 50, 62, INK, 14) + dot(135, 63, 10, "#8fdcff") + dot(135, 90, 10, "#8fdcff") + stroke("M76 76q-20 34 0 68M52 64q-32 46 0 92M244 76q20 34 0 68M268 64q32 46 0 92", 8, YELLOW));
/** The end: three messages float up from a phone that lies on its back. */
export const told = tranh(320, 170, shape("M106 138H204L228 160H84Z", "#8fdcff") + shape("M84 160H228V168H84Z", INK) + [[78, 96, 30, "#ff8fb1", put(0, 2, oval(0, 0, 9, 12, "#fff"))], [160, 62, 36, "#fff", box(-12, -15, 24, 29, "#ffe08a") + stroke("M-6 -6h12M-6 1h12M-6 8h7", 3)], [242, 92, 31, "#7be0a0", stroke("M-10 0a4 4 0 0 1 10 -4 4 4 0 0 1 10 4Q8 8 0 14 -8 8 -10 0", 4, SHOUT)]].map(([x, y, r, fill, inner]) => put(x, y, shape(`M${-r * .1} ${r * .7}L${r * .1} ${r * 1.4}L${r * .5} ${r * .6}`, fill) + oval(0, 0, r, r * .8, fill) + `<ellipse rx="${r - 3}" ry="${r * .8 - 3}" fill="${fill}"/>` + inner)).join(""));
