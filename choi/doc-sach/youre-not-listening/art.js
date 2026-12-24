// You're Not Listening: what Cóc tells about, drawn with things only. Decoration: the words on the page say the same.
import { INK, YELLOW, SHOUT, CHAIR, WOOD, box, dot, oval, shape, cord, stroke, put, sign, speech, tranh, zed, sandal } from "../ve.js";

const foot = (x, y, turn) => put(x, y, [[7, "#fff"], [0, INK]].map(([more, colour]) => stroke("M0 0L16 -9M0 0L19 1M0 0L15 11M0 0L-9 0", 5 + more, colour)).join(""), 1, turn);
const straw = stroke("M-40 -10L-14 -34M-30 -4L4 -34M-8 -8L28 -30M30 -8L6 -36M44 -8L22 -34M-46 -16L-2 -26M50 -14L8 -24", 9, INK) + stroke("M-40 -10L-14 -34M-30 -4L4 -34M-8 -8L28 -30M30 -8L6 -36M44 -8L22 -34M-46 -16L-2 -26M50 -14L8 -24", 4, YELLOW);
const door = box(214, -40, 84, 196, WOOD) + box(226, -24, 60, 74, "#8fdcff") + dot(226, 84, 6, YELLOW);

/** The four parts of the story: the painted place behind each one, and the things in front of it. */
export const STORY = {
  one: { place: "ngay", at: "36% 100%", tint: "#fff3", draw: () => door + oval(140, 168, 132, 24, "#ff8a3d") + oval(140, 166, 112, 17, "#ffb46b") + put(88, 160, sandal(), .95, -6)
    + `<ellipse cx="196" cy="163" rx="44" ry="17" fill="#ffffffaa" stroke="${INK}" stroke-width="4" stroke-dasharray="9 9"/>` + sign("?", 196, 174, 32, SHOUT) },
  prints: { place: "san", at: "46% 60%", draw: () => shape("M236 -60C204 -10 262 40 214 96 190 128 214 170 200 214H360V-60Z", "#4fc3ff") + stroke("M254 26q12 -8 24 0t24 0M240 92q12 -8 24 0t24 0M252 158q12 -8 24 0t24 0", 5, "#fff")
    + [[22, 176, -24], [58, 150, -30], [84, 162, -18], [118, 128, -34], [142, 138, -20], [170, 100, -36], [192, 106, -16]].map(([x, y, turn]) => foot(x, y, turn)).join("") },
  nest: { place: "vuon", at: "30% 90%", tint: "#fff3", draw: () => shape("M-20 210Q60 160 160 172T340 168V230H-20Z", "#3fae5a") + put(152, 150, straw + sandal() + shape("M-34 -12Q-30 -40 -14 -34 -4 -52 12 -38 34 -44 34 -14 0 -2 -34 -12Z", CHAIR) + stroke("M-30 -14Q0 -26 32 -16M-14 -32L-8 -18M12 -37L10 -20", 3), 1.75) + zed(216, 66, 34) },
  rain: { place: "vuon", at: "70% 60%", tint: "#17206fb8", draw: () => cord("M-10 34Q60 6 150 28M60 22Q84 -8 112 -14", WOOD, 13) + shape(`M-420 162${"q20 -14 40 0".repeat(30)}V460H-420Z`, "#2f8fe0") + put(204, 156, shape("M-54 -16H54Q46 26 0 26T-54 -16Z", WOOD) + stroke("M-46 -4L38 10M-38 14L44 -4M-20 22L20 -12", 3) + stroke("M-62 -18Q0 -4 62 -18M-56 -22L-30 -10M34 -10L58 -26", 6, YELLOW), 1, 10)
    + stroke(Array.from({ length: 17 }, (_, at) => -360 + at * 42).map((x, at) => `M${x} ${-14 + at % 3 * 30}l-11 30M${x - 20} ${54 + at % 2 * 26}l-9 24`).join(""), 5, "#c5efff") }
};
export const scene = name => tranh(320, 200, STORY[name].draw());

/** A round glass pot. Everything that was swallowed floats in its belly. */
export const belly = full => `<svg viewBox="0 0 96 84" aria-hidden="true">${cord("M20 34Q2 26 5 10", "#8fdcff", 7) + cord("M74 30Q96 26 92 46T72 60", "#8fdcff", 6) + box(34, 4, 28, 12, "#7a1520", 5)}<ellipse cx="48" cy="47" rx="34" ry="32" fill="#e9f8ff" stroke="${INK}" stroke-width="4"/>${[[36, 58], [59, 58], [37, 37], [59, 36]].slice(0, full).map(([x, y]) => dot(x, y, 10, YELLOW) + stroke(`M${x - 4} ${y}h8`, 3)).join("")}${stroke("M24 40Q26 28 34 23", 4, "#fff")}</svg>`;

/** The cover: his small story, and your big one in front of it. */
export const hero = tranh(320, 200, put(84, 158, sandal(), 1.1, -6) + speech(96, 74, 62, "#fff", put(0, 0, sandal(), .7))
  + put(214, 104, shape("M-96 8A24 24 0 0 1 -80 -34 30 30 0 0 1 -34 -62 34 34 0 0 1 26 -64 30 30 0 0 1 76 -40 26 26 0 0 1 98 4 26 26 0 0 1 72 44 32 32 0 0 1 22 62 34 34 0 0 1 -36 62 28 28 0 0 1 -80 44 22 22 0 0 1 -96 8Z", YELLOW) + dot(74, 78, 11, YELLOW) + dot(92, 98, 7, YELLOW) + sign("Mình cũng", 0, -30, 25) + sign("vậy nè!", 0, -4, 25) + put(0, 34, sandal("#ff5b6e"), .95)));

/** The end: the four parts in a row. A part that was talked over stays covered. */
export const strip = heard => Object.values(STORY).map(({ draw, place, at, tint = "transparent" }, index) => `<span class="${heard[index] ? "" : "lost"}" style="--nen:url(/choi/truyen-tranh/tranh/${place}.webp);--nen-at:${at};--nen-phu:${tint}">${heard[index] ? tranh(320, 200, draw()) : ""}</span>`).join("");
/** Cóc has one sandal left. */
export const alone = tranh(320, 130, put(160, 92, sandal(), 1.5, -5));
