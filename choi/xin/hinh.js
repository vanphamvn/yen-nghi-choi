// Ink pictures for "Xin sao cho được?", drawn with the comic kit. Things only, never a person or an animal: "Nuôi một con mèo" is a bowl,
// a ball of wool and a box with a paw on it. Decoration only: the words are always written next to it. Every picture is a complete SVG of
// 320 × 200, because giu-keo/hinh-keo.js also draws it into the picture to keep.
import { INK, YELLOW, PLAQUE, CHAIR, CAPTION, SHOUT, WOOD, box, dot, oval, shape, cord, stroke, put, burst } from "../truyen-tranh/truyen-tranh.js";

const WHITE = "#fff", SKY = "#8fdcff", PINK = "#ffb3d1", ORANGE = "#ff9440", NIGHT = "#2b2f86", BROWN = "#8a4a1f", CREAM = "#fff3c4", GREY = "#cfc8dc", CHILD = "#c4ecff";
const svg = (...parts) => `<svg viewBox="0 0 320 200" aria-hidden="true">${parts.join("")}</svg>`;
const spot = (x, y, r, fill = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const lines = (x, y, widths, gap = 16, width = 6) => stroke(widths.map((long, at) => `M${x} ${y + at * gap}h${long}`).join(""), width);

// what somebody says: the child's bubble is blue and its tail leaves on the right, the adult's is white and leaves on the left
const talk = (x, y, w, h, child, inner = "") => put(x, y, shape(child
  ? `M22 0H${w - 22}Q${w} 0 ${w} 22V${h - 22}Q${w} ${h} ${w - 22} ${h}L${w + 4} ${h + 26}L${w - 58} ${h}H22Q0 ${h} 0 ${h - 22}V22Q0 0 22 0Z`
  : `M22 0H${w - 22}Q${w} 0 ${w} 22V${h - 22}Q${w} ${h} ${w - 22} ${h}H58L-4 ${h + 26}L22 ${h}Q0 ${h} 0 ${h - 22}V22Q0 0 22 0Z`, child ? CHILD : WHITE) + inner);
const CLOUD = "M-58 22C-86 22 -88 -10 -64 -14C-66 -42 -30 -50 -18 -34C-4 -56 34 -52 38 -28C66 -34 80 -4 60 8C62 30 34 38 22 26C8 42 -22 42 -30 26C-40 32 -52 30 -58 22Z";
const thought = (x, y, inner = "", size = 1) => put(x, y, shape(CLOUD, WHITE) + inner, size);
const lock = (x, y, size = 1) => put(x, y, stroke("M-13 -6V-18A13 13 0 0 1 13 -18V-6", 13) + stroke("M-13 -6V-18A13 13 0 0 1 13 -18V-6", 6, GREY) + box(-22, -8, 44, 34, YELLOW, 5) + spot(0, 6, 5) + stroke("M0 7V15", 5), size);
const paw = (x, y, size = 1, fill = INK) => put(x, y, `<ellipse cx="0" cy="8" rx="13" ry="11" fill="${fill}"/>` + spot(-15, -5, 5.500, fill) + spot(-5.500, -14, 6, fill) + spot(6, -14, 6, fill) + spot(15.500, -5, 5.500, fill), size);

export const ART = {
  "sinh-nhat": svg(
    stroke("M8 16Q80 58 160 22T312 18", 5), [[38, 35, SHOUT], [92, 42, YELLOW], [214, 24, SKY], [270, 27, ORANGE]].map(([x, y, fill]) => shape(`M${x - 15} ${y - 6}H${x + 15}L${x} ${y + 24}Z`, fill)).join(""),
    oval(160, 178, 104, 13, WHITE), box(84, 116, 152, 58, ORANGE, 6), shape("M84 116H236V134C226 150 214 134 204 142S186 154 176 138 156 152 146 140 126 152 116 138 96 148 84 134Z", CREAM),
    box(110, 78, 100, 38, SHOUT, 6), shape("M110 78H210V90C202 102 194 90 186 96S172 104 162 92 148 104 138 94 118 102 110 90Z", CREAM),
    box(154, 44, 12, 34, SKY, 2), shape("M160 14C172 26 170 40 160 42C150 40 148 28 160 14Z", YELLOW)),
  "ve-tre": svg(
    shape("M74 18A34 34 0 1 0 100 66A29 29 0 0 1 74 18Z", YELLOW), spot(126, 26, 4, YELLOW), spot(24, 84, 3.500, YELLOW),
    shape("M-6 176H326V206H-6Z", "#7d7a9c"), box(166, 92, 116, 84, CREAM), shape("M148 98L224 36L300 98Z", SHOUT), box(206, 120, 36, 56, WOOD, 3), box(252, 112, 20, 24, YELLOW), box(176, 112, 20, 24, YELLOW),
    dot(98, 130, 45, WHITE), [0, 1, 2, 3].map(at => put(98, 130, stroke("M0 -34V-28", 5), 1, at * 90)).join(""), shape("M98 130L98 94A36 36 0 0 1 134 130Z", CAPTION), stroke("M98 130V98", 7), stroke("M98 130H122", 8), spot(98, 130, 6)),
  "nuoi-meo": svg(
    box(28, 74, 118, 102, WOOD, 3), shape("M28 74L10 44H62L78 74Z", "#f0ad6a"), shape("M146 74L164 44H112L96 74Z", "#f0ad6a"), paw(87, 126, 1.500),
    stroke("M250 72C292 84 318 118 286 140S250 178 312 178", 6, SHOUT), dot(232, 62, 34, SHOUT), stroke("M204 50Q232 34 260 50M200 66Q232 46 264 68M210 84Q230 66 254 84M226 30Q206 58 222 94", 4),
    shape("M176 138H272L286 176H162Z", SKY), oval(224, 138, 48, 11, BROWN), [[198, 136], [214, 132], [232, 137], [248, 133]].map(([x, y]) => dot(x, y, 6, ORANGE)).join(""), paw(224, 160, .7)),
  "hoc-dan": svg(
    put(120, 122, box(-9, -128, 18, 100, BROWN) + shape("M-15 -152H15L11 -122H-11Z", INK) + shape("M0 -38C24 -44 44 -30 38 -6C36 6 50 12 52 32C54 62 30 74 0 74S-54 62 -52 32C-50 12 -36 6 -38 -6C-44 -30 -24 -44 0 -38Z", ORANGE) + dot(0, 8, 16, INK) + box(-20, 44, 40, 9, BROWN, 2) + stroke("M-4 -120V46M4 -120V46", 2.500, WHITE), 1, 28),
    put(236, 72, box(-7, -58, 14, 74, SKY, 4) + box(-10, 14, 20, 16, GREY) + shape("M-12 30H12Q16 52 0 68Q-16 52 -12 30Z", SHOUT), 1, 22), shape("M176 150C176 142 190 144 196 150S214 156 222 148Q226 160 214 166Q196 172 176 150Z", SHOUT),
    box(212, 164, 96, 20, WHITE, 4), shape("M250 160H272V188H250Z", WHITE), shape("M250 180L232 200H246L262 182Z", WHITE), shape("M268 180L288 200H274L258 182Z", WHITE)),
  "bot-hoc": svg(
    box(40, 34, 168, 146, WHITE, 5), box(40, 34, 168, 34, SHOUT, 5), [80, 168].map(x => box(x - 6, 20, 12, 28, GREY, 4)).join(""),
    [0, 1, 2, 3, 4, 5].map(at => box(56 + at % 3 * 48, 80 + (at > 2) * 48, 38, 36, at === 4 ? CAPTION : SKY, 3)).join(""), stroke("M106 130L140 162M140 130L106 162", 17), stroke("M106 130L140 162M140 130L106 162", 9, SHOUT),
    put(256, 184, stroke("M-16 -92Q0 -118 16 -92", 9) + box(-42, -94, 84, 94, CHAIR, 24) + box(-28, -44, 56, 32, YELLOW, 6) + stroke("M-28 -30H28", 4))),
  "go-cua": svg(
    box(76, 10, 126, 180, BROWN, 3), box(88, 22, 102, 168, ORANGE), box(104, 38, 70, 50, WOOD, 3), box(104, 104, 70, 68, WOOD, 3), dot(178, 98, 8, YELLOW),
    burst(246, 74, 42, YELLOW), stroke("M232 74h28M238 58l16 32M238 90l16 -32", 6), stroke("M212 130l30 16M208 26l24 -14", 7), box(98, 186, 82, 12, CHAIR, 3))
};

// the four moments on the first page, in order
export const MOMENTS = {
  "noi-thu": svg(talk(18, 18, 128, 74, false, lines(24, 28, [80, 54])), talk(168, 84, 128, 74, true, lines(24, 28, [80, 46])), stroke("M178 52Q200 30 226 48M226 48l-4 -16M226 48l-16 2M136 132Q112 152 88 134M88 134l4 16M88 134l16 -2", 6)),
  "soan-cau": svg(talk(24, 24, 190, 122, true, lines(28, 34, [134, 134], 26, 8) + stroke("M28 88h50", 8)), put(226, 104, shape("M-12 -72H12V44L0 72L-12 44Z", YELLOW) + box(-12, -92, 24, 20, PINK, 3) + shape("M-6 58H6L0 72Z", INK) + stroke("M-12 44H12", 4), 1, 32)),
  "nghe-khong": svg(thought(206, 112, [-24, 0, 24].map(x => spot(x, -4, 6.500)).join(""), 1.400), spot(292, 176, 6), burst(98, 84, 76, SHOUT, 12), stroke("M70 56L126 112M126 56L70 112", 13, WHITE)),
  "giu-keo": svg(cord("M-8 22Q60 30 86 74", SKY, 8), cord("M328 22Q260 30 234 74", ORANGE, 8), box(56, 64, 208, 116, CAPTION, 5), dot(84, 80, 7, WHITE), dot(236, 80, 7, WHITE), lines(84, 110, [112, 72], 26, 8), stroke("M84 162H170", 8), stroke("M206 134l14 16l28 -34", 11, CHAIR))
};

// The phone goes to the one who plays the adult. A worry is locked in it. swapped: the two change places, so it goes back the other way.
export const passing = swapped => {
  const shoe = (x, y, fill, turn) => put(x, y, shape("M-17 -44Q0 -58 17 -44Q22 -14 13 34Q0 46 -13 34Q-22 -14 -17 -44Z", fill) + stroke("M0 -34L-13 0M0 -34L13 0", 7, YELLOW), .9, turn);
  const way = shape("M56 74H190V42L276 98L190 154V122H56Z", YELLOW);
  return svg(`<path d="M0 0H172L148 200H0Z" fill="${CHILD}"/><path d="M172 0H320V200H148Z" fill="${PINK}"/>`, stroke("M173 -6L147 206", 15), stroke("M173 -6L147 206", 7, WHITE),
    shoe(26, 160, CHAIR, -10), shoe(64, 160, CHAIR, 8), shoe(258, 160, PLAQUE, -8), shoe(296, 160, PLAQUE, 10),
    swapped ? put(320, 0, `<g transform="scale(-1 1)">${way}</g>`) : way,
    `<g class="phone${swapped ? " returns" : ""}">${put(160, 100, box(-50, -86, 100, 172, INK, 15) + `<rect x="-41" y="-72" width="82" height="144" rx="5" fill="${NIGHT}"/>` + thought(3, -14, lock(0, -6, .950), .52) + spot(-16, 24, 5, WHITE) + spot(-24, 40, 3.500, WHITE), 1, -9)}</g>`);
};

// The deal is a board that needs two cords, one from each side of the frame. With one it hangs crooked: "có một bên giữ thì là nội quy".
// Each side is "" (nothing promised yet), "on" (it holds) or "off" (it broke). date: the trial, on a tag below.
export const board = ({ child = "", adult = "", date = false } = {}) => {
  const holds = [child, adult].filter(side => side === "on").length, turn = holds !== 1 ? 0 : child === "on" ? 13 : -13;
  const face = box(-92, -10, 184, 78, CAPTION, 5) + dot(-72, 6, 7, WHITE) + dot(72, 6, 7, WHITE) + lines(-56, 24, [112, 112, 64], 16, 6);
  const tag = date ? stroke("M0 68V78", 5) + box(-30, 77, 60, 30, WHITE, 4) + box(-30, 77, 60, 11, SHOUT, 3) + stroke("M-12 97h24", 5) : "";
  // on one cord the board turns around the hole that still hangs
  const at = holds === 1 ? put(child === "on" ? 88 : 232, 68, put(child === "on" ? 72 : -72, -6, face + tag), 1, turn) : put(160, holds ? 62 : 92, face + tag);
  const side = (state, colour, mirror) => {
    const drawn = state === "on" ? cord("M-10 6Q50 14 88 68", colour, 8) : state === "off" ? cord("M-10 6Q32 14 42 44", colour, 8) + stroke("M42 46l-9 13M44 47l1 16M47 45l10 11", 4) : "";
    return mirror ? put(320, 0, `<g transform="scale(-1 1)">${drawn}</g>`) : drawn;
  };
  return svg(at, side(child, SKY, false), side(adult, ORANGE, true));
};
