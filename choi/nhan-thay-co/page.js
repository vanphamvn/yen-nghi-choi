import { $, big, button, make, open } from "/choi/xin/chung.js";
import { LENGTHS, SELVES, SITUATIONS, TEACHERS, blanks, compose, fill, picked } from "/choi/nhan-thay-co/rules.js";
import { ART, phone } from "/choi/nhan-thay-co/hinh.js";

// Everything lives in these variables until the page closes. Nothing goes into the address, a cookie or storage.
const people = { teacher: TEACHERS[0], self: SELVES[0] };
let situation = SITUATIONS[0], answers = {}, length = LENGTHS[0].id;
let written = {}, drafts = {}; // the two messages as the page wrote them, and as the pupil left them
const text = $("text");
const words = line => fill(line, people);
const edited = () => LENGTHS.some(({ id }) => drafts[id] !== written[id]);

function choice(name, legend, list, now, face, change) {
  const box = make("fieldset", { className: "people" }, make("legend", { textContent: legend }));
  for (const item of list) {
    const input = make("input", { type: "radio", name, value: item.id, checked: item.id === now, autocomplete: "off" });
    input.addEventListener("change", () => change(item));
    box.append(make("label", {}, input, make("span", { textContent: face(item) })));
  }
  return box;
}

const draw = states => { for (const place of document.querySelectorAll(".phone")) place.innerHTML = phone(states); };
function urgent() {
  for (const place of document.querySelectorAll(".urgent")) { place.textContent = situation.urgent || ""; place.hidden = !situation.urgent; }
}

function choose() {
  $("who").replaceChildren(
    choice("ai", "Nhắn cho", TEACHERS, people.teacher.id, item => big(item.word), item => { people.teacher = item; }),
    choice("xung", "Mình xưng", SELVES, people.self.id, item => big(item.word), item => { people.self = item; }));
  $("cases").replaceChildren(...SITUATIONS.map(item => {
    const node = button("", () => { situation = item; answers = {}; ask(0); });
    node.className = "case";
    node.append(make("span", { className: "art", innerHTML: ART[item.id] }), make("b", { textContent: item.name }));
    return node;
  }));
}
const start = () => { choose(); open("start"); };

// changing: this one answer is changed from the last page, so go straight back there
function ask(index, changing) {
  const { questions } = situation, question = questions[index];
  $("page").dataset.chuyen = situation.id;
  $("question").textContent = words(question.ask);
  $("count").textContent = changing ? "Đổi câu này thôi" : `Câu ${index + 1} trên ${questions.length}`;
  draw(questions.map(({ id }, at) => at === index ? "now" : answers[id] ? "full" : ""));
  urgent();
  $("note").textContent = words(question.note);
  $("note").hidden = !question.note;
  $("options").replaceChildren(...question.options.map(option => {
    const node = button(words(option.label), () => {
      if (answers[question.id] !== option.id) { answers[question.id] = option.id; written = {}; }
      if (changing || index + 1 === questions.length) end(); else ask(index + 1);
    });
    node.className = "option";
    node.setAttribute("aria-pressed", answers[question.id] === option.id);
    return node;
  }));
  $("step").replaceChildren(button("Quay lại", () => changing ? end() : index ? ask(index - 1) : start(), true));
  open("ask");
}

function end() {
  if (!written.ngan) { written = compose(situation, people, answers); drafts = { ...written }; }
  const now = picked(situation, answers);
  draw(situation.questions.map(() => "full"));
  urgent();
  $("lengths").replaceChildren(choice("dai", "Tin", LENGTHS, length, item => item.name, item => { length = item.id; show(); }));
  const send = [button("Chép tin này", copy)];
  if (navigator.share) { send.unshift(button("Gửi tin này", share)); send[1].className = "back"; }
  $("send").replaceChildren(...send);
  $("tips").replaceChildren(...[...situation.tips, ...situation.urgent ? [] : ["Đừng nhắn lúc 11 giờ đêm. {Ai} cũng phải ngủ."]].map(tip => make("p", { textContent: words(tip) })));
  $("answers").replaceChildren(
    button(`Nhắn cho: ${people.teacher.word}`, () => swap("teacher", TEACHERS), true),
    button(`Mình xưng: ${people.self.word}`, () => swap("self", SELVES), true),
    ...situation.questions.map((question, index) => button(`${question.name}: ${words(now[question.id].label)}`, () => ask(index, true), true)));
  $("restart").replaceChildren(button("Nhắn chuyện khác", start, true));
  open("end");
  show();
}
// two choices only, so one tap changes to the other one
function swap(which, list) { people[which] = list.find(item => item !== people[which]); written = {}; end(); }

function show() { text.value = drafts[length]; $("told").textContent = ""; look(); }
function look() {
  const left = blanks(text.value);
  $("open").textContent = left ? `Còn ${left} chỗ ___ là của bạn. Điền trong tin nhắn rồi hãy bấm gửi.` : "Hết chỗ trống rồi. Đọc lại một lần rồi gửi.";
  $("lost").hidden = !edited();
  text.style.height = "auto";
  text.style.height = text.scrollHeight + text.offsetHeight - text.clientHeight + "px";
}
text.addEventListener("input", () => { drafts[length] = text.value; $("told").textContent = ""; look(); });
addEventListener("resize", () => { if (!$("end").hidden) look(); });
document.fonts.addEventListener?.("loadingdone", () => { if (!$("end").hidden) look(); });

// Only the text goes to the phone's own share sheet: no title and no link, so nothing of Yên ends up in the message.
async function share() {
  try { await navigator.share({ text: text.value }); } catch (error) {
    if (error.name !== "AbortError") $("told").textContent = "Máy này không mở được chỗ gửi. Bấm “Chép tin này” rồi dán vô tin nhắn.";
  }
}
// Not every browser may copy (an old one, or one inside a chat app): then the text is selected, ready for the phone's own copy menu.
async function copy() {
  try {
    await navigator.clipboard.writeText(text.value);
    $("told").textContent = "Chép rồi. Mở tin nhắn với " + people.teacher.word + ", dán vô là xong.";
  } catch {
    text.focus();
    text.setSelectionRange(0, text.value.length);
    $("told").textContent = "Máy này không cho chép tự động. Tin đã được chọn sẵn, nhấn giữ rồi bấm Sao chép.";
  }
}

$("cover").innerHTML = phone(["full", "full", ""]);
choose(); // not start(): on arrival the focus stays where it is and the first tap counts at once
