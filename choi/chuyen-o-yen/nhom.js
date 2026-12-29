// Chuyện ở Yên: a row for every group, one group, one by chance, watch on by itself, send a story to a friend.
// The cards and the player work without this file (/choi/chua-ai-chi/page.js). Nothing is stored or sent from here.
const $ = id => document.getElementById(id);
const film = $("film"), items = [...document.querySelectorAll(".videos > li")], tiles = [...document.querySelectorAll("[data-chon]")];
const NEW = 15, SITE = "https://yencafeday.com/choi/chuyen-o-yen/", LINK = document.body.dataset.link; // LINK: the English page, whose stories have no address of their own. Always the real address, also from a preview or the season's frame
const cardOf = item => item.querySelector("[data-video]"), inGroup = (item, group) => !group || (group === "moi" ? items.indexOf(item) >= items.length - NEW : item.dataset.nhom === group);

/* The first view is one row of small cards for each group; a group's name opens all of it (owner, 29 December 2026: the plain list was
   21 phone screens long). The rows are copies: the list itself stays in the page, in its order, and opens the player. */
const list = document.querySelector(".videos"), rows = $("ke");
let group = "", place = 0, from = null; // the group on screen, where the rows were left, the small card that opened the player
const only = name => { for (const item of items) item.hidden = !inGroup(item, name); };
const count = name => items.filter(item => inGroup(item, name)).length + " chuyện";

function choose(name) {
  const tile = tiles.find(one => one.dataset.chon === name) || tiles[0], before = group;
  group = tile.dataset.chon;
  for (const one of tiles) one.setAttribute("aria-pressed", one === tile);
  only(group);
  list.classList.toggle("loc", !!group);
  list.hidden = $("dang").hidden = $("len").hidden = !group;
  rows.hidden = !!group;
  $("dang").textContent = `${tile.querySelector("b").textContent}: ${count(group)}`;
  const line = $("nhom"); // the chosen one is in sight in the line that slides
  line.scrollLeft = group ? tile.offsetLeft - line.offsetLeft - (line.clientWidth - tile.offsetWidth) / 2 : 0;
  if (before && !group) scrollTo(0, place);
}
// a group is a step of its own, so the phone's back button leads from it to the rows
function open(name) {
  if (name === group) return;
  if (!group) place = scrollY;
  const address = name ? "#nhom-" + name : location.pathname + location.search;
  if (group) history.replaceState(history.state, "", address); else history.pushState(null, "", address);
  choose(name);
  if (!name) return;
  $("dang").focus({ preventScroll: true });
  $("nhom").scrollIntoView({ block: "start" });
}
for (const tile of tiles) {
  const name = tile.dataset.chon, title = tile.querySelector("b").textContent;
  tile.querySelector("span").textContent = count(name);
  tile.addEventListener("click", () => open(name));
  if (!name) continue;
  const row = document.createElement("section"), head = document.createElement("h2"), all = document.createElement("button"), line = document.createElement("ul");
  all.type = "button"; all.dataset.het = name;
  all.innerHTML = "<b></b><span></span>"; all.firstChild.textContent = title; all.lastChild.textContent = "Coi hết " + count(name);
  all.addEventListener("click", () => open(name));
  head.append(all); row.append(head, line); row.setAttribute("aria-label", title);
  for (const item of items.filter(one => inGroup(one, name))) {
    const small = cardOf(item).cloneNode(true), cell = document.createElement("li");
    small.dataset.goi = small.dataset.video; small.removeAttribute("data-video"); small.className = "nho";
    small.addEventListener("click", event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      only(name); // "Coi tiếp" stays in this row
      cardOf(item).click();
      from = small;
    });
    cell.append(small); line.append(cell);
  }
  rows.append(row);
}
const wanted = () => location.hash.startsWith("#nhom-") ? location.hash.slice(6) : "";
const isStory = () => items.some(item => "#" + cardOf(item).dataset.video === location.hash);
for (const id of ["nhom", "dai", "gui", "lien"]) $(id).hidden = false; // before choose(), which measures the line
choose(wanted());
for (const change of ["hashchange", "popstate"]) addEventListener(change, () => { if (!isStory() && wanted() !== group) choose(wanted()); });
$("len").addEventListener("click", () => open(""));
$("player").addEventListener("close", () => { only(group); if (from) from.focus({ preventScroll: true }); from = null; });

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
  const id = location.hash.slice(1), url = LINK ? LINK + id : SITE + id + "/", title = $("ten").textContent + " | Chuyện ở Yên";
  film.pause();
  if (navigator.share) {
    try { return await navigator.share({ title, url }); }
    catch (error) { if (error.name === "AbortError") return; } // the visitor closed the sheet
  }
  try { await navigator.clipboard.writeText(url); $("chep").textContent = "Chép link rồi đó. Dán vô chỗ nhắn tin là xong."; }
  catch { $("chep").textContent = "Chép link này nha: " + url; }
});


