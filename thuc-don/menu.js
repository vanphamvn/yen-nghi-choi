import * as facts from "./drinks.js";
import { QUESTIONS, menu, missing, noCaffeine, priceText } from "./rules.js";

const $ = (s) => document.querySelector(s);
const make = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; if (text) el.textContent = text; return el; };

function row(d) {
  const li = make("li", "drink"), line = make("p", "line");
  line.append(make("span", "name", d.name.trim()), make("i", "dots"), " ", make("b", "price", priceText(d.price)));
  li.append(line);
  const words = make("div", "words");
  if (d.about) words.append(make("p", "about", d.about));
  if (noCaffeine(d)) words.append(make("p", "mark", "Không caffeine"));
  if (words.childElementCount) li.append(words);
  if (d.photo) {
    const img = make("img", "photo");
    Object.assign(img, { alt: "", width: 96, height: 96, loading: "lazy", decoding: "async" });
    img.addEventListener("error", () => img.remove());
    img.src = "/thuc-don/anh/" + encodeURIComponent(d.photo);
    li.append(img);
  }
  return li;
}

function answer({ ask, needs }) {
  const box = make("div", "ask");
  box.append(make("h3", "", ask), ...needs.map((key) => make("p", "", facts.ANSWERS[key].trim())));
  return box;
}

if (missing(facts).length) $("#empty").hidden = false;
else {
  const groups = menu(facts.DRINKS, facts.EXTRAS), sheet = $("#sheet"), jump = $("#jump"), asks = $("#asks");
  const goTo = (title) => { const link = make("a", "", title.textContent); link.href = "#" + title.id; jump.append(link); };
  groups.forEach((g, n) => {
    const section = make("section", "group"), title = make("h2", "", g.name), list = make("ul");
    title.id = "nhom-" + (n + 1);
    section.setAttribute("aria-labelledby", title.id);
    list.setAttribute("role", "list"); // Safari drops list semantics when the bullets are styled away
    list.append(...g.drinks.map(row));
    section.append(title, list);
    sheet.append(section);
    goTo(title);
  });
  asks.append(...QUESTIONS.map(answer));
  goTo($("#hoi-nho"));
  sheet.classList.toggle("wide", groups.length > 1);
  sheet.hidden = asks.hidden = false;
  jump.hidden = groups.length < 2;
  $("#caffeine").hidden = !groups.some((g) => g.drinks.some(noCaffeine));
}
