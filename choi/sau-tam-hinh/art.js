// Six scenes in ink, 320 × 210. Every thing stands in the box that scenes.js gives it: the rules count what those boxes show.
// The same drawing exists twice: in colour (what the frame shows) and as a sketch without colour (what stays outside).
import { INK, YELLOW, PLAQUE, SHOUT, box, dot, oval, shape, stroke, put, sign } from "../truyen-tranh/truyen-tranh.js";
import { thin, spot, patch, head } from "../co-ai-thay/muc.js";
const SKY = "#8fdcff", PINK = "#ffb3d1", BLUE = "#3f8df0", GREEN = "#2f9e5f", LEAF = "#54c06a", WOOD = "#d98a45", DARK = "#8a4a1f", CREAM = "#fff1cf", GREY = "#c9c4d6";
const flat = (x, y, w, h, fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const rope = (d, colour, width) => stroke(d, width + 4.5) + stroke(d, width, colour);
const room = (wall, floor, y = 154) => flat(0, 0, 320, 210, wall) + box(-6, y, 332, 70, floor) + box(-6, y - 5, 332, 8, "#fff");
const wheel = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${INK}" stroke-width="5"/>` + stroke(`M${x - r} ${y}H${x + r}M${x} ${y - r}V${y + r}`, 1.2) + dot(x, y, 3, "#fff");

const DRAWN = {
  phong: room("#a5e6cd", "#eba868")
    + box(226, 14, 74, 60, "#fff") + box(232, 20, 62, 48, SKY) + stroke("M263 20V68M232 44H294", 3)
    + rope("M62 0V20", GREY, 3) + oval(36, 24, 31, 5, WOOD) + oval(90, 24, 31, 5, WOOD) + dot(62, 24, 9, "#fff") + shape("M54 30H70V52Q70 61 60 63L46 67Q39 58 48 54L54 50Z", SHOUT) + box(52, 27, 20, 8, "#fff", 1) + stroke("M55 43H69", 3, "#fff")
    + box(118, 108, 9, 62, DARK) + box(212, 108, 9, 62, DARK) + box(112, 101, 114, 10, WOOD)
    + shape("M149 86Q130 85 134 67 147 68 149 85 150 62 164 64 168 81 149 86Z", LEAF) + stroke("M149 87V72", 2) + shape("M137 84H161L157 101H141Z", "#fff") + stroke("M140 91H158", 2, SHOUT)
    + box(179, 96, 30, 6, PLAQUE, 2) + rope("M194 95 201 80 187 69", PLAQUE, 2.5) + shape("M173 78 184 59 200 73Z", YELLOW)
    + shape("M232 193Q226 160 248 146 244 126 268 124 280 113 294 122 312 128 308 150 320 166 314 193Z", "#c4a4ff") + shape("M236 193Q240 170 262 166 296 160 306 193Z", YELLOW) + stroke("M247 193Q250 180 262 176M270 193Q270 180 278 175M291 193Q290 182 295 178", 2.4, "#e59a00") + shape("M256 137 270 131Q276 137 283 131L298 137 294 149 287 147V163H265V147L258 149Z", "#fff") + stroke("M265 151H287M265 157H287", 2.4, BLUE) + shape("M290 166Q306 160 313 176L301 186Z", SHOUT) + stroke("M250 158Q246 164 247 170", 2.4)
    + shape("M41 166H93Q90 191 67 191 44 191 41 166Z", SHOUT) + oval(67, 166, 26, 8, "#ffd98a") + stroke("M50 166Q57 160 63 166T78 165", 2.4, "#d9831f") + stroke("M50 180Q67 186 84 180", 2.4, "#fff") + stroke("M73 164 92 158M78 167 94 163", 3)
    + stroke("M130 189Q140 171 152 187T170 179 184 191Q170 200 156 191T138 181 128 193", 3) + stroke("M160 177Q172 195 150 195T178 185", 3) + box(182, 179, 9, 14, "#fff", 2),
  banh: room("#fff0c9", "#b9d3d6", 166) + stroke("M0 24H320M0 54H320M0 84H320M40 0V24M120 0V24M200 0V24M280 0V24M80 24V54M160 24V54M240 24V54M40 54V84M120 54V84M200 54V84M280 54V84", 1.4, "#e5b95f")
    + box(-6, 130, 332, 38, "#f28a5b") + box(-6, 121, 332, 11, DARK) + stroke("M80 134V166M160 134V166M236 134V166", 2.4) + [70, 90, 150, 170, 226].map(x => spot(x, 150, 2.4)).join("")
    + oval(174, 121, 36, 5, "#fff") + box(145, 91, 58, 29, PINK, 5) + shape("M144 96Q144 85 174 85 204 85 204 96 198 106 190 98 182 108 174 98 166 108 158 98 150 106 144 96Z", "#fff") + dot(158, 85, 4.5, SHOUT) + dot(190, 85, 4.5, SHOUT) + box(171, 73, 6, 14, YELLOW, 1) + shape("M174 63Q180 69 174 73 168 69 174 63Z", "#ff8a1f")
    + shape("M57 116 61 91 87 95 83 120Z", "#e8b56a") + stroke("M61 97 85 100", 2.2) + shape("M15 125Q22 108 38 114 48 101 58 113 74 106 80 114 92 112 95 125Z", "#fff") + spot(24, 104, 2.5, "#fff") + spot(48, 96, 3, "#fff") + spot(36, 92, 2, "#fff") + sign("BỘT", 72, 109, 10)
    + rope("M288 83H308", "#4b4560", 4) + shape("M240 78H290Q288 98 265 98 242 98 240 78Z", INK) + stroke("M250 73Q242 63 252 55T250 43M266 73Q258 61 268 53T266 43M281 73Q275 63 285 55", 3.5, "#6d6780") + box(246, 100, 40, 21, GREY, 2) + dot(256, 111, 3.5, YELLOW) + dot(276, 111, 3.5, YELLOW)
    + stroke("M269 146 262 135M284 146 292 135", 3) + [188, 178, 168, 158, 148].map((y, at) => oval(275 + (at % 2 ? 4 : -3), y, 25, 7, at % 2 ? SKY : "#fff") + patch(`M${262 + (at % 2 ? 4 : -3)} ${y - 2}Q275 ${y - 7} ${288 + (at % 2 ? 4 : -3)} ${y - 2} 275 ${y + 2} ${262 + (at % 2 ? 4 : -3)} ${y - 2}Z`, "#b58a4a")).join("")
    + oval(182, 190, 13, 6, "#ffcf33") + shape("M122 191Q124 175 140 176L145 184 138 182 134 191 128 184Z", CREAM) + shape("M154 196Q152 182 168 180L177 188 168 188 164 196Z", CREAM),
  ho: flat(0, 0, 320, 210, "#ffb37a") + flat(0, 0, 320, 34, "#ff8f7a") + flat(0, 34, 320, 24, "#ffa27a") + shape("M-6 85Q50 56 100 85ZM210 85Q262 52 330 76V85Z", "#7a5cc0") + box(-6, 85, 332, 70, BLUE) + box(-6, 142, 332, 80, LEAF)
    + shape("M154 84A26 26 0 0 1 204 84Z", YELLOW) + stroke("M179 48V40M160 54 154 47M198 54 204 47", 3, YELLOW) + stroke("M146 93H212M156 102H202M164 111H194", 5, YELLOW) + stroke("M16 100H50M236 96H270M80 118H116M214 124H240", 2, "#bfe6ff") + stroke("M96 30Q102 24 108 30 114 24 120 30M116 46Q121 41 126 46 131 41 136 46", 2.4)
    + shape("M20 105Q18 93 30 97 36 87 46 97 56 93 54 105Z", "#fff") + stroke("M33 99 40 104", 2) + shape("M14 113H60L55 167H19Z", GREEN) + box(11, 104, 50, 10, GREY, 3) + stroke("M28 122V158M37 122V158M46 122V158", 2.6)
    + stroke("M128 192V197M142 192V197", 4) + stroke("M128 192V197M142 192V197", 2, "#ff8a1f") + shape("M111 176Q111 162 134 166 150 168 154 161L166 176Q160 193 136 193 115 193 111 176Z", "#f6c93c") + stroke("M122 176Q132 186 144 177", 2.4) + head("duck", 160, 160, .74) + shape("M168 167Q184 159 192 169 190 178 173 176Z", "#e8a55a") + stroke("M177 167 181 173M184 166 187 171", 2) + stroke("M118 151 111 145M126 147 122 142", 2.6)
    + wheel(252, 146, 17) + wheel(294, 146, 17) + rope("M252 146 264 117H287L276 146H252M264 117 276 146M287 117 294 146M287 117 283 106H275M264 117 260 108M254 107H267", SHOUT, 2.4) + stroke("M276 147Q268 165 253 158M276 147Q284 165 291 161", 2.4),
  meo: room("#ffd9a0", "#c9713f")
    + box(24, 128, 100, 40, PLAQUE, 12) + box(16, 114, 20, 54, PLAQUE, 9) + box(112, 114, 20, 54, PLAQUE, 9) + shape("M46 160Q44 118 74 118 104 118 102 160Z", "#e98b34") + head("cat", 74, 106, 1.05)
    + shape("M50 132 74 138V164L50 158ZM98 132 74 138V164L98 158Z", BLUE) + shape("M53 129 74 135 95 129V133L74 139 53 133Z", "#fff") + rope("M135 88V166", DARK, 3) + shape("M118 89 126 65H144L152 89Z", YELLOW)
    + box(249, 112, 30, 11, INK) + box(219, 49, 90, 65, INK, 5) + box(225, 55, 78, 53, SKY, 2) + box(212, 122, 104, 44, WOOD, 3) + stroke("M264 124V165", 2.4) + dot(254, 144, 3, YELLOW) + dot(274, 144, 3, YELLOW)
    + shape("M242 72 246 62 253 69ZM259 72 257 62 249 69Z", PINK) + dot(250, 83, 13, PINK) + spot(246, 80, 2) + spot(254, 80, 2) + stroke("M245 87Q250 92 255 87", 2) + shape("M286 62 289 69 297 66 294 74 301 79 293 81 294 90 286 85 279 90 280 81 272 78 279 74 276 66 283 69Z", YELLOW) + sign("BÙM", 286.500, 79, 8, SHOUT),
  tho: flat(0, 0, 320, 210, SKY) + box(-6, 160, 332, 60, LEAF) + shape("M150 40Q140 40 142 32 146 24 156 28 162 18 174 26 186 26 184 38 180 42 150 40Z", "#fff") + stroke("M20 60H60M36 72H84", 3, "#fff")
    + box(196, 92, 8, 78, DARK) + box(300, 92, 8, 78, DARK) + box(192, 100, 120, 7, SHOUT, 2) + flat(216, 102, 18, 3.500, "#fff") + flat(252, 102, 18, 3.500, "#fff")
    + rope("M232 80 217 90M273 82 288 90", "#f3e6c8", 6) + shape("M226 84Q230 60 254 64 276 68 278 86 262 92 226 84Z", "#f3e6c8") + dot(279, 78, 6, "#fff") + head("rabbit", 254, 50, .86) + stroke("M212 60 204 54M210 72 200 70M294 60 302 54", 3)
    + [[17, 184, 60, 172], [54, 190, 110, 183], [20, 170, 74, 158], [60, 168, 114, 164], [26, 154, 70, 142], [66, 150, 106, 139], [40, 138, 84, 126]].map(([a, b, c, d]) => rope(`M${a} ${b}L${c} ${d}`, SHOUT, 4.500) + stroke(`M${(a * 2 + c) / 3} ${(b * 2 + d) / 3}L${(a + c) / 2} ${(b + d) / 2}`, 4.500, "#fff")).join("") + box(74, 122, 44, 24, "#fff", 2) + sign("× 22", 96, 140, 17, PLAQUE),
  coc: flat(0, 0, 320, 210, "#7f93d6") + box(-6, 172, 332, 50, "#5a6296") + box(196, 30, 130, 144, "#fff") + shape("M180 35 258 1 326 28V39Z", PLAQUE) + box(222, 56, 68, 116, DARK, 2) + box(230, 64, 52, 40, WOOD) + box(230, 118, 52, 44, WOOD)
    + `<path d="M272 108V101Q278 92 284 101V108" fill="none" stroke="${INK}" stroke-width="5"/>` + box(267, 107, 21, 17, YELLOW, 3) + spot(277.500, 115, 2.6)
    + [[30, 20], [70, 40], [120, 24], [160, 50], [24, 84], [150, 96], [172, 130], [14, 140], [100, 14], [146, 146], [180, 80], [50, 6]].map(([x, y]) => stroke(`M${x} ${y}L${x - 5} ${y + 15}`, 3, "#d3efff")).join("")
    + oval(76, 181, 46, 6, "#8fdcff") + rope("M112 92Q118 130 106 160", LEAF, 4) + shape("M46 178Q42 140 74 140 106 140 104 178Z", "#8fae3c") + rope("M100 158 107 152", "#8fae3c", 5) + head("toad", 74, 128, 1.02) + shape("M32 94Q70 48 129 84 132 96 122 98 78 82 40 105Z", GREEN) + stroke("M40 98Q80 72 122 92", 2.4)
};
export const SCENES = Object.fromEntries(Object.entries(DRAWN).map(([id, inner]) => [id, thin(inner, 2.4).replaceAll('class="sign"', 'text-anchor="middle" font-family="\'Shantell Sans\',sans-serif" font-weight="800"')]));
// No colour at all: white paper and ink. A coloured line becomes a grey one.
const plain = inner => inner.replace(/(<text[^>]*) fill="[^"]*"/g, `$1 fill="${INK}"`).replace(/(fill|stroke)="(#[0-9a-f]+)"/g, (all, what, colour) => colour === INK ? all : `${what}="${what === "fill" ? "#fff" : "#cbc6d8"}"`);

const svg = (view, inner) => `<svg viewBox="${view}" aria-hidden="true">${inner}</svg>`;
/** One piece of a scene, as a photo. */
export const photo = (id, [x, y], size) => svg(`${x} ${y} ${size} ${size}`, SCENES[id]);
export const scene = id => svg("0 0 320 210", SCENES[id]);
export const sketch = id => svg("0 0 320 210", plain(SCENES[id]));
/** The photo in its place: what was shown has colour, the rest does not. */
export const kept = (id, [x, y], size) => svg("0 0 320 210", plain(SCENES[id]) + `<rect x="${x - 5}" y="${y - 5}" width="${size + 10}" height="${size + 10}" fill="#fff"/><svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="${x} ${y} ${size} ${size}">${SCENES[id]}</svg><rect x="${x + 2}" y="${y + 2}" width="${size - 4}" height="${size - 4}" fill="none" stroke="${INK}" stroke-width="4"/>`);
