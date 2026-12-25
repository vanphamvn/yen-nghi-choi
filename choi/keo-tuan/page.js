import { DARES } from "./keo.js";
import { weekAt, askedWeek, shown, nextMonday, souvenirText } from "./week.js";
import { table, PLACES } from "./art.js";
import { element, hold } from "/choi/doc-sach/sach.js";
import { openSouvenir } from "/choi/ky-niem.js";
import { setScene } from "/choi/truyen-tranh/truyen-tranh.js";

const CAMERA_MS = 600_000; // away for less than this: they were taking a photo, so it stays, even when a new week has begun

// Everything lives here, in memory only. The time runs by the real clock, also while the page is in the background:
// a group may switch to their own camera, and the dare goes on at the table.
const asked = askedWeek(location.search);
let week = 0;
let dares = [];
let at = 0;
let ends = 0;
let timer = 0;
let awake = null;
let souvenir = null; // the picture to keep, only while a round is over
let hiddenAt = 0; // when the page was last hidden

const seen = { ready: ["begin"], playing: ["stop"], over: ["swap", "other"] };

function state(name, words, focus) {
  element("card").dataset.state = name;
  for (const id of ["begin", "stop", "swap", "other"]) element(id).hidden = !seen[name].includes(id) || id === "other" && dares.length < 2;
  element("words").textContent = words;
  souvenir?.close();
  souvenir = name === "over" ? openSouvenir(element("keep"), souvenirText(dares[at], Date.now())) : null;
  element("keep").hidden = !souvenir;
  if (!focus) return;
  hold();
  element(focus).focus({ preventScroll: true });
}

function count(left) {
  const { seconds } = dares[at];
  element("count").textContent = left;
  element("clock").textContent = `${left} giây`;
  // while playing, the drink is already on its way to the next second
  const level = timer ? Math.max(0, left - 1) / seconds : left / seconds;
  element("card").style.setProperty("--gone", 1 - level);
}

function ready(words, focus) {
  const dare = dares[at];
  element("which").textContent = at ? "Kèo cũ" : "Kèo tuần này";
  element("dare").textContent = dare.words;
  const number = DARES.indexOf(dare), [place, point] = PLACES[number % PLACES.length];
  element("art").innerHTML = table(number);
  setScene(element("card"), place, { at: point });
  count(dare.seconds);
  state("ready", words, focus);
}

function open() {
  week = asked || weekAt(DARES, Date.now());
  dares = shown(DARES, week);
  at = 0;
  element("next").textContent = (asked ? `Đang xem thử tuần ${week}. ` : "") + `Thứ Hai ${nextMonday(DARES, week)} đổi kèo. Trang này không lưu gì hết.`;
  ready("", "");
}

function over(words) {
  clearInterval(timer);
  timer = 0;
  awake?.release().catch(() => {});
  awake = null;
  state("over", words, "swap");
}

function tick() {
  const left = Math.min(dares[at].seconds, Math.ceil((ends - Date.now()) / 1000));
  if (left > 0) return count(left);
  over("Hết giờ.");
  count(0);
}

function begin() {
  ends = Date.now() + dares[at].seconds * 1000;
  timer = setInterval(tick, 200);
  state("playing", "", "stop");
  tick();
  // Many phones go dark after 30 seconds without a touch. Where the browser allows it, the screen stays on until the end.
  const run = timer;
  navigator.wakeLock?.request("screen").then(lock => { if (timer === run) awake = lock; else lock.release(); }).catch(() => {});
}

element("begin").addEventListener("click", begin);
element("stop").addEventListener("click", () => over("Dừng rồi."));
element("swap").addEventListener("click", () => ready("Lượt này đứa kia trước.", "begin"));
element("other").addEventListener("click", () => { at = (at + 1) % dares.length; ready("", "dare"); });

// A tab left open since last week gets the new dare when someone comes back to it.
const back = () => {
  if (document.hidden) { hiddenAt = Date.now(); return; }
  if (timer) tick();
  else if (souvenir && Date.now() - hiddenAt < CAMERA_MS) return;
  else if (!asked && weekAt(DARES, Date.now()) !== week) open();
};
document.addEventListener("visibilitychange", back);
addEventListener("pageshow", event => {
  if (event.persisted && souvenir) return open(); // the photo went when they left the page
  back();
});

open();
