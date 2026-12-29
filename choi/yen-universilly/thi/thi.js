// The final exam. Without this file it is a paper with the answers under each question. Nothing is stored and nothing is sent.
const questions = [...document.querySelectorAll(".cau")];
const results = JSON.parse(document.getElementById("ket-qua").textContent);
const calm = matchMedia("(prefers-reduced-motion:reduce)");
const end = document.getElementById("ket"), hand = document.querySelector(".nop");
const put = (id, words) => { document.getElementById(id).textContent = words; };

const mark = (button, name, words) => {
  const sign = document.createElement("span");
  sign.className = "dau-hieu";
  sign.textContent = words;
  button.classList.add(name);
  button.append(sign);
};

function answer(question, chosen) {
  if (question.dataset.chon) return;
  const buttons = [...question.querySelectorAll(".chon button")], right = Number(question.dataset.dung);
  question.dataset.chon = chosen;
  for (const button of buttons) button.setAttribute("aria-disabled", "true"); // still in the tab order, so the keyboard does not lose its place
  mark(buttons[right], "dung", chosen === right ? "Đúng" : "Đáp án");
  if (chosen !== right) mark(buttons[chosen], "sai", "Bạn chọn");
  question.querySelector(".loi-phe").textContent = buttons[chosen].parentElement.dataset.loi;
  question.querySelector(".giai").open = true;
}

function clear(question) {
  delete question.dataset.chon;
  for (const button of question.querySelectorAll(".chon button")) { button.removeAttribute("aria-disabled"); button.classList.remove("dung", "sai"); }
  for (const sign of question.querySelectorAll(".dau-hieu")) sign.remove();
  question.querySelector(".loi-phe").textContent = "";
  question.querySelector(".giai").open = false;
}

for (const question of questions) question.querySelectorAll(".chon li").forEach((item, k) => {
  const button = document.createElement("button");
  button.type = "button";
  button.append(...item.childNodes);
  item.append(button);
  button.addEventListener("click", () => answer(question, k));
});
hand.hidden = false;

const good = question => question.dataset.chon === question.dataset.dung;
const go = (to, focus) => { focus.focus({ preventScroll: true }); to.scrollIntoView({ block: "start", behavior: calm.matches ? "auto" : "smooth" }); };

document.getElementById("nop").addEventListener("click", () => {
  const first = questions.slice(0, -1), last = questions.at(-1), right = first.filter(good).length, blank = first.filter(q => !q.dataset.chon).length;
  put("diem", `Phần một: đúng ${right} trên ${first.length} câu${blank ? `, bỏ trống ${blank}` : ""}.`);
  put("phe", blank === first.length ? "Giấy trắng. Nhà trường xem đây là một tác phẩm." : results.find(([from]) => right >= from)[1]);
  put("phe-2", !last.dataset.chon ? "Phần hai: chưa chọn câu nào. Có khi vậy lại khôn." : good(last) ? "Phần hai: trọn điểm, vì đã nhận ra câu hỏi có thật." : "Phần hai: bạn đã chọn một câu không ai trả lời được. Can đảm.");
  hand.hidden = true;
  end.hidden = false;
  go(end, end);
});

document.getElementById("lai").addEventListener("click", () => {
  questions.forEach(clear);
  end.hidden = true;
  hand.hidden = false;
  go(questions[0], questions[0].querySelector("button"));
});
