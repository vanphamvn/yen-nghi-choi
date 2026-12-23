// Paper-cut scenes, 320 × 210, in the café's colours. The words on the page say what matters in them.
import { face } from "/choi/tin-hay-xao/art.js";
const B = "#6a2028", R = "#a3202b", O = "#b3682d", G = "#40561f", L = "#7d8f3a", K = "#171a1c", W = "#644629", S = "#47525a", C = "#efe3c8", P = "#fffdf6", Y = "#f0c14b", U = "#8fb3d4", D = "#3f6f9a";
const box = (x, y, w, h, fill, r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const oval = (x, y, a, b, fill) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"/>`;
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const text = (x, y, size, fill, words) => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-family="Be Vietnam Pro,system-ui,sans-serif" font-weight="700">${words}</text>`;
const cut = inner => `<g class="cut">${inner}</g>`;
const who = (name, x, y, size) => cut(face(name).replace("<svg ", `<svg x="${x}" y="${y}" width="${size}" height="${size}" `));
const room = (wall, floor, y = 154) => box(0, 0, 320, 210, wall, 0) + box(0, y, 320, 210 - y, floor, 0) + box(0, y - 4, 320, 6, P, 0);
const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${K}" stroke-width="4"/>` + dot(x, y, 3, S);

export const SCENES = {
  phong: room("#cfd6ac", "#c98f58")
    + cut(box(226, 14, 74, 60, P) + box(232, 20, 62, 48, U, 1) + line("M263 20V68M232 44H294", P, 4))
    + line("M62 0V22", S, 4) + cut(oval(38, 24, 30, 5, W) + oval(88, 24, 30, 5, W) + dot(62, 24, 9, S)) + cut(shape("M54 28H70V52Q70 60 60 62L46 66Q40 58 48 54L54 50Z", R) + box(53, 28, 18, 7, P, 1))
    + cut(box(112, 102, 114, 9, W) + box(118, 110, 8, 58, W, 1) + box(212, 110, 8, 58, W, 1) + box(140, 96, 22, 6, B, 1))
    + cut(shape("M138 84H160L156 102H142Z", P) + shape("M149 86Q130 84 134 66 148 68 149 86 150 62 164 64 168 80 149 86Z", G) + line("M149 86V70", L, 2))
    + cut(box(180, 97, 28, 5, B, 2) + line("M194 97 200 80 186 70", B, 4) + shape("M172 76 184 58 198 72Z", Y))
    + cut(shape("M232 192Q226 160 248 146 244 126 268 124 280 106 294 122 312 128 308 150 324 166 314 192Z", D) + shape("M240 192Q246 160 274 162 300 166 296 192Z", R) + shape("M256 142Q270 128 288 142 282 156 262 156Z", Y) + shape("M288 164Q306 158 312 176L298 188Z", P) + line("M250 176Q262 170 270 178", P, 3))
    + cut(oval(67, 166, 27, 9, P) + shape("M40 166H94Q90 192 67 192 44 192 40 166Z", R) + oval(67, 166, 22, 6, "#d9a24e") + line("M52 166Q58 160 64 166T78 165", Y, 3) + line("M74 164 98 140M80 166 104 146", W, 3))
    + line("M130 188Q140 170 152 186T170 178 186 190Q170 200 156 190T138 180 128 192", K, 3.5) + line("M160 176Q172 194 150 194T178 184", K, 3.5) + cut(box(184, 180, 9, 13, P, 2)),
  banh: room("#eadcc0", "#a9b0a6", 164) + line("M0 24H320M0 54H320M0 84H320", "#d8c7a4", 2) + line("M40 0V24M120 0V24M200 0V24M280 0V24M80 24V54M160 24V54M240 24V54M40 54V84M120 54V84M200 54V84", "#d8c7a4", 2)
    + cut(box(0, 122, 320, 10, W, 0) + box(0, 132, 320, 36, "#8d5a36", 0)) + line("M80 136V166M160 136V166M236 136V166", W, 3)
    + cut(oval(174, 121, 38, 5, P) + box(144, 90, 60, 30, "#e2a9a0", 5) + shape("M144 96Q144 84 174 84 204 84 204 96 198 106 190 98 182 108 174 98 166 108 158 98 150 106 144 96Z", P) + dot(160, 84, 5, R) + dot(188, 84, 5, R) + box(171, 70, 6, 16, Y, 1) + shape("M174 60Q180 68 174 71 168 68 174 60Z", O))
    + cut(shape("M16 124Q22 108 40 114 52 98 66 114 88 108 94 124Z", P) + shape("M58 116 62 90 86 94 82 120Z", "#d9b27c") + text(72, 110, 10, W, "BỘT")) + dot(24, 104, 2.5, P) + dot(48, 96, 3, P) + dot(100, 112, 2.5, P) + dot(36, 92, 2, P)
    + cut(shape("M240 78H288Q286 98 264 98 242 98 240 78Z", K) + line("M288 82H310", K, 7)) + line("M250 72Q242 62 252 54T250 42M266 72Q258 60 268 52T266 42M280 72Q274 62 284 54", S, 4) + box(246, 100, 40, 22, S, 2) + dot(256, 111, 4, Y) + dot(276, 111, 4, Y)
    + cut([188, 178, 168, 158, 148].map((y, at) => oval(275 + (at % 2 ? 6 : -4), y, 27, 7, at % 2 ? U : P) + oval(275 + (at % 2 ? 6 : -4), y - 2, 17, 3, "#cfc4a8")).join("") + line("M268 146 262 134M284 146 292 133", S, 3))
    + cut(shape("M122 190Q124 174 140 176L144 184 138 182 134 190 128 184Z", C) + shape("M154 196Q152 182 168 180L176 188 168 188 164 196Z", C)) + oval(186, 190, 10, 5, Y),
  ho: box(0, 0, 320, 210, "#f0c398", 0) + box(0, 84, 320, 62, D, 0) + shape("M0 84Q50 58 100 84ZM210 84Q262 54 320 78V84Z", L) + box(0, 140, 320, 70, "#8fa04b", 0)
    + cut(dot(179, 62, 26, "#f7d77e")) + box(140, 84, 80, 8, "#f7d77e", 4) + box(150, 97, 60, 6, "#f7d77e", 3) + box(162, 108, 36, 5, "#f7d77e", 3) + box(146, 80, 66, 4, D, 0) + line("M96 30Q102 24 108 30 114 24 120 30M116 46Q121 41 126 46 131 41 136 46", S, 2.5)
    + cut(shape("M14 112H60L55 168H19Z", G) + box(10, 104, 54, 10, S, 3) + line("M28 122V158M38 122V158M48 122V158", L, 3) + shape("M20 104Q18 92 30 96 36 86 46 96 56 92 54 104Z", P)) + dot(66, 164, 4, R)
    + cut(shape("M112 176Q112 162 134 166 150 168 154 160L166 176Q160 194 136 194 116 194 112 176Z", Y) + line("M128 194V199M142 194V199", O, 3)) + who("duck", 138, 138, 44) + cut(shape("M166 166Q184 158 194 168 192 178 172 176Z", "#d99a4e") + line("M176 166 180 172M184 165 188 171", O, 2)) + line("M118 150 110 144M126 146 122 138", R, 3)
    + cut(wheel(252, 146, 17) + wheel(296, 146, 17) + line("M252 146 264 116H288L276 146H252M264 116 276 146M288 116 296 146M288 116 284 104H276M264 116 260 108M254 108H267", R, 4) + line("M276 146Q268 172 252 160M276 146Q284 170 292 166", K, 2.5)),
  meo: room("#dcc7a8", "#8d5a36")
    + cut(box(24, 128, 100, 40, B, 12) + box(16, 114, 20, 54, B, 9) + box(112, 114, 20, 54, B, 9)) + cut(shape("M46 160Q44 118 74 118 104 118 102 160Z", O)) + who("cat", 38, 66, 72)
    + cut(shape("M50 132 74 138V164L50 158ZM98 132 74 138V164L98 158Z", D) + shape("M53 130 74 136 95 130V133L74 139 53 133Z", P)) + cut(box(132, 86, 6, 82, W, 1) + shape("M118 88 126 64H144L152 88Z", Y))
    + cut(box(218, 48, 92, 66, K, 5) + box(224, 54, 80, 54, U, 2) + box(248, 114, 32, 8, K, 1) + box(212, 122, 104, 44, W, 3) + dot(230, 144, 3, Y) + dot(298, 144, 3, Y)) + dot(250, 82, 13, "#e2a9a0") + dot(246, 79, 2, K) + dot(254, 79, 2, K) + line("M245 86Q250 91 255 86", K, 2) + dot(284, 88, 9, L) + line("M264 66 270 62M268 80H274", R, 3) + text(286, 72, 14, R, "BÙM"),
  tho: box(0, 0, 320, 210, U, 0) + box(0, 158, 320, 52, L, 0) + cut(shape("M150 40Q140 40 142 32 146 24 156 28 162 18 174 26 186 26 184 38 180 42 150 40Z", P))
    + cut(box(196, 92, 8, 76, W, 1) + box(300, 92, 8, 76, W, 1) + box(192, 100, 120, 6, R, 2) + box(216, 100, 18, 6, P, 0) + box(252, 100, 18, 6, P, 0)) + cut(shape("M226 84Q230 60 254 64 276 68 278 86 262 92 226 84Z", C) + line("M230 82 216 90M274 84 288 90", C, 8)) + who("rabbit", 224, 12, 62) + line("M214 60 206 54M212 72 202 70M292 60 300 54", P, 3)
    + cut([[14, 184, 60, 172], [54, 190, 112, 182], [20, 170, 74, 158], [60, 168, 116, 164], [26, 154, 70, 142], [66, 150, 108, 138], [40, 138, 84, 126]].map(([a, b, c, d]) => line(`M${a} ${b}L${c} ${d}`, R, 7) + line(`M${(a * 2 + c) / 3} ${(b * 2 + d) / 3}L${(a + c) / 2} ${(b + d) / 2}`, P, 7)).join("")) + cut(box(74, 118, 44, 26, P, 2) + text(96, 137, 18, B, "× 22")),
  coc: box(0, 0, 320, 210, "#8b99a0", 0) + box(0, 172, 320, 38, "#66737a", 0) + cut(box(196, 30, 124, 146, C, 0) + shape("M180 34 258 0 320 26V38Z", B)) + cut(box(222, 56, 68, 116, W, 2) + box(230, 64, 52, 42, "#7d5a38", 1) + box(230, 116, 52, 44, "#7d5a38", 1)) + cut(box(268, 106, 20, 18, Y, 3) + `<path d="M272 106V100Q278 92 284 100V106" fill="none" stroke="${S}" stroke-width="4"/>` + dot(278, 114, 2.6, K))
    + [[30, 20], [70, 40], [120, 24], [160, 50], [24, 84], [150, 96], [172, 130], [14, 140], [100, 14], [140, 150], [180, 80], [50, 6]].map(([x, y]) => line(`M${x} ${y}L${x - 5} ${y + 15}`, "#d5e2ea", 3)).join("")
    + cut(shape("M34 92Q70 50 128 84 132 96 122 98 78 82 40 104Z", G) + line("M40 98Q80 72 122 92", L, 2.5) + line("M112 92Q118 130 106 160", L, 5)) + cut(shape("M46 176Q42 140 74 140 106 140 104 176Z", L)) + who("toad", 36, 86, 76) + oval(76, 180, 44, 5, "#4f5b61") + line("M104 156 110 150", L, 8)
};
// One piece of a scene, as a photo.
export const photo = (id, [x, y], size) => `<svg viewBox="${x} ${y} ${size} ${size}" aria-hidden="true">${SCENES[id]}</svg>`;
export const scene = id => `<svg viewBox="0 0 320 210" aria-hidden="true">${SCENES[id]}</svg>`;
export { face };
