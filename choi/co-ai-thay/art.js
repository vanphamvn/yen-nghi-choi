// The café in ink, 320 × 240, and the guests in it. A guest stands on 0,0 and is about 100 tall.
// The game only works if the thing is as easy to miss as it was in the first version. The change to ink made everything a little
// louder, every thing and every cat by nearly the same measure (1.1 to 1.3 times, the same room with and without each of them).
// The two pale cats have a pale edge for that reason: with an ink edge they would be far easier to find than before.
// So do not "improve" one of them alone, and do not make the room larger on the screen.
import { INK, YELLOW, PLAQUE, SHOUT, CHAIR, box, dot, oval, shape, stroke, cord, put } from "../truyen-tranh/truyen-tranh.js";
import { FACES, thin, spot, patch } from "./muc.js";
import { PERCHES } from "./rules.js";
const LINE = 1.6, FINE = 1.1, FAR = "#8a6a52"; // the edge of a guest, of something small, and the softer ink of what stands behind them
const WHITE = "#fffdf6", WOOD = "#a45f34", DARK = "#6b3f22";
const rope = (d, colour, width, edge = LINE) => stroke(d, width + edge) + stroke(d, width - edge, colour);
const svg = (view, inner, more = "") => `<svg viewBox="${view}" ${more}aria-hidden="true">${inner}</svg>`;

// Every shirt has a pattern, so that a stain or a tag is one detail among many.
const spots = (list, r, colour) => list.map(([x, y]) => spot(x, y, r, colour)).join("");
const SHIRTS = {
  duck: ["#86bdf0", stroke("M-19 -48H19M-20 -38H20M-21 -28H21", 3, WHITE)],
  toad: ["#f5a9ae", spots([[-9, -46], [8, -50], [1, -37], [-12, -28], [12, -28]], 2.5, PLAQUE)],
  hen: ["#7d8f3a", stroke("M-8 -58V-20M8 -58V-20", 3, "#a9b86a")],
  dog: ["#ffefc6", stroke("M0 -58V-20", 2, DARK) + spots([[4, -48], [4, -38], [4, -28]], 1.8, DARK)],
  plain: ["#ffefc6", ""]
};
const sandal = (x, colour) => box(x - 9, -6, 18, 7, DARK, 3.5) + stroke(`M${x - 5} -6L${x} -10 ${x + 6} -6`, 3.5, colour);
const THING = {
  caphe: patch("M3 -42Q10 -47 13 -40 17 -35 12 -31 10 -25 5 -30 -2 -30 0 -36 -2 -41 3 -42Z", "#6f4120") + spot(-6, -27, 2, "#6f4120"),
  mac: stroke("M23 -38 30 -30", 1.5) + `<g transform="rotate(14 30 -22)">${thin(shape("M23 -26 30 -32.500 37 -26V-8.500H23Z", WHITE), .6) + spot(30, -27, 1.6) + stroke("M26 -20.500H34M26 -14.500H34", 2.7, "#b8202d")}</g>`,
  moc: stroke("M12 -58 20 -66Q28 -68 28 -75 27 -82 20 -79M-20 -52 12 -59 24 -52", 3.42, "#1b1f22"),
  kep: `<g transform="rotate(24 -17 -60)">${thin(box(-20.8, -71.6, 4.4, 20.2, "#f2c230", 1.5) + box(-15.35, -71.6, 4.4, 20.2, "#d99a2e", 1.5), .75) + stroke("M-21 -62H-11", 2.4, "#4b5570")}</g>`,
  giay: thin(shape("M8 -3.500Q22 -9.500 30 -2.500T48 -4.500L49 4Q38 7.500 30 5.500T9 4.500Z", WHITE), .5) + stroke("M20 -4.500V2.500M31 -1.500V4.500M41 -3.500V3.500", 1.4, "#c4b99e"),
  dep: ""
};
const guest = (name, thing, head = true) => {
  const [colour, pattern] = SHIRTS[name];
  return (thing === "giay" ? THING.giay : "") + stroke("M-8 -20V-6M9 -20V-6", 5, DARK)
    + thin(sandal(-10, thing === "dep" ? "#c81f30" : "#3f7fc0") + sandal(11, thing === "dep" ? "#f3c552" : "#3f7fc0"), FINE)
    + rope("M-17 -52 -24 -32M17 -52 24 -32", colour, 8) + thin(shape("M-15 -60Q0 -64 15 -60L22 -18Q0 -13 -22 -18Z", colour), LINE) + pattern
    + (thing && thing !== "giay" ? THING[thing] : "")
    + (head ? put(0, -76, thin(FACES[name].replaceAll('stroke-width="2.5"', 'stroke-width="4"'), 1.9), .85) : "");
};

const FURS = [["#d0702a", "#8a4a1c"], ["#2b2f3a", "#565d73"], ["#cdc3ab", "#8f897c", "#a59d8a"], [WHITE, "#c9a27a", "#8a6a52"]];
function cat([x, y, way], fur) {
  const [coat, mark, edge = INK] = FURS[fur % FURS.length], eye = coat === "#2b2f3a" ? "#ffcf33" : INK;
  return `<g class="cat" transform="translate(${x} ${y}) scale(${way * .96} .96)">` + (rope("M9 -4Q20 -4 17 -15", coat, 5, FINE) + thin(shape("M-10 0Q-12 -18 0 -18 12 -18 11 0Z", coat) + shape("M-12 -23 -11 -34 -5 -29.500H1L7 -34 8 -23Z", coat) + oval(-2, -22, 10.5, 8.5, coat), FINE)).replaceAll(INK, edge)
    + patch("M-10 -24 -10 -31 -5 -27H1L6 -31 6 -24Z", coat) + stroke("M-4 -30V-27M0 -30V-27", 1.6, mark) + spot(-6, -23, 1.5, eye) + spot(2, -23, 1.5, eye) + patch("M-3.500 -20H-.500L-2 -18.500Z", SHOUT) + "</g>";
}

const plant = (x, y) => shape(`M${x} ${y - 12}Q${x - 18} ${y - 18} ${x - 12} ${y - 34} ${x} ${y - 30} ${x} ${y - 12} ${x + 2} ${y - 34} ${x + 14} ${y - 32} ${x + 16} ${y - 16} ${x} ${y - 12}Z`, "#3f8a3c") + shape(`M${x - 9} ${y - 14}H${x + 9}L${x + 6} ${y}H${x - 6}Z`, "#c41f2e");
const cup = (x, y, fill) => shape(`M${x - 6} ${y - 11}H${x + 6}L${x + 4} ${y}H${x - 4}Z`, fill);
const flat = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const backdrop = (flat(0, 0, 320, 240, "#f3dcae") + flat(0, 150, 320, 90, "#7f8fb8") + stroke("M0 176H320M0 206H320M40 150 10 240M110 150 96 240M210 150 224 240M280 150 310 240", 2, "#7484ae")
  + thin(box(206, 14, 104, 62, "#fff", 2) + box(212, 20, 92, 54, "#8fd0f5", 1) + shape("M213 73V58Q234 42 256 58 280 46 303 60V73Z", "#7fae3c"), 1.2) + stroke("M258 20V74", 4, "#fff")
  + thin(box(12, 47, 104, 7, DARK, 1) + plant(64, 47) + box(159.500, -5, 2, 28, INK) + shape("M143 38Q145 20 161 20 177 20 179 38Z", "#c41f2e") + dot(161, 39, 5, YELLOW), 1.2)
  + put(160, 142, thin(shape("M-24 0Q-22 -46 0 -46T24 0Z", PLAQUE), 1.4) + put(0, -58, FACES.rabbit, .88), .8)
  + thin(box(-6, 126, 332, 30, WOOD) + box(-6, 118, 332, 8, DARK), 1.2) + stroke("M54 128V154M108 128V154M162 128V154M216 128V154M270 128V154", 2.5, "#7d4524")
  + thin(cup(127, 118, "#fff") + cup(196, 118, "#ffcf33") + cup(258, 118, "#c41f2e"), FINE)).replaceAll(INK, FAR).replaceAll('stroke-width="2.5"', 'stroke-width="1.6"');

// `ring` marks the guest it was all about.
export function cafe(room, ring = false) {
  const x = room.guests[room.place].x;
  const loop = (colour, width, more) => `<ellipse ${more} cx="${x + 4}" cy="183" rx="48" ry="55" fill="none" stroke="${colour}" stroke-width="${width}"/>`;
  return svg("0 0 320 240", backdrop + room.cats.map((at, fur) => cat(PERCHES[at], fur + at)).join("")
    + room.guests.map(one => `<ellipse cx="${one.x}" cy="232" rx="27" ry="4" fill="#5f6e9c"/>` + put(one.x, 231, guest(one.name, one.thing))).join("")
    + (ring ? loop("#fff", 9, "") + loop(SHOUT, 5, 'class="ring" stroke-dasharray="10 7"') : ""));
}

// The light is off: every eye in the dark is on you. The dark itself is the painted café, behind this drawing.
const stare = (x, y, r = 11) => thin(oval(x - r, y, r * .86, r, "#fff") + oval(x + r, y, r * .86, r, "#fff"), 3) + spot(x - r + (160 - x) * .025, y + (75 - y) * .04, r * .42) + spot(x + r + (160 - x) * .025, y + (75 - y) * .04, r * .42);
const light = stroke("M160 -400V-30", 3) + shape("M140 -14Q142 -34 160 -34T180 -14Z", SHOUT) + `<path d="M144 -12H176L236 141H84Z" fill="#ffe56b" opacity=".93"/>` + `<ellipse cx="160" cy="141" rx="76" ry="9" fill="#fff6c9"/>`;
/** How it feels: one lamp, and everybody looks. `view` picks a wide or a narrow piece. */
export const spotlight = (name, thing, narrow = false) => svg(narrow ? "61 0 198 158" : "0 0 320 158", light
  + stare(38, 32) + stare(84, 66, 9) + stare(28, 112, 12) + stare(286, 28, 12) + stare(236, 62, 9) + stare(290, 104, 11) + stare(106, 22, 8) + stare(214, 18, 8) + stare(80, 118, 8) + stare(244, 116, 9) + put(160, 144, guest(name, thing), 1.32), 'preserveAspectRatio="xMidYMax meet" ');
/** How it was: the head of whoever counts is full of cats. Always seven here, whatever the room had. */
export const counting = () => svg("0 0 200 158", [[42, 66, 1, 0], [104, 62, -1, 1], [160, 70, 1, 2], [28, 146, -1, 3], [82, 142, 1, 0], [132, 146, -1, 2], [176, 142, 1, 1]].map(([x, y, way, fur]) => put(x, y, cat([0, 0, way], fur), 1.5)).join(""), 'preserveAspectRatio="xMidYMax meet" ');

const CLOSE = { caphe: "-32 -66 64 48", dep: "-32 -38 64 48", mac: "-10 -52 64 48", giay: "-12 -36 64 48", moc: "-30 -88 64 48", kep: "-42 -78 64 48" };
const PAPER = { caphe: "#ffd21a", dep: "#8fdcff", mac: "#ffb3d1", giay: "#54cf7c", moc: "#ffb02e", kep: "#b79cf0" };
export const close = thing => svg(CLOSE[thing], flat(-60, -100, 140, 130, PAPER[thing]) + guest("plain", thing, false));
