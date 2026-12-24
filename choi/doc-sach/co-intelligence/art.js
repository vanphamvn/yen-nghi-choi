// Co-Intelligence: the machine that takes any job, the five jobs, and the wall it builds.
import { INK, YELLOW, SHOUT, WOOD, box, dot, oval, shape, cord, stroke, put, tranh } from "../ve.js";

const lime = (x, y, r) => dot(x, y, r, "#a6e22e") + stroke(`M${x - r * .4} ${y - r * .3}q${r * .2} -${r * .4} ${r * .6} -${r * .3}`, 2.5, "#fff");
const icon = inner => `<svg viewBox="-32 -32 64 64" aria-hidden="true">${inner}</svg>`;
export const ICONS = {
  dem: icon(lime(-12, -10, 13) + lime(14, -8, 13) + lime(0, 14, 13)),
  ten: icon(cord("M4 -16L10 -30", SHOUT, 4) + shape("M-17 -18H17L12 27H-12Z", "#a6e22e") + box(-25, -6, 50, 18, "#fff") + stroke("M-16 3H16", 4)),
  cau: icon(box(-28, -18, 56, 36, "#fff") + stroke("M-19 -6H19M-19 6H2", 4) + stroke("M10 7h8", 5, SHOUT)),
  tho: icon(put(0, 0, box(-24, -28, 48, 56, "#ffe08a") + stroke("M-14 -18H12M-14 -9H4", 4) + oval(0, 16, 8, 6, SHOUT) + [[-11, 7], [0, 2], [11, 7]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${SHOUT}" stroke="${INK}" stroke-width="2.5"/>`).join(""))),
  dich: icon(box(-20, -29, 40, 58, "#fff") + box(-20, -29, 40, 14, "#4fa3ff") + stroke("M-11 -5H11M-11 6H6M-11 17H9", 4))
};
/** Seven limes in a row, to be counted again. */
export const seven = `<svg viewBox="0 0 230 34" preserveAspectRatio="xMinYMid" aria-hidden="true">${[0, 1, 2, 3, 4, 5, 6].map(at => lime(18 + at * 31, 17, 12)).join("")}</svg>`;

// a grey box with a slot, a dial and two lamps: a thing, not somebody
const works = stroke("M-26 -56L-34 -76", 4) + dot(-35, -78, 6, SHOUT) + box(-52, -56, 104, 100, "#dfe5f5", 8) + box(-40, -44, 80, 34, INK, 5) + stroke("M-28 -27q7 -14 14 0t14 0 14 0 14 0", 5, "#7be0a0")
  + dot(-32, 8, 9, YELLOW) + dot(-8, 8, 9, "#7be0a0") + dot(28, 8, 14, "#fff") + stroke("M28 8l7 -8", 4) + box(-34, 26, 68, 9, INK) + box(-44, 44, 20, 9, INK) + box(24, 44, 20, 9, INK);
export const machine = `<svg viewBox="-60 -90 120 146" aria-hidden="true">${works + shape("M-24 30H24V52L16 46 8 52 0 46 -8 52 -16 46 -24 52Z", "#fff")}</svg>`;

const wall = (x, w, top) => { let bricks = `<rect x="${x}" y="${top}" width="${w}" height="${210 - top}" fill="#d9482b"/>`; for (let y = top, row = 0; y < 206; y += 16, row++) bricks += stroke(`M${x} ${y}h${w}M${x + (row % 2 ? w * .3 : w * .65)} ${y}v16`, 3); return bricks + stroke(`M${x} 214V${top}H${x + w}V214`, 5); };
export const hero = tranh(320, 210, `<path d="M-900 108H1220" stroke="${INK}" stroke-width="6" stroke-dasharray="16 12"/>` + wall(136, 46, 184) + wall(182, 46, 66) + wall(228, 46, 180) + wall(274, 46, 38) + put(64, 156, works, .98));
