// Drawings for "Đố tao đi": the answer lies under a cup that stands upside down on the table. Fixed drawings only: typed text never comes here.
import { INK, YELLOW, PLAQUE, CAPTION, box, oval, shape, stroke, put, sign } from "../truyen-tranh/truyen-tranh.js";

const svg = (width, height, inner) => `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true" font-family="Shantell Sans,sans-serif" font-weight="800" text-anchor="middle">${inner}</svg>`;
const ear = (x, y, side) => `<path d="M${x} ${y}q${side * 44} 4 ${side * 38} 40t${side * -30} 34" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M${x} ${y}q${side * 44} 4 ${side * 38} 40t${side * -30} 34" fill="none" stroke="${PLAQUE}" stroke-width="13" stroke-linecap="round"/>`;

// Upside down: the foot is on top, the wide rim rests on the table. (0, 0) is the middle of the rim.
const upsideDown = ear(58, -108, 1)
  + shape("M-52 -132Q-54 -138 -48 -138H48Q54 -138 52 -132L78 0Q0 26 -78 0Z", PLAQUE)
  + oval(0, -138, 50, 11, "#a32a37") + oval(0, -138, 32, 6, PLAQUE)
  + stroke("M-40 -112L-58 -14", 7, "#ffffff88")
  + sign("?", 6, -34, 84, YELLOW);

export const bigCup = svg(220, 180, put(100, 154, upsideDown));

// One small cup per question: upside down while it waits, the right way up with a drink in it once it is done.
const waiting = svg(44, 40, put(20, 34, ear(58, -108, 1) + shape("M-52 -138H52L78 0H-78Z", PLAQUE), .24));
const standing = svg(44, 40, put(20, 6, `<g transform="scale(1 -1)">${ear(58, -108, 1)}</g>` + shape("M-78 0H78L52 138H-52Z", "#fff") + oval(0, 0, 78, 20, "#ff9440"), .24));
export const smallCups = ({ row, done }) => done.map(() => `<i class="up">${standing}</i>`).join("") + row.map((_, at) => `<i class="${at ? "" : "now"}">${waiting}</i>`).join("");

// Handing over: a phone with the cup on its screen.
export const handOver = svg(320, 200, shape("M20 76H196V40L300 100L196 160V124H20Z", YELLOW)
  + put(150, 100, box(-52, -88, 104, 176, INK, 16) + `<rect x="-43" y="-74" width="86" height="148" rx="5" fill="${CAPTION}"/>` + put(-4, 48, upsideDown, .5), 1, -7));
