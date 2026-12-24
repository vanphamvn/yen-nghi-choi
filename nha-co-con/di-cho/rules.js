// Để con đi chợ: the stall, the sums and the list to carry. Prices are made up; the real ones are at the market.
import { money } from "../../goi-nuoc/rules.js";
export { money, big } from "../../goi-nuoc/rules.js";

// of: how it is asked for at the market
export const GOODS = [
  { id: "trung", vi: "trứng", of: "chục trứng", price: 35000 },
  { id: "ca-chua", vi: "cà chua", of: "ký cà chua", price: 25000 },
  { id: "rau", vi: "rau muống", of: "bó rau muống", price: 10000 },
  { id: "hanh", vi: "hành lá", of: "bó hành lá", price: 5000 },
  { id: "ca", vi: "cá", of: "con cá", price: 50000 },
  { id: "ca-rot", vi: "cà rốt", of: "ký cà rốt", price: 20000 },
  { id: "chuoi", vi: "chuối", of: "nải chuối", price: 15000 },
  { id: "xoai", vi: "xoài", of: "ký xoài", price: 40000 }
];
// Only on the list to carry, and only until the first day of Tết (Đinh Mùi: 6 February 2027)
export const TET = [{ id: "dua-hau", vi: "dưa hấu" }, { id: "mut", vi: "bánh mứt" }, { id: "li-xi", vi: "bao lì xì" }];
export const beforeTet = now => now < new Date(2027, 1, 6);

const by = id => GOODS.find(it => it.id === id);
export const TRIPS = [["trung", "ca-chua", "hanh"], ["ca", "rau", "chuoi"], ["ca-rot", "xoai", "trung"], ["chuoi", "hanh", "ca-chua"], ["rau", "ca-rot", "xoai"]].map(trip => trip.map(by));

export const BUDGET = 100000;
export const total = goods => goods.reduce((sum, it) => sum + it.price, 0);
export const askPrice = it => `Dạ, ${it.of} này nhiêu vậy cô?`;
export function buyAll(goods) {
  const names = goods.map(it => it.vi), last = names.pop();
  return `Mua ${names.length ? names.join(", ") + " với " : ""}${last}.`;
}
// is it enough? what the seller says once everything is added up
export function verdict(goods) {
  const left = BUDGET - total(goods);
  return `Hết ${money(total(goods))}đ.\n${left < 0 ? `Thiếu ${money(-left)}đ.` : left ? `Còn dư ${money(left)}đ.` : "Vừa đủ."}`;
}

// the list lives in the address of the page: a reload at the market does not lose it, and nothing is stored
export const MOST = 3;
export const toHash = ids => ids.length ? "#lo=" + ids.join(".") : "";
export function fromHash(hash, goods) {
  const ids = hash.startsWith("#lo=") ? hash.slice(4).split(".") : [];
  return [...new Set(ids)].filter(id => goods.some(it => it.id === id)).slice(0, MOST);
}
