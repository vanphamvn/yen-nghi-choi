// Để con gọi nước: the drinks, families and sums to practise with. All of it is made up; the real menu is at the counter.
export const DRINKS = [
  { id: "cam", vi: "nước cam", en: "orange juice", color: "#e8912d" },
  { id: "dua", vi: "nước dừa", en: "coconut water", color: "#dfe8d2" },
  { id: "sua", vi: "sữa", en: "milk", color: "#fffdf6" },
  { id: "loc", vi: "nước lọc", en: "water", color: "#b9d9e8" }
];

// Who sits at the table, and what each of them drinks (places in DRINKS). The child always orders for itself last.
export const TABLES = [
  [["Ngoại", 1], ["Con", 0]],
  [["Mẹ", 3], ["Chị Hai", 2], ["Con", 1]],
  [["Ba", 1], ["Nội", 3], ["Con", 2]],
  [["Dì", 0], ["Cậu", 1], ["Con", 3]],
  [["Mẹ", 0], ["Ngoại", 3], ["Em", 2], ["Con", 1]]
];

// [price, what the child hands over], from easy to hard
export const SUMS = [[10000, 20000], [15000, 20000], [30000, 50000], [12000, 20000], [25000, 50000], [18000, 50000], [35000, 50000], [40000, 100000], [28000, 50000], [45000, 100000]];

export const money = amount => String(amount).replace(/\B(?=(\d{3})+$)/g, ".");
export const big = words => words[0].toUpperCase() + words.slice(1);
export const orderOne = drink => `Dạ, cho con một ly ${drink.vi} ạ.`;
export const orderEnglish = drink => `One ${drink.en}, please.`;
export function orderAll(table) {
  const glasses = table.map(([, at]) => `một ly ${DRINKS[at].vi}`), last = glasses.pop();
  return `Dạ, cho con ${glasses.join(", ")} với ${last} ạ.`;
}
