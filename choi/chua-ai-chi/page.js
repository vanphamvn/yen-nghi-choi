// Chưa ai chỉ hả?: a card opens its video in the player. Nothing is downloaded before a tap, nothing is stored or sent.
// Without this file a card is a plain link to the video, so it still plays.
const $ = id => document.getElementById(id);
const player = $("player"), film = $("film"), cards = [...document.querySelectorAll("[data-video]")];
const cardOf = id => cards.find(card => card.dataset.video === id);
let opener = null;
const asked = () => cardOf(location.hash.slice(1));

// the season's music box stops while a video is open (this page may itself lie in the music's frame, see /season/music.js)
const hush = is => {
  let music = window.YenMusic && window.YenMusic.player;
  try { music = music || window.parent.YenMusic.player; } catch { /* no music on this page */ }
  if (music) music.quiet(is);
};

function show(card, play) {
  const name = card.querySelector("b").textContent;
  // the next one of those the list shows: /choi/chuyen-o-yen/ can show one group only
  const shown = cards.filter(one => !one.parentNode.hidden), list = shown.includes(card) ? shown : cards, after = list[(list.indexOf(card) + 1) % list.length];
  $("ten").textContent = name;
  $("oops").textContent = "";
  $("next").textContent = "Coi tiếp: " + after.querySelector("b").textContent;
  $("next").dataset.id = after.dataset.video;
  $("words").innerHTML = card.parentNode.querySelector(".chu").innerHTML;
  player.querySelector("details").open = false;
  film.setAttribute("aria-label", "Video: " + name);
  film.poster = card.querySelector("img").src;
  film.src = card.href;
  if (!player.open) player.showModal();
  player.scrollTop = 0;
  hush(true);
  if (play) film.play().catch(() => { /* the browser wants a tap on its own play button */ });
}
function hide() {
  film.pause();
  film.removeAttribute("src"); // also stops the download
  film.load();
  if (player.open) player.close();
  hush(false);
  if (opener) opener.focus({ preventScroll: true }); // Safari does not give the focus back to a link by itself
  opener = null;
}

for (const card of cards) card.addEventListener("click", event => {
  if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.pushState({ film: true }, "", "#" + card.dataset.video); // so the phone's back button closes the player
  opener = card;
  show(card, true);
});
$("next").addEventListener("click", event => {
  history.replaceState(history.state, "", "#" + event.currentTarget.dataset.id);
  show(cardOf(event.currentTarget.dataset.id), true);
});
$("close").addEventListener("click", () => player.close());
// every way of closing ends here: the button, Escape, and the back button through hide()
player.addEventListener("close", () => {
  if (player.open || !asked()) return; // the event comes late: another video may be open by now
  if (history.state && history.state.film) history.back();
  else { history.replaceState(null, "", location.pathname); hide(); }
});
addEventListener("popstate", () => { const card = asked(); if (card) show(card, false); else hide(); });
film.addEventListener("error", () => {
  if (!film.getAttribute("src")) return;
  $("oops").textContent = "Video không mở được. Coi lại mạng, hoặc đọc bằng chữ ở dưới nha.";
  player.querySelector("details").open = true;
});
if (asked()) show(asked(), false);
