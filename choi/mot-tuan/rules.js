// What a week costs, and what the café says about the guess. Amounts are in thousands of đồng.
import { SCENES, START, DAYS } from "./week.js";

const SMALL = 15;
export const SHOWN = 10;
export const money = amount => amount ? amount + ".000đ" : "0đ";

// One scene for each day, and a second one on three days: a different week each time, always in order.
export function plan(shuffle) {
  const both = new Set(shuffle(DAYS.map((_, day) => day)).slice(0, SHOWN - DAYS.length));
  return DAYS.flatMap((_, day) => {
    const today = shuffle(SCENES.filter(scene => scene.day === day));
    return both.has(day) ? today : today.slice(0, 1);
  });
}

// spent: [[name, cost]]
export const left = spent => START - spent.reduce((sum, [, cost]) => sum + cost, 0);

export function verdict(guess, real) {
  const off = guess - real;
  if (off === 0) return "Trúng phóc. Có lén đếm không đó?";
  if (Math.abs(off) <= 10) return `Lệch có ${money(Math.abs(off))}. Gần trúng rồi.`;
  return off > 0 ? `Bạn đoán dư ${money(off)}. Tiền đi lúc nào không hay.` : `Còn nhiều hơn bạn đoán ${money(-off)}. Tự nhiên thấy giàu.`;
}

export function leak(spent) {
  const small = spent.filter(([, cost]) => cost > 0 && cost <= SMALL);
  if (small.length < 2) return "";
  const sum = small.reduce((total, [, cost]) => total + cost, 0);
  const [name, most] = spent.reduce((top, item) => item[1] > top[1] ? item : top);
  return `${small.length} món lặt vặt cộng lại là ${money(sum)}.` + (most > SMALL && sum > most ? ` Hơn cả “${name}”.` : "");
}

// The wallet, as pieces of play money.
export function pieces(amount) {
  const out = [];
  for (const value of [100, 50, 20, 10, 5]) while (amount >= value) { out.push(value); amount -= value; }
  return out;
}
