// Giữ kèo: start → child → adult → trial → deal (→ paper), and start → due → end. Everything lives in this page's memory.
import { $, button, chosen, held, make, open, picker, say } from "/choi/xin/chung.js";
import { ANSWERS, DEALS, TRIALS, WORDS, answer, empty, lines, toggle } from "./rules.js";
import { drawDeal, keep } from "./hinh-keo.js";
import { board } from "/choi/xin/hinh.js";

const now = chosen(location.search);
let picked = empty(now.request);
let request = now.request; // the one the promises belong to
let changing = false; // one line of a finished deal is being changed: go straight back to the deal
let picture = null; // a promise of { file, url }, or of null
let saving = false;

const words = text => say(text, now.person);
const title = (id, text, how) => { $(id + "-title").textContent = words(text); if (how) $(id + "-how").textContent = words(how); };
const note = (id, text) => { $(id).textContent = words(text); };

// The deal hangs in the picture on two cords, one from each side. Every promise ties its own.
const hang = (id, sides) => { $(id + "-board").innerHTML = board(sides); };
const hangPicked = id => hang(id, { child: picked.child.length ? "on" : "", adult: picked.adult === null ? "" : "on", date: Boolean(picked.trial) && deal().trials.length > 1 });

// ── the three choices
function promises(id, type, texts, isOn, change) {
  $(id + "-list").replaceChildren(...texts.map((text, at) => {
    const input = make("input", { type, name: id, value: String(at), checked: isOn(at) });
    input.addEventListener("click", event => { if (held()) event.preventDefault(); }); // the second half of a double tap on the screen before
    input.addEventListener("change", () => { note(id + "-note", ""); change(at, input); hangPicked(id); });
    return make("label", {}, input, make("span", { className: "promise", textContent: words(text) }));
  }));
}
const deal = () => DEALS[now.request.id];
const STEPS = {
  child() {
    title("child", WORDS.child, WORDS.childHow);
    promises("child", "checkbox", deal().child, at => picked.child.includes(at), (at, input) => { if (!toggle(picked, at)) { input.checked = false; note("child-note", WORDS.tooMany); } });
  },
  adult() {
    title("adult", WORDS.adult, WORDS.adultHow);
    promises("adult", "radio", deal().adult, at => picked.adult === at, at => { picked.adult = at; });
  },
  trial() {
    title("trial", WORDS.trial, WORDS.trialHow);
    const list = deal().trials;
    promises("trial", "radio", list.map(id => TRIALS[id].name), at => picked.trial === list[at], at => { picked.trial = list[at]; });
  }
};
const MISSING = { child: () => !picked.child.length && WORDS.noChild, adult: () => picked.adult === null && WORDS.noAdult, trial: () => !picked.trial && WORDS.noTrial };
// a birthday happens once, so there is nothing to choose
const order = () => ["start", "child", "adult", ...(deal().trials.length > 1 ? ["trial"] : []), "deal"];

function go(id) {
  if (id === "start") changing = false;
  if (id === "deal") return showDeal();
  if (STEPS[id]) {
    STEPS[id]();
    hangPicked(id);
    note(id + "-note", id === "trial" && deal().note || "");
    $(id + "-go").replaceChildren(
      button("Xong", () => { const missing = MISSING[id](); if (missing) return note(id + "-note", missing); go(changing ? "deal" : order()[order().indexOf(id) + 1]); }),
      ...(changing ? [] : [button("Lùi lại", () => go(order()[order().indexOf(id) - 1]), true)]));
  }
  open(id);
}

// ── the deal
// A long blank for the eye; read aloud it is simply a blank.
const withBlanks = text => text.split("___").flatMap((part, at) => at ? [make("span", { className: "blank" }, make("span", { className: "spoken", textContent: "chỗ trống" })), part] : [part]);
const rows = change => lines(now, picked).map(line => make("div", {}, make("dt", { textContent: line.label }), ...line.text.map(text => make("dd", {}, ...withBlanks(text))), ...change(line)));

function edit(line) {
  if (line.id === "trial" && deal().trials.length === 1) return [];
  const node = button("Sửa", () => { changing = line.id !== "deal"; go(line.id === "deal" ? "start" : line.id); }, true);
  node.setAttribute("aria-label", "Sửa dòng " + line.label);
  return [node];
}
function dropPicture() {
  $("picture").hidden = true;
  $("picture").removeAttribute("src");
  picture?.then(made => { if (made) setTimeout(() => URL.revokeObjectURL(made.url), 10_000); }); // a download may still be reading it
  picture = null;
}
function showDeal() {
  changing = false;
  dropPicture();
  note("saved", "");
  picture = drawDeal(lines(now, picked), now.request);
  $("lines").replaceChildren(...rows(edit));
  $("tonight").textContent = words(WORDS.tonight);
  open("deal");
}
async function save() {
  if (saving) return;
  saving = true;
  note("saved", "Chờ chút, hình đang làm.");
  const mine = picture, made = await mine;
  if (mine === picture) {
    if (!made) {
      picture = drawDeal(lines(now, picked), now.request); // ready for the next tap
      note("saved", "Chưa làm được hình. Bấm lại thử nha.");
    } else {
      note("saved", "");
      const how = await keep(made);
      if (mine === picture && (how === "downloaded" || how === "hold")) {
        const image = $("picture");
        image.src = made.url; // a real image, so it can be pressed and held
        image.alt = "Giữ kèo. " + lines(now, picked).map(line => line.label + ": " + line.text.join(" ").replaceAll("___", "chỗ trống")).join(" ");
        image.hidden = false;
        note("saved", how === "hold" ? "Nhấn giữ hình này để lưu." : "Đã tải hình về. Không thấy thì nhấn giữ hình này để lưu.");
        $("saved").scrollIntoView({ block: "nearest" });
      }
    }
  }
  saving = false;
}
$("keep").append(button("Lưu hình", save), button("Chép ra giấy", () => {
  $("paper-how").textContent = words(WORDS.paper);
  $("sheet").replaceChildren(...rows(() => []));
  open("paper");
}, true));
$("paper-go").append(button("Chép xong", () => open("deal")));

// ── "Tới hẹn rồi"
function due() {
  hang("due", { child: "on", adult: "on", date: true });
  $("due-how").textContent = `Kèo với ${now.person.word}: ${now.request.name.toLowerCase()}.`;
  $("answers").replaceChildren(...ANSWERS.map(({ id }) => {
    const said = answer(now, id), node = make("button", { type: "button", className: "option" }, said.name, make("span", { className: "tag", textContent: said.small }));
    node.addEventListener("click", () => {
      hang("end", { child: id === "lo" ? "off" : "on", adult: id === "ben-kia" ? "off" : "on", date: true });
      $("end-title").textContent = said.title;
      $("before").textContent = said.before;
      $("speech").replaceChildren(...withBlanks(said.speech));
      $("after").textContent = said.after;
      open("end");
    });
    return node;
  }));
  open("due");
}
$("due-go").append(button("Đổi kèo khác", () => go("start"), true));
$("again").append(button("Ghi kèo mới", () => { picked = empty(now.request); go("start"); }), button("Lùi lại", due, true));

picker($("pick"), now, () => { if (now.request !== request) { request = now.request; picked = empty(request); } });
$("begin").append(button("Ghi kèo", () => go("child")), button("Tới hẹn rồi", due, true));
