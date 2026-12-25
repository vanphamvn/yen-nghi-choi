// Để con đọc cho nghe: a shelf, and a book that fills the screen. The child reads and turns the pages, the parent listens.
// No stage() here: a book has pages, not steps. Everything is in memory only.
import { STORIES, turn, credits } from "./rules.js";
import { YARD, NEAR } from "/nha-co-con/ban/ve.js";
import { $, make, voice, shareButton } from "/nha-co-con/chung.js";

const HINTS = {
  vi: "Con khựng ở một chữ? Đếm thầm tới mười rồi hẵng nhắc.",
  en: "Bấm vô câu nào, máy đọc câu đó. Rồi con đọc theo.",
  end: "Con trả lời sao cũng được. Ba mẹ nghe thôi, khỏi sửa."
};
const SPEAKER = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16.500 8.500q3 3.500 0 7M19 5.500q6 6.500 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const { listen, silence } = voice("/nha-co-con/doc-cho-nghe/tieng/");
const book = $("book");
let story, inside, at = 0, tongue = "vi", tries = 0;

// an English sentence is a button: tap it and hear it. The kit writes its message on what it is given, so that is a line of its own here.
const heard = { set textContent(words) { $("heard").textContent = words === "Nghe" ? "" : words; } };
const english = ([words, sound]) => {
  const node = make("button", { type: "button", className: "say-it", innerHTML: SPEAKER }, make("span", { textContent: words }));
  node.addEventListener("click", () => listen(sound, heard));
  return node;
};

function draw() {
  silence();
  const end = at === inside.pages.length, page = end ? inside.ask : inside.pages[at], en = tongue === "en";
  const vi = end ? [page.vi] : page.vi, lines = end ? [page.en] : page.en;
  book.classList.toggle("end", end);
  $("book-title").textContent = en ? story.en : story.vi;
  $("book-title").lang = tongue;
  if (!end) $("plate").innerHTML = page.art;
  $("who").textContent = end ? "Hết truyện. Tới lượt ba mẹ hỏi một câu:" : "";
  $("words").lang = tongue;
  $("words").replaceChildren(...en ? lines.map(english) : vi.map(words => make("p", { textContent: words })));
  $("means").textContent = en ? vi.join(" ") : "";
  $("heard").textContent = "";
  $("book-hint").textContent = HINTS[end ? "end" : tongue];
  $("at").textContent = end ? "Hết" : `${at + 1} / ${inside.pages.length}`;
  $("prev").disabled = at === 0;
  $("next").textContent = end ? "Đọc lại" : "Trang sau";
  for (const node of document.querySelectorAll("[data-tongue]")) node.setAttribute("aria-pressed", node.dataset.tongue === tongue);
  book.scrollTop = 0;
}
const go = by => {
  const had = document.activeElement;
  at = by > 0 && at === inside.pages.length ? 0 : turn(at, by, inside.pages.length);
  draw();
  // the tapped sentence is gone, or "Trang trước" is closed on the first page: go on at "Trang sau"
  if (!had.isConnected || had.disabled) $("next").focus();
};

async function open(it, card) {
  $("trouble").textContent = "";
  card.setAttribute("aria-busy", "true");
  try {
    // a browser may remember a failed load, so a second try asks under a new name
    inside = (await import(`./truyen/${it.id}.js${tries ? "?" + tries : ""}`)).default;
  } catch {
    tries++;
    $("trouble").textContent = "Truyện chưa tải được. Bấm lại nha.";
    return;
  } finally { card.removeAttribute("aria-busy"); }
  story = it; at = 0; tongue = "vi";
  card.focus(); // Safari does not focus a tapped button; closing the book leads back to it
  draw();
  book.showModal();
  $("next").focus();
}

$("stories").append(...STORIES.map(it => {
  const card = make("button", { type: "button", className: "story" },
    make("img", { src: `/nha-co-con/doc-cho-nghe/truyen/${it.id}.svg`, alt: "", width: 400, height: 300 }),
    make("span", { className: "name" }, make("b", { textContent: it.vi }), make("span", { textContent: it.en, lang: "en" }), make("small", { textContent: `${it.pages} trang` })));
  card.addEventListener("click", () => open(it, card));
  return make("li", {}, card);
}));
const link = ([words, href]) => make("a", { href, textContent: words, rel: "noopener" });
$("credits").append(...credits(STORIES).map(({ words, from }) => make("li", {}, words, ...from.flatMap(one => [" ", link(one)]))));
$("scene").innerHTML = NEAR + YARD; // close by on a phone, the whole table on a computer
$("shelf").hidden = false;

$("prev").addEventListener("click", () => go(-1));
$("next").addEventListener("click", () => go(1));
$("close").addEventListener("click", () => book.close());
book.addEventListener("close", silence);
for (const node of document.querySelectorAll("[data-tongue]")) node.addEventListener("click", () => { tongue = node.dataset.tongue; draw(); });
book.addEventListener("keydown", event => {
  const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  if (!by || event.altKey || event.ctrlKey || event.metaKey) return;
  event.preventDefault();
  if (by > 0 && at === inside.pages.length) return; // the keyboard stops at the end, only the button starts again
  go(by);
});

shareButton({ title: "Để con đọc cho nghe", text: "Tối nay để con đọc, nhà mình ngồi nghe nha. Truyện ngắn thôi nè:", url: "https://yencafeday.com/nha-co-con/doc-cho-nghe/" });
