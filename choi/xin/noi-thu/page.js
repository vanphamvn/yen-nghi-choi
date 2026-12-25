import { $, button, chosen, make, open, picker, say } from "/choi/xin/chung.js";
import { passing } from "/choi/xin/hinh.js";
import { DECISIONS, TALKS, TURNS, answer, decide, newTalk, nextWorry, replies, reveal, taps, tonight } from "./rules.js";

// Everything lives here, in memory only.
const now = chosen(location.search);
const shown = {}; // for each request, the worries this phone has shown, so the next one is another
let talk, worry, heard, state, told = false;

const fill = (id, words) => { $(id).textContent = say(words, now.person); };
const quoted = words => "“" + say(words, now.person) + "”";
const speech = (id, who, words) => $(id).replaceChildren(make("small", { textContent: say(who, now.person) }), words.startsWith("(") ? words : quoted(words));

function show(id) {
  $("hub").hidden = id !== "start";
  $("quit").hidden = id === "start";
  open(id);
}
function deal() {
  talk = TALKS[now.request.id];
  const seen = shown[now.request.id] ||= [];
  seen.push(nextWorry(talk.worries.length, seen));
  worry = talk.worries[seen.at(-1)];
  heard = new Set();
}

// ---- Two people ----
// The worry is written only after the phone has changed hands: nothing of it is on the page before that.
function pass(swap) {
  fill("pass-title", swap ? "Đổi vai. Người vừa xin giờ làm {ai}." : "Đưa máy cho người làm {ai}.");
  fill("pass-note", (swap ? "Vẫn chuyện đó, mà {ai} này lo chuyện khác. " : "Trong máy có một chuyện {ai} đang lo. ") + "Người xin đừng ngó.");
  $("passing").innerHTML = passing(swap);
  show("pass");
}
function secret() {
  deal();
  fill("secret-title", "Bạn là {ai}.");
  fill("belly-label", "Trong bụng {ai} lo:");
  fill("worry", worry.worry);
  fill("hint", worry.hint + " Chưa ai hỏi thì khoan nói ra.");
  $("first").textContent = quoted(worry.first);
  fill("listen-note", "Trả lời y như {ai} thiệt. Bấm lộn thì bấm lại lần nữa.");
  $("again").open = false;
  fill("again-text", "{Ai} lo: " + worry.worry + " " + worry.hint);
  $("taps").replaceChildren(...taps(talk).map(tap => {
    const node = make("button", { type: "button", className: "option", textContent: say(tap.words, now.person) });
    node.setAttribute("aria-pressed", "false");
    node.addEventListener("click", () => {
      const on = !heard.delete(tap.id);
      if (on) heard.add(tap.id);
      node.setAttribute("aria-pressed", String(on));
    });
    return node;
  }));
  show("secret");
}
function choose() {
  fill("decide-title", "Rồi, {ai} tính sao?");
  show("decide");
}

// ---- Alone ----
function practise() {
  deal();
  state = newTalk();
  $("practice").hidden = told; // said once
  told = true;
  turn(talk.open, worry.first);
}
function turn(mine, theirs) {
  const at = state.said.length, over = at === TURNS;
  $("turn").textContent = over ? "Nói xong rồi." : "Câu " + (at + 1) + "/" + TURNS + ". Bạn nói gì?";
  speech("mine", "Con", say(mine, now.person));
  speech("theirs", "{Ai}", say(theirs, now.person));
  $("replies").hidden = over;
  $("replies").replaceChildren(...(over ? [] : replies(talk, worry, state).map(reply => {
    const node = make("button", { type: "button", className: "option", textContent: say(reply.words, now.person) });
    node.addEventListener("click", () => {
      const got = answer(talk, worry, state, reply.id);
      state = got.state;
      $("practice").hidden = true;
      turn(reply.words, got.words);
    });
    return node;
  })));
  $("alone-go").replaceChildren(...(over ? [button(say("Vậy {ai} tính sao?", now.person), () => { heard = state.heard; finish(decide(worry, state), true); })] : []));
  show("alone");
}

// ---- The reveal, for both ----
function finish(id, alone) {
  const decision = DECISIONS.find(item => item.id === id);
  $("decision").textContent = quoted(decision.words + ".");
  fill("after", decision.after);
  fill("end-label", "Nãy giờ trong bụng {ai} lo:");
  fill("end-worry", worry.worry);
  fill("line", reveal(worry, heard));
  speech("tonight", "Tối nay nói thử", tonight(worry));
  $("end-go").replaceChildren(
    alone ? button("Nói lại lần nữa", practise) : button("Đổi vai", () => pass(true)),
    button("Chuyện khác", home, true)
  );
  show("end");
}
function home() { show("start"); }

const lede = () => fill("lede", "Một đứa làm {ai}, một đứa xin. Khoảng 2 phút.");
picker($("pick"), now, lede);
lede();
$("begin").append(button("Chơi hai người", () => pass(false)), button("Tập một mình", practise, true));
$("pass-go").append(button("Cầm máy rồi", secret));
$("secret-go").append(button("Nói rồi, nghe tiếp", () => show("listen")));
$("listen-go").append(button("Nghe đủ rồi", choose));
$("decisions").append(...DECISIONS.map(decision => { const node = make("button", { type: "button", className: "option", textContent: decision.words }); node.addEventListener("click", () => finish(decision.id, false)); return node; }));
$("decide-go").append(button("Khoan, nghe thêm", () => show("listen"), true));
$("quit").addEventListener("click", home);
