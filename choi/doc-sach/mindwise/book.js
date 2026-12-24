// Mindwise: guess what is behind three windows, then knock on three others and ask.
// The answers are fixed. Nothing is rigged against the reader's choice.
import { element, hold, show } from "/choi/doc-sach/sach.js";
import { WINDOWS, hero, opened } from "./art.js";

export const GUESS = [
  { clue: "Nhắn đúng một chữ: “Ừ.”", options: ["Đang giận", "Đang ăn mì, dính tay"], truth: 1, inside: "Đang ăn mì. Tay dính dầu, gõ được một chữ là giỏi rồi." },
  { clue: "Xem tin ba tiếng rồi, chưa trả lời.", options: ["Đang nghĩ nên trả lời sao", "Quên rồi"], truth: 0, inside: "Gõ rồi xóa, gõ rồi xóa. Được ba tiếng." },
  { clue: "“Ăn gì cũng được.”", options: ["Thật, ăn gì cũng được", "Thèm một món mà ngại nói"], truth: 1, inside: "Thèm bún riêu từ sáng. Ngại nói." }
];
export const ASK = [
  { clue: "Cười “haha” rồi im luôn.", inside: "“Đang tìm cái ảnh còn mắc cười hơn.”" },
  { clue: "“Không sao đâu.” Rồi về trước.", inside: "“Có sao chút xíu. Hỏi vậy là đỡ rồi.”" },
  { clue: "Bữa nay đổi sang ngồi góc kia.", inside: "“Giờ chưa muốn kể.” Vậy cũng được." }
];

const TOTAL = GUESS.length + ASK.length;
const all = [...GUESS, ...ASK];
const options = [...element("guesses").children];
let step = 0; // windows opened so far
let hits = 0;
let windows = [];

function progress() {
  element("count").textContent = `${step}/${TOTAL} ô cửa`;
}

// The bubble hangs on the window it comes from.
const speaks = at => element("street").style.setProperty("--x", `${[16, 50, 84][at % 3]}%`);

function open(at) {
  speaks(at);
  windows[at].classList.add("open");
  windows[at].classList.remove("now");
  windows[at].setAttribute("aria-label", `Ô cửa ${at + 1}, đã mở`);
  windows[at].disabled = true;
  step++;
  progress();
}

function guess() {
  const { clue, options: words } = GUESS[step];
  element("clue").textContent = clue;
  options.forEach((button, at) => { button.textContent = words[at]; button.disabled = false; button.setAttribute("aria-pressed", "false"); });
  element("guesses").hidden = false;
  element("next").hidden = true;
  windows.forEach((window, at) => window.classList.toggle("now", at === step));
  speaks(step);
  hold();
}

function knocking() {
  element("who").textContent = "Giờ khỏi đoán. Gõ cửa mà hỏi.";
  element("clue").textContent = "Chạm vào một ô cửa còn đóng.";
  element("guesses").hidden = true;
  element("next").hidden = true;
  windows.slice(GUESS.length).forEach((window, at) => {
    window.disabled = false;
    window.classList.add("knock");
    window.setAttribute("aria-label", `Gõ ô cửa ${at + 4}: ${ASK[at].clue}`);
    window.insertAdjacentHTML("beforeend", '<span class="hand" aria-hidden="true">?</span>');
  });
  hold();
  speaks(GUESS.length);
  windows[GUESS.length].focus({ preventScroll: true });
}

function start() {
  step = hits = 0;
  element("windows").innerHTML = all.map((_, at) => `<button class="window" type="button" disabled aria-label="Ô cửa ${at + 1}, đang đóng">${WINDOWS[at]}</button>`).join("");
  windows = [...element("windows").children];
  windows.slice(GUESS.length).forEach((window, at) => window.addEventListener("click", () => {
    open(at + GUESS.length);
    element("clue").textContent = `${ASK[at].clue} ${ASK[at].inside}`;
    if (step < TOTAL) return;
    element("next").textContent = "Rồi sao nữa?";
    element("next").hidden = false;
    element("next").focus({ preventScroll: true });
  }));
  element("who").textContent = "Nhìn bên ngoài, đoán bên trong.";
  progress();
  guess();
  show("play", "who");
}

function finish() {
  element("end-title").textContent = "Hỏi thì cửa mở.";
  element("result").textContent = `Đoán thì trúng ${hits} trên 3. Hỏi thì hai người kể, một người chưa muốn. Vậy cũng là biết thêm rồi.`;
  show("end", "end-title");
}

options.forEach((button, choice) => button.addEventListener("click", () => {
  const { truth, inside } = GUESS[step];
  if (choice === truth) hits++;
  options.forEach(other => { other.disabled = true; });
  button.setAttribute("aria-pressed", "true");
  element("clue").textContent = (choice === truth ? "Trúng. " : "Trật. ") + inside;
  open(step);
  element("guesses").hidden = true;
  element("next").textContent = step < GUESS.length ? "Cửa kế" : "Mấy cửa còn lại";
  element("next").hidden = false;
  hold();
  element("next").focus({ preventScroll: true });
}));
element("next").addEventListener("click", () => {
  if (step === TOTAL) finish();
  else if (step === GUESS.length) knocking();
  else { guess(); options[0].focus({ preventScroll: true }); }
});
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("hero").innerHTML = hero;
element("opened").innerHTML = opened;
