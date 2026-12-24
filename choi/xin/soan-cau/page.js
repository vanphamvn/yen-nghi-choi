import { $, button, chosen, links, make, open, picker, say } from "/choi/xin/chung.js";
import { PLANS, UNKNOWN, answered, compose, label, options } from "/choi/xin/soan-cau/rules.js";

const now = chosen(location.search);
const given = {}; // answers per request, only until the page closes: { "sinh-nhat": { dau: "nha" } }
const plan = () => PLANS[now.request.id];
const answers = () => given[now.request.id] ??= {};

const start = () => { $("begin").replaceChildren(button("Soạn thử", () => ask(0))); open("start"); };

// changing: this one answer is being changed from the last page, so go straight back there
function ask(index, changing) {
  const question = plan().questions[index], count = plan().questions.length;
  $("question").textContent = say(question.ask, now.person);
  $("count").textContent = changing ? "Đổi câu này thôi" : `Câu ${index + 1} trên ${count}`;
  // the bubble fills up: one line per question, with a hole where the answer is "Chưa biết"
  $("draft").replaceChildren(...plan().questions.map(({ id }, at) => make("i", { className: (answers()[id] === UNKNOWN ? "hole" : answers()[id] ? "full" : "") + (at === index ? " now" : "") })));
  $("options").replaceChildren(...options(question, now.person).map(option => {
    const node = button(label(option, now.person), () => {
      answers()[question.id] = option.id;
      if (changing || index + 1 === count) end(); else ask(index + 1);
    });
    node.className = "option";
    node.setAttribute("aria-pressed", answers()[question.id] === option.id);
    return node;
  }));
  $("step").replaceChildren(button("Quay lại", () => changing ? end() : index ? ask(index - 1) : start(), true));
  open("ask");
}

function end() {
  const made = compose(now.request, now.person, answers());
  $("first").hidden = !made.first.length;
  $("missing").replaceChildren(...made.first.map(item => make("li", {}, make("b", { textContent: item.name }), " " + item.why)));
  $("lines").replaceChildren(...made.lines.map(line => make("p", { className: "speech child", textContent: line })));
  $("again").textContent = made.again;
  $("again").hidden = !made.again;
  $("blank").hidden = !made.lines.join().includes("___");
  $("timing").textContent = made.timing;
  $("copied").textContent = "";
  $("copy").replaceChildren(button("Chép câu này", () => copy(made.lines)), make("p", { className: "fine", textContent: "Nói ra miệng vẫn hơn nhắn tin." }));
  $("answers").replaceChildren(...plan().questions.map((question, index) => button(`${question.name}: ${answered(question, answers(), now.person)}`, () => ask(index, true), true)));
  $("restart").replaceChildren(button("Xin chuyện khác", start, true));
  links(now);
  open("end");
}

// Not every browser may copy (an old one, or one inside a chat app): then the words are selected, ready for the phone's own copy menu.
async function copy(lines) {
  const blanks = lines.join().includes("___") ? " Điền chỗ ___ rồi hãy gửi." : "";
  try {
    await navigator.clipboard.writeText(lines.join("\n"));
    $("copied").textContent = "Chép rồi." + blanks;
  } catch {
    getSelection().selectAllChildren($("lines"));
    $("copied").textContent = "Máy này không cho chép tự động. Ba câu đã được chọn sẵn, nhấn giữ rồi bấm Sao chép." + blanks;
  }
}

picker($("pick"), now);
$("begin").append(button("Soạn thử", () => ask(0)));
