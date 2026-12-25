// The people, the animals and the things in our own stories, in the paper-cut style of Góc chơi.
// They keep that style in the yard too: picture books lying on the table (the one place in Nhà có con with people and animals).
// Loaded together with a story, never before. Decoration only: the words tell the same story.
export const SKIN = "#e3ae7c", SHADE = "#cf9764", K = "#171a1c", P = "#fffdf6", G = "#40561f", L = "#7d8f3a", R = "#b8322b", W = "#644629", B = "#6a2028", STRAW = "#ead9a6", REED = "#c9b06f", GREY = "#b9b6ad", PINK = "#e58fa0", ROSE = "#c4637a";
export const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
export const line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const oval = (x, y, a, b, fill) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"/>`;
export const box = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
export const cut = (...parts) => `<g class="cut">${parts.join("")}</g>`;
export const put = (x, y, size, inner, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${Array.isArray(size) ? size.join(" ") : size})">${inner}</g>`;
export const scene = (...parts) => `<svg viewBox="0 0 400 300" aria-hidden="true">${parts.join("")}</svg>`;

// an arm from the shoulder over the elbow to the hand
const arm = ([x, y, ex, ey, hx, hy], sleeve, width, bare) => (bare ? line(`M${x} ${y}Q${ex} ${ey} ${hx} ${hy}`, SKIN, width - 2) + line(`M${x} ${y}L${x + (ex - x) * .5} ${y + (ey - y) * .5}`, sleeve, width) : line(`M${x} ${y}Q${ex} ${ey} ${hx} ${hy}`, sleeve, width)) + oval(hx, hy, width * .52, width * .52, SKIN);
const face = (y, look, mouth, size = 1) => oval(-7 * size + look, y, 2.4 * size, 2.7 * size, K) + oval(8 * size + look, y, 2.4 * size, 2.7 * size, K) + oval(-13 * size + look, y + 8, 3.6, 2.3, "#d98d6b") + oval(14 * size + look, y + 8, 3.6, 2.3, "#d98d6b") + mouth;
const MOUTH = {
  smile: (y, look) => line(`M${-5 + look} ${y}q5.500 5.500 11 0`, B, 2.4),
  oh: (y, look) => oval(.5 + look, y + 1.500, 3, 3.8, B),
  flat: (y, look) => line(`M${-3 + look} ${y + 1}h7`, B, 2.4),
  laugh: (y, look) => shape(`M${-7 + look} ${y - 2}h15q-1.500 10-7.500 10t-7.500-10z`, B)
};

// Na, about six, 112 high, standing at 0 0
export function na({ left = [-13, -66, -24, -52, -22, -38], right = [13, -66, 24, -52, 22, -38], look = 0, mouth = "smile", bare = false } = {}) {
  return cut(line("M-7-34V-5M7-34V-5", SKIN, 9), oval(-9, -2, 7.500, 3.6, bare ? SKIN : B), oval(9, -2, 7.500, 3.6, bare ? SKIN : B)) +
    cut(shape("M-15-44h30l3 21H2l-2-7-2 7h-16z", "#3f6f9a")) + cut(shape("M-12-73q12-5 24 0 5 2 5 9l1 24h-36l1-24q0-7 5-9z", "#e9b13c")) + line("M-16.500-52h33M-17-45h34", P, 2.6) +
    shape("M-5-80h10v9q-5 5-10 0z", SHADE) +
    cut(oval(-22, -91, 7, 10, K), oval(22, -91, 7, 10, K), shape("M-20-92q-2-23 20-23t20 23q0 10-4 15h-32q-4-5-4-15z", K)) + line("M-18-97-20-94M18-97 20-94", R, 4) +
    oval(0, -91, 17, 17.500, SKIN) + shape("M-17.500-92q-1-20 17.500-20t17.500 20q-4-9-12-11-14 1-23 11z", K) + face(-90, look, MOUTH[mouth](-82, look)) +
    cut(arm(left, "#e9b13c", 10, true)) + cut(arm(right, "#e9b13c", 10, true));
}
// Ngoại, 158 high, a plum blouse and black trousers, grey hair in a bun
export function ngoai({ left = [-18, -104, -34, -84, -28, -64], right = [18, -104, 34, -84, 28, -64], look = 0, mouth = "smile", hat = "" } = {}) {
  return cut(shape("M-19-62h38l2 57H3l-3-44-3 44h-18z", K), oval(-12, -2, 10, 4, W), oval(12, -2, 10, 4, W)) +
    cut(shape("M-14-116q14-6 28 0 9 3 10 13l3 55q-27 8-54 0l3-55q1-10 10-13z", "#7a5a86")) + line("M0-108v62M-14-58h9M5-58h9", "#5f4469", 2) + [-98, -84, -70].map(y => oval(0, y, 1.700, 1.700, P)).join("") +
    shape("M-6-124h12v10q-6 6-12 0z", SHADE) +
    (hat ? "" : cut(oval(0, -161, 10, 8, GREY))) + cut(shape("M-21-137q-2-24 21-24t21 24q0 8-4 14h-34q-4-6-4-14z", GREY)) + oval(0, -135, 18, 19, SKIN) + shape("M-18.500-137q0-20 18.500-20t18.500 20q-5-11-18.500-14-13.500 3-18.500 14z", GREY) +
    line(`M${-12 + look}-141q4-3 8 0M${4 + look}-141q4-3 8 0`, "#8f8b80", 1.8) + face(-134, look, MOUTH[mouth](-125, look)) + line("M-17-131l-2 2M17-131l2 2", SHADE, 1.6) +
    hat + cut(arm(left, "#7a5a86", 14)) + cut(arm(right, "#7a5a86", 14));
}

// Mẹ and ba, 158 high like ngoại, in the same cut
function grown({ left = [-18, -104, -34, -84, -28, -64], right = [18, -104, 34, -84, 28, -64], look = 0, mouth = "smile" }, { top, trim, legs, behind, fringe }) {
  return behind + cut(shape("M-19-66h38l2 61H3l-3-46-3 46h-18z", legs), oval(-12, -2, 10, 4, W), oval(12, -2, 10, 4, W)) +
    cut(shape("M-14-116q14-6 28 0 9 3 10 13l2 45q-26 7-52 0l2-45q1-10 10-13z", top)) + shape("M-6-124h12v10q-6 6-12 0z", SHADE) + line("M-9-116 0-105 9-116", trim, 3) +
    cut(shape("M-20-134q-3-26 20-26t20 26q0 7-3 12h-34q-3-5-3-12z", K)) + oval(0, -135, 18, 19, SKIN) + fringe + face(-134, look, MOUTH[mouth](-125, look)) +
    cut(arm(left, top, 14, true)) + cut(arm(right, top, 14, true));
}
export const me = (pose = {}) => grown(pose, { top: "#c4637a", trim: "#8f3f55", legs: "#3f3a52", behind: cut(shape("M-17-146q-14 28-9 52 9 6 17-2-3-24 4-44zM17-146q14 28 9 52-9 6-17-2 3-24-4-44z", K)), fringe: shape("M-18.500-136q0-21 18.500-21t18.500 21q-4-10-16-14-15 3-21 14z", K) });
export const ba = (pose = {}) => grown(pose, { top: "#4a7d67", trim: "#2c5242", legs: "#5a5148", behind: "", fringe: shape("M-18.500-138q0-19 18.500-19t18.500 19q-5-7-18.500-8-13.500 0-18.500 8z", K) });

// nón lá: the one Grandma is looking for
export const conical = cut(shape("M0-34 46 6q-46 15-92 0z", STRAW)) + line("M-14-21q14 5 28 0M-27-10q27 8 54 0M-38 0q38 11 76 0", REED, 1.800);
// Na's own hat: pink, with two ears
export const eared = cut(oval(-16, -20, 7, 9, PINK), oval(16, -20, 7, 9, PINK)) + oval(-16, -20, 3.6, 5.2, P) + oval(16, -20, 3.6, 5.2, P) + cut(shape("M-21 0q-1-23 21-23T21 0z", PINK), shape("M-33 3Q0-9 33 3 0 11-33 3z", ROSE)) + oval(-7, -11, 1.8, 1.8, P) + oval(5, -16, 1.8, 1.8, P) + oval(10, -7, 1.8, 1.8, P);

export const hen = (eye = true) => cut(shape("M26-20q18-12 14-34-12-4-20 8z", "#5a2c17") + shape("M22-24q8-16 2-30-10 4-12 18z", "#7c3f20")) + cut(shape("M-30-30q-2-20 8-34 14-2 14 14 4 10 18 12 18 4 18 18-2 24-30 24-26 0-28-34z", "#b3682d")) + shape("M-8-28q12-12 28 0-4 18-18 16-10-4-10-16z", "#8f4a2a") + line("M-2-22q6 5 14 0M2-15q5 3 10 0", "#b3682d", 1.8) +
  shape("M-25-61q-3-9 3-8 1-7 6-3 6-3 5 4 5 3 0 8z", R) + shape("M-29-56-39-51-28-49z", "#e9b13c") + oval(-27, -44, 3, 5, R) + (eye ? oval(-20, -55, 2.4, 2.6, K) : line("M-23-55q3 3 6 0", K, 2));
export const egg = (x, y, turn = 0) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="10" transform="rotate(${turn} ${x} ${y})" fill="#f3dcc0"/>`;
// Mực, the black dog, asleep on his side, 70 wide
export const sleeper = cut(line("M34-12q14-2 12-16", K, 6), oval(4, -13, 34, 13, K), oval(-28, -17, 16, 13, K), shape("M-34-28q-10 4-8 20 9 1 12-14z", "#33383b")) + oval(-41, -13, 7, 5, "#33383b") + oval(-46, -14, 3, 2.400, P) + line("M-31-18q3 3 7 0", P, 2) + line("M-6-3h16M14-3h14", "#33383b", 5);
// Mực on his feet; with mud he is dirty
const mud = [[-6, -36, 7, 4], [12, -29, 8, 5], [22, -38, 5, 3.500], [-30, -54, 5, 4], [-18, -44, 4, 5]].map(([x, y, a, b]) => oval(x, y, a, b, "#a87444")).join("");
export const muddy = () => dog + mud + line("M-16-10v7M14-10v7M24-10v7M-6-9v6", "#a87444", 7);
export const dog = cut(line("M26-34q14-4 12-20", K, 6), line("M-16-18V-3M-6-18V-3M14-18V-3M24-18V-3", K, 7), shape("M-24-34q2-8 14-8h28q14 0 14 14t-12 14h-32q-14 0-12-20z", K)) + cut(oval(-27, -46, 15, 14, K), shape("M-24-60q12 0 13 18-8 4-12-6z", "#33383b")) + oval(-39, -42, 8, 6, "#33383b") + oval(-45, -44, 3.2, 2.600, P) + oval(-29, -49, 2.4, 2.6, P) + line("M-20-34q8 6 14 3", R, 4);

export const palm = (x, y, tall, lean = 0) => put(x, y, 1, line(`M0 0Q${lean * .2} ${-tall * .5} ${lean} ${-tall}`, "#8a6a48", 11) + cut([[-62, 10], [-52, -20], [-14, -36], [34, -32], [60, -8], [54, 22]].map(([a, b]) => shape(`M${lean} ${-tall}Q${lean + a * .5} ${-tall + b - 14} ${lean + a} ${-tall + b + 10}Q${lean + a * .45} ${-tall + b * .5 + 6} ${lean} ${-tall}z`, a % 4 ? L : G)).join("")) + oval(lean - 5, -tall + 5, 5.500, 5.500, W) + oval(lean + 6, -tall + 6, 5.500, 5.500, "#8f6637"));
export const sun = (x, y) => oval(x, y, 22, 22, "#f0c14b") + `<circle cx="${x}" cy="${y}" r="31" fill="none" stroke="#f0c14b" stroke-width="4" stroke-dasharray="7 9.200" stroke-linecap="round"/>`;
export const basket = cut(shape("M-20-16h40l-5 18h-30z", "#b98a55"), line("M-16-16q16-34 32 0", "#8f6637", 3)) + line("M-18-9h36M-16-3h32", "#8f6637", 1.8);

// the yard, the house and the haystack
export const SKY = "#cfe0e2", EARTH = "#dcc08a", LEAF = "#a9b56a", WALL = "#e6c98f";
export const ground = (y, fill = EARTH) => box(0, y, 400, 300 - y, fill);
export const specks = (y, fill = "#c9a96c") => [[40, 14], [120, 34], [205, 20], [300, 40], [360, 18]].map(([x, d]) => line(`M${x} ${y + d}h12`, fill, 2.4)).join("");
export const roof = (x, y, w) => cut(shape(`M${x} ${y}h${w}l-22-38H${x + 22}z`, "#a4502f")) + Array.from({ length: Math.floor(w / 22) - 1 }, (_, i) => line(`M${x + 22 + i * 22} ${y - 4}l5-28`, "#8a3f22", 2)).join("");
export const rick = cut(shape("M-74 0q-6-86 34-128 38-36 76 2 40 42 36 126z", "#dcb95e")) + line("M-52-14q2-54 24-86M-22-10q0-60 14-104M16-8q2-58-6-104M46-12q-2-50-20-84M-60-40q18 10 34 4M10-52q18 8 34 0M-30-76q18 8 32 0", "#b8923a", 2.6) + line("M1-146v-22", W, 5);

// weather and water
export const cloud = (x, y, size = 1, fill = "#7f8f98") => put(x, y, size, cut(oval(-34, 4, 30, 19, fill), oval(0, -8, 36, 27, fill), oval(36, 5, 30, 18, fill)));
export const rain = (fill = "#6f93a6", tall = 300) => Array.from({ length: 44 }, (_, i) => line(`M${Math.round(i * 247.2) % 400 + 4} ${Math.round(i * tall / 44)}l-5 17`, fill, 2.6)).join("");
export const drops = (x, y, size = 1) => put(x, y, size, [[-34, -8, -30], [-22, -30, -16], [0, -40, 0], [22, -30, 16], [34, -8, 30]].map(([a, b, turn]) => `<path transform="translate(${a} ${b}) rotate(${turn})" d="M0-9q6 8 0 12-6-4 0-12z" fill="#6fa3bd"/>`).join(""));
export const tub = (inside = "") => cut(oval(0, -40, 62, 15, "#b8462f")) + oval(0, -39, 54, 11, "#9cc3d3") + inside + cut(shape("M-62-39q62 24 124 0l-12 36q-50 13-100 0z", "#d1573b")) + line("M-57-22q57 21 114 0", "#a63f29", 3);
export const bubbles = (list) => list.map(([x, y, r]) => oval(x, y, r, r, P) + oval(x - r * .3, y - r * .3, r * .3, r * .3, "#cfe3ec")).join("");

// things a child can count: data-one marks each single one, so a test can count them too
export const shoe = (x, y, fill = B, turn = 0) => `<g data-one="shoe" transform="translate(${x} ${y}) rotate(${turn})">${cut(shape("M-15-4q0-5 8-5h16q8 0 8 5t-8 5H-7q-8 0-8-5z", fill))}${line("M-4-7Q2-17 9-7", P, 3)}</g>`;
const BANANA = "M-4-2Q-20 24-6 54q3 4 7 1Q-4 26 5 0z";
export const banana = (x, y, size = 1, turn = 0) => `<g data-one="banana" transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${cut(shape(BANANA, "#eebb38"))}${line("M-9 12Q-13 30-5 47", "#d29a22", 2)}${oval(-2, 55, 3, 2.500, W)}</g>`;
export const bunch = (many, x, y, size = 1) => put(x, y, size, Array.from({ length: many }, (_, i) => banana(0, 0, 1, 68 - i * 27)).join("") + shape("M-7-12H7L5 5H-5z", W));
export const table = (x, y, w, tall) => cut(box(x + 14, y, 11, tall, "#7b4c26"), box(x + w - 25, y, 11, tall, "#7b4c26")) + cut(box(x, y - 5, w, 13, "#a8703f", 3));
export const chair = cut(line("M-24-46V0M24-46V0M-24-46V-104M24-46V-104", "#9a6a3c", 7), box(-30, -52, 60, 11, "#b98a55", 3), box(-26, -104, 52, 12, "#b98a55", 3)) + line("M-12-92v38M0-92v38M12-92v38", "#9a6a3c", 4);
export const peel = cut(shape("M0-16q5 0 5 6 14 2 20 12-14 0-22-6 2 8-3 10-5-2-3-10-8 6-22 6 6-10 20-12 0-6 5-6z", "#eebb38")) + oval(0, -15, 3, 3, W);
export const room = (y = 226) => box(0, 0, 400, 300, "#e2c795") + line("M0 58h400M0 116h400M0 174h400", "#d2b47c", 2) + box(0, y, 400, 300 - y, "#b9835a") + line(`M0 ${y + 26}h400M0 ${y + 52}h400`, "#a5724b", 2);
export const pane = (x, y, view) => cut(box(x, y, 92, 74, W, 2)) + box(x + 7, y + 7, 78, 60, view) + line(`M${x + 46} ${y + 7}v60M${x + 7} ${y + 37}h78`, W, 5);
