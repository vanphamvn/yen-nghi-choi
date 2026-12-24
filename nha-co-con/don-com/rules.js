// Để con dọn cơm: how many people, how many bowls, and the words for it. Nothing about the page, so the tests can read it.
import { big } from "../chung.js";
export { big };

// the page never asks who they are, only how many. From 2: the child and one more. At most 10, and up to two guests.
export const FEW = 2, MANY = 10, START = 4;
const VI = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười", "mười một", "mười hai"];
const EN = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
export const say = n => VI[n];

// each: one for every person; the others stand in the middle, for everybody
export const THINGS = [
  { id: "chen", vi: "chén", of: "cái chén", each: true },
  { id: "dua", vi: "đũa", of: "đôi đũa", each: true },
  { id: "muong", vi: "muỗng", of: "cái muỗng", each: true },
  { id: "nuoc-mam", vi: "nước mắm", of: "chén nước mắm", each: false }
];
export const count = (n, it = THINGS[0]) => big(`${say(n)} ${it.of}`);
export const laid = (it, people) => it.each ? `${count(people, it)}.` : `${count(1, it)}, để giữa bàn.`;
export const forGuest = it => it.each ? `Thêm một ${it.of}.` : `${big(it.vi)} chấm chung. Khỏi thêm.`;
// the bowls the child took, against the people at the table
export const verdict = (bowls, people) => bowls === people ? "Vừa đủ!" : bowls < people ? `Thiếu ${say(people - bowls)} cái.` : `Dư ${say(bowls - people)} cái.`;

// step 5: who comes, who has eaten already
export const CHANGES = [1, 2, -1];
export const question = (people, change) => `Nhà mình ${people} người, ${change > 0 ? `thêm ${change} khách` : `${-change} người ăn rồi`}. Mấy cái chén?`;
export const sum = (people, change) => `${people} ${change > 0 ? "+" : "−"} ${Math.abs(change)} = ${people + change}`;

export const SOUNDS = { 2: "hai", 3: "ba", 4: "bon", 5: "nam", 6: "sau", 7: "bay", 8: "tam", 9: "chin", 10: "muoi" };
export const countEnglish = n => big(EN.slice(1, n + 1).join(", ")) + " bowls.";
export const countAloud = n => big(VI.slice(1, n + 1).join(", ")) + " cái chén.";

// seats at equal distances around an oval table; the first one is nearest to the child, at the bottom
export const TABLE = { width: 360, height: 320, x: 180, y: 160 };
export function seats(many, a = 96, b = 76) {
  const fine = 720, path = [0];
  const at = i => { const t = Math.PI / 2 + i / fine * 2 * Math.PI; return [Math.cos(t), Math.sin(t)]; };
  for (let i = 1; i <= fine; i++) { const [x, y] = at(i), [u, v] = at(i - 1); path.push(path[i - 1] + Math.hypot((x - u) * a, (y - v) * b)); }
  const space = path[fine] / many;
  return Array.from({ length: many }, (_, k) => {
    const [x, y] = at(path.findIndex(far => far >= k * space - 1e-9));
    return { x, y, space, turn: Math.atan2(y / b, x / a) * 180 / Math.PI - 90 }; // turn: the place looks to the middle
  });
}
