// The Ritual Effect: a table with cups that have lids. Whoever drinks sits outside the picture, so the cups play every move.
import { INK, YELLOW, SHOUT, CHAIR, WOOD, box, dot, oval, shape, cord, stroke, put, tranh, bowl, steam } from "../ve.js";

const at = (x, y, inner) => `<g transform="translate(${x} ${y})">${inner}</g>`;
const fish = shape("M-12 -20Q0 -30 10 -20L18 -27V-13L10 -20Q0 -10 -12 -20Z", "#ff8a3d");
const drops = stroke("M-6 -30v6M8 -26v6M0 -14v6", 5, "#fff");
const cup = (x, fill, pattern, kind) => at(x, 122, `<g class="${kind}"><g class="cup">${cord("M26 -40q22 -2 19 13t-26 11", fill, 6) + shape("M-30 -46H30L23 0H-23Z", fill) + pattern}</g></g>`);
// A lid lies on its cup. For "nap" it flies up to where a head would be: --x and --y.
const lid = (x, dx, dy) => at(x, 76, `<g class="lid" style="--x:${dx}px;--y:${dy}px">${shape("M-34 0Q0 -24 34 0Z", CHAIR) + dot(0, -14, 5, YELLOW)}</g>`);
const mat = x => `<ellipse cx="${x}" cy="124" rx="42" ry="9" fill="${INK}" opacity=".22"/>`;

/** move: what the cups do. duck: the third cup, which joins on the last morning. */
export function scene(move = "", duck = false) {
  const [a, b, c] = duck ? [150, 242, 58] : [104, 204, 0];
  return tranh(300, 180, shape("M-900 104H1220V500H-900Z", WOOD) + stroke("M-900 160H1220M-60 122h70M260 136h90M70 146h60", 4, "#a85f28") + mat(a) + mat(b) + (duck ? mat(c) : "")
    + cup(a, "#ff8fb1", drops, "mine") + cup(b, "#fff", fish, "head") + (duck ? cup(c, "#8fdcff", stroke("M-16 -22q8 -8 16 0t16 0", 5, "#fff"), "head") : "")
    + lid(a, -20, -46) + lid(b, 26, -40) + (duck ? lid(c, -14, -38) : "")
    + `<g class="knock">${[[a - 48, 58, -14], [(a + b) / 2, 40, 4], [b + 48, 58, 12]].map(([x, y, turn]) => put(x, y, `<text class="sign" font-size="27" fill="${YELLOW}" stroke="${INK}" stroke-width="7" paint-order="stroke" stroke-linejoin="round">cốc</text>`, 1, turn)).join("")}</g>`, `data-move="${move}"`);
}
export const last = tranh(300, 150, `<g transform="translate(0 -28)">` + shape("M-900 104H1220V500H-900Z", WOOD) + steam(104, 66) + steam(204, 66) + cup(104, "#ff8fb1", drops, "mine") + cup(204, "#fff", fish, "still") + put(38, 122, shape("M-34 0Q0 -24 34 0Z", CHAIR) + dot(0, -14, 5, YELLOW), .8) + put(268, 122, shape("M-34 0Q0 -24 34 0Z", CHAIR) + dot(0, -14, 5, YELLOW), .8) + "</g>");
