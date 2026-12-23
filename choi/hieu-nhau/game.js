import friends from "./packs/ban-be.js";
import school from "./packs/di-hoc.js";
import phone from "./packs/dien-thoai.js";
import parents from "./packs/ba-me.js";
import tet from "./packs/tet.js";
import { tally, endingIndex, nextToGuess, onShow, souvenirText } from "./rules.js";
import { PICTURES, branch, smallLeaf, leafShadows } from "./art.js";
import { makePicture, keepPicture, forgetPicture } from "../ky-niem.js";

const PACKS = [friends, school, phone, parents, tet].filter(item => onShow(item, new Date()));
const COVERS = [0, 2, 2, 2, 2]; // the picture that stands for each pack
const TOO_FEW = "Bỏ qua hơi nhiều, chưa đoán được gì. Chơi lại không?";
const PICKED_MS = 220; // long enough to see the choice, and it swallows a double tap
const HOLD_MS = 350; // after each change, so a double tap cannot also press the button that took its place

const element = id => document.getElementById(id);
const screens = ["start", "ask", "pass", "end"].map(element);
const buttons = [...document.querySelectorAll("section button, section a")];
const options = [...element("options").children];

// Everything lives here, in memory only.
let pack = PACKS[0];
let alone = false;
let guessing = false;
let index = 0;
let answers = [];
let guesses = [];
let guess = null;
let revealed = false;
let swapped = false; // who has the green chair: changes with "Đổi vai"
let timer = 0;
let holdTimer = 0;
let souvenir = null; // { text, picture, busy }: the picture of this round, a promise that gives null if it could not be made

// The person holding the phone sits on the near side of the table.
function seat() {
  element("page").dataset.seat = (guessing && !alone) !== swapped ? "cream" : "green";
}

function drawLeaves() {
  element("leaves").innerHTML = answers.map((answer, at) => {
    const seen = at < index || (at === index && revealed);
    let state = at === index ? "now" : seen ? "done" : "";
    if (guessing && answer === null) state = "";
    else if (seen && (guessing ? guesses : answers)[at] === null) state = "";
    else if (seen && guessing && !alone) state = answer === guesses[at] ? "on" : "off";
    return `<span class="${state}">${smallLeaf}</span>`;
  }).join("");
}

function show(id, focus) {
  seat();
  screens.forEach(screen => { screen.hidden = screen.id !== id; });
  element("hub").hidden = id !== "start";
  element("quit").hidden = id === "start";
  hold();
  scrollTo(0, 0);
  element(focus).focus({ preventScroll: true });
}

function hold() {
  clearTimeout(holdTimer);
  buttons.forEach(button => button.setAttribute("aria-disabled", "true"));
  holdTimer = setTimeout(() => buttons.forEach(button => button.removeAttribute("aria-disabled")), HOLD_MS);
}

// Drawn as soon as the end screen opens, so the tap can open the share sheet at once.
function prepareSouvenir(text) {
  souvenir?.picture.then(picture => { if (picture) forgetPicture(picture); });
  souvenir = text && { text, picture: makePicture(text).catch(() => null), busy: false };
  element("keep").hidden = !text;
  element("save-say").textContent = "";
  element("souvenir").hidden = true;
  element("souvenir").removeAttribute("src");
}

async function keepSouvenir() {
  const mine = souvenir;
  if (!mine || mine.busy) return;
  mine.busy = true;
  const say = text => { element("save-say").textContent = text; };
  say("Chờ chút, hình đang làm.");
  const picture = await mine.picture;
  if (mine !== souvenir) return; // they already started another round
  if (!picture) {
    mine.picture = makePicture(mine.text).catch(() => null); // ready for the next tap
    say("Chưa làm được hình. Bấm lại thử nha.");
  } else {
    say("");
    const how = await keepPicture(picture);
    if (mine !== souvenir) return;
    if (how === "downloaded" || how === "hold") {
      element("souvenir").src = picture.url;
      element("souvenir").alt = [mine.text.eyebrow, mine.text.title, mine.text.line, mine.text.date].join(". ");
      element("souvenir").hidden = false;
      say(how === "hold" ? "Nhấn giữ hình này để lưu." : "Đã tải hình về. Không thấy thì nhấn giữ hình này để lưu.");
    }
  }
  mine.busy = false;
}

function home() {
  prepareSouvenir(null);
  clearTimeout(timer);
  timer = 0;
  answers = [];
  guesses = [];
  guessing = false;
  swapped = false;
  show("start", "start-title");
}

function begin(playAlone) {
  prepareSouvenir(null);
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
  element("art").innerHTML = PICTURES[pack.id][at];
  element("envelope").hidden = !guessing || alone;
  element("envelope").classList.remove("open");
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
  else show("pass", "pass-title");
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
  element("envelope").classList.add("open");
  drawLeaves();
  const chosen = pack.questions[index][answer + 1];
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
  element("branch").innerHTML = alone || tooFew ? "" : branch(answers.map((answer, at) => answer === null || guesses[at] === null ? "skip" : answer === guesses[at] ? "on" : "off"));
  element("review").hidden = tooFew;
  element("review").open = alone;
  element("idea").hidden = tooFew;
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
  prepareSouvenir(alone ? null : souvenirText(pack, total, new Date()));
  show("end", "score");
}

PACKS.forEach((item, at) => {
  const label = document.createElement("label");
  label.className = "pack";
  const input = document.createElement("input");
  input.type = "radio";
  input.name = "pack";
  input.value = item.id;
  input.checked = at === 0;
  input.autocomplete = "off";
  input.addEventListener("change", () => { pack = item; element("page").dataset.pack = item.id; });
  const paper = document.createElement("span");
  paper.className = "paper";
  paper.innerHTML = `<span class="art">${PICTURES[item.id][COVERS[at]]}</span><span class="name"></span><i class="seal"></i>`;
  paper.querySelector(".name").textContent = item.title;
  label.append(input, paper);
  element("packs").append(label);
});
element("page").dataset.pack = pack.id;
element("shade").innerHTML = leafShadows();
seat();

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
element("save").addEventListener("click", keepSouvenir);
element("again").addEventListener("click", event => {
  if (event.currentTarget.textContent === "Đổi vai") swapped = !swapped;
  begin(alone);
});
element("other").addEventListener("click", home);
element("quit").addEventListener("click", home);
// Coming back with the browser's back button must not bring old answers back.
addEventListener("pageshow", event => { if (event.persisted) home(); });
element("two").disabled = element("one").disabled = false;
