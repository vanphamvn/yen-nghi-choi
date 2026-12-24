import { THINGS, NONE, NAMES, FEAR, PANIC, RESULTS, ENDINGS, IDEA, STUDY, CHEAT } from "./words.js";
import { CAST, room as fill, numbers, shuffle, result, ending } from "./rules.js";
import { cafe, spotlight, counting, close } from "./art.js";
import { element, show } from "/choi/doc-sach/sach.js";

// Everything lives here, in memory only.
const TURNS = { two: 4, alone: 3 };
const SECONDS = { quick: 5, slow: 10 };
let alone = false;
let turns = []; // finished turns: { feared, thing, said }
let picks = []; // playing alone: the things of this game, already shuffled
let now = {};
let timer = 0;

const total = () => alone ? TURNS.alone : TURNS.two;
const count = () => `Lượt ${turns.length + 1}/${total()}`;
const pictures = (into, choose) => element(into).replaceChildren(...Object.entries(THINGS).map(([id, name]) => {
  const button = Object.assign(document.createElement("button"), { type: "button", className: "thing", innerHTML: close(id) });
  button.dataset.thing = id;
  button.append(name);
  button.addEventListener("click", () => choose(id));
  return button;
}));

function turn() {
  now = { star: CAST[turns.length] };
  if (alone) {
    Object.assign(now, { thing: picks[turns.length], feared: true });
    return pass();
  }
  element("dress-count").textContent = count();
  element("dress-title").textContent = `Bạn là ${NAMES[now.star]}. Bữa nay bạn bị gì?`;
  show("dress", "dress-title");
}

function wear(thing) {
  now.thing = thing;
  element("stage").innerHTML = spotlight(now.star, thing);
  element("guess-ask").textContent = `${THINGS[thing]}! Người kia có thấy không?`;
  show("guess", "panic");
}

function pass() {
  element("pass-count").textContent = count();
  element("pass-title").textContent = alone ? "Đèn sắp sáng" : "Đưa máy cho người kia";
  tellTime();
  show("pass", "pass-title");
}
const seconds = () => element("slow").checked ? SECONDS.slow : SECONDS.quick;
function tellTime() { element("job").textContent = `Đèn sáng ${seconds()} giây. Đếm coi quán có mấy con mèo.`; }

function light() {
  now.room = fill(turns.length, now.thing);
  element("room").innerHTML = cafe(now.room);
  element("look").style.setProperty("--time", seconds() + "s");
  show("look", "look-title");
  clearTimeout(timer);
  timer = setTimeout(dark, seconds() * 1000);
}

function dark() {
  element("room").replaceChildren(); // nothing left to peek at
  element("numbers").replaceChildren(...numbers(now.room.cats.length).map(number => {
    const button = Object.assign(document.createElement("button"), { type: "button", className: "option", textContent: number });
    button.addEventListener("click", () => { now.cats = number; show("odd", "odd-title"); });
    return button;
  }));
  show("cats", "cats-title");
}

function reveal(said) {
  now.said = said;
  const kind = result(now);
  const cats = now.room.cats.length;
  const [title, words] = RESULTS[kind];
  turns.push({ feared: now.feared, thing: now.thing, said });
  element("reveal-title").textContent = title;
  element("truth").innerHTML = cafe(now.room, true);
  element("truth").setAttribute("aria-label", `${NAMES[now.star]}: ${THINGS[now.thing].toLowerCase()}. Có ${cats} con mèo.`);
  element("who-hid").textContent = `${alone ? NAMES[now.star] : "Người giấu"}: “${alone ? PANIC : FEAR[now.feared ? 0 : 1]}”`;
  element("who-counted").textContent = `${alone ? "Bạn" : "Người đếm"}: “${said ? THINGS[said] : NONE}.”`;
  element("cat-count").textContent = now.cats === cats ? `Mèo: ${cats} con, đếm đúng.` : `Mèo: có ${cats} con, đếm ra ${now.cats}.`;
  element("reveal-line").textContent = `${NAMES[now.star]} bị vầy nè: ${THINGS[now.thing].toLowerCase()}. ${words}`;
  element("next").textContent = turns.length === total() ? "Coi kết quả" : alone ? "Lượt nữa" : "Đổi vai";
  show("reveal", "reveal-title");
}

function finish() {
  const { feared, seen, kind } = ending(turns);
  element("score").textContent = alone ? `Bạn thấy ${seen} trên ${total()} lần` : `Sợ ${feared} lần, bị thấy ${seen} lần`;
  element("felt").innerHTML = spotlight(now.star, now.thing, true);
  element("line").textContent = ENDINGS[alone && kind === "same" ? "sharp" : kind];
  document.querySelector("#end details").open = false;
  show("end", "score");
}

function start(single) {
  alone = single;
  turns = [];
  picks = shuffle(Object.keys(THINGS));
  turn();
}

element("cover").innerHTML = spotlight("duck", null);
element("was").innerHTML = counting();
element("panic").textContent = `“${PANIC}”`;
element("yes").textContent = FEAR[0];
element("no").textContent = FEAR[1];
element("none").textContent = NONE;
element("idea").textContent = IDEA;
element("study").textContent = STUDY;
element("cheat").textContent = CHEAT;
pictures("things", wear);
pictures("seen", reveal);
for (const [id, feared] of [["yes", true], ["no", false]]) element(id).addEventListener("click", () => { now.feared = feared; pass(); });
element("begin").addEventListener("click", () => start(false));
element("solo").addEventListener("click", () => start(true));
element("other").addEventListener("click", () => show("dress", "dress-title"));
element("slow").addEventListener("change", tellTime);
element("light").addEventListener("click", light);
element("none").addEventListener("click", () => reveal(null));
element("next").addEventListener("click", () => turns.length === total() ? finish() : turn());
element("again").addEventListener("click", () => show("start", "start-title"));
element("solo").disabled = false;
