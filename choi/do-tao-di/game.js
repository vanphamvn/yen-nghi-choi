// The screen of "Đố tao đi". Everything typed lives in this file's memory only: nothing is stored or sent, and closing the page ends it.
// Typed text reaches the page through textContent and value, never as HTML.
import { MOST, LONGEST, clean, written, newRound, answered } from "./rules.js";
import { bigCup, smallCups, handOver } from "./art.js";

const HOLD_MS = 350; // after each change, so a double tap cannot also press the button that took its place
const element = id => document.getElementById(id);
const screens = ["start", "write", "pass", "ask", "end"].map(element);
const fields = [element("question"), element("answer")];
const small = matchMedia("(max-width: 899px)");

let alone = false;
let cards = []; // [question, answer]
let editing = -1; // which card is back in the two fields, or -1 for a new one
let parked = ["", ""]; // a half-typed new question, while an older one is being changed
let round = newRound(0);
let screen = "start";
let heldAt = -1e4;

const holding = () => performance.now() - heldAt < HOLD_MS;
const typing = () => fields.some(field => written(field.value));
const something = () => cards.length > 0 || typing() || parked.some(written);

function show(id, focus) {
  screen = id;
  heldAt = performance.now();
  screens.forEach(node => { node.hidden = node.id !== id; });
  element("hub").hidden = id !== "start";
  element("quit").hidden = id === "start";
  scrollTo(0, 0);
  element(focus).focus({ preventScroll: true });
}

// ── writing
const fit = field => { field.style.height = "auto"; field.style.height = field.scrollHeight + 6 + "px"; };
const fill = texts => fields.forEach((field, at) => { field.value = texts[at]; fit(field); });
const say = (text = "") => { element("note").textContent = text; };

function drawWriting() {
  const full = editing < 0 && cards.length === MOST;
  element("sheet").classList.toggle("full", full);
  element("number").textContent = full ? "Đủ " + MOST + " câu" : "Câu " + (editing < 0 ? cards.length + 1 : editing + 1) + "/" + MOST;
  element("hint").textContent = full ? "Muốn sửa thì bấm vô câu đó." : alone ? "Viết ngắn thôi." : "Che máy lại nha.";
  element("add").textContent = editing < 0 ? "Thêm câu" : "Sửa xong";
  element("drop").hidden = editing < 0;
  element("ready").textContent = alone ? "Đố luôn" : "Xong, đưa máy";
  element("written").replaceChildren(...cards.map(([question, answer], at) => {
    const row = document.createElement("li"), button = document.createElement("button"), first = document.createElement("b"), second = document.createElement("span"), edit = document.createElement("i");
    button.type = "button";
    button.setAttribute("aria-pressed", String(at === editing));
    first.dir = second.dir = "auto";
    first.textContent = question;
    second.textContent = answer;
    edit.textContent = "Sửa";
    button.append(first, second, edit);
    button.addEventListener("click", () => change(at));
    row.append(button);
    return row;
  }));
}

function openWriting(focus = "write-title") {
  say();
  show("write", focus);
  drawWriting();
  fields.forEach(fit); // only a field that is on the screen has a height
}

// Puts what is in the fields on the list. False when something is missing, and then the cursor stands where it is missing.
function keep() {
  const texts = fields.map(field => clean(field.value)), missing = fields.findIndex(field => !written(field.value));
  if (missing >= 0) {
    say(missing ? "Còn thiếu đáp án." : "Còn thiếu câu hỏi.");
    fields[missing].focus();
    return false;
  }
  if (editing < 0) cards.push(texts); else cards[editing] = texts;
  endEditing();
  return true;
}

function endEditing() {
  fill(editing < 0 ? ["", ""] : parked);
  if (editing >= 0) parked = ["", ""];
  editing = -1;
  say();
  drawWriting();
}

// After a question is added the keyboard stays open for the next one.
function add() {
  if (!keep()) return;
  if (cards.length < MOST) { fields[0].focus(); comeUp(); } else element("ready").focus();
}

function change(at) {
  if (editing === at) return;
  if (editing >= 0) { if (!keep()) return; } // the other question was being changed: keep that first
  parked = fields.map(field => field.value);
  editing = at;
  fill(cards[at]);
  say();
  drawWriting();
  fields.forEach(fit);
  fields[0].focus();
  comeUp();
}

function drop() {
  cards.splice(editing, 1);
  endEditing();
  element("write-title").focus({ preventScroll: true });
}

// On a phone both fields and "Thêm câu" must fit above the keyboard: the sheet moves to the top of what is left of the screen.
const comeUp = () => { if (small.matches) element("sheet").scrollIntoView({ block: "start" }); };

function ready() {
  if (editing >= 0 || typing() || !cards.length) { if (!keep()) return; }
  if (typing()) { if (cards.length === MOST || !keep()) return; } // a new question was waiting while an older one was changed
  startRound();
}

// ── asking
function startRound() {
  round = newRound(cards.length);
  element("written").replaceChildren(); // the answers leave the page before the phone changes hands
  if (alone) ask(); else show("pass", "pass-title");
}

const size = text => text.length > 140 ? "words tiny" : text.length > 48 ? "words long" : "words";

function ask() {
  const [now] = round.row, [question] = cards[now];
  element("left").textContent = "Còn " + round.row.length + " câu";
  element("again").textContent = round.back.includes(now) ? "Quay lại nè." : alone ? "Nói ra miệng." : "Nói lớn đi.";
  element("asked").textContent = question;
  element("asked").className = size(question);
  element("paper").replaceChildren();
  element("card").classList.remove("open");
  element("cups").innerHTML = smallCups(round);
  element("closed").hidden = false;
  element("opened").hidden = true;
  show("ask", "asked");
}

function open() {
  if (holding() || !element("opened").hidden) return;
  heldAt = performance.now();
  const answer = document.createElement("p");
  answer.dir = "auto";
  answer.textContent = cards[round.row[0]][1];
  answer.className = size(answer.textContent);
  element("paper").append(answer);
  element("card").classList.add("open");
  element("judge").textContent = alone ? "Vậy là trúng chưa?" : "Hai đứa coi, trúng chưa?";
  element("closed").hidden = true;
  element("opened").hidden = false;
  element("got").focus({ preventScroll: true });
  element("opened").scrollIntoView({ block: "nearest" }); // after a long answer the two buttons may be below the screen
}

function judge(got) {
  round = answered(round, got);
  if (round.row.length) return ask();
  element("all-cups").innerHTML = smallCups(round);
  element("line").textContent = alone ? "Ly nào cũng lật rồi. Mai trước giờ kiểm tra, tự hỏi lại một vòng, khỏi cần máy." : "Ly nào cũng lật rồi. Mai vô lớp đố miệng lại một vòng, khỏi cần máy.";
  element("replay").textContent = alone ? "Chơi lại" : "Đổi vai";
  show("end", "end-title");
}

// ── leaving. The questions exist only here, so whatever would lose them asks first.
// An iPhone never shows the browser's own "leave this page?" for Back. So writing and playing are one step of history on top of the
// first screen: Back takes that step off, and the page asks. The box is our own because some in-app browsers block confirm().
const inside = () => Boolean(history.state?.doTaoDi);
let onLeave = null;

function askFirst(kind) {
  const [title, text, stay, leave, then] = {
    pause: ["Nghỉ ván này hả?", "Câu đã viết vẫn còn.", "Chơi tiếp", "Về mấy câu đã viết", () => openWriting()],
    lose: ["Bỏ mấy câu này hả?", "Yên không giữ lại câu nào. Bỏ là mất luôn.", "Khoan đã", "Bỏ luôn", () => home()],
    fresh: ["Bỏ mấy câu này hả?", "Yên không giữ lại câu nào. Bỏ là mất luôn.", "Khoan đã", "Bỏ, viết mới", () => { forget(); openWriting("question"); comeUp(); }]
  }[kind];
  element("box-title").textContent = title;
  element("box-text").textContent = text;
  element("stay").textContent = stay;
  element("leave").textContent = leave;
  onLeave = then;
  if (!element("box").open) element("box").showModal();
}

const closeBox = () => { heldAt = performance.now(); element("box").close(); };
const kindNow = () => screen === "pass" || screen === "ask" ? "pause" : "lose";

function forget() {
  cards = [];
  parked = ["", ""];
  editing = -1;
  round = newRound(0);
  fill(["", ""]);
  ["written", "paper", "asked"].forEach(id => element(id).replaceChildren());
}

function home() {
  forget();
  if (inside()) history.back(); else show("start", "start-title");
}

function begin(playAlone) {
  alone = playAlone;
  if (!inside()) history.pushState({ doTaoDi: true }, "");
  openWriting("question");
}

addEventListener("popstate", () => {
  if (inside() || screen === "start") return;
  if (!something()) { if (element("box").open) element("box").close(); show("start", "start-title"); return; }
  history.go(1); // onto the step made by a tap again: browsers may skip a new one made without a tap
  askFirst(kindNow());
});
// Reloading or closing: only the browser can ask, and not every phone does.
addEventListener("beforeunload", event => { if (something()) event.preventDefault(); });

element("quit").addEventListener("click", () => { if (something()) askFirst(kindNow()); else home(); });
// Before the music button sees the tap: it opens links in a frame of its own (season/music.js).
addEventListener("click", event => {
  const link = event.target.closest?.("#home");
  if (!link || !something() || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  event.stopPropagation();
  askFirst(kindNow());
}, true);
element("stay").addEventListener("click", closeBox);
element("leave").addEventListener("click", () => { closeBox(); onLeave(); });

// The second half of a double tap must not press what has just appeared under the finger. A keyboard press has detail 0.
element("page").addEventListener("click", event => { if (event.detail > 0 && holding() && event.target.closest("button,a")) { event.stopPropagation(); event.preventDefault(); } }, true);

fields.forEach((field, at) => {
  field.maxLength = LONGEST;
  field.addEventListener("input", () => { fit(field); say(field.value.length >= field.maxLength ? "Hết chỗ rồi. Viết gọn lại chút." : ""); });
  field.addEventListener("focus", comeUp);
  // "Enter" as the keyboard means it: also from Android keyboards that send no key, and not while a Vietnamese word is being put together.
  field.addEventListener("beforeinput", event => {
    if (event.inputType !== "insertLineBreak" && event.inputType !== "insertParagraph") return;
    event.preventDefault();
    if (at === 0 && written(field.value)) fields[1].focus(); else add();
  });
});
element("two").addEventListener("click", () => begin(false));
element("one").addEventListener("click", () => begin(true));
element("add").addEventListener("click", add);
element("drop").addEventListener("click", drop);
element("ready").addEventListener("click", ready);
element("took").addEventListener("click", ask);
element("open").addEventListener("click", open);
element("spot").addEventListener("click", open); // tapping the cup itself works as well
element("got").addEventListener("click", () => judge(true));
element("later").addEventListener("click", () => judge(false));
element("replay").addEventListener("click", startRound);
element("fresh").addEventListener("click", () => askFirst("fresh"));

element("cup").innerHTML = bigCup;
element("hand").innerHTML = handOver;
element("two").disabled = element("one").disabled = false;
