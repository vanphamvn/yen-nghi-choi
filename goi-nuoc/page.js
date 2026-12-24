// Để con gọi nước: practise ordering at home, the child is the guest and a parent the seller.
// Everything is in memory only. The one download after a tap is the short English voice.
import { DRINKS, TABLES, SUMS, money, big, orderOne, orderEnglish, orderAll } from "./rules.js";
import { SELLER, glass, note } from "./art.js";

const $ = id => document.getElementById(id);
const make = (tag, props = {}, ...children) => { const node = Object.assign(document.createElement(tag), props); node.append(...children); return node; };
const line = (words, lang = "vi") => make("p", { className: "line", lang }, `“${words}”`);

const HINTS = {
  chi: "Con chỉ món nào, ba mẹ nói tên món đó. Con nói theo được thì nói. Chừng 2 tuổi là thử được.",
  cau: "Con khựng lại? Đếm thầm tới mười rồi hẵng nhắc. Chừng 3, 4 tuổi là thử được.",
  ban: "Quên một món cũng kệ. Ở quán, con quay lại bàn hỏi là xong. Chừng 5, 6 tuổi là thử được.",
  tien: "Tính miệng trước, rồi viết ra giấy như ở lớp. Đếm tiền lẹ chưa chắc quen làm toán trên giấy. Chừng 7, 8 tuổi là thử được.",
  anh: "Ba mẹ không biết tiếng Anh cũng được. Bấm nghe, rồi cả nhà nói theo. Tuổi nào thích thì thử."
};
let step = "chi", drink = 0, said = false, tableAt = 0, sumAt = 0;
let picked = false; // step 1 starts with an empty counter

const voice = new Audio();
voice.preload = "none";
// the season's music box is quiet while the voice speaks (this page may itself lie in the music's frame, see /season/music.js)
const hush = is => {
  let music = window.YenMusic && window.YenMusic.player;
  try { music = music || window.parent.YenMusic.player; } catch { /* no music on this page */ }
  if (music) music.quiet(is);
};
function listen(file, button) {
  voice.src = `/goi-nuoc/tieng/${file}.m4a`;
  button.textContent = "Nghe";
  hush(true);
  voice.play().catch(error => {
    hush(false);
    if (error.name !== "AbortError") button.textContent = "Chưa có tiếng, bấm lại nha";
  });
}
voice.addEventListener("ended", () => hush(false));
function silence() { voice.pause(); hush(false); }

function button(words, act, quiet) {
  const node = make("button", { type: "button", className: quiet ? "back" : "go", textContent: words });
  node.addEventListener("click", () => act(node));
  return node;
}
const speak = words => { $("bubble").textContent = words; $("bubble").lang = step === "anh" ? "en" : "vi"; };
const show = (who, line, ...actions) => { $("who").textContent = who; $("line").replaceChildren(...line); $("actions").replaceChildren(...actions); };
const serve = pictures => { $("served").innerHTML = pictures.join(""); };

// after a tap the old button is gone, so the focus goes to the button in its place
function then(change) { return () => { change(); draw(); $("actions").querySelector("button")?.focus({ preventScroll: true }); }; }

const DRAW = {
  chi() {
    const it = DRINKS[drink];
    speak(picked ? `${big(it.vi)}. Có liền!` : "Con uống gì nè?");
    show(picked ? "Con chỉ" : "Con chỉ đi, món nào cũng được", picked ? [line(`${big(it.vi)}!`)] : []);
  },
  cau() {
    const it = DRINKS[drink];
    speak(said ? `${big(it.vi)} của con đây.` : "Dạ, con uống gì?");
    show("Con nói", [line(said ? "Dạ, con cảm ơn." : orderOne(it))], said ? button("Làm lại", then(() => { said = false; }), true) : button("Con nói rồi", then(() => { said = true; })));
  },
  ban() {
    const table = TABLES[tableAt], next = button("Bàn khác", then(() => { tableAt = (tableAt + 1) % TABLES.length; said = false; }), true);
    if (said === "all") {
      speak("Dạ, có liền!");
      serve(table.map(([, at]) => glass(DRINKS[at].color)));
      return show("Con nói", [line(orderAll(table))], next);
    }
    speak("Cả nhà uống gì?");
    if (said) return show("Giờ con gọi hết một lượt", [make("p", { className: "line" }, "Ai uống gì ta?")], button("Coi lại", then(() => { said = "all"; })));
    const list = make("ul", { className: "order" }, ...table.map(([name, at]) => make("li", {}, make("b", { textContent: name }), " ", DRINKS[at].vi)));
    show("Đọc cho con nghe một lần", [list], button("Nhớ rồi", then(() => { said = true; })));
  },
  tien() {
    const [price, paid] = SUMS[sumAt], change = money(paid - price);
    serve([glass(DRINKS[0].color), note(money(paid))]);
    speak(said ? `Dạ, thối con ${change}đ.` : `Dạ, hết ${money(price)}đ.`);
    if (!said) return show("Con tính", [make("p", { className: "line" }, `Con đưa ${money(paid)}đ. Thối lại nhiêu?`)], button("Coi tiền thối", then(() => { said = true; })));
    const sum = make("div", { className: "sum" }, make("span", { textContent: money(paid) }), make("span", { textContent: "− " + money(price) }), make("b", { textContent: change }));
    show("Giờ viết ra giấy", [sum], button("Câu khác", then(() => { sumAt = (sumAt + 1) % SUMS.length; said = false; }), true));
  },
  anh() {
    const it = DRINKS[drink];
    speak(said ? "Here you are." : "Hello!");
    const words = [line(said ? "Thank you." : orderEnglish(it), "en"), make("p", { className: "means" }, said ? "Con cảm ơn." : `Cho con một ly ${it.vi}.`)];
    const hear = button("Nghe", node => listen(said ? "cam-on" : it.id, node), true);
    show("Con nói", words, said ? button("Làm lại", then(() => { said = false; })) : button("Con nói rồi", then(() => { said = true; })), hear);
  }
};

function draw() {
  silence();
  const choose = ["chi", "cau", "anh"].includes(step);
  $("drinks").hidden = !choose;
  $("served").hidden = choose;
  serve([]);
  $("play").dataset.step = step;
  for (const [at, node] of [...$("drinks").children].entries()) node.setAttribute("aria-pressed", at === drink && (step !== "chi" || picked));
  $("hint").textContent = HINTS[step];
  DRAW[step]();
}

$("seller").innerHTML = SELLER;
$("drinks").append(...DRINKS.map((it, at) => {
  const node = make("button", { type: "button", className: "drink" });
  node.innerHTML = glass(it.color) + `<span>${big(it.vi)}</span>`;
  node.addEventListener("click", () => { drink = at; picked = true; said = false; draw(); });
  return node;
}));
for (const input of document.querySelectorAll("[name=step]")) {
  input.addEventListener("change", () => { step = input.value; said = false; picked = false; draw(); });
  if (input.checked) step = input.value; // the browser may bring back the last choice after a reload
}
addEventListener("pagehide", silence);
$("play").hidden = false;
draw();

const share = { title: "Để con gọi nước", text: "Bữa sau ghé Yên, để con gọi nước nha. Ở nhà chơi thử trước nè:", url: "https://yencafeday.com/goi-nuoc/" };
if (navigator.share || navigator.clipboard) $("share").hidden = false;
$("share").addEventListener("click", async () => {
  try {
    if (navigator.share) return await navigator.share(share);
    await navigator.clipboard.writeText(share.url);
    $("sent").textContent = "Chép link rồi đó. Dán vô Zalo là gửi được.";
  } catch (error) {
    if (error.name !== "AbortError") $("sent").textContent = "Máy này chưa gửi được. Chép giùm: yencafeday.com/goi-nuoc";
  }
});
