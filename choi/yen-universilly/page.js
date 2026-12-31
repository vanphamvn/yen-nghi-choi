// Yên Universilly: opens a lecture by its address, picks one at random, and shows one faculty at a time.
// One video at a time; it stops when its lecture closes.
// Without this file every lecture still opens and every video still plays. Nothing is stored and nothing is sent.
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
  const byHand = asked() !== lecture;
  if (lecture.open && byHand) history.replaceState(null, "", "#" + lecture.id);
  else if (!lecture.open && asked() === lecture) history.replaceState(null, "", location.pathname);
  // an open flyer takes a whole row, so it moves away from the finger, often below the screen: the page goes to it
  if (lecture.open && (byHand || lecture.getBoundingClientRect().top < 0)) lecture.scrollIntoView({ block: "start" });
});
const films = [...document.querySelectorAll("video")], trailer = [...document.querySelectorAll(".phim video")];
for (const film of films) {
  film.addEventListener("play", () => { for (const other of films) if (other !== film) other.pause(); });
  film.closest(".bai")?.addEventListener("toggle", event => {
    if (event.target.open) film.poster = film.dataset.bia; // the cover loads only for a lecture that somebody opens
    else film.pause();
  });
}
// The film beside the letter stands on the open page: its cover loads when somebody comes near it.
const letter = document.querySelector(".thu video");
const near = new IntersectionObserver(seen => {
  if (!seen.some(one => one.isIntersecting)) return;
  letter.poster = letter.dataset.bia;
  near.disconnect();
}, { rootMargin: "300px" });
near.observe(letter);
for (const chip of chips) chip.addEventListener("click", () => show(chip.dataset.khoa));
// Turning a tablet carries the trailer on in its other shape.
addEventListener("resize", () => {
  const from = trailer.find(film => !film.paused && !film.offsetParent), to = trailer.find(film => film.offsetParent);
  if (!from || !to) return;
  to.currentTime = from.currentTime;
  to.play().catch(() => {});
  from.pause();
});
document.getElementById("khoa").hidden = false;
addEventListener("popstate", follow);
addEventListener("hashchange", follow);
follow();
