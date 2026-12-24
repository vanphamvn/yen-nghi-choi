// The four jobs in ink. Whoever orders stands outside the picture, so every joke is told by the things that are left behind:
// a swimming ring in the glass, two shaking shoes under the table. Only the café's cat is in the picture, because whoever
// strokes it has to look at it. Decoration only: the words say the same thing.
import { INK, YELLOW, PLAQUE, CHAIR, SHOUT, WOOD, CAPTION, box, dot, oval, shape, stroke, cord, put, sign, speech, burst } from "/choi/truyen-tranh/truyen-tranh.js";
import { FULL, LEVEL, tilt } from "/choi/lam-thu/rules.js";

const TEA = "#f09a2a", GLASS = "#eefaff", STEEL = "#b9c9d6", CHALK = "#fffdf6", SLATE = "#1d3b36", FUR = "#f08a33";
let clip = 0; // the strip shows several pictures at once, and each glass needs its own clip path
const plain = (x, y, w, h, fill, round = 0) => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${round}" fill="${fill}"/>`;
const line = (d, colour, width) => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const lines = (strokes, colour, width) => strokes.map(points => line("M" + points.map(([x, y]) => `${x} ${y}`).join("L") + (points.length < 2 ? "h.1" : ""), colour, width)).join("");
// Counter and floor run on past the picture on both sides, because the panel may be wider than the drawing.
const wide = (y, fill) => box(-900, y, 2120, 400, fill);
const counter = wide(150, WOOD) + plain(-900, 153, 2120, 5, "#ffffff55");
const picture = (...parts) => `<svg viewBox="0 0 320 180">${parts.join("")}</svg>`;
const drop = (x, y, size = 1) => put(x, y, shape("M0 -13Q11 3 0 9 -11 3 0 -13Z", TEA), size);
const asleep = (x, y) => put(x, y, burstless("z", 24)) + put(x + 22, y - 18, burstless("z", 18));
const burstless = (words, size) => `<text class="sign" font-size="${size}" fill="${INK}" stroke="#fff" stroke-width="5" paint-order="stroke">${words}</text>`;

// a tall iced-tea glass; splashes sets the level
const level = splashes => 144 - Math.min(splashes, FULL) * 7.4;
function tea(splashes, afloat = "") {
  const id = "tra" + clip++, top = level(splashes), cup = "M158 58H262L251 150H169Z";
  return `<clipPath id="${id}"><path d="${cup}"/></clipPath><path d="${cup}" fill="${GLASS}" opacity=".92"/>`
    + `<g clip-path="url(#${id})">${splashes ? plain(150, top, 120, 100, TEA) + stroke(`M150 ${top}H270`, 3.5) : ""}</g>${afloat}`
    + `<path d="${cup}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` + stroke("M171 72 177 134", 5, "#ffffffd9");
}
const pot = pouring => put(256, pouring ? 26 : 24, cord("M30 -10Q54 -8 48 10T24 22", PLAQUE, 6) + shape("M-40 2-66 -18-58 -26-34 -14Z", PLAQUE) + shape("M-34 -14Q-34 -18 -24 -18H22Q32 -18 32 -6V14Q32 28 18 28H-24Q-38 28 -38 14Z", PLAQUE) + box(-18, -27, 28, 10, SHOUT, 4) + stroke("M-26 -4V12", 5, "#ffffff70"), 1, pouring ? -16 : 0);
const stream = splashes => plain(188, 18, 11, level(splashes) - 18, INK) + plain(191, 18, 5, level(splashes) - 16, TEA);
/** A swimming ring, seen from the side as it floats. */
const ring = (x, y, size, colour) => put(x, y, oval(0, 0, 36, 13, colour) + shape("M-30 -7-18 -11-13 -4-26 0Z", "#fff") + shape("M30 -7 18 -11 13 -4 26 0Z", "#fff") + shape("M-7 12 -5 5H6L8 12Z", "#fff") + `<ellipse cy="-2" rx="15" ry="4.500" fill="${TEA}" stroke="${INK}" stroke-width="3.500"/>`, size);
const footprint = (x, y, turn) => put(x, y, `<path d="M0 9 -9 -7 -3 -4 0 -11 3 -4 9 -7Z" fill="${TEA}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`, 1.7, turn);

export const PICTURES = {
  tea({ splashes, pouring, done, second }) {
    if (!done) return picture(counter, tea(splashes), pouring ? stream(splashes) : "", pot(pouring));
    if (second) return picture(counter, tea(splashes), splashes === 1
      ? put(74, 112, shape("M-24 -28H24L28 38H-28Z", "#e9c9a0") + cord("M-11 -27Q0 -52 11 -27", "#fff", 3) + drop(0, 10, 1.1)) // half a drop, to go
      : put(74, 112, cord("M-32 -22Q0 -76 32 -22", STEEL, 4) + oval(0, -22, 34, 9, TEA) + shape("M-34 -22Q0 -8 34 -22L26 38H-26Z", "#8fdcff")) + drop(122, 92, .8) + drop(134, 122, .6));
    if (splashes > FULL) return picture(counter, tea(FULL, ring(210, 68, .92, SHOUT)), shape("M-900 158Q-880 146 -860 156" + "q20 -14 40 0t40 0".repeat(26) + "V600H-900Z", TEA), ring(66, 154, 1.05, YELLOW), ring(286, 160, .62, "#ff8fc0"), ring(130, 170, .55, "#8fdcff"), drop(140, 78, .8), drop(282, 90, .7));
    if (splashes > 4) return picture(counter, tea(splashes, ring(210, level(splashes) + 2, .9, SHOUT)), stroke("M132 70Q122 60 132 50M116 74Q100 60 116 44", 4), drop(140, 100, .8), drop(280, 74, .7));
    return picture(counter, tea(splashes), drop(146, 66, .9), drop(278, 84, .8), drop(136, 104, .6), footprint(112, 166, -12), footprint(76, 158, 8), footprint(38, 168, -6));
  },

  board({ strokes, done, second }) {
    const drawn = lines(strokes, CHALK, 5);
    if (!done) return picture(box(6, 5, 308, 170, WOOD, 3), box(17, 15, 286, 150, SLATE), strokes.length ? "" : line("M126 128q34-34 68 0", CHALK, 3).replace("/>", ' stroke-dasharray="2 9" opacity=".6"/>'), drawn, box(238, 162, 27, 8, "#fff", 2), box(272, 162, 18, 8, YELLOW, 2));
    // the board is on the wall, and someone who recognises nothing looks at it from outside
    if (second) return picture(counter, stroke("M107 22 134 4 161 22", 3), box(48, 20, 172, 112, WOOD, 3), box(57, 28, 154, 95, SLATE), put(59, 31, drawn, .47), put(276, 62, `<g transform="scale(-1 1)">${speech(0, 0, 34, "#fff")}</g>` + sign("?", 0, 14, 42)));
    const xs = strokes.flat().map(([x]) => x), ys = strokes.flat().map(([, y]) => y);
    // the kitchen makes exactly what was on the board
    return picture(burst(160, 84, 104, YELLOW, 15), counter, oval(160, 154, 104, 15, "#fff"), oval(160, 151, 76, 8, "#dfe9f2"), put(160 - (Math.min(...xs) + Math.max(...xs)) * .28, 147 - Math.max(...ys) * .6, lines(strokes, INK, 17) + lines(strokes, TEA, 8), .56));
  },

  table({ lift, done, second }) {
    const flat = second ? LEVEL.second : LEVEL.first, turn = tilt(lift, flat), ok = Math.abs(lift - flat) <= 1;
    const floor = wide(160, "#6a6fb0"), foot = 160 - (done && second ? flat : lift) * .87;
    const legs = side => cord(side ? `M208 ${90 + (done && second ? 0 : turn) * .84} 222 ${foot - 4}` : "M112 90 98 157", WOOD, 7); // the right leg is too short
    const cup = put(0, -34, shape("M-15 0H15L11 34H-11Z", GLASS) + shape("M-13 11H13L11 34H-11Z", TEA) + stroke("M4 10 10 -14", 4, SHOUT));
    const top = inside => put(160, 88, box(-94, -7, 188, 13, WOOD, 4) + inside, 1, turn);
    // the glass slides to the low side
    const slide = Math.max(-92, Math.min(92, turn * 11)) * .8;
    const shake = stroke("M52 66Q42 77 52 88M38 60Q24 77 38 94M268 66Q278 77 268 88M282 60Q296 77 282 94", 4, SHOUT);
    const wedge = foot < 158 ? box(202, foot, 40, 160 - foot, YELLOW) : "";
    // under the table, right in the middle: two shoes that cannot keep still
    if (done && second) return picture(floor, legs(0), wedge, legs(1), put(160, 88, box(-94, -7, 188, 13, WOOD, 4) + put(50, -7, cup)), [[134, -6], [176, 6]].map(([x, tilted]) => put(x, 158, shape("M-13 -30H4V-14Q20 -12 22 0H-15Z", SHOUT) + box(-16, -3, 40, 7, "#fff", 2) + stroke("M4 -20H-3M7 -14H0", 3, "#fff"), 1, tilted)).join(""), stroke("M112 128Q103 137 112 146M100 122Q88 137 100 152M208 128Q217 137 208 146M220 122Q232 137 220 152", 4, SHOUT));
    // the missing wedge is a shell now, and whoever lives in it is asleep
    if (done && ok) return picture(floor, legs(0), legs(1), put(224, 160, shape("M-32 0Q-32 -31 0 -31T32 0Z", CHAIR) + stroke("M-13 -27-8 0M13 -27 8 0M-29 -13H29", 3.5) + box(-37, -4, 74, 8, "#8ed36b", 3)), top(put(0, -7, cup)), asleep(262, 122));
    // it ran off the low side; someone below the picture had their mouth open
    if (done) return picture(floor, legs(0), wedge, legs(1), top(""), shape("M38 108Q22 118 24 200H42Q40 128 56 116Z", TEA), put(50, 112, cup, 1.05, -118), stroke("M78 60 70 74M90 66 84 76M104 68 100 78", 4));
    return picture(floor, legs(0), wedge, legs(1), top(put(slide, -7, cup)), second ? shake : "");
  },

  calm({ anger, done, second, bitten, fast }) {
    if (second) {
      const calmness = 3 - anger, open = fast || bitten;
      const eye = (x, wideOpen) => wideOpen ? dot(x, 0, 7, YELLOW) + stroke(`M${x} -3V3`, 4) : stroke(`M${x - 7} -1Q${x} 6 ${x + 7} -1`, 4);
      const tail = open ? "M236 122Q288 108 268 38" : "M236 126Q292 130 282 100";
      const head = put(112, done && !bitten ? 100 : 88, shape("M-33 -10-31 -46-8 -30Z", FUR) + shape("M33 -10 31 -46 8 -30Z", FUR) + oval(0, 0, 38, 32, FUR) + stroke("M0 -28V-17M-11 -26-9 -18M11 -26 9 -18", 4) + put(0, -1, eye(-15, open || anger > 2) + eye(15, open || anger > 0 && !done)) + shape("M-4 8H4L0 12Z", "#ff9fb4") + (bitten ? shape("M-13 15H13L8 27H-8Z", PLAQUE) + shape("M-9 15-6 22-3 15ZM3 15 6 22 9 15Z", "#fff") : stroke("M0 12Q-4 19-10 16M0 12Q4 19 10 16", 3)) + stroke("M-30 6-50 2M-30 13-49 16M30 6 50 2M30 13 49 16", 2.5));
      const heart = ([x, y]) => put(x, y, shape("M0 12Q-20 -2 -10 -11 -3 -15 0 -6 3 -15 10 -11 20 -2 0 12Z", SHOUT));
      return picture(bitten ? burst(112, 84, 96, YELLOW, 13) : "", wide(150, "#7a4a9c"), box(40, 126, 250, 34, "#8fdcff", 15), cord(tail, FUR, 14), shape("M96 146Q92 74 176 72 250 74 250 146Z", FUR), stroke("M168 74 164 92M188 73 186 93M208 77 208 95", 5), head, shape("M74 146Q74 130 92 130H104Q114 132 114 146Z", FUR),
        fast && !bitten ? stroke("M292 40Q302 52 296 66M306 32Q318 52 310 74", 4, SHOUT) : "", bitten ? "" : done ? asleep(170, 52) : [[186, 44], [226, 30], [44, 44]].slice(0, calmness).map(heart).join(""));
    }
    // the chair somebody else was sitting on, and how hot its owner is
    const chair = cord("M118 60 104 148M202 60 216 148M128 114 206 150M192 114 114 150", "#5c6b86", 6) + box(116, 42, 88, 36, CHAIR, 6) + stroke("M126 52H176", 4, "#ffffff66") + box(106, 104, 108, 16, CHAIR, 5);
    const size = .42 + anger * .15;
    const flame = anger ? put(160, 106, shape("M0 0Q-52 -4 -46 -48 -42 -70 -26 -84 -24 -66 -14 -62 -18 -100 10 -122 8 -96 24 -82 34 -76 32 -92 54 -64 48 -36 42 -2 0 0Z", anger > 3 ? SHOUT : "#ff7a1f") + shape("M0 -4Q-26 -6 -24 -30 -20 -48 -8 -56 -6 -42 4 -40 6 -54 14 -58 28 -34 24 -20 18 -4 0 -4Z", YELLOW), size) : "";
    const puffs = Array.from({ length: Math.max(0, anger - 1) }, (_, at) => put(at % 2 ? 236 + at * 4 : 84 - at * 4, 78 - at * 13, shape("M-16 9Q-26 7 -20 -2 -18 -13 -6 -10 2 -19 11 -10 23 -10 20 1 24 9 14 9Z", "#fff"), .8 + at * .08)).join("");
    return picture(done ? burst(160, 78, 100, YELLOW, 15) : "", wide(150, "#e0633a"), chair, flame, puffs,
      done ? put(160, 86, oval(0, 0, 16, 20, "#fff") + stroke("M-7 -8Q-10 0 -6 7", 4, "#dfe9f2")) : put(276, 112, fan, 1, fast ? -26 : 8));
  }
};
const fan = cord("M0 16V52", WOOD, 7) + shape("M-34 6Q-38 -34 0 -36 38 -34 34 6 0 32 -34 6Z", "#8ed36b") + stroke("M0 16V-26M0 16-22 -14M0 16 22 -14", 3.5);
const small = (inner, view = "0 0 160 100") => `<svg viewBox="${view}" preserveAspectRatio="xMidYMax meet">${inner}</svg>`;

// small pictures for choosing a job
export const ICONS = {
  tea: small(put(-80, 5, tea(6), .62) + put(-46, 17, pot(true), .66)),
  board: small(box(28, 8, 104, 84, WOOD, 3) + box(37, 16, 86, 68, SLATE) + line("M62 36 67 70H88L93 36zM64 48h27M78 36 90 20", CHALK, 5)),
  table: small(cord("M50 48 42 92M110 54 116 86", WOOD, 6) + put(80, 44, box(-60, -6, 120, 11, WOOD, 3) + put(28, -30, shape("M-11 0H11L8 24H-8Z", TEA)), 1, 8) + box(100, 86, 32, 11, YELLOW)),
  calm: small(put(56, 96, shape("M0 0Q-52 -4 -46 -48 -42 -70 -26 -84 -24 -66 -14 -62 -18 -100 10 -122 8 -96 24 -82 34 -76 32 -92 54 -64 48 -36 42 -2 0 0Z", SHOUT) + shape("M0 -4Q-26 -6 -24 -30 -20 -48 -8 -56 -6 -42 4 -40 6 -54 14 -58 28 -34 24 -20 18 -4 0 -4Z", YELLOW), .72) + put(122, 50, fan, .85, 12))
};
// the apron, on a hook in the kitchen
export const cover = `<svg viewBox="0 0 320 230">${stroke("M160 -400V12", 5)}${dot(160, 12, 8, STEEL)}${cord("M122 62Q126 14 160 14T198 62", PLAQUE, 7)}${cord("M98 118Q52 128 44 176M222 118Q268 128 276 176", PLAQUE, 7)}${shape("M120 56H200L210 104Q232 108 232 130V222H88V130Q88 108 110 104Z", PLAQUE)}${put(148, 140, box(-5, -42, 10, 44, YELLOW) + shape("M-5 -42H5L0 -56Z", "#fff"), 1, -6)}${put(178, 142, cord("M0 0V-34", STEEL, 5) + oval(0, -42, 9, 13, STEEL), 1, 10)}${shape("M118 138H202V176Q202 192 186 192H134Q118 192 118 176Z", SHOUT)}${stroke("M126 148H194", 3, "#ffffffb0")}</svg>`;
