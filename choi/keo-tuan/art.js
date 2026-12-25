// A glass of iced tea on the table at Yên, going down while the time runs. Beside it stands what this dare is about.
// Decoration only: the time left is also on the page as text.
import { INK, SHOUT, CHAIR, CAPTION, box, dot, shape, cord, stroke, put, sign, speech, burst, tableTop } from "../truyen-tranh/truyen-tranh.js";

const CUP = "M108 50H212L198 176H122Z";
const DRINKS = ["#ff9440", "#ffdf4d", "#8ed36b", "#ff6f7d"];
/** Where each dare happens: a painted picture of the kit, and the point of it that stays in view. */
export const PLACES = [["dem", "50% 60%"], ["ban", "50% 40%"], ["vuon", "50% 70%"], ["ban-tra", "50% 50%"]];

const said = (x, y, r, fill, inner, mirrored) => mirrored ? put(x, y, `<g transform="scale(-1 1)">${speech(0, 0, r, fill)}</g>` + inner) : speech(x, y, r, fill, inner);
const word = (words, size = 26) => sign(words, 0, size * .36, size);
const crossed = (words, size) => word(words, size) + stroke("M-27 16L27 -16", 6, SHOUT);
const dash = (x, y) => stroke(`M${x - 7} ${y}H${x + 7}`, 6);
const pencil = put(300, 128, shape("M-7 -44H7V22L0 40L-7 22Z", "#ffd21a") + box(-7, -56, 14, 13, "#ff9fb4") + shape("M-4 30L4 30L0 40Z", INK), 1, 24);

// One pair of drawings for each of the first four dares. A dare added later gets two people talking.
const BESIDE = [
  said(50, 74, 42, "#fff", dash(-22, -8) + dash(0, -8) + dash(22, -8) + dash(-11, 9) + dash(11, 9)) + said(270, 74, 40, CAPTION, word("?", 44), true),
  said(50, 74, 40, "#fff", crossed("ừ", 34)) + said(270, 74, 42, CAPTION, crossed("không", 22), true),
  said(48, 92, 34, "#fff", dash(0, 0)) + said(76, 34, 26, "#8fdcff", dash(0, 0)) + said(272, 92, 34, CAPTION, dash(0, 0), true) + said(246, 34, 26, "#ffc2de", dash(0, 0), true),
  put(48, 112, box(-38, -48, 76, 96, "#fff") + stroke("M-20 -20Q0 -27 21 -17L13 26Q-3 31 -13 24Z M-14 2Q2 -6 17 4", 3.5) + stroke("M4 -20L12 -38", 3.5), 1, -6) + pencil
];
const TALK = said(50, 74, 40, "#fff", word("…", 44)) + said(270, 74, 40, CAPTION, word("…", 44), true);

const ice = (x, y, turn) => `<rect x="${x}" y="${y}" width="24" height="22" rx="4" fill="#fff" opacity=".8" stroke="${INK}" stroke-width="3" transform="rotate(${turn} ${x + 12} ${y + 11})"/>`;

export const table = at => `<svg viewBox="0 0 320 196" preserveAspectRatio="xMidYMax meet"><defs><clipPath id="cup"><path d="${CUP}"/></clipPath></defs>
  <g class="bang">${burst(160, 92, 128, SHOUT, 15)}</g>
  ${tableTop(160, 176, 156)}<g class="beside">${BESIDE[at] || TALK}</g>
  ${cord("M172 64L190 8", CHAIR)}
  <path d="${CUP}" fill="#e9f8ff" opacity=".88"/>
  <g clip-path="url(#cup)"><g class="drink-in"><rect x="100" y="62" width="120" height="130" fill="${DRINKS[at % 4]}"/><path d="M100 62H220" stroke="${INK}" stroke-width="4"/></g>${ice(126, 150, 12)}${ice(150, 154, -8)}${ice(172, 149, 20)}</g>
  <path d="${CUP}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>${stroke("M120 64L125 116", 5, "#ffffffdd")}
  ${dot(108, 52, 17, "#ffd21a")}<circle cx="108" cy="52" r="10" fill="#fff6c4" stroke="#fff" stroke-width="3"/>
  ${box(124, 84, 72, 58, "#fff")}
  <text id="count" x="160" y="118" text-anchor="middle" font-size="38" font-weight="800" fill="${INK}"></text><text x="160" y="135" text-anchor="middle" class="unit" font-size="15" font-weight="700" fill="${INK}">giây</text></svg>`;
