import numbers from "./topics/con-so.js";
import sources from "./topics/ai-noi.js";
import tricks from "./topics/chieu-tro.js";
import { PANELS } from "./panels.js";
import { outcome } from "./rules.js";
import { element, hold, show } from "/choi/doc-sach/sach.js";
import { createPanel, drawPicture, preload, setScene } from "/choi/truyen-tranh/truyen-tranh.js";

const TOPICS = [numbers, sources, tricks];
const COVERS = [["CS1", 170, 130, "0 0 170 130"], ["AN5", 260, 190, "34 22 192 146"], ["CT1", 170, 130, "0 0 170 130"]]; // the picture that stands for each topic, its size, and the part to show
const panel = createPanel(element("view"), element("place"));
// Everything lives here, in memory only.
let topic = TOPICS[0];
let index = 0;
let answers = [];

function pose() {
  const round = topic.rounds[index], picture = PANELS[round.id], next = topic.rounds[index + 1];
  element("count").textContent = `Tin ${index + 1}/${topic.rounds.length}`;
  element("from").textContent = round.from;
  element("claim").textContent = round.claim;
  setScene(element("place"), picture.place, picture);
  preload(next ? PANELS[next.id].place : "ngay");
  element("stamp").hidden = element("after").hidden = true;
  element("told").replaceChildren();
  element("verdicts").hidden = element("skip").hidden = false;
  element("post").classList.remove("open");
  show("play", "claim");
  panel.show(picture);
}

function unfold(answer) {
  const round = topic.rounds[index];
  answers[index] = answer;
  const add = (tag, text, name = "", host = element("told")) => {
    const node = document.createElement(tag);
    node.className = name;
    node.textContent = text;
    host.append(node);
    return node;
  };
  const verdict = answer === null ? (round.real ? "Tin thiệt." : "Xạo.") : answer === round.real ? "Trúng." : "Trật.";
  const punch = add("p", "", "punch");
  add("b", verdict, "tt-shout" + (answer !== null && answer !== round.real ? " off" : ""), punch);
  punch.append(" " + round.line);
  add("p", round.hidden, "seen");
  if (round.trick) add("p", `Chiêu: ${round.trick}`, "tt-tag");
  element("stamp").textContent = round.real ? "Tin" : "Xạo";
  element("stamp").className = "tt-stamp" + (round.real ? " real" : "");
  element("stamp").hidden = element("after").hidden = false;
  element("verdicts").hidden = element("skip").hidden = true;
  element("post").classList.add("open");
  element("next").textContent = index + 1 < topic.rounds.length ? "Tin kế" : "Xem kết quả";
  hold();
  element("next").focus({ preventScroll: true });
  panel.open();
  // Everything fits under the header on most phones. On short ones the button lies over the last words: start at the picture.
  if (element("told").getBoundingClientRect().bottom > element("after").getBoundingClientRect().top) element("post").scrollIntoView({ block: "start" });
}

function finish() {
  const { right, line, trick } = outcome(topic.rounds, answers);
  element("score").textContent = `Trúng ${right} trên ${topic.rounds.length} tin`;
  element("line").textContent = line;
  element("trick").textContent = trick;
  element("trick").hidden = !trick;
  element("strip").replaceChildren(...topic.rounds.map((round, at) => {
    const tile = document.createElement("li"), right = answers[at] === round.real;
    tile.className = answers[at] === null ? "" : right ? "right" : "wrong";
    tile.dataset.mark = answers[at] === null ? "–" : right ? "✓" : "✗";
    tile.textContent = round.real ? "Tin" : "Xạo";
    return tile;
  }));
  element("list").replaceChildren(...topic.rounds.map((round, at) => {
    const item = document.createElement("li");
    const claim = document.createElement("b");
    const result = document.createElement("span");
    claim.textContent = round.claim;
    const yours = answers[at] === null ? "bỏ qua" : answers[at] ? "tin" : "xạo";
    result.textContent = `${round.real ? "Tin" : "Xạo"} · Bạn đoán: ${yours}. ${round.line}`;
    item.append(claim, result);
    return item;
  }));
  document.querySelector("#end details").open = false;
  element("idea").textContent = topic.idea;
  element("book").textContent = topic.book;
  element("try").href = `/choi/doc-sach/${topic.shelf}/`;
  element("author").textContent = topic.author;
  show("end", "score");
}

function begin() {
  index = 0;
  answers = topic.rounds.map(() => null);
  pose();
}

element("topics").insertAdjacentHTML("beforeend", TOPICS.map((item, at) => {
  const [id, width, height, part] = COVERS[at], picture = PANELS[id];
  const cover = drawPicture(picture, 0, width, height).replace(/<text class="label"[^>]*>[^<]*<\/text>/g, "");
  return `<label class="pack"><input type="radio" name="topic" value="${at}"${at ? "" : " checked"}><span class="paper"><span class="art" style="--nen:url(/choi/truyen-tranh/tranh/${picture.place}.webp);--nen-at:${picture.at}" aria-hidden="true"><svg class="tt-cover" viewBox="${part}" preserveAspectRatio="xMidYMax slice">${cover}</svg></span><span class="name">${item.name}</span><i class="seal" aria-hidden="true"></i></span></label>`;
}).join(""));
element("topics").addEventListener("change", event => { topic = TOPICS[Number(event.target.value)]; });
topic = TOPICS[Number(document.querySelector("[name=topic]:checked").value)]; // the browser may restore a choice on reload
element("begin").addEventListener("click", begin);
element("again").addEventListener("click", begin);
element("other").addEventListener("click", () => show("start", "start-title"));
element("real").addEventListener("click", () => unfold(true));
element("fake").addEventListener("click", () => unfold(false));
element("skip").addEventListener("click", () => unfold(null));
element("next").addEventListener("click", () => {
  index++;
  if (index < topic.rounds.length) pose();
  else finish();
});
