// Draws the shelves of /menu/: one glass for every drink. After a change: node tools/menu.mjs
// The names must be the same as in /sop/checklist/nguyen-lieu/ (tests/menu.test.mjs checks it).
// Each drink in MENU: its name, its picture, and the line the owner checked (2026-12-31), shown when a visitor taps the glass (menu/menu.js).
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// ── things in or on a glass. Everything is drawn in a box of 100 x 150; the shelf is at y = 148
const ice = (tone = .5) => [[37, 52, 14], [60, 47, -18], [50, 70, 32], [36, 84, -12], [63, 78, 8]].map(([x, y, a]) => `<rect x="${x - 9}" y="${y - 9}" width="18" height="18" rx="4" transform="rotate(${a} ${x} ${y})" fill="#fff" fill-opacity="${tone * .45}" stroke="#fff" stroke-opacity="${tone}" stroke-width="1.4"/>`).join("");
const wheel = (x, y, r, rind, flesh) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${rind}"/><circle r="${r * .86}" fill="#fff6dc"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path transform="rotate(${a})" d="M0 ${-r * .1}L${r * .27} ${-r * .72}Q0 ${-r * .86} ${-r * .27} ${-r * .72}Z" fill="${flesh}"/>`).join("")}</g>`;
const ORANGE = ["#ee7d16", "#f79a2e"], LEMON = ["#efbf1f", "#f8d94e"], TAC = ["#f0951b", "#f9b944"];
const dots = (list, r, fill, more = "") => list.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"${more}/>`).join("");
const cubes = (list, fill, s = 11) => list.map(([x, y, a]) => `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s}" rx="2.5" transform="rotate(${a} ${x} ${y})" fill="${fill}" stroke="#fff" stroke-opacity=".45"/>`).join("");
const JELLY = [[37, 134, 10], [50, 138, -14], [62, 133, 22], [43, 122, 30], [57, 121, -8]];
const peach = (x, y, a) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M-13 3Q0-15 13 3Q0-3-13 3Z" fill="#f7a13f" stroke="#e0672f" stroke-width="1.6"/>`;
const cookie = (x, y, a = 0, r = 13) => `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="${r}" ry="${r * .93}" fill="#2b1d1a"/><ellipse rx="${r * .74}" ry="${r * .68}" fill="none" stroke="#5a4540" stroke-width="1.6" stroke-dasharray="2.5 2"/><circle r="${r * .3}" fill="#5a4540"/></g>`;
const crumbs = (n, top, bottom, seed) => { let s = seed, h = ""; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < n; i++) h += `<circle cx="${(30 + rnd() * 40).toFixed(1)}" cy="${(top + rnd() * (bottom - top)).toFixed(1)}" r="${(.9 + rnd() * 1.7).toFixed(1)}"/>`; return `<g fill="#2b1d1a">${h}</g>`; };
const stick = (x, a, fill, edge, w = 5) => `<rect x="${x}" y="4" width="${w}" height="104" rx="${w / 2}" transform="rotate(${a} ${x} 100)" fill="${fill}" stroke="${edge}"/>`;
const straw = (a = 9) => stick(54, a, "#8c1219", "#6a0d13", 5);
const cream = (y, h, fill = "#fff3dd") => `<path d="M15 ${y}H85V${y + h}Q74 ${y + h + 8} 63 ${y + h + 1}T41 ${y + h + 2}T15 ${y + h}Z" fill="${fill}"/>`;
const dome = (fill) => `<path d="M25 37C22 24 33 22 35 18C39 8 48 13 51 6C55 12 63 10 65 18C68 23 78 24 75 37Z" fill="${fill}"/><path d="M33 29Q50 36 67 27M40 18Q50 24 61 17" fill="none" stroke="#000" stroke-opacity=".1" stroke-width="2.4" stroke-linecap="round"/>`;
const steam = `<g class="steam" fill="none" stroke="#8d8f8b" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"><path d="M38 54Q31 45 38 37T38 20"/><path d="M53 50Q46 41 53 33T53 14"/></g>`;

// ── the two shapes: [outline, y of the drink's surface]
const SHAPES = {
  ly: ["M22 28H78L70.5 142Q70 147 65 147H35Q30 147 29.5 142Z", 36],
  tach: ["M18 70H72V128Q72 147 54 147H36Q18 147 18 128Z", 78],
};

// colours: from the surface down to the bottom, [place in %, colour]. inside: seen through the glass. over / behind: outside it
const MENU = [
  ["Cà phê pha máy", [
    ["Cà phê đen (nóng/đá)", { mix: [[0, "#6b3719"], [8, "#3a1c0e"], [100, "#1e0e07"]], inside: ice(.42) }, "Cà phê đậm và thơm, có bỏ sẵn đường. Uống nóng hay đá đều được."],
    ["Cà phê sữa (nóng/đá)", { mix: [[0, "#5a2e17"], [45, "#8a5029"], [74, "#b5794a"], [80, "#f0dcb8"], [100, "#f5e6c8"]], inside: ice(.5) }, "Cà phê đậm với sữa đặc. Khuấy đều rồi hãy uống."],
    ["Cà phê muối", { mix: [[0, "#4a2311"], [62, "#5a2e17"], [80, "#a56b3e"], [86, "#f0dcb8"], [100, "#f5e6c8"]], inside: cream(30, 30) + `<g fill="#b98d5a">${dots([[34, 40], [45, 37], [56, 41], [66, 38], [50, 44]], 1.1, "#b98d5a")}</g>` }, "Cà phê sữa, bên trên thêm lớp kem mằn mặn."],
    ["Bạc xỉu", { mix: [[0, "#7b4523"], [20, "#a56b3e"], [38, "#e3c7a0"], [100, "#f7ead2"]], inside: ice(.6) }, "Sữa nhiều, cà phê ít. Hợp với người thích ngọt và nhẹ."],
  ]],
  ["Cà phê ủ lạnh", [
    ["Cold Brew cam", { mix: [[0, "#3b1a0c"], [38, "#7a3512"], [70, "#e27a1a"], [100, "#f59a2b"]], inside: ice(.45), over: wheel(76, 30, 17, ...ORANGE) }, "Cà phê ủ lạnh với nước cam tươi. Chua ngọt, ít đắng."],
    ["Cold Brew chanh vàng", { mix: [[0, "#3b1a0c"], [38, "#7d4513"], [72, "#e5b22b"], [100, "#f6d451"]], inside: ice(.45), over: wheel(76, 30, 16, ...LEMON) }, "Cà phê ủ lạnh với chanh vàng, chua nhẹ và thơm."],
  ]],
  ["Trà lạnh", [
    ["Trà trái cây Yên nhiệt đới", { mix: [[0, "#d8652a"], [55, "#eb8f33"], [100, "#f4b545"]], inside: ice(.5) + wheel(40, 104, 14, ...ORANGE) + wheel(61, 122, 12, ...LEMON) + dots([[60, 95], [36, 128]], 6, "#a81f35"), behind: straw(-8) }, "Trà lạnh với mấy loại trái cây trong một ly."],
    ["Trà xoài muối ớt", { mix: [[0, "#f3a21a"], [60, "#f8b92c"], [100, "#fbcb4b"]], inside: ice(.55) + cubes([[40, 124, 12], [56, 130, -20], [60, 114, 30]], "#f08c12"), over: `<path d="M22 28H78L77.2 36Q70 33 64 37T50 36T36 37T22.7 36Z" fill="#c9341f"/>` + dots([[30, 31], [40, 33], [52, 31], [63, 33], [71, 31]], 1.3, "#ffe9d2") }, "Trà xoài chua ngọt, thêm muối ớt cay nhẹ."],
    ["Trà ổi hồng chanh dây", { mix: [[0, "#ef6f78"], [58, "#f58d86"], [82, "#f6b23c"], [100, "#f3a11d"]], inside: ice(.55) + dots([[37, 124], [46, 132], [55, 126], [63, 134], [41, 138], [58, 140]], 2.2, "#2b1d1a") }, "Ổi hồng thơm ngọt, chanh dây chua chua."],
    ["Trà đào", { mix: [[0, "#cf6f2b"], [100, "#eda24c"]], inside: ice(.5) + peach(43, 118, -14) + peach(56, 132, 16), over: peach(66, 27, 24) }, "Trà lạnh vị đào, có đào miếng để ăn."],
    ["Trà đào cam sả", { mix: [[0, "#dd7424"], [100, "#f3a83f"]], inside: ice(.5) + peach(45, 126, 10), behind: stick(42, -9, "#d5dc93", "#9caf55", 7), over: wheel(75, 31, 16, ...ORANGE) }, "Trà đào thêm cam và sả, có đào miếng để ăn."],
    ["Trà ô long sen vàng", { mix: [[0, "#c88a25"], [100, "#e2b04a"]], inside: ice(.5) + cream(30, 22) + `<g stroke="#cdb37c">${dots([[37, 136], [48, 139], [60, 135], [43, 126], [55, 127], [64, 124]], 6, "#f7e8c0")}</g>` }, "Trà ô long với hạt sen bùi bùi, bên trên là lớp kem."],
    ["Trà thạch đào macchiato", { mix: [[0, "#b9602a"], [100, "#e39245"]], inside: cubes(JELLY, "#ffb46b") + cream(30, 26, "#ffdcb4") }, "Trà đào có thạch, bên trên là lớp kem béo trộn trà đào. Không có cà phê."],
    ["Trà kim quất thạch nhài", { mix: [[0, "#dcb93b"], [100, "#eedd86"]], inside: ice(.6) + cubes(JELLY, "#fbf8df") + wheel(39, 100, 9, ...TAC) + wheel(60, 96, 9, ...TAC), over: wheel(73, 28, 11, ...TAC) }, "Trà lài với tắc chua ngọt, có thạch thơm mùi hoa nhài."],
  ]],
  ["Matcha", [
    ["Matcha latte", { mix: [[0, "#6c9440"], [34, "#86aa52"], [58, "#dfe5bd"], [100, "#fbf7e8"]], inside: ice(.6) }, "Matcha với sữa tươi. Béo nhẹ, hơi chát ở cuối."],
    ["Matcha oreo", { mix: [[0, "#6c9440"], [34, "#86aa52"], [58, "#dfe5bd"], [100, "#fbf7e8"]], inside: ice(.5) + crumbs(26, 60, 142, 11) + crumbs(34, 34, 44, 23) }, "Matcha sữa với bánh Oreo xay nhỏ."],
  ]],
  // jam shaken with yogurt and milk (owner, 2026-12-31): one even colour with a little foam, no fruit on top
  ["Sữa chua", [
    ["Sữa chua việt quất", { mix: [[0, "#e6d9ec"], [7, "#c3a9d2"], [100, "#b295c6"]], inside: ice(.75), behind: straw(9) }, "Mứt việt quất lắc chung với sữa chua và sữa, uống với đá."],
    ["Sữa chua xoài", { mix: [[0, "#fff0cc"], [7, "#fcd57f"], [100, "#f9c75f"]], inside: ice(.75), behind: straw(9) }, "Mứt xoài lắc chung với sữa chua và sữa, uống với đá. Ngọt dịu."],
    ["Sữa chua dâu", { mix: [[0, "#fde3e2"], [7, "#f6b1b4"], [100, "#f09ca2"]], inside: ice(.75), behind: straw(9) }, "Mứt dâu lắc chung với sữa chua và sữa, uống với đá. Chua chua, ngọt ngọt."],
  ]],
  ["Món nóng", [
    ["Trà gừng", { shape: "tach", mix: [[0, "#cf8a25"], [100, "#e9b54c"]], inside: `<g fill="#f3dc9a" stroke="#c79a48" stroke-width="1.5"><ellipse cx="36" cy="124" rx="11" ry="8" transform="rotate(-12 36 124)"/><ellipse cx="54" cy="132" rx="10" ry="7" transform="rotate(16 54 132)"/></g>` }, "Trà nóng với gừng và mật ong, cay nhẹ ở cổ."],
    ["Trà gừng cam quế", { shape: "tach", mix: [[0, "#c2601c"], [100, "#e98f34"]], inside: wheel(38, 120, 14, ...ORANGE), behind: `<rect x="54" y="42" width="8" height="70" rx="3" transform="rotate(16 58 100)" fill="#8a4a22" stroke="#5f3014"/>` }, "Trà gừng nóng thêm cam và quế, thơm từ lúc bưng ra."],
  ]],
  ["Ca cao", [
    ["Ca cao nóng", { shape: "tach", mix: [[0, "#9a6442"], [10, "#6e3d24"], [100, "#4d2616"]] }, "Ca cao nóng với sữa. Đậm và béo."],
    ["Ca cao muối nóng", { shape: "tach", mix: [[0, "#6e3d24"], [100, "#4d2616"]], inside: cream(72, 18) + dots([[30, 82], [41, 79], [52, 83], [61, 80]], 1.2, "#8a5a3a") }, "Ca cao nóng, bên trên là lớp kem mằn mặn."],
    ["Ca cao đá", { mix: [[0, "#5b2f1c"], [55, "#7d4a2e"], [82, "#b98a66"], [100, "#ecd9c0"]], inside: ice(.5), behind: straw(9) }, "Ca cao sữa uống với đá."],
  ]],
  ["Đá xay", [
    ["Oreo đá xay", { mix: [[0, "#d8cfc6"], [100, "#bcb0a7"]], inside: crumbs(60, 40, 144, 5), over: dome("#fffaf0") + cookie(66, 16, 18, 12) }, "Bánh Oreo xay chung với sữa và đá, bên trên có kem. Không có cà phê."],
    ["Matcha đá xay", { mix: [[0, "#a9c274"], [100, "#7fa24a"]], inside: `<g fill="#fff" fill-opacity=".4">${dots([[36, 56], [52, 64], [64, 54], [42, 82], [60, 92], [36, 108], [52, 118], [62, 132], [42, 136]], 2, "#fff")}</g>`, over: dome("#fffaf0") + `<g fill="#6c9440">${dots([[40, 24], [48, 14], [56, 21], [63, 28], [50, 30], [33, 32]], 1.3, "#6c9440")}</g>` }, "Matcha xay với sữa và đá, bên trên có kem."],
  ]],
];

// the parts of a glass that move when it is filled
const part = (name, drawing) => drawing && `<g class="${name}">${drawing}</g>`;
const glass = ({ shape = "ly", mix, inside = "", over = "", behind = "" }, id) => {
  const [edge, top] = SHAPES[shape], hot = shape === "tach";
  return `<svg viewBox="0 0 100 150" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${mix.map(([at, colour]) => `<stop offset="${at}%" stop-color="${colour}"/>`).join("")}</linearGradient></defs>`
    + (hot ? steam : "") + part("sau", behind)
    + (hot ? `<path d="M72 88H80Q90 88 90 104T76 122H71" fill="none" stroke="#b9c3c2" stroke-width="6" stroke-linecap="round"/><path d="M72 88H80Q90 88 90 104T76 122H71" fill="none" stroke="#f4f7f5" stroke-width="2.4" stroke-linecap="round"/>` : "")
    + `<path d="${edge}" fill="#fff" fill-opacity=".55"/><g clip-path="url(#trong-${shape})"><rect y="${top}" width="100" height="${150 - top}" fill="url(#${id})" class="nuoc"/>${part("trong", inside)}<path d="M0 142H100V150H0Z" fill="#fff" fill-opacity=".35"/></g>`
    + `<path d="${edge}" fill="none" stroke="#8f9c9b" stroke-width="1.8"/><path d="${{ ly: "M30 40L35.5 126", tach: "M25 84V124" }[shape]}" stroke="#fff" stroke-opacity=".7" stroke-width="3.4" stroke-linecap="round"/>`
    + part("tren", over) + "</svg>";
};

const safe = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
let n = 0;
const shelves = `<svg class="khuon" width="0" height="0" aria-hidden="true"><defs>${Object.entries(SHAPES).map(([name, [edge]]) => `<clipPath id="trong-${name}"><path d="${edge}"/></clipPath>`).join("")}</defs></svg>\n`
  + MENU.map(([name, drinks], i) => `    <section class="ke" style="--n:${drinks.length}" aria-labelledby="nhom-${i + 1}"><h2 id="nhom-${i + 1}">${safe(name)}</h2>\n      <ul role="list">\n`
    + drinks.map(([drink, look, line]) => `        <li><button type="button" class="mon">${glass(look, "ly-" + ++n)}<span>${safe(drink)}</span></button><p class="cau" hidden>${safe(line)}</p></li>`).join("\n") + "\n      </ul></section>").join("\n");

export const NAMES = MENU.map(([name, drinks]) => [name, drinks.map(([drink]) => drink)]);
export const render = (html) => html.replace(/(<!-- ke -->)[^]*?(<!-- \/ke -->)/, (_, a, b) => `${a}\n${shelves}\n    ${b}`);
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const url = new URL("../menu/index.html", import.meta.url);
  writeFileSync(url, render(readFileSync(url, "utf8")));
  console.log(n + " drinks");
}
