// A paper-cut café, 320 × 240, and the guests in it. A guest stands on 0,0 and is about 100 tall.
import { FACES } from "/choi/tin-hay-xao/art.js";
import { PERCHES } from "./rules.js";
const B = "#6a2028", R = "#a3202b", O = "#b3682d", G = "#40561f", L = "#7d8f3a", K = "#171a1c", W = "#644629", S = "#47525a", C = "#efe3c8", P = "#fffdf6", Y = "#f0c14b", U = "#8fb3d4", D = "#3f6f9a";
const box = (x, y, w, h, fill, r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const oval = (x, y, a, b, fill) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"/>`;
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const put = (x, y, scale, inner) => `<g transform="translate(${x} ${y}) scale(${scale})">${inner}</g>`;
const cut = inner => `<g class="cut">${inner}</g>`;
const svg = (view, inner) => `<svg viewBox="${view}" aria-hidden="true">${inner}</svg>`;

// Every shirt has a pattern, so that a stain or a tag is one detail among many.
const SHIRTS = {
  duck: [U, line("M-19 -48H19M-20 -38H20M-21 -28H21", P, 3)],
  toad: ["#e2a9a0", dot(-9, -46, 2.5, B) + dot(8, -50, 2.5, B) + dot(1, -37, 2.5, B) + dot(-12, -28, 2.5, B) + dot(12, -28, 2.5, B)],
  hen: [L, line("M-8 -58V-20M8 -58V-20", "#a9b86a", 3)],
  dog: [C, line("M0 -58V-20", W, 2) + dot(4, -48, 1.8, W) + dot(4, -38, 1.8, W) + dot(4, -28, 1.8, W)],
  plain: [C, ""]
};
const sandal = (x, colour) => box(x - 9, -6, 18, 7, W, 3.5) + line(`M${x - 5} -6L${x} -10 ${x + 6} -6`, colour, 3.5);
const THING = {
  caphe: shape("M3 -42Q10 -47 13 -40 17 -35 12 -31 10 -25 5 -30 -2 -30 0 -36 -2 -41 3 -42Z", "#80532f") + dot(-6, -27, 2, "#80532f"),
  mac: line("M23 -38 30 -30", K, 1.5) + `<g transform="rotate(14 30 -22)">${shape("M23 -26 30 -32 37 -26V-9H23Z", P) + dot(30, -27, 1.6, K) + line("M26 -20H34M26 -15H34", R, 2.4)}</g>`,
  moc: line("M12 -58 20 -66Q28 -68 28 -75 27 -82 20 -79", K, 3) + line("M-20 -52 12 -59 24 -52", K, 2.4),
  kep: `<g transform="rotate(24 -17 -60)">${box(-21, -72, 4.5, 21, Y, 1.5) + box(-15.5, -72, 4.5, 21, "#d99a2e", 1.5) + line("M-21 -62H-11", S, 2.4)}</g>`,
  giay: shape("M8 -3Q22 -9 30 -2T48 -4L49 4Q38 7 30 5T9 4Z", P) + line("M20 -5V3M31 -2V5M41 -4V4", "#b9ad90", 1.4),
  dep: ""
};
const guest = (name, thing, head = true) => {
  const [colour, pattern] = SHIRTS[name];
  return (thing === "giay" ? cut(THING.giay) : "") + line("M-8 -20V-6M9 -20V-6", W, 5)
    + cut(sandal(-10, thing === "dep" ? R : D) + sandal(11, thing === "dep" ? Y : D))
    + cut(line("M-17 -52 -24 -32M17 -52 24 -32", colour, 9) + shape("M-15 -60Q0 -64 15 -60L22 -18Q0 -13 -22 -18Z", colour) + pattern)
    + (thing && thing !== "giay" ? THING[thing] : "")
    + (head ? cut(put(0, -76, .86, FACES[name])) : "");
};

const FURS = [[O, "#8a4a1c"], ["#2b2f33", "#565d63"], ["#c9c3b5", "#8f897c"], [P, "#c9a27a"]];
function cat([x, y, way], fur) {
  const [coat, mark] = FURS[fur % FURS.length];
  return `<g class="cat" transform="translate(${x} ${y}) scale(${way} 1)">` + cut(line("M9 -4Q20 -4 17 -15", coat, 4.5) + shape("M-10 0Q-12 -18 0 -18 12 -18 11 0Z", coat) + shape("M-12 -23 -11 -34 -5 -29H1L7 -34 8 -23Z", coat) + oval(-2, -22, 10.5, 8.5, coat))
    + line("M-4 -30V-27M0 -30V-27", mark, 1.6) + dot(-6, -23, 1.5, coat === "#2b2f33" ? Y : K) + dot(2, -23, 1.5, coat === "#2b2f33" ? Y : K) + shape("M-3.5 -20H-.5L-2 -18.5Z", R) + "</g>";
}

const plant = (x, y) => cut(shape(`M${x - 9} ${y - 14}H${x + 9}L${x + 6} ${y}H${x - 6}Z`, R) + shape(`M${x} ${y - 12}Q${x - 18} ${y - 18} ${x - 12} ${y - 34} ${x} ${y - 30} ${x} ${y - 12} ${x + 2} ${y - 34} ${x + 14} ${y - 32} ${x + 16} ${y - 16} ${x} ${y - 12}Z`, G));
const cup = (x, y, fill) => shape(`M${x - 6} ${y - 11}H${x + 6}L${x + 4} ${y}H${x - 4}Z`, fill);
const backdrop = box(0, 0, 320, 240, "#e6d6b6", 0) + box(0, 150, 320, 90, "#8b979c", 0) + line("M0 176H320M0 206H320M40 150 10 240M110 150 96 240M210 150 224 240M280 150 310 240", "#7b878c", 2)
  + cut(box(206, 14, 104, 62, P, 2) + box(212, 20, 92, 54, U, 1) + shape("M212 74V58Q234 42 256 58 280 46 304 60V74Z", L)) + line("M258 20V74", P, 4)
  + cut(box(12, 47, 104, 7, W, 1)) + plant(64, 47)
  + cut(shape("M160 0H162V22H160Z", K) + shape("M143 38Q145 20 161 20 177 20 179 38Z", R)) + dot(161, 39, 5, Y)
  + cut(put(160, 142, .8, shape("M-24 0Q-22 -46 0 -46T24 0Z", B) + put(0, -58, .9, FACES.rabbit)))
  + cut(box(0, 118, 320, 8, W, 0) + box(0, 126, 320, 30, "#a45f34", 0)) + line("M54 128V154M108 128V154M162 128V154M216 128V154M270 128V154", "#7d4524", 2.5)
  + cup(127, 118, P) + cup(196, 118, Y) + cup(258, 118, R);

// `ring` marks the guest it was all about.
export function cafe(room, ring = false) {
  const x = room.guests[room.place].x;
  return svg("0 0 320 240", backdrop + room.cats.map((at, fur) => cat(PERCHES[at], fur + at)).join("")
    + room.guests.map(one => oval(one.x, 232, 27, 4, "#6d797e") + put(one.x, 231, 1, guest(one.name, one.thing))).join("")
    + (ring ? `<ellipse class="ring" cx="${x + 4}" cy="183" rx="48" ry="55" fill="none" stroke="${R}" stroke-width="5" stroke-dasharray="1 9" stroke-linecap="round"/>` : ""));
}

const stare = (x, y, r = 11) => oval(x - r, y, r * .86, r, P) + oval(x + r, y, r * .86, r, P) + dot(x - r + (160 - x) * .025, y + (75 - y) * .04, r * .42, K) + dot(x + r + (160 - x) * .025, y + (75 - y) * .04, r * .42, K);
// How it feels: one lamp, and every eye in the dark on you.
export const spotlight = (name, thing) => svg("0 0 320 150", box(0, 0, 320, 150, "#20262b", 0) + shape("M148 0H172L232 150H88Z", "#f6dc92") + oval(160, 142, 62, 9, "#fff1c2")
  + stare(38, 34) + stare(84, 74, 9) + stare(30, 112, 12) + stare(284, 30, 12) + stare(238, 68, 9) + stare(288, 108, 11) + put(160, 142, 1.32, guest(name, thing)));
// How it was: the counter's head is full of cats.
export const counting = () => svg("0 0 320 150", box(0, 0, 320, 150, "#cfd6ac", 0) + [[44, 74, 1, 0], [116, 66, -1, 1], [206, 70, 1, 2], [282, 76, -1, 0], [76, 140, -1, 3], [160, 142, 1, 0], [244, 140, 1, 1]].map(([x, y, way, fur]) => `<g transform="translate(${x} ${y}) scale(1.75)">${cat([0, 0, way], fur)}</g>`).join(""));

const CLOSE = { caphe: "-32 -66 64 48", dep: "-32 -38 64 48", mac: "-10 -52 64 48", giay: "-12 -36 64 48", moc: "-30 -88 64 48", kep: "-42 -78 64 48" };
export const close = thing => svg(CLOSE[thing], box(-60, -100, 140, 130, "#eed6b2", 0) + guest("plain", thing, false));
