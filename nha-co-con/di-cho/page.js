// Để con đi chợ: practise at a paper market stall, then carry a list of three pictures to the real one.
// Everything is in memory only; the list to carry is in the address of the page.
import { GOODS, TET, TRIPS, BUDGET, MOST, beforeTet, money, big, total, askPrice, buyAll, verdict, toHash, fromHash } from "./rules.js";
import { SELLER, PICTURES } from "./art.js";
import { $, make, line, button, voice, shareButton } from "/nha-co-con/chung.js";

const HINTS = {
  tim: "Ba mẹ đọc tên món, con chỉ. Con nói theo được thì nói. Chừng 3 tuổi là thử được.",
  nho: "Coi hình, giấu đi, rồi con nói lại. Bấm lên sạp cũng được. Chừng 4, 5 tuổi là thử được.",
  gia: "Con khựng lại? Đếm thầm tới mười rồi hẵng nhắc. Chừng 5, 6 tuổi là thử được.",
  tien: "Thiếu tiền thì bỏ bớt. Bỏ món nào, để con chọn. Chừng 7, 8 tuổi là thử được.",
  giay: "Cộng tiền hàng trước, rồi mới trừ. Viết thẳng hàng như ở lớp. Chừng 7, 8 tuổi là thử được.",
  anh: "Ba mẹ không biết tiếng Anh cũng được. Bấm nghe, rồi cả nhà nói theo. Tuổi nào thích thì thử."
};
let step = "tim", said = false, at = 0, trip = 0;
let picked = []; // what the child has tapped on the stall
let paid = null; // the shopping from step 4, to be written down in step 5

const { listen, silence } = voice("/nha-co-con/di-cho/tieng/");
const picture = it => make("span", { className: "pic", innerHTML: PICTURES[it.id] });
const speak = words => { $("bubble").textContent = words; $("bubble").lang = step === "anh" ? "en" : "vi"; };
const show = (who, lines, ...actions) => { $("who").textContent = who; $("line").replaceChildren(...lines); $("actions").replaceChildren(...actions); };
const row = (goods, priced) => make("ul", { className: "buys" }, ...goods.map(it => make("li", {}, picture(it), make("b", { textContent: big(it.vi) }), priced ? make("span", { textContent: money(it.price) + "đ" }) : "")));
const sum = (rows, sign, end) => make("div", { className: "sum" }, ...rows.map((n, i) => make("span", { textContent: (i === rows.length - 1 ? sign + " " : "") + money(n) })), make("b", { textContent: money(end) }));

// after a tap the old button is gone, so the focus goes to the button in its place
function then(change) { return () => { change(); draw(); $("actions").querySelector("button")?.focus({ preventScroll: true }); }; }
const again = change => then(() => { change(); said = false; picked = []; });

const DRAW = {
  tim() {
    const it = GOODS[at], tapped = picked[0];
    const found = tapped === it;
    speak(found ? `${big(it.vi)} đây!` : tapped ? `Cái đó là ${tapped.vi}. ${big(it.vi)} đâu ta?` : `${big(it.vi)} đâu ta?`);
    show(found ? "Con nói" : "Ba mẹ đọc, con tìm trên sạp", [line(found ? `${big(it.vi)} đây!` : `${big(it.vi)} đâu ta?`)], button("Món khác", again(() => { at = (at + 3) % GOODS.length; }), !found));
  },
  nho() {
    const goods = TRIPS[trip], next = button("Ba món khác", again(() => { trip = (trip + 1) % TRIPS.length; }), true);
    if (said === "all") { speak("Dạ, có liền!"); return show("Con nói", [line(buyAll(goods)), row(goods)], next); }
    speak(said ? "Con mua gì nè?" : "Nhớ kỹ nha con.");
    if (said) return show("Con nói lại, hay bấm lên sạp", [make("p", { className: "line" }, "Ba món gì ta?")], button("Coi lại", then(() => { said = "all"; })));
    show("Coi hình một lần", [row(goods)], button("Nhớ rồi", then(() => { said = true; picked = []; })));
  },
  gia() {
    const it = picked[0] || GOODS[2];
    speak(said ? `${money(it.price)}đ nha con.` : "Con mua gì nè?");
    show("Con nói", [line(said ? "Dạ, con lấy. Con cảm ơn cô." : askPrice(it))], said ? button("Làm lại", then(() => { said = false; }), true) : button("Con hỏi rồi", then(() => { said = true; })));
  },
  tien() {
    if (!picked.length) { speak("Con lựa đi."); return show(`Con có ${money(BUDGET)}đ. Bấm lên sạp để mua`, []); }
    speak(said ? verdict(picked) : "Con đủ tiền không?");
    const short = said && total(picked) > BUDGET;
    if (said && !short) paid = [...picked];
    show(short ? "Bỏ lại món nào? Bấm món đó thêm lần nữa" : `Con có ${money(BUDGET)}đ`, [row(picked, true)], ...(said ? [] : [button("Coi đủ không", then(() => { said = true; }))]), button("Lựa lại", again(() => {}), true));
  },
  giay() {
    const goods = paid || TRIPS[trip], cost = total(goods);
    speak(said ? `Dạ, thối con ${money(BUDGET - cost)}đ.` : "Con tính giùm cô nha.");
    const next = button("Câu khác", again(() => { if (paid) paid = null; else trip = (trip + 1) % TRIPS.length; }), true);
    if (!said) return show(`Con đưa ${money(BUDGET)}đ. Thối lại nhiêu?`, [row(goods, true)], button("Coi đáp số", then(() => { said = true; })));
    const sums = make("div", { className: "sums" }, ...(goods.length > 1 ? [sum(goods.map(it => it.price), "+", cost)] : []), sum([BUDGET, cost], "−", BUDGET - cost));
    show("Giờ viết ra giấy", [sums], next);
  },
  anh() {
    speak(said ? "Here you are." : "Hello!");
    const hear = button("Nghe", node => listen(said ? "cam-on" : "bao-nhieu", node), true);
    show("Con nói", [line(said ? "Thank you." : "How much is this?", "en"), make("p", { className: "means" }, said ? "Con cảm ơn." : "Cái này bao nhiêu tiền?")],
      said ? button("Làm lại", then(() => { said = false; })) : button("Con nói rồi", then(() => { said = true; })), hear);
  }
};

function draw() {
  silence();
  $("play").dataset.step = step;
  $("hint").textContent = HINTS[step];
  DRAW[step]();
  const shown = step === "gia" && !picked.length ? [GOODS[2]] : picked;
  [...$("goods").children].forEach((node, i) => {
    node.setAttribute("aria-pressed", shown.includes(GOODS[i]));
    node.disabled = step === "giay" || step === "nho" && said !== true;
    node.querySelector(".price").hidden = step !== "tien";
  });
}

$("seller").innerHTML = SELLER;
$("goods").append(...GOODS.map(it => {
  const node = make("button", { type: "button", className: "good" }, picture(it), make("span", { className: "name", textContent: big(it.vi) }), make("span", { className: "price", textContent: money(it.price), hidden: true }));
  node.addEventListener("click", () => {
    const many = step === "tien" || step === "nho";
    const short = step === "tien" && total(picked) > BUDGET; // putting things back: the seller keeps counting aloud
    if (many) picked = picked.includes(it) ? picked.filter(other => other !== it) : [...picked, it]; else picked = [it];
    if (step !== "nho" && !short) said = false;
    if (step === "nho" && picked.length > 3) picked = picked.slice(1);
    draw();
  });
  return node;
}));
for (const input of document.querySelectorAll("[name=step]")) {
  input.addEventListener("change", () => { step = input.value; said = false; picked = []; draw(); });
  if (input.checked) step = input.value; // the browser may bring back the last choice after a reload
}
$("play").hidden = false;
draw();

// "Bữa nay con lo ba món": three pictures to carry on the parent's phone
const tet = beforeTet(new Date()), all = tet ? [...TET, ...GOODS] : GOODS;
let list = fromHash(location.hash, all);
const remember = () => history.replaceState(history.state, "", location.pathname + location.search + toHash(list));
function drawChoices() {
  for (const node of document.querySelectorAll(".choice")) node.setAttribute("aria-pressed", list.includes(node.dataset.id));
  $("open").disabled = !list.length;
}
const choice = it => {
  const node = make("button", { type: "button", className: "choice" }, picture(it), make("span", { textContent: big(it.vi) }));
  node.dataset.id = it.id;
  node.addEventListener("click", () => {
    $("full").textContent = "";
    if (list.includes(it.id)) list = list.filter(id => id !== it.id);
    else if (list.length < MOST) list = [...list, it.id];
    else $("full").textContent = "Ba món thôi. Bỏ bớt một món đã.";
    remember();
    drawChoices();
  });
  return node;
};
$("tet").hidden = !tet;
if (tet) $("tet-goods").append(...TET.map(choice));
$("list-goods").append(...GOODS.map(choice));
function openList() {
  $("carry").replaceChildren(...list.map(id => {
    const it = all.find(other => other.id === id), done = make("span", { className: "done" });
    const node = make("button", { type: "button" }, picture(it), make("b", { textContent: big(it.vi) }), done);
    const mark = is => { node.setAttribute("aria-pressed", is); done.textContent = is ? "Mua rồi" : ""; };
    node.addEventListener("click", () => mark(node.getAttribute("aria-pressed") !== "true"));
    mark(false);
    return make("li", {}, node);
  }));
  $("sheet").showModal();
}
$("open").addEventListener("click", openList);
$("close").addEventListener("click", () => $("sheet").close());
$("make-list").hidden = false;
drawChoices();
if (list.length) openList();

shareButton({ title: "Để con đi chợ", text: "Bữa sau ra chợ, để con mua nha. Ở nhà chơi thử trước nè:", url: "https://yencafeday.com/nha-co-con/di-cho/" });
