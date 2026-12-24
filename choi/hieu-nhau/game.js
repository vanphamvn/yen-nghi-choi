import { GROUPS as EVERY_GROUP } from "./packs/all.js";
import { tally, endingIndex, nextToGuess, onShow, souvenirText } from "./rules.js";
import { PICTURES, branch, handOver, leafShadows } from "./art.js";
import { openSouvenir } from "../ky-niem.js";

const GROUPS = EVERY_GROUP.map(group => ({ ...group, packs: group.packs.filter(item => onShow(item, new Date())) }));
const cover = item => PICTURES[item.id][item.id === "ban-be" ? 0 : 2]; // the picture that stands for a pack
const TOO_FEW = "Bỏ qua hơi nhiều, chưa đoán được gì. Chơi lại không?";
const PICKED_MS = 220; // long enough to see the choice, and it swallows a double tap
const HOLD_MS = 350; // after each change, so a double tap cannot also press the button that took its place

const element = id => document.getElementById(id);
const screens = ["start", "ask", "pass", "end"].map(element);
const buttons = () => document.querySelectorAll("section button, section a"); // asked each time: the souvenir brings its own
const options = [...element("options").children];
const doors = document.querySelectorAll(".door");

// Everything lives here, in memory only.
let group = GROUPS[0];
let pack = group.packs[0];
let alone = false;
let guessing = false;
let index = 0;
let answers = [];
let guesses = [];
let guess = null;
let revealed = false;
let swapped = false; // who sits on the green chair: changes with "Đổi vai"
let timer = 0;
let holdTimer = 0;
let souvenir = null;

// The progress strip: one small box per question.
function drawLeaves() {
  element("leaves").innerHTML = answers.map((answer, at) => {
    const seen = at < index || (at === index && revealed);
    let state = at === index ? "now" : seen ? "done" : "";
    if (guessing && answer === null) state = "";
    else if (seen && (guessing ? guesses : answers)[at] === null) state = "";
    else if (seen && guessing && !alone) state = answer === guesses[at] ? "on" : "off";
    return `<span class="${state}"></span>`;
  }).join("");
}

function show(id, focus) {
  screens.forEach(screen => { screen.hidden = screen.id !== id; });
  element("hub").hidden = id !== "start";
  element("quit").hidden = id === "start";
  hold();
  scrollTo(0, 0);
  element(focus).focus({ preventScroll: true });
}

function hold() {
  clearTimeout(holdTimer);
  buttons().forEach(button => button.setAttribute("aria-disabled", "true"));
  holdTimer = setTimeout(() => buttons().forEach(button => button.removeAttribute("aria-disabled")), HOLD_MS);
}

// The picture to keep, with its photo and drawing: only for this round.
function openKeep(text) {
  souvenir?.close();
  souvenir = text && openSouvenir(element("keep"), text);
  element("keep").hidden = !text;
}

function home() {
  openKeep(null);
  clearTimeout(timer);
  timer = 0;
  answers = [];
  guesses = [];
  guessing = false;
  swapped = false;
  show("start", "start-title");
}

function begin(playAlone) {
  openKeep(null);
  alone = playAlone;
  guessing = false;
  answers = Array(pack.questions.length).fill(null);
  guesses = Array(pack.questions.length).fill(null);
  ask(0);
}

function ask(at) {
  index = at;
  guess = null;
  revealed = false;
  const [question, ...choices] = pack.questions[at];
  element("who").textContent = !guessing
    ? (pack.ask ?? "Bạn chọn gì?") + (alone ? "" : " Đừng cho người kia thấy.")
    : alone ? pack.guessAlone ?? "Còn đứa bạn thân thì chọn gì? Đoán thử." : pack.guess ?? "Đoán coi người kia chọn gì?";
  element("count").textContent = "Câu " + (at + 1) + "/" + pack.questions.length;
  element("question").textContent = question;
  // While somebody guesses, the panel is shut: the picture is on its two doors, and behind them there is nothing yet.
  const shut = guessing && !alone;
  element("card").className = "tt-panel" + (shut ? " shut" : "");
  element("inside").replaceChildren();
  element("art").innerHTML = shut ? "" : PICTURES[pack.id][at];
  doors.forEach(door => { door.innerHTML = shut ? PICTURES[pack.id][at] : ""; });
  drawLeaves();
  options.forEach((option, choice) => {
    option.disabled = false;
    option.classList.remove("answer");
    option.setAttribute("aria-pressed", "false");
    option.querySelector(".text").textContent = choices[choice];
    option.querySelector(".tag").textContent = "";
  });
  element("result").textContent = "";
  element("next").hidden = true;
  element("skip").hidden = false;
  element("undo").hidden = guessing || at === 0;
  show("ask", "question");
}

function choose(choice) {
  if (timer || revealed) return;
  options.forEach((option, at) => option.setAttribute("aria-pressed", String(at === choice)));
  if (guessing && !alone) {
    guess = choice;
    element("next").textContent = "Mở đáp án";
    element("next").hidden = false;
    return;
  }
  (guessing ? guesses : answers)[index] = choice;
  timer = setTimeout(() => { timer = 0; advance(); }, PICKED_MS);
}

function skip() {
  if (timer) return;
  (guessing ? guesses : answers)[index] = null;
  advance();
}

function advance() {
  const next = guessing ? nextToGuess(answers, index + 1) : index + 1;
  if (next !== -1 && next < pack.questions.length) return ask(next);
  if (guessing) return finish();
  if (nextToGuess(answers, 0) === -1) return finish();
  guessing = true;
  if (alone) ask(nextToGuess(answers, 0));
  else {
    options.forEach(option => option.setAttribute("aria-pressed", "false")); // the last answer does not wait on the hidden screen
    element("hand").innerHTML = handOver(swapped);
    show("pass", "pass-title");
  }
}

function reveal() {
  hold();
  revealed = true;
  guesses[index] = guess;
  const answer = answers[index];
  options.forEach((option, choice) => {
    option.disabled = true;
    option.classList.toggle("answer", choice === answer);
    option.setAttribute("aria-pressed", String(choice === answer));
    option.querySelector(".tag").textContent = [choice === answer && "Người kia chọn", choice === guess && "Bạn đoán"].filter(Boolean).join(" · ");
  });
  drawLeaves();
  const chosen = pack.questions[index][answer + 1];
  // Only now is the answer written behind the doors, and they slide open.
  const label = document.createElement("small"), bubble = document.createElement("b");
  label.textContent = "Người kia chọn";
  bubble.textContent = chosen;
  element("inside").append(label, bubble);
  element("card").classList.add("open", answer === guess ? "right" : "wrong");
  const result = element("result");
  result.textContent = answer === guess ? "Trúng rồi!" : "Trật rồi!";
  const spoken = document.createElement("span");
  spoken.className = "spoken";
  spoken.textContent = " Người kia chọn: " + chosen;
  result.append(spoken);
  element("skip").hidden = true;
  element("next").textContent = nextToGuess(answers, index + 1) === -1 ? "Xem kết quả" : "Câu tiếp";
}

function finish() {
  const total = tally(answers, guesses);
  const ending = endingIndex(total);
  const tooFew = alone ? total.asked === 0 : ending === null;
  element("score").textContent = tooFew ? TOO_FEW : alone ? "Xong rồi." : "Trúng " + total.matched + " trên " + total.asked + " câu";
  element("line").textContent = alone ? "Giờ đi hỏi thật, coi đoán trúng mấy câu." : pack.endings[ending ?? 0];
  element("line").hidden = tooFew;
  element("bill").hidden = tooFew;
  element("branch").hidden = alone;
  element("branch").innerHTML = alone || tooFew ? "" : branch(answers.map((answer, at) => answer === null || guesses[at] === null ? "skip" : answer === guesses[at] ? "on" : "off"), PICTURES[pack.id]);
  element("review").hidden = tooFew;
  element("review").open = alone;
  element("idea").hidden = tooFew && !pack.ideaAlways;
  element("idea-text").textContent = pack.idea;
  element("book").textContent = pack.book;
  element("try").hidden = !pack.shelf;
  if (pack.shelf) element("try").href = `/choi/doc-sach/${pack.shelf}/`;
  element("author").textContent = pack.author;
  element("again").textContent = alone || tooFew ? "Chơi lại" : "Đổi vai";
  element("list").replaceChildren(...pack.questions.flatMap((question, at) => {
    if (answers[at] === null || guesses[at] === null) return [];
    const row = document.createElement("li");
    const title = document.createElement("b");
    title.textContent = question[0];
    const first = document.createElement("span");
    first.textContent = (alone ? "Bạn chọn: " : "Đáp án: ") + question[answers[at] + 1];
    const second = document.createElement("span");
    second.textContent = (alone ? pack.guessedAlone ?? "Đoán đứa bạn chọn: " : "Đoán: ") + question[guesses[at] + 1];
    row.append(title, first, second);
    return [row];
  }));
  openKeep(alone ? null : souvenirText(pack, total, new Date()));
  show("end", "score");
}

// The menu: a native radio button under every tab and every card, so arrow keys and screen readers work by themselves.
function radio(name, className, checked, change) {
  const label = document.createElement("label");
  label.className = className;
  const input = document.createElement("input");
  input.type = "radio";
  input.name = name;
  input.checked = checked;
  input.autocomplete = "off";
  input.addEventListener("change", change);
  label.append(input);
  return label;
}

function choosePack(item) {
  pack = item;
  element("page").dataset.pack = item.id;
}

// Lays the cards of the chosen group on the table; the chosen pack is always one of them.
function deal() {
  element("packs").replaceChildren(...group.packs.map(item => {
    const label = radio("pack", "pack", item === pack, () => choosePack(item));
    label.dataset.pack = item.id;
    const paper = document.createElement("span");
    paper.className = "paper";
    paper.innerHTML = `<span class="art">${cover(item)}</span><span class="name"></span><i class="seal"></i>`;
    paper.querySelector(".name").textContent = item.title;
    label.append(paper);
    return label;
  }));
}

function openGroup(next, item = next.packs[0]) {
  group = next;
  choosePack(item);
  deal();
}

GROUPS.forEach(item => {
  const label = radio("group", "group", item === group, () => { element("drawn").textContent = ""; openGroup(item); });
  const tab = document.createElement("span");
  tab.textContent = item.title;
  label.append(tab);
  element("groups").append(label);
});

// "Bốc đại": any other pack, from any group.
element("any").addEventListener("click", () => {
  const others = GROUPS.flatMap(from => from.packs.map(item => [from, item])).filter(([, item]) => item !== pack);
  const [from, item] = others[Math.floor(Math.random() * others.length)];
  openGroup(from, item);
  element("groups").querySelectorAll("input")[GROUPS.indexOf(from)].checked = true;
  element("drawn").textContent = "Bốc trúng: " + item.title;
});

openGroup(group);
element("shade").innerHTML = leafShadows();

element("page").addEventListener("click", event => { if (event.detail > 0 && event.target.closest("[aria-disabled=true]")) { event.stopPropagation(); event.preventDefault(); } }, true);
options.forEach((option, choice) => option.addEventListener("click", () => choose(choice)));
element("two").addEventListener("click", () => begin(false));
element("one").addEventListener("click", () => begin(true));
element("skip").addEventListener("click", skip);
element("undo").addEventListener("click", () => { if (!timer) ask(index - 1); });
element("next").addEventListener("click", () => {
  if (revealed) advance(); else reveal();
});
element("ready").addEventListener("click", () => ask(nextToGuess(answers, 0)));
element("again").addEventListener("click", event => {
  if (event.currentTarget.textContent === "Đổi vai") swapped = !swapped;
  begin(alone);
});
element("other").addEventListener("click", home);
element("quit").addEventListener("click", home);
// Coming back with the browser's back button must not bring old answers back.
addEventListener("pageshow", event => { if (event.persisted) home(); });
element("two").disabled = element("one").disabled = element("any").disabled = false;
