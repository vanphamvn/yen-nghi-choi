// Để con lo bữa cơm: choose three dishes, count, shop, plan the hour, cook, read the recipe in English.
// Everything is in memory only; the dinner itself is in the address of the page.
import { MAINS, GREENS, OFF, START, PEOPLE, BUDGET, DINNER, money, big, find, dishes, shopping, total, verdict, swaps, cheapest, cups, cooking, clock, timeline, toHash, fromHash } from "./rules.js";
import { PICTURES } from "./art.js";
import { YARD } from "/nha-co-con/ban/ve.js";
import { $, make, line, button, stage, pick, picture, voice, shareButton } from "/nha-co-con/chung.js";

const HINTS = {
  mon: "Cơm thì bữa nào cũng có. Lần đầu, chọn món mình thích ăn: lỡ dở cũng còn ráng được.",
  tien: "Nhà có sẵn món nào thì bấm món đó, khỏi mua. Giá là Yên bịa để tập tính.",
  mua: "Mua được món nào, bấm món đó. Ra chợ thấy mắc hơn thì đổi món, không ai bắt đền.",
  gio: "Một bếp cũng kịp: xong món này mới tới món kia. Lần đầu thì bắt đầu sớm hơn nửa tiếng.",
  nau: "Có người lớn trong nhà rồi hẵng bật bếp. Điện thoại để xa lửa.",
  anh: "Đọc trật cũng không sao. Nồi cơm đâu có biết tiếng Anh."
};
const SAYS = { "trung-chien": "Trứng chiên hả? Khó mà chê.", "dau-hu-sot-ca": "Đậu hũ hả? Có nói gì đâu.", "thit-kho": "Thịt kho hả? Đói rồi nha." };
const saved = fromHash(location.hash), plan = saved || { ...START, home: [...START.home] };
document.querySelector(`[name=step][value=${plan.step}]`).checked = true;
let touched = false; // has anyone chosen a dish yet?
let guess = "", page = 0;
const bought = new Set();

const { listen, silence } = voice("/nha-co-con/lo-bua-com/tieng/");
const { now, speak, show, draw, then, open } = stage({ hints: HINTS, paint, silence, reset() { guess = ""; page = 0; checked.clear(); plan.step = now.step; remember(); } });
const remember = () => history.replaceState(history.state, "", location.pathname + location.search + toHash(plan));
const asking = words => make("p", { className: "line", textContent: words });
// a control in the paper is drawn again after every tap, so the focus goes back to it by its name
function change(key, act) {
  act();
  remember();
  draw();
  document.querySelector(`[data-key="${key}"]`)?.focus({ preventScroll: true });
}
const keyed = (node, key, act) => { node.dataset.key = key; node.addEventListener("click", () => change(key, act)); return node; };
function stepper(words, value, name, { least, most, step = 1 }) {
  const part = (sign, by, label) => {
    const next = plan[name] + by, stop = next < least || next > most;
    const node = keyed(make("button", { type: "button", className: "back", textContent: sign, ariaLabel: label }), name + sign, () => { if (!stop) plan[name] = next; });
    node.setAttribute("aria-disabled", stop);
    return node;
  };
  return make("div", { className: "stepper" }, make("span", { textContent: words }), part("−", -step, `${words}: bớt`), make("b", { textContent: value }), part("+", step, `${words}: thêm`));
}
const tick = (words, on, key, act, mark) => {
  const node = keyed(make("button", { type: "button" }, ...words, make("small", { textContent: on ? mark : "" })), key, act);
  node.setAttribute("aria-pressed", on);
  return node;
};
// the last button of a step opens the next one, as if it had been chosen above
const goTo = (words, step) => button(words, () => {
  const input = document.querySelector(`[name=step][value=${step}]`);
  input.checked = true;
  input.dispatchEvent(new Event("change"));
  input.focus({ preventScroll: true });
  $("play").scrollIntoView({ block: "start" });
});
const steps = list => make("ol", { className: "how" }, ...list.map(words => make("li", { textContent: words })));

const checked = new Set();
const checks = (name, list) => make("ul", { className: "rows checks" }, ...list.map((words, i) => {
  const key = `${name}-${i}`;
  return make("li", {}, tick([make("span", { textContent: words })], checked.has(key), key, () => { if (!checked.delete(key)) checked.add(key); }, "Rồi"));
}));

const DRAW = {
  mon() {
    speak(touched || saved ? SAYS[plan.main] : "Ăn gì cũng được.");
    show("Yên chọn đại hai món. Đổi đi", [asking(`Cơm, ${dishes(plan).map(it => it.vi).join(", ")}.`), stepper("Mấy người ăn?", plan.people, "people", PEOPLE)], goTo("Chốt, tính tiền", "tien"));
    if (touched || saved) $("who").textContent = "Bữa này có";
  },
  tien() {
    const over = total(plan) > plan.budget, others = swaps(plan);
    speak(!now.said ? "Đủ không ta?" : over ? "Thiếu thì tính lại. Chờ được mà." : "Vậy là có cơm ăn rồi.");
    const rows = shopping(plan).map(it => make("li", {}, tick([make("span", { textContent: big(it.vi) }), make("span", { className: "amount", textContent: it.amount }), make("b", { textContent: it.home ? "0đ" : money(it.cost) + "đ" })], it.home, "nha-" + it.id, () => { plan.home = it.home ? plan.home.filter(id => id !== it.id) : [...plan.home, it.id]; }, "Nhà có rồi")));
    const lines = [stepper("Có nhiêu?", money(plan.budget) + "đ", "budget", BUDGET), make("ul", { className: "rows" }, ...rows)];
    if (!now.said) return show(`Bữa cơm ${plan.people} người. Cộng thử đi`, lines, button("Coi đáp số", then(() => { now.said = true; })));
    lines.push(make("p", { className: "line", textContent: `Hết ${money(total(plan))}đ. ${verdict(plan)}` }));
    if (!over) return show(`Bữa cơm ${plan.people} người`, lines, goTo("Rồi, đi mua", "mua"));
    lines.push(make("p", { textContent: others.length ? "Đổi món nào?" : `Món rẻ nhất cũng hết ${money(cheapest(plan))}đ. Coi nhà còn sẵn gì, hay xin thêm chút.` }));
    show(`Bữa cơm ${plan.people} người`, lines, ...others.map(({ to, less, words }, i) => button(`${big(words)}: bớt\u00a0${money(less)}đ`, then(() => { Object.assign(plan, to); touched = true; remember(); }), i > 0)));
  },
  mua() {
    const list = shopping(plan).filter(it => !it.home), left = list.filter(it => !bought.has(it.id));
    speak(!list.length ? "Khỏi đi chợ luôn." : left.length ? "Nhớ lấy tiền thối." : "Đủ hết rồi đó.");
    const rows = list.map(it => make("li", {}, tick([make("span", { textContent: big(it.vi) }), make("span", { className: "amount", textContent: it.amount })], bought.has(it.id), "mua-" + it.id, () => { if (!bought.delete(it.id)) bought.add(it.id); }, "Mua rồi")));
    const lines = list.length ? [make("ul", { className: "rows carry" }, ...rows)] : [asking("Nhà có đủ hết rồi.")];
    lines.push(make("p", { textContent: "Coi bếp còn không: dầu ăn, nước mắm, muối, đường, tiêu, tỏi." }), make("p", { className: "fine", id: "copied", role: "status" }));
    const send = navigator.share || navigator.clipboard ? [button("Gửi danh sách", sendList, true)] : [];
    show(list.length ? `Cầm theo ${money(plan.budget)}đ` : "Khỏi mua gì", lines, goTo("Mua xong rồi", "gio"), ...send);
  },
  gio() {
    const right = guess === "com";
    speak(now.said ? (right ? "Ừ, cơm trước." : "Cơm trước nha.") : guess ? "Rồi ngồi ngó nhau, chờ cơm." : `${clock(plan.dinner)} ăn nha?`);
    if (!now.said) return show("Bấm lên bàn", [asking("Cái nào bắc trước?")], button("Khỏi đoán, coi luôn", then(() => { now.said = true; })));
    show("Nồi cơm lâu nhất, mà khỏi ai canh. Tính ngược từ giờ ăn", [stepper("Mấy giờ ăn?", clock(plan.dinner), "dinner", DINNER), make("ol", { className: "times" }, ...timeline(plan).map(({ at, vi }) => make("li", {}, make("b", { textContent: clock(at) }), make("span", { textContent: vi }))))], goTo("Vô bếp", "nau"));
  },
  nau() {
    const order = cooking(plan), dish = order[page - 1], last = page === 3;
    const back = page ? [button("Lùi lại", then(() => { page--; }), true)] : [];
    const next = button(last ? "" : page === 2 ? "Xong hai món" : `Tới ${order[page].vi}`, then(() => { page++; }));
    speak(last ? "Thơm dữ. Mà có nói gì đâu." : ["Có đứng đây đâu.", "Mùi gì vậy ta?", "Đói quá. Mà thôi, im."][page]);
    if (!page) return show("Cơm", [asking(`${big(cups(plan.people))} gạo cho ${plan.people} người.`), steps([
      "Cốc là cái cốc đi kèm nồi cơm. Một cốc chừng hai người ăn.",
      "Vo gạo, châm nước, lau đáy nồi, bấm nút.",
      "Nút nhảy rồi thì để yên thêm 10 phút, khoan mở."]), make("p", {}, "Chưa quen thì coi ", make("a", { href: "/choi/chua-ai-chi/#noi-com", textContent: "Nồi cơm đầu tiên" }), " trước đã.")], next);
    if (!last) return show(`${big(dish.vi)}, ${plan.people} người, chừng ${dish.mins} phút`, [steps(dish.how(plan.people)), make("p", { className: "before", textContent: "Trước khi tắt lửa, coi lại" }), checks(dish.id, dish.done)], next, ...back);
    $("hint").textContent = "Xong hết rồi hẵng kêu cả nhà. Kêu sớm là có người tới liền.";
    show("Bếp tắt chưa?", [checks("bep", ["Lửa tắt hết rồi.", "Nhà xài gas: khóa van bình rồi.", "Nồi, chảo để vô trong, khỏi ai quơ trúng.", "Dao, thớt rửa rồi, cất chỗ cao."])], goTo("Đọc bằng tiếng Anh", "anh"), ...back);
  },
  anh() {
    speak("What's for dinner?");
    show("Công thức bốn câu", [make("ol", { className: "read" }, ...[...dishes(plan)[0].en, OFF].map(([file, en, vi]) => make("li", {}, make("div", {}, make("p", { lang: "en", className: "en", textContent: en }), make("p", { className: "means", textContent: vi })), Object.assign(button("Nghe", node => listen(file, node), true), { ariaLabel: `Nghe: ${en}` }))))]);
  }
};

async function sendList() {
  const url = location.origin + location.pathname + toHash({ ...plan, step: "mua" });
  try {
    if (navigator.share) return await navigator.share({ title: "Danh sách đi chợ", url });
    await navigator.clipboard.writeText(url);
    $("copied").textContent = "Chép link rồi đó. Dán vô Zalo, ra chợ mở lại.";
  } catch (error) {
    if (error.name !== "AbortError") $("copied").textContent = "Máy này chưa gửi được. Chụp màn hình lại cũng xong.";
  }
}

function paint(step) {
  // prices and a budget are made up, so those steps lie on a table at home and never in Yên's yard
  $("stage").dataset.at = ["tien", "mua"].includes(step) ? "home" : "yard";
  $("menu").hidden = step !== "mon";
  $("order").hidden = step !== "gio" || now.said;
  $("tray").hidden = !$("menu").hidden || !$("order").hidden;
  const [main, green] = dishes(plan), all = [{ id: "com", vi: "cơm" }, main, green];
  MAINS.forEach((it, i) => $("mains").children[i].setAttribute("aria-pressed", it === main));
  GREENS.forEach((it, i) => $("greens").children[i].setAttribute("aria-pressed", it === green));
  $("tray").replaceChildren(...all.map(it => make("li", { className: "pick" }, picture(PICTURES[it.id]), make("span", { className: "name", textContent: big(it.vi) }))));
  if (step === "gio") $("order").replaceChildren(...[main, green, all[0]].map(it => {
    const node = pick(PICTURES[it.id], big(it.vi), () => change("bac-" + it.id, () => { guess = it.id; now.said = it.id === "com"; }));
    node.dataset.key = "bac-" + it.id;
    node.setAttribute("aria-pressed", guess === it.id);
    return node;
  }));
  DRAW[step]();
}

$("scene").innerHTML = YARD;
for (const [part, list, box] of [["main", MAINS, "mains"], ["green", GREENS, "greens"]]) $(box).append(...list.map(it => pick(PICTURES[it.id], big(it.vi), () => { plan[part] = it.id; touched = true; bought.clear(); remember(); draw(); })));
open();

shareButton({ title: "Để con lo bữa cơm", text: "Bữa nào để con lo cơm nha. Tính trước ở đây nè:", url: "https://yencafeday.com/nha-co-con/lo-bua-com/" });
