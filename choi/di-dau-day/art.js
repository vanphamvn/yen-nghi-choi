// Drawings for "Đi đâu đây?": the places, the helmets, the map. Things only: no people, no animals. Made as text, so tests can load it.
import { INK, YELLOW, SHOUT, PLAQUE } from "../truyen-tranh/truyen-tranh.js";

const pen = width => `stroke="${INK}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"`, S = pen(3), N = `fill="none" ${S}`;
const PLACES = {
  bien: `<path d="M3 50Q32 40 61 50V60H3z" fill="#ffe3a0" ${S}/><path d="M34 14L41 53" ${pen(5)}/><path d="M7 30C8 12 28 3 43 8C56 12 62 24 60 33L47 28L34 33L21 28z" fill="#fff" ${S}/><path d="M21 28C20 18 26 9 33 7C40 12 46 20 47 28L34 33z" fill="${SHOUT}" ${S}/><path d="M12 55q5-4 10 0" ${N}/>`,
  cho: `<path d="M16 30Q14 7 32 7T48 30" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M16 30Q14 7 32 7T48 30" fill="none" stroke="#ff8a1f" stroke-width="3"/><path d="M12 32Q8 18 18 17Q20 10 27 15Q34 14 32 32z" fill="#38b45c" ${S}/><path d="M36 33L46 12Q53 12 52 18L45 34z" fill="#ffb02e" ${S}/><path d="M5 30H59L52 58H12z" fill="#ff5f8f" ${S}/><path d="M9 39H55M11 48H53M22 31L25 57M32 31V57M42 31L39 57" stroke="${INK}" stroke-width="2.4"/>`,
  che: `<path d="M40 22L52 3" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M40 22L52 3" stroke="#cfd8e8" stroke-width="3" stroke-linecap="round"/><path d="M13 17H51L45 55Q32 61 19 55z" fill="#fff" ${S}/><path d="M17 43H47L45 55Q32 61 19 55z" fill="#7b2d1e" ${S}/><path d="M15.500 32H48.500L47 43H17z" fill="#46c06a" ${S}/><path d="M10 20Q14 7 24 12Q32 4 40 12Q51 9 54 20Q32 29 10 20z" fill="#e6f7ff" ${S}/><circle cx="25" cy="38" r="2.500" fill="#fff"/><circle cx="36" cy="37" r="2.500" fill="#fff"/>`,
  xeo: `<ellipse cx="32" cy="46" rx="29" ry="12" fill="#fff" ${S}/><path d="M6 44C6 20 26 10 40 13C53 16 60 30 57 44Q32 54 6 44z" fill="#ffc62e" ${S}/><path d="M6 44C14 38 20 46 27 40S42 46 57 44" ${N}/><path d="M22 24l4 4M36 20l2 5M46 27l-3 4M17 33l4 2" stroke="#b86a12" stroke-width="3" stroke-linecap="round"/><path d="M42 50Q46 40 54 42Q62 46 55 52Q48 57 42 50z" fill="#38b45c" ${S}/>`,
  banh: `<circle cx="32" cy="32" r="27" fill="#fff" ${S}/><path d="M32 20L43 28L39 41H25L21 28z" fill="${INK}" ${S}/><path d="M32 20V6M43 28L57 24M39 41L47 53M25 41L17 53M21 28L7 24" ${N}/><path d="M24 7Q32 12 40 7L32 5zM58 24L58 38L53 32zM6 24L6 38L11 32zM46 54L36 58L41 51zM18 54L28 58L23 51z" fill="${INK}"/>`,
  sach: `<path d="M8 45H54V58H8Q3 51 8 45z" fill="#2f7de1" ${S}/><path d="M14 48H54V55H14z" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M12 31H58V45H12Q7 38 12 31z" fill="${YELLOW}" ${S}/><path d="M18 34.500H58V41.500H18z" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M14 8L50 14L47 31L10 25Q8 15 14 8z" fill="${PLAQUE}" ${S}/><path d="M22 16L39 19" stroke="${YELLOW}" stroke-width="4" stroke-linecap="round"/>`,
  phim: `<path d="M10 26Q4 16 15 15Q17 5 27 10Q34 2 41 10Q52 6 52 17Q61 19 54 27z" fill="#fff3c2" ${S}/><path d="M23 18q4-4 7 0M37 17q4-3 7 1" ${N}/><path d="M9 25H55L49 60H15z" fill="#fff" ${S}/><path d="M18.500 25H27.500L28.500 60H21.500zM36.500 25H45.500L42.500 60H35.500z" fill="${SHOUT}"/><path d="M9 25H55L49 60H15z" ${N}/>`,
  nha: `<path d="M43 11H51V24H43z" fill="#c9824a" ${S}/><path d="M11 30V58H53V30L32 13z" fill="#fff3d6" ${S}/><path d="M4 33L32 8L60 33" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 33L32 8L60 33" fill="none" stroke="#ff7a3d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 58V39H38V58z" fill="#1f6b45" ${S}/><circle cx="35" cy="49" r="1.600" fill="${YELLOW}"/><path d="M15 38h7v7h-7zM42 38h7v7h-7z" fill="#8fdcff" stroke="${INK}" stroke-width="2.400"/>`
};
export const place = name => `<svg viewBox="0 0 64 64" aria-hidden="true">${PLACES[name]}</svg>`;

/** Colour, letters on it, a lighter shade, and a mark, so that nobody has to tell the helmets apart by colour. */
export const HELMET = [
  ["#e8203c", "#fff", "#ff6b7d", `<path d="M27 8.500L25 39H39L37 8.500z" fill="#fff" stroke="${INK}" stroke-width="2"/>`],
  [YELLOW, INK, "#ffe873", `<path d="M36 11L22 28H31L27 38L43 23H34z" fill="${INK}"/>`],
  ["#1f6fe0", "#fff", "#5fa0ff", `<g fill="#fff"><circle cx="20" cy="27" r="4.500"/><circle cx="33" cy="18" r="4.500"/><circle cx="33" cy="33" r="4.500"/><circle cx="46" cy="27" r="4.500"/></g>`],
  ["#8a3fd1", "#fff", "#b57cf0", `<path d="M32 12l4 8 9 1-6.500 6 1.500 9-8-4.500-8 4.500 1.500-9-6.500-6 9-1z" fill="${YELLOW}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`],
  ["#ffffff", INK, "#d5e9f7", `<path d="M9 31Q20 24 32 31T56 31" fill="none" stroke="${SHOUT}" stroke-width="5"/><path d="M14 20Q23 14 32 20T50 20" fill="none" stroke="${SHOUT}" stroke-width="5"/>`]
];
export const helmet = player => `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M13 42Q17 60 32 60T51 42" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M13 42Q17 60 32 60T51 42" fill="none" stroke="#fff" stroke-width="2.200"/><path d="M7 40C5 18 18 6 32 6S59 18 57 40z" fill="${HELMET[player][0]}" ${S}/>${HELMET[player][3]}<path d="M7 40C5 18 18 6 32 6S59 18 57 40" ${N}/><path d="M3 39H61Q62 46 55 46H9Q2 46 3 39z" fill="${INK}" ${S}/></svg>`;

/** A thought: what somebody wants but does not say. The words lie on top of it. */
export const cloud = `<svg class="cloud" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"><path d="M62 172C22 178 4 146 24 122C-4 104 8 62 42 62C44 24 92 10 118 32C142 2 194 6 206 34C246 18 284 48 270 82C304 98 300 146 264 150C256 184 212 192 190 172C164 198 122 194 108 176C94 186 74 184 62 172z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>`;

// The land under the dots, 635 wide: 600 for the six columns and a strip of sea. It is stretched with the map.
const bush = (x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-24 10Q-34-6-18-12Q-12-28 4-20Q20-26 22-10Q36-2 24 10z" fill="#2f9a4c" ${S}/>`;
const field = (x, y, w, h, fill) => `<path d="M${x} ${y + 8}L${x + w} ${y}L${x + w - 8} ${y + h}L${x + 6} ${y + h - 6}z" fill="${fill}" ${S}/>` + Array.from({ length: Math.floor(w / 18) - 1 }, (_, k) => `<path d="M${x + 18 * (k + 1)} ${y + 14}l3 ${h - 26}" stroke="${INK}" stroke-width="2" opacity=".35"/>`).join("");
export const LAND = `<svg class="land" viewBox="0 0 635 600" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="dat-cham" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2.300" fill="#3f9a3a" opacity=".5"/><circle cx="9.500" cy="9.500" r="2.300" fill="#3f9a3a" opacity=".5"/></pattern></defs>
<rect width="635" height="600" fill="#a9df74"/><path d="M0 0H300Q230 120 90 130T0 210zM0 600V430Q120 450 180 520T330 600z" fill="url(#dat-cham)"/>
${field(312, 18, 128, 74, "#ffe37a")}${field(18, 236, 92, 70, "#d6f08a")}${field(330, 410, 120, 78, "#ffe37a")}
<path d="M-10 372Q80 330 170 372T330 330T470 250T640 210" fill="none" stroke="${INK}" stroke-width="22"/><path d="M-10 372Q80 330 170 372T330 330T470 250T640 210" fill="none" stroke="#6fd0ff" stroke-width="15"/>
<path d="M560 0Q528 80 556 160T548 330T562 480T540 600H640V0z" fill="#ffe3a0" ${S}/><path d="M604 0Q584 90 606 170T596 340T608 470T594 600H640V0z" fill="#2aa3ff" ${S}/>
<path d="M614 50q8-7 16 0M612 130q9-7 18 0M610 250q9-7 18 0M614 400q8-7 16 0M608 540q9-7 18 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
${bush(52, 52)}${bush(98, 72, .7)}${bush(250, 176, .8)}${bush(498, 122, .8)}${bush(214, 460, .9)}${bush(60, 548, .8)}${bush(488, 556)}${bush(410, 196, .6)}</svg>`;

/** A bar across a way that is still closed. */
export const GATE = `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M14 58V22M50 58V22" ${pen(6)}/><rect x="4" y="22" width="56" height="17" fill="#fff" ${S}/><path d="M14 22h11l-9 17H5zM36 22h11l-9 17H27zM58 22h2v14l-1 3H49z" fill="${SHOUT}"/><rect x="4" y="22" width="56" height="17" ${N}/></svg>`;

/** The line so far, drawn for a map of w by h pixels. `only`: show just this player's steps in colour. */
export function line(path, drawer, at, { only = null, fresh = false } = {}) {
  if (path.length < 2) return "";
  const points = path.map(at), d = "M" + points.map(p => p.map(v => v.toFixed(1)).join(" ")).join("L"), thick = Math.max(8, Math.min(16, at.cell * .2));
  const steps = points.slice(1).map((p, k) => { const who = drawer(k), quiet = only !== null && only !== who;
    return `<path${fresh && k === points.length - 2 ? ' class="fresh" pathLength="1"' : ""} data-who="${who}" d="M${points[k].map(v => v.toFixed(1)).join(" ")}L${p.map(v => v.toFixed(1)).join(" ")}" stroke="${quiet ? "#85799a" : HELMET[who][0]}" stroke-width="${thick}"/>`; }).join("");
  const old = fresh && points.length > 1 ? "M" + points.slice(0, -1).map(p => p.map(v => v.toFixed(1)).join(" ")).join("L") : d;
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${old}" stroke="${INK}" stroke-width="${thick + 7}"/>${fresh ? `<path class="fresh" pathLength="1" d="M${points.at(-2).map(v => v.toFixed(1)).join(" ")}L${points.at(-1).map(v => v.toFixed(1)).join(" ")}" stroke="${INK}" stroke-width="${thick + 7}"/>` : ""}${steps}</g>`;
}
