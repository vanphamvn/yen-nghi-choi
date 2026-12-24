import { $, button, chosen, make, open, picker } from "/choi/xin/chung.js";
import { AGAIN, DINNER, HONEST, QUIET_LINE, RULE, SENTENCES, game, maybe, quote, tell } from "/choi/xin/nghe-khong/rules.js";

const now = chosen(location.search);
let sentence = SENTENCES[0];

// The ten sentences are drawn again for another person: "Hỏi ba con đi." becomes "Hỏi mẹ con đi."
function drawSentences() {
  $("heard").replaceChildren(...SENTENCES.map(item => {
    const paper = make("button", { type: "button", className: item.silent ? "silent" : "", textContent: quote(item, now.person) });
    paper.addEventListener("click", () => { sentence = item; ask(); });
    return paper;
  }));
}

function ask() {
  const { question, choices } = game(sentence, now.person);
  $("question").textContent = question;
  $("front").textContent = quote(sentence, now.person);
  $("choices").replaceChildren(...choices.map(choice => {
    const paper = make("button", { type: "button", className: "option", textContent: choice.words });
    paper.addEventListener("click", () => turn(choice));
    return paper;
  }));
  open("guess");
}

// choice is missing when the guess was skipped
function turn(choice) {
  $("chosen").hidden = !choice;
  if (choice) $("chosen").replaceChildren(make("small", { textContent: "Bạn chọn: " + choice.words }), make("b", { textContent: choice.then }));
  $("said").textContent = quote(sentence, now.person);
  $("may").textContent = maybe(sentence.may[0], now.person);
  $("also").textContent = maybe(sentence.may[1], now.person, true);
  $("reply").textContent = $("tonight").textContent = "“" + tell(sentence.reply, now.person) + "”";
  $("again").textContent = tell(sentence.again, now.person);
  open("back");
}

function finish() {
  $("when").replaceChildren(...AGAIN.map(line => make("li", { textContent: tell(line, now.person) })));
  open("end");
}

const another = () => button("Câu khác", () => open("start"), true);
picker($("pick"), now, drawSentences, { requests: false });
$("pick").querySelector("legend").textContent = "Ai nói?"; // the base asks "Xin ai?"; here somebody has already answered
drawSentences();
$("quiet").textContent = QUIET_LINE;
$("quiet").hidden = !QUIET_LINE;
$("skip").append(button("Khỏi đoán, lật luôn", () => turn()), another());
$("on").append(button("Rồi sao nữa?", finish), another());
$("rule").textContent = RULE;
$("dinner").textContent = DINNER;
$("honest").textContent = HONEST;
$("more").append(another());
