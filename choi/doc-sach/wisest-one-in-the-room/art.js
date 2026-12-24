// The Wisest One in the Room: five bicycles without riders. What each one carries tells whose it is.
import { INK, YELLOW, SHOUT, WOOD, box, dot, oval, shape, cord, stroke, put, dash, burst, tranh } from "../ve.js";

const wheel = x => `<g transform="translate(${x} -17)"><g class="spin"><circle r="15" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M-12 0H12M0 -12V12" stroke="${INK}" stroke-width="2"/></g></g>`;
const crate = (inner, y = -66) => inner + box(-44, y + 14, 30, 19, WOOD) + stroke(`M-38 ${y + 23}h18`, 2.5);
const LOAD = {
  turtle: crate(oval(-29, -58, 20, 14, "#7be0a0") + stroke("M-29 -70v18M-40 -62q11 8 22 0", 3)), // a cabbage, and all the time in the world
  rabbit: crate([-38, -29, -20].map((x, at) => stroke(`M${x} -64l${at * 4 - 4} -14`, 5, "#2f9e5f") + shape(`M${x - 6} -66h12l-6 26z`, "#ff8a3d")).join("")),
  toad: cord("M-30 -46V-92", "#fff", 3) + shape("M-62 -84Q-56 -112 -30 -112T2 -84Q-6 -90 -14 -84 -22 -90 -30 -84 -38 -90 -46 -84 -54 -90 -62 -84Z", "#7b5cff") + crate(""),
  hen: crate([-38, -29, -20].map(x => oval(x, -56, 6, 9, "#fff")).join("")),
  you: crate(shape("M-42 -78H-18L-22 -48H-38Z", "#ffcf9d") + oval(-30, -78, 13, 4, "#fff") + cord("M-28 -78L-22 -98", SHOUT, 4))
};
const PAINT = { turtle: "#2f9e5f", rabbit: SHOUT, toad: "#b48cff", hen: "#4fa3ff", you: YELLOW };
/** A bicycle that stands on 0,0, goes to the right and is about 84 wide. */
export const bike = id => LOAD[id] + wheel(-26) + wheel(26)
  + cord("M-26 -17L-12 -42H14L26 -17M-12 -42L0 -17H-26M0 -17L14 -42M14 -42L10 -54H22", PAINT[id], 4) + stroke("M-20 -46h16", 7) + dot(0, -17, 4, "#fff");

const road = shape("M-900 112H1220V500H-900Z", "#5a5470") + `<path d="M-900 156H1220" stroke="#fff" stroke-width="5" stroke-dasharray="30 22"/>`;
const move = (x, y, inner, more = "") => `<g transform="translate(${x} ${y})"><g ${more}>${inner}</g></g>`;
export const riding = () => tranh(300, 210, road + move(150, 194, `<g class="wind">${dash(-56, -52, 44)}</g>` + bike("you")));
/** The other one passes on the far side of the road, or is passed. */
export const passing = (id, faster, same) => tranh(300, 210, road + move(faster ? 232 : same ? 190 : 66, 142, (faster ? dash(-56, -52, 60) : "") + bike(id), `class="other ${faster ? "faster" : same ? "" : "slower"}"`) + move(146, 200, (faster || same ? "" : dash(-56, -52, 50)) + bike("you")));
export const hero = tranh(320, 220, road + move(66, 142, bike("turtle")) + move(252, 142, dash(-56, -52, 40) + bike("rabbit")) + move(158, 206, bike("you")));
const said = (x, y, words, fill, side) => put(x, y, shape(`M${side * 26} 6L${side * 74} 26L${side * 34} -12Z`, fill) + oval(0, 0, 54, 24, fill) + `<path d="M${side * 28} 4L${side * 40} 6L${side * 32} -8Z" fill="${fill}"/><text class="sign" y="7" font-size="20" fill="${INK}">${words}</text>`);
/** The end: one bicycle, one speed, and two opposite names for it, from either side of the picture. */
export const both = tranh(260, 190, put(-30, 0, road.replaceAll("112", "132") + move(160, 178, bike("you")) + said(70, 44, "Chạy ẩu!", YELLOW, -1) + said(250, 44, "Rề rề!", "#8fdcff", 1)));
