import { DRINKS } from "./drinks.js";
import { menu, noCaffeine, priceText } from "./rules.js";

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

const groups = menu(DRINKS);
if (!groups.length) $("#empty").hidden = false;
else {
  const sheet = $("#sheet"), jump = $("#jump");
  groups.forEach((g, n) => {
    const section = make("section", "group"), title = make("h2", "", g.name), list = make("ul");
    title.id = "nhom-" + (n + 1);
    section.setAttribute("aria-labelledby", title.id);
    list.setAttribute("role", "list"); // Safari drops list semantics when the bullets are styled away
    list.append(...g.drinks.map(row));
    section.append(title, list);
    sheet.append(section);
    const link = make("a", "", g.name);
    link.href = "#" + title.id;
    jump.append(link);
  });
  sheet.classList.toggle("wide", groups.length > 1);
  sheet.hidden = false;
  jump.hidden = groups.length < 3;
  $("#caffeine").hidden = !groups.some((g) => g.drinks.some(noCaffeine));
}
