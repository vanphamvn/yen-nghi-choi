import numbers from "./topics/con-so.js";
import sources from "./topics/ai-noi.js";
import tricks from "./topics/chieu-tro.js";
import { SHEETS, face } from "./art.js";
import { outcome } from "./rules.js";
import { element, leaves, hold, show } from "/choi/doc-sach/sach.js";

const TOPICS = [numbers, sources, tricks];
const COVERS = [["CS1", "82 0 184 150"], ["AN2", "102 20 214 130"], ["CT1", "60 0 200 150"]]; // the part of a sheet that stands for each topic
// Everything lives here, in memory only.
let topic = TOPICS[0];
let index = 0;
let answers = [];

function pose() {
  const round = topic.rounds[index];
  const [top, under] = SHEETS[round.id];
  element("count").textContent = `Tin ${index + 1}/${topic.rounds.length}`;
  element("leaves").innerHTML = leaves(topic.rounds.length, index);
  element("face").innerHTML = face(round.face);
  element("from").textContent = round.from;
  element("claim").textContent = round.claim;
  element("top").innerHTML = top;
  element("under").innerHTML = under;
  element("under").hidden = element("stamp").hidden = element("after").hidden = true;
  element("told").replaceChildren();
  element("verdicts").hidden = false;
  element("post").classList.remove("open");
  show("play", "claim");
}

function unfold(answer) {
  const round = topic.rounds[index];
  answers[index] = answer;
  const add = (tag, text, name = "") => {
    const node = document.createElement(tag);
    node.className = name;
    node.textContent = text;
    element("told").append(node);
  };
  const verdict = answer === null ? (round.real ? "Tin thiệt." : "Xạo.") : answer === round.real ? "Trúng." : "Trật.";
  add("p", `${verdict} ${round.line}`, "punch");
  add("p", round.hidden, "seen");
  if (round.trick) add("p", `Chiêu: ${round.trick}`, "trick");
  element("stamp").textContent = round.real ? "Tin" : "Xạo";
  element("stamp").className = "stamp " + (round.real ? "real" : "fake");
  element("stamp").hidden = element("under").hidden = element("after").hidden = false;
  element("verdicts").hidden = true;
  element("post").classList.add("open");
  element("leaves").innerHTML = leaves(topic.rounds.length, index + 1);
  element("next").textContent = index + 1 < topic.rounds.length ? "Tin kế" : "Xem kết quả";
  hold();
  element("next").focus({ preventScroll: true });
  // The whole sheet and the button fit under the header on most phones; on short ones, start at the picture.
  if (element("after").getBoundingClientRect().bottom > innerHeight) element("post").scrollIntoView({ block: "start" });
}

function finish() {
  const { right, line, trick } = outcome(topic.rounds, answers);
  element("score").textContent = `Trúng ${right} trên ${topic.rounds.length} tin`;
  element("line").textContent = line;
  element("trick").textContent = trick;
  element("trick").hidden = !trick;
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

element("topics").insertAdjacentHTML("beforeend", TOPICS.map((item, at) => `<label class="pack"><input type="radio" name="topic" value="${at}"${at ? "" : " checked"}><span class="paper"><span class="art cover-art" aria-hidden="true">${SHEETS[COVERS[at][0]][0].replace("0 0 320 150", COVERS[at][1])}</span><span class="name">${item.name}</span><i class="seal" aria-hidden="true"></i></span></label>`).join(""));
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
