// Dollars and Sense: ten things from a night market, a phone, and round tokens for the money.
// The tokens are plain metal (copper, silver, gold): coloured ones in a stack look like casino chips.
import { INK, YELLOW, SHOUT, WOOD, box, dot, oval, shape, cord, stroke, put, sign, tranh, sandal, burst } from "../ve.js";

const bulbs = `<path d="M-300 6Q-170 40 -40 6T220 6 480 6" fill="none" stroke="${INK}" stroke-width="4"/>` + [-250, -190, -130, -70, 30, 80, 130, 180, 260, 320, 380].map((x, at) => { const y = 22 + Math.cos((x + 170) / 130 * Math.PI) * 8; return `<circle cx="${x}" cy="${y + 10}" r="17" fill="${YELLOW}" opacity=".3"/>` + dot(x, y + 10, 8, ["#ffe56b", "#ff8fb1", "#7be0a0"][at % 3]); }).join("");
const cat = shape("M-40 -22H40V26Q0 38 -40 26Z", "#8fdcff") + oval(0, -22, 40, 11, "#dfe5f5") + shape("M-24 6Q-4 -12 16 6L28 -6V18L16 8Q-4 24 -24 6Z", "#ff8a3d") + dot(-14, 4, 2, INK);
export const ART = {
  nuoc: shape("M-30 -36H30L22 42H-22Z", "#ffcf9d") + [[-12, 32], [2, 34], [14, 30], [-6, 22], [8, 22]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="${INK}"/>`).join("") + oval(0, -36, 32, 8, "#fff") + cord("M4 -36L16 -78", SHOUT, 8) + stroke("M-18 -20l5 40", 5, "#fff"),
  ca: [[-18, -8], [18, 8]].map(([x, turn]) => put(x, 0, stroke("M0 -56V56", 6, "#b86f30") + [-34, -10, 14].map(y => dot(0, y, 14, "#ffb46b") + stroke(`M-6 ${y - 4}q5 -5 10 0`, 3)).join(""), 1, turn)).join(""),
  tron: shape("M-40 -26L-30 46H30L40 -26 26 -20 14 -28 0 -20 -14 -28 -26 -20Z", "#e9f8ff") + shape("M-32 4L-28 42H28L32 4Q0 -10 -32 4Z", "#ff8a3d") + stroke("M-20 14l16 8M0 10l16 12M-14 30l20 -4M10 32l12 -6", 4, "#fff1cf") + stroke("M-6 24l10 6M-22 24l8 6", 4, "#2f9e5f") + cord("M12 -20L34 -62M4 -20L20 -66", WOOD, 4),
  gau: dot(-24, -44, 13, WOOD) + dot(24, -44, 13, WOOD) + oval(0, 26, 32, 28, WOOD) + dot(0, -22, 33, WOOD) + oval(0, -10, 14, 10, "#ffe08a") + dot(0, -15, 4, INK) + dot(-13, -28, 5, INK) + stroke("M8 -33l10 10M18 -33l-10 10", 4) + oval(-30, 14, 10, 14, WOOD) + oval(30, 14, 10, 14, WOOD) + oval(0, 28, 15, 14, "#ffe08a"),
  dep: put(-4, -14, sandal("#ff8fb1"), .92, -10) + put(8, 24, sandal("#ff8fb1"), .92, -4) + stroke("M60 -36q9 -5 7 -14M70 -24q12 -4 13 -15", 5, YELLOW),
  qua: box(-40, -14, 80, 56, "#7b5cff") + box(-46, -30, 92, 18, "#a892ff") + sign("?", 0, 32, 46, YELLOW).replace("<text", `<text stroke="${INK}" stroke-width="8" paint-order="stroke" stroke-linejoin="round"`) + cord("M0 -30Q-34 -62 -26 -34M0 -30Q34 -62 26 -34", SHOUT, 6),
  mua: burst(40, -44, 24, YELLOW, 10) + shape("M-14 -40Q0 -56 14 -40L22 -28 44 6 30 16 24 4V46H-24V4L-30 16 -44 6 -22 -28Z", "#4fc3ff") + stroke("M0 -34V44M-8 -36Q0 -26 8 -36", 3.5) + dot(6, -8, 3, "#fff") + dot(6, 12, 3, "#fff"),
  vong: [[-34, "#7be0a0"], [0, "#ff8fb1"], [34, "#8fdcff"]].map(([x, fill]) => shape(`M${x - 6} -40H${x + 6}V-14Q${x + 14} -6 ${x + 14} 6V44H${x - 14}V6Q${x - 14} -6 ${x - 6} -14Z`, fill)).join("") + `<ellipse cx="0" cy="-2" rx="25" ry="9" fill="none" stroke="${INK}" stroke-width="13"/><ellipse cx="0" cy="-2" rx="25" ry="9" fill="none" stroke="${YELLOW}" stroke-width="6"/><ellipse cx="-44" cy="-56" rx="22" ry="8" transform="rotate(-24 -44 -56)" fill="none" stroke="${INK}" stroke-width="13"/><ellipse cx="-44" cy="-56" rx="22" ry="8" transform="rotate(-24 -44 -56)" fill="none" stroke="${SHOUT}" stroke-width="6"/>`,
  viet: put(0, 0, box(-9, -40, 18, 66, "#4fa3ff") + shape("M-9 26H9L0 46Z", "#ffe08a") + box(-11, -26, 22, 8, "#fff") + shape("M-15 -40Q-15 -62 4 -62 20 -60 17 -48L32 -44 16 -36H-15Z", YELLOW) + dot(4, -52, 2.5, INK), 1, 24) + stroke("M46 -54l14 -8M50 -40h16M44 -28l13 7", 5, "#fff"),
  meo: cat
};
const phone = put(258, 116, box(-26, -48, 52, 92, INK, 9) + `<rect x="-20" y="-38" width="40" height="70" fill="#8fdcff"/>` + sign("Tít!", 0, 4, 21), 1, 10) + stroke("M222 78q-10 -14 0 -28M206 86q-18 -24 0 -46", 6, YELLOW);
const counter = shape("M-900 168H1220V500H-900Z", WOOD) + stroke("M-900 184H1220", 4, "#8a4a1f");
/** The stall: the thing on the counter, and a phone in front of it when it is the phone that pays. */
export const stall = (id, phoned) => tranh(230, 200, put(-45, 0, bulbs + counter + put(phoned ? 104 : 160, 122, ART[id], 1.02) + (phoned ? put(-24, 0, phone) : "")));

const tower = (x, y, values) => values.map((value, at) => { const [r, fill] = value === 20 ? [24, YELLOW] : value === 10 ? [21, "#dfe5f5"] : [18, "#f0935a"]; return oval(x + (at % 2 ? 2 : -2), y - at * 11 + 6, r, 8, fill) + oval(x + (at % 2 ? 2 : -2), y - at * 11, r, 8, fill); }).join("");
const heap = tower(40, 160, [20, 10, 20, 5, 10]) + tower(88, 162, [10, 20, 10]) + dot(130, 146, 22, YELLOW) + `<circle cx="130" cy="146" r="17" fill="none" stroke="${INK}" stroke-width="2"/>` + sign(20, 130, 151, 15);
export const hero = tranh(320, 200, bulbs + counter + heap + put(8, 0, phone));
/** Which round cost more? Tokens on one side; on the other a sound that is already gone. */
export const both = tranh(320, 170, put(0, -20, heap + phone) + shape("M-900 152H1220V500H-900Z", WOOD));
