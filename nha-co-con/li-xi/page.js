// Để con giữ lì xì: count round tokens, split it into three envelopes, work out how long to save.
// Everything is in memory only, and every amount is made up, so all of it lies on a table at home (data-at="home"), never in Yên's yard. The page never asks for a real one.
import { PILES, BAGS, THINGS, money, big, total, groups, inBag, tell, missing, months, rest, grow, english, season } from "./rules.js";
import { BAG_PICTURES, PICTURES } from "./art.js";
import { $, make, line, button, stage, voice, shareButton } from "/nha-co-con/chung.js";

const HINTS = {
  dem: "Gom mấy thẻ giống nhau trước, rồi hẵng cộng. Đếm thẻ nào thì bấm thẻ đó cho khỏi lộn. Chừng 7 tuổi là thử được.",
  chia: "Không có cách chia nào đúng nhất. Bao nào trống cũng được. Ba mẹ nghe xong thì gật thôi. Chừng 8 tuổi là thử được.",
  thang: "Cộng từng tháng, chừng nào đủ thì thôi. Đang để dành mà hết thích cũng không sao, tiền còn nguyên đó. Chừng 9 tuổi là thử được.",
  giay: "Trừ trước, chia sau. Chia còn dư thì để dành thêm một tháng nữa. Chừng 9, 10 tuổi là thử được.",
  anh: "Ba mẹ không biết tiếng Anh cũng được. Bấm nghe, rồi cả nhà nói theo. Tuổi nào thích thì thử."
};
let pileAt = 0;
let put = []; // for each token of the pile, the envelope it went into
let wish = null; // the thing the child is saving for

const { listen, silence } = voice("/nha-co-con/li-xi/tieng/");
const { now, speak, show, draw, then, open } = stage({ hints: HINTS, paint, silence, reset() { put = []; } });
const again = (change = () => {}) => then(() => { change(); put = []; now.said = false; });
const otherPile = () => button("Tiền khác", again(() => { pileAt = (pileAt + 1) % PILES.length; }), true);
const asking = words => make("p", { className: "line", textContent: words });
const token = (tag, value, props = {}) => make(tag, { className: `token n${value / 1000}`, textContent: money(value), ...props });
const chosen = () => THINGS[wish ?? (now.step === "anh" ? 3 : 0)];

const DRAW = {
  dem() {
    const pile = PILES[pileAt], sum = total(pile);
    $("tokens").replaceChildren(...(now.said ? [...pile].sort((a, b) => b - a) : pile).map(value => {
      if (now.said) return token("span", value);
      const node = token("button", value, { type: "button", ariaPressed: "false" });
      node.setAttribute("aria-label", `Thẻ ${money(value)}đ`);
      node.addEventListener("click", () => node.setAttribute("aria-pressed", node.getAttribute("aria-pressed") !== "true"));
      return node;
    }));
    speak(now.said ? "Mẹ đếm cũng ra vậy." : "Con đếm coi được nhiêu?");
    if (!now.said) return show("Con đếm", [asking("Hết thảy nhiêu tiền?")], button("Coi đáp số", then(() => { now.said = true; })), otherPile());
    const rows = groups(pile).map(([value, many]) => make("li", {}, make("span", { textContent: `${many} thẻ ${money(value)}` }), make("span", { textContent: money(value * many) })));
    show("Gom lại rồi cộng", [make("ul", { className: "rows" }, ...rows, make("li", {}, make("b", { textContent: "Hết thảy" }), make("b", { textContent: money(sum) + "đ" })))], otherPile());
  },
  chia() {
    const pile = PILES[pileAt], left = pile.slice(put.length), done = !left.length;
    $("tokens").replaceChildren(...left.map(value => token("span", value)));
    [...$("bags").children].forEach((node, i) => {
      const inside = inBag(pile, put, i);
      node.disabled = done;
      node.querySelector("small").textContent = done ? money(total(inside)) + "đ" : inside.length ? inside.length + " thẻ" : "trống";
    });
    speak(done ? "Ừ. Tiền của con mà." : "Con tính sao?");
    if (done) return show("Con nói", [line(tell(pile, put))], button("Chia lại", again()), otherPile());
    show("Con nghĩ, rồi bấm bao", [asking(`Thẻ ${money(left[0])}đ bỏ bao nào?`)], ...(put.length ? [button("Lấy lại thẻ vừa rồi", then(() => { put.pop(); }), true)] : []));
  },
  thang() {
    const it = chosen(), many = months(it);
    speak(now.said ? `${many} tháng nữa. Chừng đó còn thích không ta?` : "Con muốn mua gì?");
    const who = `Bao Để dành có ${money(it.has)}đ. Mỗi tháng thêm ${money(it.more)}đ`;
    if (!now.said) return show(who, [asking(`${big(it.vi)} ${money(it.price)}đ. Mấy tháng nữa đủ?`)], button("Coi đáp số", then(() => { now.said = true; })));
    const cells = grow(it).map((sum, i) => make("li", {}, make("span", { textContent: i ? `Tháng ${i}` : "Bây giờ" }), make("b", { textContent: money(sum) })));
    show(who, [make("ol", { className: "months" }, ...cells), make("p", { className: "means", textContent: rest(it) ? `Mua ${money(it.price)}đ, còn dư ${money(grow(it).at(-1) - it.price)}đ.` : "Vừa đủ." })], button("Làm lại", then(() => { now.said = false; }), true));
  },
  giay() {
    const it = chosen(), lack = missing(it), many = months(it), over = rest(it);
    speak(now.said ? `${many} tháng. Con ra giống vậy không?` : "Con viết ra giấy coi.");
    const who = `${big(it.vi)} ${money(it.price)}đ. Con có ${money(it.has)}đ, mỗi tháng thêm ${money(it.more)}đ`;
    if (!now.said) return show(who, [asking("Còn thiếu nhiêu? Mấy tháng mới đủ?")], button("Coi đáp số", then(() => { now.said = true; })));
    const minus = make("div", { className: "sum" }, make("span", { textContent: money(it.price) }), make("span", { textContent: "− " + money(it.has) }), make("b", { textContent: money(lack) }));
    const divide = make("p", { className: "divide" }, make("span", { textContent: `${money(lack)} : ${money(it.more)}` }), " ", make("span", { textContent: `= ${Math.floor(lack / it.more)}${over ? ` dư ${money(over)}` : ""}` }));
    show("Trên giấy, vầy nè", [minus, divide, make("p", { className: "means", textContent: over ? `Còn dư, nên thêm một tháng: ${many} tháng.` : `Vậy là ${many} tháng.` })], button("Làm lại", then(() => { now.said = false; }), true));
  },
  anh() {
    const it = chosen();
    speak(now.said ? "Shall I keep it for you?" : "What are you saving for?");
    const hear = button("Nghe", node => listen(now.said ? "con-giu" : it.id, node), true);
    const words = now.said ? "No, thank you. I'll keep it." : english(it);
    const means = now.said ? "Mẹ hỏi: “Để mẹ giữ giùm cho?” Con nói: “Dạ thôi, để con giữ.”" : `Con đang để dành mua ${it.vi}.`;
    show("Con nói", [line(words, "en"), make("p", { className: "means", textContent: means })], now.said ? button("Làm lại", then(() => { now.said = false; })) : button("Con nói rồi", then(() => { now.said = true; })), hear);
  }
};

function paint(step) {
  $("tokens").hidden = !["dem", "chia"].includes(step);
  $("bags").hidden = step !== "chia";
  $("things").hidden = ["dem", "chia"].includes(step);
  [...$("things").children].forEach((node, i) => {
    node.setAttribute("aria-pressed", THINGS[i] === chosen());
    node.querySelector(".price").hidden = step === "anh";
  });
  DRAW[step]();
}

$("bags").append(...BAGS.map((bag, i) => {
  const node = make("button", { type: "button", className: "pick bag" }, make("span", { className: "pic", innerHTML: BAG_PICTURES[bag.id] }), make("b", { className: "name", textContent: bag.vi }), make("small", { className: "price" }));
  node.addEventListener("click", () => {
    put.push(i);
    draw();
  });
  return node;
}));
$("things").append(...THINGS.map((it, i) => {
  const node = make("button", { type: "button", className: "pick thing" }, make("span", { className: "pic", innerHTML: PICTURES[it.id] }), make("span", { className: "name", textContent: big(it.vi) }), make("span", { className: "price", textContent: money(it.price) }));
  node.addEventListener("click", () => { wish = i; now.said = false; draw(); });
  return node;
}));
$("season").textContent = season(new Date()) || $("season").textContent;
open();

shareButton({ title: "Để con giữ lì xì", text: "Tiền của con, để con đếm, con chia nha. Ở nhà tập thử trước nè:", url: "https://yencafeday.com/nha-co-con/li-xi/" });
