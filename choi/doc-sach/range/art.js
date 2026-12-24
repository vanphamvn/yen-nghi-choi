// Range: four things that want to be rocked. The animals stand outside the picture and only speak.
import { INK, YELLOW, PLAQUE, CHAIR, WOOD, box, dot, oval, shape, cord, stroke, put, tranh, zed, dash } from "../ve.js";

const move = inner => `<g class="move">${inner}</g>`;
const trunk = x => shape(`M${x - 13} -400L${x - 15} 176Q${x - 20} 192 ${x - 30} 200H${x + 30}Q${x + 20} 192 ${x + 15} 176L${x + 13} -400Z`, WOOD) + stroke(`M${x - 4} 20v40M${x + 5} 84v44M${x - 5} 146v22`, 3);
const hammock = asleep => trunk(18) + trunk(302) + move(cord("M22 26L92 84M298 26L228 84", "#fff3d0", 5)
  + shape("M84 78Q160 196 236 78Q160 106 84 78Z", PLAQUE)
  + shape(asleep ? "M100 90Q110 62 160 64 212 62 220 90 196 134 160 136 122 134 100 90Z" : "M100 90Q112 50 158 46 208 48 220 90 196 134 160 136 122 134 100 90Z", YELLOW)
  + [[128, 88], [160, 78], [192, 90], [144, 110], [176, 112]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`).join("")
  + shape("M84 78Q160 196 236 78Q222 112 200 126 160 152 120 126 98 112 84 78Z", "#a3202b") + stroke("M104 104Q160 160 216 104M126 128L134 140M160 134V148M194 128L186 140", 3))
  + (asleep ? zed(196, 48, 34) : stroke("M126 34l-12 -14M160 26v-18M194 34l12 -14", 6, YELLOW));

const radish = shape("M178 84Q150 40 118 46 126 62 146 66 122 70 116 92 146 96 170 86Z", "#2f9e5f") + shape("M178 84Q206 40 240 46 232 62 212 66 236 70 242 92 212 96 186 86Z", "#2f9e5f") + shape("M178 86Q156 32 178 8 200 32 178 86Z", CHAIR)
  + shape("M136 98Q178 70 220 98 228 142 178 196 130 142 136 98Z", "#fff") + shape("M136 98Q178 70 220 98 220 108 216 114 178 94 139 114 135 108 136 98Z", "#ff8fb1") + stroke("M152 130h16M190 142h14M164 158h10", 3);
const earth = open => shape("M-400 146Q-200 132 0 142T140 138Q180 150 218 138T320 142 720 140V500H-400Z", "#9a5a2c") + (open ? oval(178, 152, 46, 12, "#4a2510") : `<g class="crack">${stroke("M138 142l-24 16M220 142l26 16M160 150l-8 20M198 150l10 20", 5)}</g>`) + [[30, 172], [84, 186], [262, 180], [300, 166], [-60, 176], [390, 180]].map(([x, y]) => oval(x, y, 9, 5, "#c98a52")).join("");
const shell = put(196, 124, shape("M-44 20Q-44 -34 0 -34T44 20Z", "#3fae5a") + stroke("M-18 18L-12 -8 12 -8 18 18M-12 -8L-20 -26M12 -8L20 -26M-42 4L-15 4M15 4L42 4", 3.5) + box(-50, 16, 100, 10, WOOD, 5), 1, 9);

const wheel = x => dot(x, 146, 24, INK) + dot(x, 146, 15, "#fff") + stroke(`M${x - 13} 146h26M${x} 133v26`, 4) + dot(x, 146, 4, YELLOW);
const cabbage = (x, y) => dot(x, y, 19, "#6cc24a") + stroke(`M${x - 11} ${y + 3}Q${x} ${y - 14} ${x + 11} ${y + 3}M${x} ${y - 6}V${y + 11}`, 3);
const cart = [[118, 62], [150, 54], [182, 58], [214, 66], [134, 38], [168, 32], [198, 40]].map(([x, y]) => cabbage(x, y)).join("") + box(90, 74, 150, 50, "#4fa3ff") + box(82, 68, 166, 14, "#8fc6ff") + cord("M246 80L292 60", WOOD, 8) + wheel(122) + wheel(208);
const mud = out => shape(out ? "M-400 176Q-60 166 20 172 60 158 96 172 200 184 320 172T720 176V500H-400Z" : "M-400 172Q-100 164 50 168 76 142 108 152 164 162 222 150 262 146 278 168 420 166 720 172V500H-400Z", "#7a4a26") + stroke("M60 184h34M130 190h50M226 184h30M-60 188h50M360 186h40", 4, "#4a2510");
const spray = [[70, 126, 9], [48, 100, 7], [30, 138, 10], [84, 92, 6], [14, 112, 5], [58, 152, 6]].map(([x, y, r]) => dot(x, y, r, "#7a4a26")).join("");

const spoon = (x, y, turn) => put(x, y, cord("M0 0V-40", "#c9d6e2", 6) + oval(0, -50, 11, 15, "#eef5fb"), 1, turn);
const knob = (x, y) => dot(x, y, 9, YELLOW);
const chest = open => box(76, 70, 200, 340, "#a85f2a") + box(64, 58, 224, 18, WOOD) + box(90, 158, 172, 46, WOOD) + knob(176, 180) + box(90, 88, 172, 56, "#3a1c0c")
  + (open ? [[104, 96, -34], [122, 88, -16], [142, 92, 8], [160, 84, -8], [178, 90, 18], [196, 84, -4], [214, 92, 26], [232, 88, 12], [248, 96, 36]].map(([x, y, turn]) => spoon(x, y, turn)).join("") + spoon(60, 34, -50) + spoon(292, 26, 48) + spoon(176, 12, 14) : "")
  + move(open ? box(72, 96, 208, 58, "#ff9a4d") + knob(176, 126) : box(92, 90, 168, 52, "#ff9a4d") + knob(176, 116));

/** Where each thing is. `over` is the tint once it has come loose. */
export const PLACE = {
  hammock: { place: "vuon", at: "22% 60%", tint: "#fff2", over: "#17206f99", draw: hammock },
  radish: { place: "ban-tra", at: "0% 30%", tint: "#fff2", draw: out => (out ? earth(true) + put(-8, -34, radish, .9) + shell + zed(248, 92, 30) + stroke("M96 92l-18 8M94 60l-20 -4M252 40l18 -10", 6, "#fff") : move(radish) + earth(false)) },
  cart: { place: "ngay", at: "30% 100%", draw: out => out ? mud(true) + spray + dash(76, 64, 96) + put(36, -20, cart, 1, -5) : move(cart) + mud(false) },
  drawer: { place: "sach", at: "16% 40%", draw: chest }
};
export const picture = (id, over) => tranh(320, 200, PLACE[id].draw(over));
export const hero = picture("hammock", false);
/** The end: the same trick four times, as four pictures on a wall. */
export const frames = Object.entries(PLACE).map(([id, { place, at, over, tint = "transparent" }]) => `<span style="--nen:url(/choi/truyen-tranh/tranh/${place}.webp);--nen-at:${at};--nen-phu:${over || tint}">${picture(id, true)}</span>`).join("");
