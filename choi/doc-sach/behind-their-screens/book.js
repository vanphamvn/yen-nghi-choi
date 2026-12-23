// Behind Their Screens: one evening as Vịt, then the same evening as Vịt's mother, who only saw a phone.
// Neither choice is the right one: answering lets the family down a little, silence lets the friend down.
import { element, hold, leaves, show, shuffle } from "/choi/doc-sach/sach.js";
import { FACES, face } from "/choi/tin-hay-xao/art.js";

const EVENING = [
  { when: "Đang ăn cơm. Điện thoại rung.", scene: "dinner", who: "hen", name: "Gà", message: "Trứng của mình lăn xuống ao rồi!!!",
    answer: ["Vớt được rồi! Hơi ướt. Cảm ơn nha.", "Cơm nguội ngắt rồi kìa."], down: ["Alo? Thôi, mình tự lội.", "Ăn thêm miếng nữa nè."] },
  { when: "Cả nhà coi phim. Lại rung.", scene: "film", who: "toad", name: "Cóc", message: "Mai nộp bài gì vậy? Mình sắp khóc rồi.",
    answer: ["Cứu mạng! Mai đãi trà đá.", "Khúc hay nhất mà con không coi."], down: ["Thôi, mai mình nộp giấy trắng.", "Phim hay ha con."] },
  { when: "Tắt đèn đi ngủ. Rung nữa.", scene: "bed", who: "turtle", name: "Rùa", message: "Xin lỗi chuyện hồi trưa nha. Mình gõ chậm.",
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

const box = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const at = (x, y, scale, inner) => `<g transform="translate(${x} ${y}) scale(${scale})">${inner}</g>`;
const specs = '<g fill="none" stroke="#6a2028" stroke-width="3"><circle cx="-7" cy="-4" r="7.500"/><circle cx="8" cy="-4" r="7.500"/></g><path d="M-15 -14Q0 -30 15 -14 0 -20 -15 -14Z" fill="#a3202b"/>';
const mumHead = FACES.duck + specs;
const mum = `<svg viewBox="-34 -36 68 68" aria-hidden="true">${at(0, 6, .95, mumHead)}</svg>`;
const buzz = (x, y) => `${box(x, y, 26, 42, "#171a1c", 5)}${box(x + 3, y + 5, 20, 30, "#a9c4e2", 1)}<path d="M${x - 7} ${y + 8}q-7 12 0 25M${x + 33} ${y + 8}q7 12 0 25" stroke="#a3202b" stroke-width="4" fill="none" stroke-linecap="round"/>`;
const bowl = (x, y) => `<path d="M${x - 17} ${y}h34q-2 17-17 17t-17-17z" fill="#fffdf6"/><ellipse cx="${x}" cy="${y}" rx="17" ry="5" fill="#efe3c8"/>`;
const body = (x, y, fill) => `<path d="M${x - 27} ${y + 60}q0-46 27-46t27 46z" fill="${fill}"/>`;
const picture = inner => `<svg viewBox="0 0 320 150" aria-hidden="true">${inner}</svg>`;
const SCENES = {
  dinner: picture(box(0, 0, 320, 150, "#eed6b2") + `<path d="M160 0v18" stroke="#47525a" stroke-width="3"/><path d="M134 36q0-20 26-20t26 20z" fill="#40561f"/>` + body(92, 56, "#3f6f9a") + at(92, 52, 1.15, FACES.duck) + body(228, 56, "#a3202b") + at(228, 52, 1.2, mumHead) + box(24, 104, 272, 46, "#b3682d", 4) + bowl(92, 104) + bowl(228, 104) + buzz(147, 84)),
  film: picture(box(0, 0, 320, 150, "#47525a") + `<path d="M176 34 320 0v120L176 96z" fill="#8fb3d4" opacity=".25"/>` + box(150, 28, 20, 74, "#171a1c", 2) + box(166, 32, 4, 66, "#a9c4e2") + box(156, 102, 8, 48, "#171a1c") + box(196, 84, 116, 66, "#a3202b", 12) + at(228, 74, 1, FACES.duck) + at(280, 72, 1.05, mumHead) + box(188, 106, 132, 44, "#6a2028", 10) + buzz(70, 84) + box(40, 126, 86, 24, "#b3682d", 3)),
  bed: picture(box(0, 0, 320, 150, "#2c3a45") + box(36, 14, 62, 62, "#1a242c", 2) + `<circle cx="74" cy="38" r="13" fill="#f7e8b0"/><circle cx="68" cy="34" r="11" fill="#1a242c"/>` + box(118, 72, 26, 78, "#644629", 4) + box(136, 84, 60, 34, "#fffdf6", 12) + at(168, 82, 1, FACES.duck) + `<path d="M140 150v-34q40-14 80-2t100-6v42z" fill="#3f6f9a"/>` + buzz(60, 92) + box(38, 134, 72, 16, "#644629", 3))
};
// What the mother saw: the back of the phone, held up or lying face down.
const seen = held => `<svg viewBox="0 0 100 110" aria-hidden="true">${box(0, 0, 100, 110, "#eed6b2")}<path d="M12 110q0-38 38-38t38 38z" fill="#3f6f9a"/>${at(50, 44, 1.45, FACES.duck)}${held ? `${box(29, 46, 42, 60, "#171a1c", 7)}<circle cx="38" cy="55" r="4" fill="#47525a"/><circle cx="49" cy="55" r="3" fill="#47525a"/>` : `${box(0, 88, 100, 22, "#b3682d")}<path d="M30 84h46l8 17H22z" fill="#171a1c"/><ellipse cx="37" cy="89" rx="4" ry="2" fill="#47525a"/><ellipse cx="47" cy="89" rx="3" ry="1.600" fill="#47525a"/>`}</svg>`;
const voice = (picture, name, says) => `<div class="voice"><span class="face" aria-hidden="true">${picture}</span><p><b>${name}</b>${says}</p></div>`;

// On a small phone the new button can be below the fold.
function reveal(id) {
  element(id).focus({ preventScroll: true });
  element(id).scrollIntoView({ block: "nearest" });
}

function pose() {
  const now = EVENING[turn];
  element("when").textContent = now.when;
  element("count").textContent = `Tin nhắn ${turn + 1}/${EVENING.length}`;
  element("leaves").innerHTML = leaves(EVENING.length, turn);
  element("art").innerHTML = SCENES[now.scene];
  element("from-face").innerHTML = face(now.who);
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
  element("voices").innerHTML = voice(face(now.who), now.name, friend) + voice(mum, "Mẹ", mother);
  element("next").textContent = turn + 1 < EVENING.length ? "Lát sau" : "Còn mẹ thì sao?";
  element("next").hidden = false;
  hold();
  reveal("next");
}

function turnRound() {
  tries = 0;
  element("backs").innerHTML = ["Ăn cơm", "Coi phim", "Đi ngủ"].map((when, index) => `<span>${seen(answers[index])}<b>${when}</b></span>`).join("");
  const lines = shuffle(LINES);
  element("lines").innerHTML = lines.map(({ say }) => `<button class="option" type="button">${say}</button>`).join("");
  [...element("lines").children].forEach((button, index) => button.addEventListener("click", () => speak(button, lines[index])));
  element("duck-says").innerHTML = "";
  element("done").hidden = true;
  show("mum", "mum-title");
}

function speak(button, { back, open }) {
  tries++;
  element("duck-says").innerHTML = voice(face("duck"), "Vịt", back);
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
element("hero").innerHTML = `<svg viewBox="0 0 320 180" aria-hidden="true"><path d="M82 180q0-62 78-62t78 62z" fill="#3f6f9a"/>${at(160, 72, 2.5, FACES.duck)}<rect x="122" y="76" width="76" height="112" rx="12" fill="#171a1c"/><circle cx="138" cy="93" r="7" fill="#47525a"/><circle cx="157" cy="93" r="5" fill="#47525a"/><path d="M108 92q-14 26 0 52M212 92q14 26 0 52" stroke="#a3202b" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`;
