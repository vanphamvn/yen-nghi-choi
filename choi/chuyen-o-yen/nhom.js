// Chuyện ở Yên: choose a group, watch one by chance, watch on by itself, send a story to a friend.
// The cards and the player work without this file (/choi/chua-ai-chi/page.js). Nothing is stored or sent from here.
const $ = id => document.getElementById(id);
const film = $("film"), items = [...document.querySelectorAll(".videos > li")], tiles = [...document.querySelectorAll("[data-chon]")];
const NEW = 15, SITE = "https://yencafeday.com/choi/chuyen-o-yen/"; // always the real address, also from a preview or the season's frame
const cardOf = item => item.querySelector("[data-video]"), inGroup = (item, group) => !group || (group === "moi" ? items.indexOf(item) >= items.length - NEW : item.dataset.nhom === group);

/* groups: the list keeps its order, a group only hides the others */
function choose(group) {
  const tile = tiles.find(one => one.dataset.chon === group) || tiles[0];
  group = tile.dataset.chon;
  for (const one of tiles) one.setAttribute("aria-pressed", one === tile);
  for (const item of items) item.hidden = !inGroup(item, group);
  document.querySelector(".videos").classList.toggle("loc", !!group);
  $("dang").textContent = `${tile.querySelector("b").textContent}: ${items.filter(item => !item.hidden).length} chuyện`;
}
for (const tile of tiles) {
  tile.querySelector("span").textContent = items.filter(item => inGroup(item, tile.dataset.chon)).length + " chuyện";
  tile.addEventListener("click", () => {
    choose(tile.dataset.chon);
    history.replaceState(history.state, "", tile.dataset.chon ? "#nhom-" + tile.dataset.chon : location.pathname + location.search); // the group stays after a reload
    $("dang").focus({ preventScroll: true });
    $("dang").scrollIntoView({ block: "start" });
  });
}
const wanted = () => location.hash.startsWith("#nhom-") ? location.hash.slice(6) : "";
choose(wanted());
addEventListener("hashchange", () => { if (location.hash.startsWith("#nhom-")) choose(wanted()); });
$("len").addEventListener("click", () => { $("nhom").scrollIntoView({ block: "start" }); (tiles.find(tile => tile.getAttribute("aria-pressed") === "true")).focus({ preventScroll: true }); });

/* one by chance, out of what the list shows, and not the same one twice in a row */
let last = null;
$("dai").addEventListener("click", () => {
  const shown = items.filter(item => !item.hidden && item !== last);
  last = shown[Math.floor(Math.random() * shown.length)];
  cardOf(last).click();
});

/* watching on by itself: only when the box is ticked, and with a pause, because some stories end with a question */
let wait = 0;
const stay = () => { clearTimeout(wait); wait = 0; };
film.addEventListener("ended", () => {
  $("next").classList.add("het");
  const shown = items.filter(item => !item.hidden); // it stops after the last one, so a forgotten phone does not load videos for ever
  if ($("lien-tuc").checked && $("next").dataset.id !== cardOf(shown[0]).dataset.video) wait = setTimeout(() => { if ($("player").open && film.ended) $("next").click(); }, 2500);
});
for (const name of ["play", "seeking", "emptied"]) film.addEventListener(name, () => { stay(); $("next").classList.remove("het"); $("chep").textContent = ""; });
$("lien-tuc").addEventListener("change", stay);
$("player").addEventListener("close", stay);

/* sending: the phone's own share sheet; else the link is copied; else it stands there to be copied by hand */
$("gui").addEventListener("click", async () => {
  const url = SITE + location.hash.slice(1) + "/", title = $("ten").textContent + " | Chuyện ở Yên";
  film.pause();
  if (navigator.share) {
    try { return await navigator.share({ title, url }); }
    catch (error) { if (error.name === "AbortError") return; } // the visitor closed the sheet
  }
  try { await navigator.clipboard.writeText(url); $("chep").textContent = "Chép link rồi đó. Dán vô chỗ nhắn tin là xong."; }
  catch { $("chep").textContent = "Chép link này nha: " + url; }
});

for (const id of ["nhom", "dang", "len", "dai", "gui", "lien"]) $(id).hidden = false;
