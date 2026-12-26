// Ink pictures for "Nhắn thầy cô", drawn with the comic kit. Things only, never a person. Decoration: the words always stand next to it.
import { INK, YELLOW, CHAIR, SHOUT, WOOD, box, dot, shape, stroke, put, burst, tableTop } from "../truyen-tranh/truyen-tranh.js";

const WHITE = "#fff", SKY = "#8fdcff", PINK = "#ffb3d1", CREAM = "#fff3c4", GREY = "#cfc8dc", NIGHT = "#2b2f86";
export const PUPIL = "#c4ecff";
const svg = (w, h, ...parts) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${parts.join("")}</svg>`;
const seat = (x, y, turn = 1) => put(x, y, `<g transform="scale(${turn} 1)">` + stroke("M-24 30V66M22 30V66", 9) + box(-30, 18, 58, 13, CHAIR, 3) + box(-32, -46, 14, 66, CHAIR, 3) + "</g>");

const tea = x => stroke(`M${x + 2} 40L${x + 7} 20`, 5, CHAIR) + shape(`M${x - 9} 34H${x + 9}L${x + 6} 60H${x - 6}Z`, "#ff9d3c");

export const ART = {
  "hieu-bai": svg(160, 110, shape("M80 34Q46 14 10 26V94Q46 82 80 100Z", WHITE), shape("M80 34Q114 14 150 26V94Q114 82 80 100Z", CREAM),
    stroke("M24 42Q44 37 64 45M24 57Q44 52 64 60M24 72Q38 68 52 72", 4), burst(112, 50, 34, YELLOW), stroke("M102 42Q104 30 114 32Q126 36 120 46Q113 50 113 57", 6), `<circle cx="113" cy="68" r="4" fill="${INK}"/>`),
  "nop-tre": svg(160, 110, box(14, 12, 76, 88, SKY, 4), box(14, 12, 15, 88, SHOUT, 3), box(42, 26, 36, 22, WHITE, 2), stroke("M42 66H76M42 80H64", 4),
    dot(112, 66, 34, WHITE), [0, 90, 180, 270].map(at => put(112, 66, stroke("M0 -26V-22", 4), 1, at)).join(""), stroke("M112 66V46M112 66L126 74", 6)),
  "nghi-hoc": svg(160, 110, box(72, 40, 80, 12, WOOD, 2), stroke("M82 52V100M142 52V100", 8), box(92, 26, 40, 13, PINK, 2), seat(42, 34)),
  "kiem-tra": svg(160, 110, put(80, 56, box(-40, -48, 80, 96, WHITE, 3) + stroke("M-6 -22H26M-6 2H26M-6 26H14", 4) + stroke("M-30 -22l6 7l11 -14M-30 26l6 7l11 -14", 5, CHAIR) + stroke("M-29 -5l13 13M-16 -5l-13 13", 5, SHOUT), 1, -5),
    put(134, 58, shape("M-7 -40H7V26L0 42L-7 26Z", SHOUT) + stroke("M-7 26H7", 3), 1, 24)),
  "noi-rieng": svg(160, 110, seat(24, 40), seat(136, 40, -1), stroke("M80 66V102M62 104H98", 8), tableTop(80, 62, 40), tea(64), tea(96))
};

// The phone in the picture writes along: one line for each question. state: "full" (answered), "now" (being asked) or "".
// Empty lines are dotted. After the last answer the whole message stands there, with the bubble's tail.
export function phone(states) {
  const top = 54, foot = top + states.length * 24;
  const line = (state, at) => {
    const y = top + at * 24, long = at % 2 ? 78 : 104;
    return (state === "now" ? `<rect x="42" y="${y - 10}" width="${long + 16}" height="20" rx="6" fill="${YELLOW}" stroke="${SHOUT}" stroke-width="3"/>` : "")
      + `<path d="M50 ${y}h${long}" stroke="${INK}" stroke-width="7" stroke-linecap="round"${state === "full" ? ' class="full"' : ' stroke-dasharray=".1 13"'}/>`;
  };
  return svg(200, 210, box(14, 6, 172, 230, INK, 22), `<rect x="24" y="20" width="152" height="216" rx="8" fill="${NIGHT}"/>`, `<rect x="82" y="11" width="36" height="4" rx="2" fill="${GREY}"/>`,
    shape(`M48 32H152Q166 32 166 46V${foot - 14}Q166 ${foot} 152 ${foot}L168 ${foot + 18}L128 ${foot}H48Q34 ${foot} 34 ${foot - 14}V46Q34 32 48 32Z`, PUPIL),
    states.map(line).join(""));
}
