// Để con lo bữa cơm: the dishes, what to buy, the sums, the clock and the address. Nothing about the page.
// Prices are made up. Where the recipes and the safety lines come from: docs/nha-co-con/duyet/lo-bua-com.md
import { money, big } from "../chung.js";
export { money, big } from "../chung.js";

export const PEOPLE = { least: 2, most: 6 }, BUDGET = { least: 30000, most: 200000, step: 10000 }, DINNER = { least: 17 * 60, most: 20 * 60, step: 30 };
const half = n => Math.max(1, Math.round(n / 2)) / 2; // how much for n people when 1 is right for four, in halves
const so = (n, unit) => n === .5 ? `nửa ${unit}` : n % 1 ? `${Math.floor(n)} ${unit} rưỡi` : `${n} ${unit}`;
const water = n => n < 3 ? "750 ml" : n < 4 ? "1 lít" : n < 6 ? "1 lít rưỡi" : "2 lít";
const salt = n => n < 4 ? "Nửa muỗng cà phê muối" : "Một muỗng cà phê muối";

const TASTE = "Nếm nước. Nhạt thì thêm từng chút nước mắm, mặn thì thêm chút nước.";

// price: for one unit; amount: what it says on the list
export const GOODS = [
  { id: "ba-roi", vi: "thịt ba rọi", price: 15000, amount: n => `${n * 100} gram` },
  { id: "thit-bam", vi: "thịt bằm", price: 7000, amount: n => `${n * 50} gram` },
  { id: "dau-hu", vi: "đậu hũ chiên sẵn", price: 4000, amount: n => `${n} miếng` },
  { id: "trung", vi: "trứng gà", price: 4000, amount: n => `${n} trứng` },
  { id: "ca-chua", vi: "cà chua", price: 3000, amount: n => `${n} trái` },
  { id: "rau-muong", vi: "rau muống", price: 10000, amount: n => `${n} bó` },
  { id: "cai-ngot", vi: "cải ngọt", price: 10000, amount: n => `${n} bó` },
  { id: "hanh-la", vi: "hành lá", price: 5000, amount: () => "1 bó", once: true },
  { id: "gao", vi: "gạo", price: 10000, amount: () => "nửa ký", once: true }
];

// needs: for n people; mins: on the stove, water included; how: the steps; done: what to look at before this dish leaves the fire
export const MAINS = [
  { id: "trung-chien", vi: "trứng chiên hành", mins: 10,
    needs: n => ({ trung: n + 1, "hanh-la": 1 }),
    how: n => [`Đập ${n + 1} trứng vô tô. Thêm hai cọng hành cắt nhỏ. Cứ hai trứng thì một muỗng cà phê nước mắm. Đánh đều.`,
      "Bắc chảo, lửa vừa, tráng dầu cho đều. Dầu nóng mới đổ trứng, rồi vặn nhỏ lửa.",
      "Mặt dưới vàng thì lật. Khó lật hả? Cắt làm tư, lật từng miếng.",
      "Chảo nhỏ thì chiên hai lần. Mỗi lần chừng 3, 4 phút."],
    done: ["Rạch chính giữa ra coi. Còn lỏng thì để thêm."],
    en: [["trung-ten", "Scallion omelette and rice.", "Trứng chiên hành với cơm."], ["trung-danh", "Beat the eggs with fish sauce and scallions.", "Đánh trứng với nước mắm và hành lá."], ["trung-do", "Heat the oil. Pour in the eggs.", "Để dầu nóng. Đổ trứng vô."], ["trung-vang", "Cook until both sides are golden.", "Chiên tới khi hai mặt vàng."]] },
  { id: "dau-hu-sot-ca", vi: "đậu hũ sốt cà", mins: 20,
    needs: n => ({ "dau-hu": n, "ca-chua": Math.ceil(n * .75) }),
    how: n => ["Cà chua cắt múi. Đậu hũ cắt miếng vừa ăn.",
      "Chảo chút dầu, lửa vừa. Xào cà chua chừng 5 phút cho mềm.",
      `Thêm ${so(half(n), "muỗng canh")} nước mắm, một muỗng cà phê đường, nửa chén nước.`,
      "Sôi thì thả đậu hũ vô, vặn nhỏ lửa. Chừng 10 phút, nước sệt lại là được."],
    done: [TASTE],
    en: [["dau-ten", "Tofu in tomato sauce, with rice.", "Đậu hũ sốt cà với cơm."], ["dau-ca", "Cook the tomatoes until they are soft.", "Xào cà chua cho mềm."], ["dau-nem", "Add fish sauce, sugar and water.", "Thêm nước mắm, đường với nước."], ["dau-rim", "Add the tofu. Simmer for ten minutes.", "Cho đậu hũ vô. Để lửa nhỏ mười phút."]] },
  { id: "thit-kho", vi: "thịt kho tiêu", mins: 25, raw: true,
    needs: n => ({ "ba-roi": n }),
    how: n => ["Thịt cắt miếng nhỏ, cỡ ngón tay út.",
      "Chảo lửa vừa, khỏi dầu. Đảo thịt cho ra mỡ, hơi vàng. Thêm hai tép tỏi bằm, đảo một phút.",
      `Thêm ${so(n / 2, "muỗng canh")} nước mắm, đường bằng nửa nước mắm, nửa muỗng cà phê tiêu, ${so(half(n), "chén")} nước.`,
      "Sôi thì vặn nhỏ lửa. Chừng 10 tới 20 phút, nước sệt lại, thịt mềm là được."],
    done: ["Cắt miếng dày nhất ra coi. Còn hồng thì nấu thêm.", TASTE],
    en: [["thit-ten", "Pepper pork and rice.", "Thịt kho tiêu với cơm."], ["thit-dao", "Cook the pork until it starts to brown.", "Đảo thịt tới khi hơi vàng."], ["thit-nem", "Add fish sauce, sugar, pepper and water.", "Thêm nước mắm, đường, tiêu với nước."], ["thit-kho", "Simmer until the sauce is thick.", "Để lửa nhỏ tới khi nước sệt lại."]] }
];
export const OFF = ["tat-bep", "Turn off the stove.", "Tắt bếp."];
export const GREENS = [
  { id: "rau-luoc", vi: "rau muống luộc", mins: 15,
    needs: n => ({ "rau-muong": n < 4 ? 1 : 2 }),
    how: () => ["Lặt rau, bỏ cọng già. Rửa vài nước cho sạch.",
      "Nấu nồi nước đủ ngập rau. Sôi bùng mới cho một muỗng cà phê muối, rồi thả rau.",
      "Nhấn rau chìm xuống, khỏi đậy nắp. Chừng 2 tới 5 phút, tùy cọng.",
      "Vớt ra, chấm nước mắm. Nước luộc vắt chút chanh là có thêm tô canh."],
    done: ["Gắp một cọng nếm thử. Mềm mà còn xanh là được."] },
  { id: "canh-cai", vi: "canh cải thịt bằm", mins: 20, raw: true,
    needs: n => ({ "cai-ngot": n < 5 ? 1 : 2, "thit-bam": n < 5 ? 2 : 3 }),
    how: n => ["Rửa cải, cắt khúc. Thịt bằm trộn chút nước mắm với tiêu.",
      `Nấu ${water(n)} nước. Sôi thì thả thịt vô, khuấy cho tơi, hớt bọt. Để sôi nhẹ 5 phút.`,
      "Thả cải vô, 2, 3 phút là chín.",
      `${salt(n)}, khuấy đều.`],
    done: ["Vớt cục thịt lớn nhất, bẻ đôi. Còn hồng thì nấu thêm.", TASTE] },
  { id: "canh-trung", vi: "canh cà chua trứng", mins: 20,
    needs: n => ({ "ca-chua": Math.ceil(n / 2), trung: Math.ceil(n / 2), "hanh-la": 1 }),
    how: n => ["Cà chua cắt múi. Nồi chút dầu, xào cà chua chừng 2 phút.",
      `Đổ ${water(n)} nước vô. ${salt(n)}, nấu sôi.`,
      `Đánh tan ${Math.ceil(n / 2)} trứng. Đổ vô từ từ, tay kia khuấy nhẹ.`,
      "Sôi lại, trứng chín thành sợi là được. Rắc hành lá."],
    done: ["Trứng hết lỏng chưa? Chưa thì để sôi thêm chút.", TASTE] }
];
export const find = (list, id) => list.find(it => it.id === id);
export const START = { main: "thit-kho", green: "canh-cai", people: 4, budget: 80000, home: ["gao"], dinner: 18 * 60 + 30, step: "mon" };
export const dishes = plan => [find(MAINS, plan.main), find(GREENS, plan.green)];

// everything the dinner needs, the same thing for two dishes added together; what is at home costs nothing
export function shopping(plan) {
  const need = { gao: 1 };
  for (const dish of dishes(plan)) for (const [id, n] of Object.entries(dish.needs(plan.people))) need[id] = find(GOODS, id).once ? 1 : (need[id] || 0) + n;
  return GOODS.filter(it => need[it.id]).map(it => {
    const home = plan.home.includes(it.id);
    return { id: it.id, vi: it.vi, amount: it.amount(need[it.id]), home, cost: home ? 0 : it.price * need[it.id] };
  });
}
export const total = plan => shopping(plan).reduce((sum, it) => sum + it.cost, 0);
export function verdict(plan) {
  const left = plan.budget - total(plan);
  return left < 0 ? `Thiếu ${money(-left)}đ.` : left ? `Còn dư ${money(left)}đ.` : "Vừa đủ.";
}
// too expensive: the dishes to change so that it fits. One dish if that is enough, both if not, none if even the cheapest is too much
export function swaps(plan) {
  const fits = to => total({ ...plan, ...to }) <= plan.budget;
  const mains = MAINS.map(it => ({ main: it.id })), greens = GREENS.map(it => ({ green: it.id }));
  const one = [...mains, ...greens].filter(fits);
  const all = one.length ? one : mains.flatMap(a => greens.map(b => ({ ...a, ...b }))).filter(fits);
  return all.map(to => ({ to, less: total(plan) - total({ ...plan, ...to }), words: Object.entries(to).map(([part, id]) => find(part === "main" ? MAINS : GREENS, id).vi).join(" với ") })).sort((a, b) => a.less - b.less).slice(0, 3);
}
export const cheapest = plan => Math.min(...MAINS.flatMap(a => GREENS.map(b => total({ ...plan, main: a.id, green: b.id }))));

export const cups = n => so(n / 2, "cốc");
// The clock runs backwards from dinner, one burner after the other. An omelette gets cold first, so it is made last.
export const cooking = plan => { const [main, green] = dishes(plan); return main.id === "trung-chien" ? [green, main] : [main, green]; };
export const clock = minutes => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, "0")}`;
export function timeline(plan) {
  const [first, second] = cooking(plan), raw = [first, second].some(it => it.raw);
  const table = plan.dinner - 5, b = table - second.mins, a = b - first.mins, cut = a - 15, rice = Math.min(cut - 5, plan.dinner - 60);
  return [
    [rice, `Vo ${cups(plan.people)} gạo, bấm nồi cơm`],
    [cut, raw ? "Rửa rau, cắt rau. Thịt sống cắt sau cùng" : "Rửa, cắt mọi thứ, để sẵn ra dĩa"],
    [a, `Nấu ${first.vi}`],
    [b, `Nấu ${second.vi}`],
    [table, "Tắt bếp. Dọn chén, xới cơm"],
    [plan.dinner, "Kêu cả nhà ăn cơm"]
  ].map(([at, vi]) => ({ at, vi }));
}

// The whole dinner lives in the address: it can be sent to the market and is still there after a reload. Nothing is stored.
export const STEPS = ["mon", "tien", "mua", "gio", "nau", "anh"];
export const toHash = plan => `#lo=${plan.main}.${plan.green}&nguoi=${plan.people}&tien=${plan.budget / 1000}&nha=${plan.home.join(".")}&an=${plan.dinner}&buoc=${plan.step}`;
export function fromHash(hash) {
  if (!hash.startsWith("#lo=")) return null;
  const parts = new URLSearchParams(hash.slice(1)), [main, green] = parts.get("lo").split(".");
  const within = (key, times, { least, most, step = 1 }, other) => { const n = Number(parts.get(key) || NaN) * times; return n >= least && n <= most && n % step === 0 ? n : other; };
  return {
    main: find(MAINS, main) ? main : START.main,
    green: find(GREENS, green) ? green : START.green,
    people: within("nguoi", 1, PEOPLE, START.people),
    budget: within("tien", 1000, BUDGET, START.budget),
    home: parts.has("nha") ? GOODS.map(it => it.id).filter(id => parts.get("nha").split(".").includes(id)) : START.home,
    dinner: within("an", 1, DINNER, START.dinner),
    step: STEPS.includes(parts.get("buoc")) ? parts.get("buoc") : "mua"
  };
}
