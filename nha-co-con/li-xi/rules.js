// Để con giữ lì xì: the tokens, the three envelopes, the sums and the Tết dates. Every amount and price is made up.
import { money, TET } from "../chung.js";
export { money, big, TET } from "../chung.js";

export const AMOUNTS = [5000, 10000, 20000, 50000, 100000];
// what lies on the mat, from easy to hard, mixed on purpose: putting the same ones together is half the work
export const PILES = [
  [10000, 20000, 10000, 10000],
  [5000, 10000, 5000, 5000, 10000],
  [20000, 50000, 10000, 20000, 5000],
  [50000, 5000, 20000, 50000, 5000, 10000],
  [20000, 100000, 10000, 20000, 50000]
];
export const total = tokens => tokens.reduce((sum, value) => sum + value, 0);
export const groups = tokens => AMOUNTS.filter(value => tokens.includes(value)).reverse().map(value => [value, tokens.filter(it => it === value).length]);

export const BAGS = [{ id: "xai", vi: "Xài", does: "xài" }, { id: "de-danh", vi: "Để dành", does: "để dành" }, { id: "qua", vi: "Quà", does: "mua quà" }];
// put: for each token, in order, the envelope it went into
export const inBag = (pile, put, bag) => pile.filter((_, i) => put[i] === bag);
export function tell(pile, put) {
  const parts = BAGS.map((bag, i) => [bag.does, total(inBag(pile, put, i))]).filter(([, sum]) => sum);
  return parts.length === 1 ? `Con ${parts[0][0]} hết ${money(parts[0][1])}đ.` : `Con ${parts.map(([does, sum]) => `${does} ${money(sum)}đ`).join(", ")}.`;
}

// has: already in the envelope; more: added every month
export const THINGS = [
  { id: "banh", vi: "trái banh", en: "a ball", price: 120000, has: 30000, more: 30000 },
  { id: "vot", vi: "vợt cầu lông", en: "a badminton racket", price: 250000, has: 50000, more: 50000 },
  { id: "mau", vi: "hộp màu vẽ", en: "a paint set", price: 130000, has: 30000, more: 40000 },
  { id: "xe", vi: "xe đạp", en: "a bike", price: 1500000, has: 300000, more: 100000 }
];
export const missing = it => it.price - it.has;
export const months = it => Math.ceil(missing(it) / it.more);
export const rest = it => missing(it) % it.more;
// what is in the envelope now, after one month, after two … until it is enough
export const grow = it => Array.from({ length: months(it) + 1 }, (_, i) => it.has + i * it.more);
export const english = it => `I'm saving for ${it.en}.`;

// Around the first day of Tết the page speaks about Tết, the rest of the year about any money of the child's own.
// After the last date the page simply keeps its all-year words.
const days = n => n * 24 * 60 * 60 * 1000;
export function season(now) {
  for (const day of TET) {
    if (now >= day - days(35) && now < day) return "Sắp Tết rồi. Kiếm sẵn ba cái bao, lì xì về là chia.";
    if (now >= day && now < +day + days(30)) return "Mới Tết xong, bao lì xì còn đầy nhà. Lấy ba cái, chia luôn bữa nay.";
  }
  return "";
}
