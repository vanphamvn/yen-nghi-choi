// Yên Universilly: opens a lecture by its address, picks one at random, and shows one faculty at a time.
// Without this file every lecture still opens. Nothing is stored and nothing is sent.
const lectures = [...document.querySelectorAll(".bai")];
const chips = [...document.querySelectorAll("#khoa button")];
const about = document.getElementById("gioi-thieu");
const names = JSON.parse(document.getElementById("ten-khoa").textContent);
const calm = matchMedia("(prefers-reduced-motion:reduce)");

function show(code) {
  for (const chip of chips) chip.setAttribute("aria-pressed", String(chip.dataset.khoa === code));
  for (const lecture of lectures) {
    lecture.hidden = Boolean(code) && lecture.dataset.khoa !== code;
    if (lecture.hidden) lecture.open = false;
  }
  for (const term of document.querySelectorAll(".hoc-ky")) term.hidden = !term.querySelector(".bai:not([hidden])");
  about.replaceChildren();
  if (!code) return;
  const [english, words] = names[code], title = document.createElement("i");
  title.lang = "en";
  title.textContent = english + ".";
  about.append(title, " " + words);
}

function open(lecture) {
  if (lecture.hidden) show("");
  // closed first, so that a long lecture above does not move the page after the scroll
  for (const other of lectures) if (other !== lecture) other.open = false;
  lecture.open = true;
  lecture.scrollIntoView({ block: "start", behavior: calm.matches ? "auto" : "smooth" });
  lecture.querySelector("summary").focus({ preventScroll: true });
}

const asked = () => lectures.find(lecture => "#" + lecture.id === location.hash);
const follow = () => { const lecture = asked(); if (lecture) open(lecture); };

function go(lecture) {
  if (asked() !== lecture) history.pushState(null, "", "#" + lecture.id);
  open(lecture);
}

document.getElementById("bat-ky").addEventListener("click", event => {
  event.preventDefault();
  const others = lectures.filter(lecture => !lecture.open);
  go(others[Math.floor(Math.random() * others.length)]);
});
for (const link of document.querySelectorAll(".ke")) link.addEventListener("click", event => {
  event.preventDefault();
  go(document.getElementById(link.hash.slice(1)));
});
for (const lecture of lectures) lecture.addEventListener("toggle", () => {
  // opened or closed by hand: the address follows, so it can be sent to a friend
  if (lecture.open && asked() !== lecture) history.replaceState(null, "", "#" + lecture.id);
  else if (!lecture.open && asked() === lecture) history.replaceState(null, "", location.pathname);
  if (lecture.open && lecture.getBoundingClientRect().top < 0) lecture.scrollIntoView({ block: "start" });
});
for (const chip of chips) chip.addEventListener("click", () => show(chip.dataset.khoa));
// The trailer: the season's music waits while it plays, and turning a tablet carries on in the other shape.
const films = [...document.querySelectorAll(".phim video")];
const quiet = is => {
  let music = window.YenMusic && window.YenMusic.player;
  try { music = music || window.parent.YenMusic.player; } catch { /* no music on this page */ }
  if (music) music.quiet(is);
};
for (const film of films) {
  film.addEventListener("play", () => quiet(true));
  for (const stop of ["pause", "ended"]) film.addEventListener(stop, () => quiet(films.some(other => !other.paused && !other.ended)));
}
addEventListener("resize", () => {
  const from = films.find(film => !film.paused && !film.offsetParent), to = films.find(film => film.offsetParent);
  if (!from || !to) return;
  to.currentTime = from.currentTime;
  to.play().catch(() => {});
  from.pause();
});
document.getElementById("khoa").hidden = false;
addEventListener("popstate", follow);
addEventListener("hashchange", follow);
follow();
