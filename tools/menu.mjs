// Generates the text-only menu at /menu/. After a change: node tools/menu.mjs
// The names must be the same as in /sop/checklist/nguyen-lieu/ (tests/menu.test.mjs checks it).
// Each drink in MENU: its name and the description checked by the owner (2026-12-31).
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const MENU = [
  ["Cà phê pha máy", [
    ["Cà phê đen (nóng/đá)", "Cà phê đậm và thơm, có bỏ sẵn đường. Uống nóng hay đá đều được."],
    ["Cà phê sữa (nóng/đá)", "Cà phê đậm với sữa đặc. Khuấy đều rồi hãy uống."],
    ["Cà phê muối", "Cà phê sữa, bên trên thêm lớp kem mằn mặn."],
    ["Bạc xỉu", "Sữa nhiều, cà phê ít. Hợp với người thích ngọt và nhẹ."],
  ]],
  ["Cà phê ủ lạnh", [
    ["Cold Brew cam", "Cà phê ủ lạnh với nước cam tươi. Chua ngọt, ít đắng."],
    ["Cold Brew chanh vàng", "Cà phê ủ lạnh với chanh vàng, chua nhẹ và thơm."],
  ]],
  ["Trà lạnh", [
    ["Trà trái cây Yên nhiệt đới", "Trà lạnh với mấy loại trái cây trong một ly."],
    ["Trà xoài muối ớt", "Trà xoài chua ngọt, thêm muối ớt cay nhẹ."],
    ["Trà ổi hồng chanh dây", "Ổi hồng thơm ngọt, chanh dây chua chua."],
    ["Trà đào", "Trà lạnh vị đào, có đào miếng để ăn."],
    ["Trà đào cam sả", "Trà đào thêm cam và sả, có đào miếng để ăn."],
    ["Trà ô long sen vàng", "Trà ô long với hạt sen bùi bùi, bên trên là lớp kem."],
    ["Trà thạch đào macchiato", "Trà đào có thạch, bên trên là lớp kem béo trộn trà đào. Không có cà phê."],
    ["Trà kim quất thạch nhài", "Trà lài với tắc chua ngọt, có thạch thơm mùi hoa nhài."],
  ]],
  ["Matcha", [
    ["Matcha latte", "Matcha với sữa tươi. Béo nhẹ, hơi chát ở cuối."],
    ["Matcha oreo", "Matcha sữa với bánh Oreo xay nhỏ."],
  ]],
  // jam shaken with yogurt and milk (owner, 2026-12-31): one even colour with a little foam, no fruit on top
  ["Sữa chua", [
    ["Sữa chua việt quất", "Mứt việt quất lắc chung với sữa chua và sữa, uống với đá."],
    ["Sữa chua xoài", "Mứt xoài lắc chung với sữa chua và sữa, uống với đá. Ngọt dịu."],
    ["Sữa chua dâu", "Mứt dâu lắc chung với sữa chua và sữa, uống với đá. Chua chua, ngọt ngọt."],
  ]],
  ["Món nóng", [
    ["Trà gừng", "Trà nóng với gừng và mật ong, cay nhẹ ở cổ."],
    ["Trà gừng cam quế", "Trà gừng nóng thêm cam và quế, thơm từ lúc bưng ra."],
  ]],
  ["Ca cao", [
    ["Ca cao nóng", "Ca cao nóng với sữa. Đậm và béo."],
    ["Ca cao muối nóng", "Ca cao nóng, bên trên là lớp kem mằn mặn."],
    ["Ca cao đá", "Ca cao sữa uống với đá."],
  ]],
  ["Đá xay", [
    ["Oreo đá xay", "Bánh Oreo xay chung với sữa và đá, bên trên có kem. Không có cà phê."],
    ["Matcha đá xay", "Matcha xay với sữa và đá, bên trên có kem."],
  ]],
];

const safe = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const shelves = MENU.map(([name, drinks], i) => `    <section class="ke" style="--n:${drinks.length}" aria-labelledby="nhom-${i + 1}"><h2 id="nhom-${i + 1}">${safe(name)}</h2>\n      <ul role="list">\n`
    + drinks.map(([drink, line]) => `        <li><button type="button" class="mon"><span>${safe(drink)}</span></button><p class="cau" hidden>${safe(line)}</p></li>`).join("\n") + "\n      </ul></section>").join("\n");

export const NAMES = MENU.map(([name, drinks]) => [name, drinks.map(([drink]) => drink)]);
export const render = (html) => html.replace(/(<!-- ke -->)[^]*?(<!-- \/ke -->)/, (_, a, b) => `${a}\n${shelves}\n    ${b}`);
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const url = new URL("../menu/index.html", import.meta.url);
  writeFileSync(url, render(readFileSync(url, "utf8")));
  console.log(NAMES.reduce((sum, [, drinks]) => sum + drinks.length, 0) + " drinks");
}
