// You're Not Listening: Cóc tells a story in four parts, and your own story keeps covering his.
// Say it and that part is gone. Swallow it and you hear on. In the end Cóc asks for yours.
import { element, hold, show, shuffle } from "/choi/doc-sach/sach.js";
import { setScene } from "/choi/truyen-tranh/truyen-tranh.js";
import { STORY as SCENES, scene, belly, hero, strip, alone } from "./art.js";

const STORY = [
  { scene: "one", start: "Sáng nay mình ra hiên…", words: "Sáng nay mình ra hiên, mất tiêu một chiếc dép!", mine: "Mình cũng mất dép hoài nè!", stolen: "Cả bàn quay qua nghe chuyện dép của bạn. Cóc quên khúc này luôn.", ask: "Rồi ai lấy?" },
  { scene: "prints", start: "Mình thấy dưới đất có…", words: "Mình thấy dưới đất có dấu chân, nhỏ xíu, đi ra bờ ao.", mine: "Hôm qua mình cũng ra ao nè!", stolen: "Ai cũng hỏi hôm qua bạn ra ao làm gì. Cóc ngồi khuấy trà.", ask: "Ra tới ao thấy gì?" },
  { scene: "nest", start: "Ra tới nơi, trong dép…", words: "Ra tới nơi, trong dép có ba con chim non đang ngủ.", mine: "Nhà mình cũng có chim nè!", stolen: "Bạn tả con chim nhà bạn. Tả luôn cái lồng. Cóc gật gật.", ask: "Sao lại ngủ trong dép?" },
  { scene: "rain", start: "Thì ra tối qua mưa…", words: "Thì ra tối qua mưa lớn, cái tổ bị cuốn mất rồi.", mine: "Tối qua mình cũng ướt nhẹp!", stolen: "Bạn kể vụ mắc mưa, có diễn lại. Cóc nói: “Ờ, mưa lớn ha.”", ask: "Vậy giờ dép tính sao?" }
];
const ANSWERS = [
  { say: "Ra đòi lại dép!", back: "Đòi hả? Trong dép có ba con chim non mà!" },
  { say: "Mua ổ khóa, khóa dép.", back: "Khóa rồi tụi chim non ngủ ở đâu?" },
  { say: "Để đó, kiếm thêm rơm.", back: "Đúng ý mình luôn! Đi kiếm rơm với mình không?" }
];
let turn = 0;
let heard = []; // true: swallowed your own story and heard this part

const voice = (name, says) => `<div class="voice"><p><b>${name}</b>${says}</p></div>`;
const swallowed = () => STORY.filter((_, index) => heard[index]);

// On a small phone the new button can be below the fold.
function reveal(id) {
  element(id).focus({ preventScroll: true });
  element(id).scrollIntoView({ block: "nearest" });
}

function pose() {
  const now = STORY[turn];
  element("count").textContent = `Khúc ${turn + 1}/${STORY.length}`;
  element("art").innerHTML = scene(now.scene);
  setScene(element("story"), SCENES[now.scene].place, SCENES[now.scene]);
  element("thought").className = "thought";
  element("mine").textContent = now.mine;
  element("words").textContent = now.start;
  element("belly").innerHTML = belly(swallowed().length);
  element("choices").hidden = false;
  element("note").textContent = "";
  element("next").hidden = true;
  show("talk", "words");
}

function choose(quiet) {
  const now = STORY[turn];
  heard.push(quiet);
  element("choices").hidden = true;
  element("thought").classList.add(quiet ? "gone" : "loud");
  element("words").textContent = quiet ? now.words : "À… ừ.";
  element("note").textContent = quiet ? ["Ực. Một câu.", "Ực. Hai câu.", "Ực. Ba câu.", "Ực. Bốn câu, căng bụng."][swallowed().length - 1] : now.stolen;
  element("belly").innerHTML = belly(swallowed().length);
  element("next").textContent = quiet ? now.ask : "Xin lỗi, Cóc kể tiếp đi";
  element("next").hidden = false;
  hold();
  reveal("next");
}

function options(list, pick) {
  element("answers").innerHTML = list.map(words => `<button class="option" type="button">${words}</button>`).join("");
  [...element("answers").children].forEach((button, index) => button.addEventListener("click", () => pick(index)));
}

function question() {
  const list = shuffle(ANSWERS);
  element("voices").innerHTML = voice("Cóc", "Giờ mình còn có một chiếc dép. Theo bạn, mình làm sao đây?");
  options(list.map(({ say }) => say), index => yours(list[index].back));
  element("done").hidden = true;
  show("ask", "ask-title");
}

function yours(back) {
  const kept = swallowed();
  element("voices").innerHTML = voice("Cóc", back) + voice("Cóc", kept.length ? "Mà nãy giờ bạn nhịn cái gì đó? Kể đi, tới mình nghe." : "Nãy giờ nghe chuyện bạn vui ghê. Mà mình kể tới đâu rồi ta?");
  hold();
  if (!kept.length) return finishLine();
  options(kept.map(({ mine }) => mine), () => {
    element("voices").innerHTML = voice("Cóc", "Thiệt hả? Rồi sao nữa?");
    hold();
    finishLine();
  });
  element("answers").firstElementChild.focus({ preventScroll: true });
  element("answers").scrollIntoView({ block: "nearest" });
}

function finishLine() {
  element("answers").replaceChildren();
  element("done").hidden = false;
  reveal("done");
}

function finish() {
  const lost = STORY.filter((_, index) => !heard[index]);
  const total = STORY.length - lost.length;
  element("end-title").textContent = !lost.length ? "Nghe trọn câu chuyện." : !total ? "Cả bàn nghe chuyện của bạn." : `Nghe được ${total} trên ${STORY.length} khúc.`;
  element("result").textContent = lost.length ? "Khúc bạn lỡ mất:" : "Nuốt bốn câu “mình cũng vậy”. Bụng hơi căng, mà đáng.";
  element("missed").innerHTML = lost.map(({ words }) => `<li>${words}</li>`).join("");
  element("strip").innerHTML = strip(heard);
  show("end", "end-title");
}

function start() {
  turn = 0;
  heard = [];
  pose();
}

element("say").addEventListener("click", () => choose(false));
element("swallow").addEventListener("click", () => choose(true));
element("next").addEventListener("click", () => { turn++; if (turn < STORY.length) pose(); else question(); });
element("done").addEventListener("click", finish);
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("left-over").innerHTML = alone;
element("hero").innerHTML = hero;
