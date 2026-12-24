// Behind Their Screens: one evening as Vịt, then the same evening as Vịt's mother, who only saw a phone.
// Neither choice is the right one: answering lets the family down a little, silence lets the friend down.
import { element, hold, show, shuffle } from "/choi/doc-sach/sach.js";
import { ROOMS, seen, hero, told } from "./art.js";

const EVENING = [
  { when: "Đang ăn cơm. Điện thoại rung.", scene: "dinner", name: "Gà", message: "Trứng của mình lăn xuống ao rồi!!!",
    answer: ["Vớt được rồi! Hơi ướt. Cảm ơn nha.", "Cơm nguội ngắt rồi kìa."], down: ["Alo? Thôi, mình tự lội.", "Ăn thêm miếng nữa nè."] },
  { when: "Cả nhà coi phim. Lại rung.", scene: "film", name: "Cóc", message: "Mai nộp bài gì vậy? Mình sắp khóc rồi.",
    answer: ["Cứu mạng! Mai đãi trà đá.", "Khúc hay nhất mà con không coi."], down: ["Thôi, mai mình nộp giấy trắng.", "Phim hay ha con."] },
  { when: "Tắt đèn đi ngủ. Rung nữa.", scene: "bed", name: "Rùa", message: "Xin lỗi chuyện hồi trưa nha. Mình gõ chậm.",
    answer: ["Hết giận rồi hả? Mình ngủ ngon rồi đó.", "Giờ này còn sáng đèn hả?"], down: ["Chắc còn giận.", "Ngủ ngon nha con."] }
];
const LINES = [
  { say: "Suốt ngày điện thoại!", back: "Dạ." },
  { say: "Đứng nhìn, không nói gì.", back: "Vịt nhìn lại. Hai mẹ con nhìn nhau." },
  { say: "Ai nhắn vậy con?", back: "Gà rớt trứng, Cóc quên bài, Rùa xin lỗi. Chuyện dài lắm mẹ ơi!", open: true }
];
let turn = 0;
let answers = []; // true: answered, false: phone put down
let tries = 0;

const voice = (name, says) => `<div class="voice"><p><b>${name}</b>${says}</p></div>`;

// On a small phone the new button can be below the fold.
function reveal(id) {
  element(id).focus({ preventScroll: true });
  element(id).scrollIntoView({ block: "nearest" });
}

function pose() {
  const now = EVENING[turn];
  element("when").textContent = now.when;
  element("count").textContent = `Tin nhắn ${turn + 1}/${EVENING.length}`;
  element("art").innerHTML = ROOMS[now.scene];
  element("room").className = "tt-panel " + now.scene;
  element("may").className = "may rings";
  element("from").textContent = now.name;
  element("message").textContent = now.message;
  element("choices").hidden = false;
  element("voices").innerHTML = "";
  element("next").hidden = true;
  show("evening", "message");
}

function choose(reply) {
  const now = EVENING[turn];
  answers.push(reply);
  const [friend, mother] = reply ? now.answer : now.down;
  element("choices").hidden = true;
  element("may").className = reply ? "may" : "may down";
  element("voices").innerHTML = voice(now.name, friend) + voice("Mẹ", mother);
  element("next").textContent = turn + 1 < EVENING.length ? "Lát sau" : "Còn mẹ thì sao?";
  element("next").hidden = false;
  hold();
  reveal("next");
}

function turnRound() {
  tries = 0;
  element("backs").innerHTML = ["Ăn cơm", "Coi phim", "Đi ngủ"].map((when, index) => `<span>${seen(answers[index], index)}<b>${when}</b></span>`).join("");
  const lines = shuffle(LINES);
  element("lines").innerHTML = lines.map(({ say }) => `<button class="option" type="button">${say}</button>`).join("");
  [...element("lines").children].forEach((button, index) => button.addEventListener("click", () => speak(button, lines[index])));
  element("duck-says").innerHTML = "";
  element("done").hidden = true;
  show("mum", "mum-title");
}

function speak(button, { back, open }) {
  tries++;
  element("duck-says").innerHTML = voice("Vịt", back);
  if (!open) {
    button.disabled = true;
    button.setAttribute("aria-pressed", "true");
    hold();
    element("lines").querySelector("button:not([disabled])").focus({ preventScroll: true });
    element("duck-says").scrollIntoView({ block: "nearest" });
    return;
  }
  element("lines").replaceChildren();
  element("done").hidden = false;
  hold();
  reveal("done");
}

function finish() {
  const answered = answers.filter(Boolean).length;
  const quiet = EVENING.length - answered;
  const evening = !quiet ? "Bạn trả lời cả ba tin. Lần nào mẹ cũng hụt một chút." : !answered ? "Bạn úp máy cả ba lần. Lần nào cũng có đứa bạn ngồi chờ." : `Bạn trả lời ${answered} tin, úp máy ${quiet} lần. Lần nào cũng có người hụt một chút.`;
  element("end-title").textContent = "Mỗi lần rung là một chuyện.";
  element("result").textContent = `${evening} ${tries === 1 ? "Còn mẹ thì hỏi một câu là ra hết." : `Còn mẹ thì tới câu thứ ${["hai", "ba"][tries - 2]} mới biết.`}`;
  show("end", "end-title");
}

function start() {
  turn = 0;
  answers = [];
  pose();
}

element("answer").addEventListener("click", () => choose(true));
element("down").addEventListener("click", () => choose(false));
element("next").addEventListener("click", () => { turn++; if (turn < EVENING.length) pose(); else turnRound(); });
element("done").addEventListener("click", finish);
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("hero").innerHTML = hero;
element("told").innerHTML = told;
