import { lessons, capstone } from "./lessons.js";
import { presentation } from "./presentation.js";
import { createPlate, sceneCaptions } from "./motion.js";
import { createStoryMap } from "./story-map.js";

const element = id => document.getElementById(id);
const create = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
};

const menu = element("lesson");
const body = element("body");
const answers = new Map();
const project = capstone.map(() => 0);
let current = 0;
let projectReviewed = false;

function drawTiles(labels) {
  const tiles = element("tiles");
  tiles.replaceChildren(...labels.map(label => create("span", label)));
  return [...tiles.children];
}

function showProgress() {
  element("progress").textContent = answers.size + " / " + lessons.length + " đã thử";
}

function timeLab() {
  const lab = create("details");
  const label = create("label", "Số giây chờ mỗi nhịp", "reader-field");
  const slider = create("input");
  slider.type = "range";
  slider.min = "1";
  slider.max = "10";
  slider.value = "4";
  const output = create("output");
  const update = () => {
    output.textContent = slider.value + " giây × 4 nhịp = " + Number(slider.value) * 4 + " giây chờ";
  };
  slider.addEventListener("input", update);
  update();
  label.append(slider);
  lab.append(create("summary", "Thử đổi thời gian chờ"), label, output);
  return lab;
}

function renderLesson() {
  const [group, law, page, title, situation, question, options, takeaway] = lessons[current];
  element("chapter").textContent = group + " · " + law + " · tr. " + page;
  element("law").textContent = law;
  element("title").textContent = title;
  const tiles = drawTiles(options.map((_, index) => "Phương án " + "ABC"[index]));
  const optionGroup = create("div", undefined, "reader-options");
  optionGroup.setAttribute("role", "group");
  optionGroup.setAttribute("aria-label", question);
  const feedback = create("div");
  feedback.setAttribute("aria-live", "polite");
  const buttons = options.map(([label], index) => {
    const button = create("button", label);
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      answers.set(current, index);
      select(index);
      showProgress();
    });
    return button;
  });

  function select(index) {
    buttons.forEach((button, option) => {
      const selected = option === index;
      button.setAttribute("aria-pressed", String(selected));
      tiles[option].classList.toggle("selected", selected);
      tiles[option].textContent = selected ? options[option][1] : "Phương án " + "ABC"[option];
    });
    const panel = create("div", undefined, "reader-feedback");
    panel.append(create("p", options[index][2]), create("p", takeaway, "fine"));
    feedback.replaceChildren(panel);
  }

  optionGroup.append(...buttons);
  body.append(create("p", situation), create("p", question), optionGroup, feedback);
  if (law === "Time") body.append(timeLab());
  if (answers.has(current)) select(answers.get(current));
}

function renderCapstone() {
  element("chapter").textContent = "Bài tổng hợp";
  element("law").textContent = "Áp dụng";
  element("title").textContent = "Làm lại trang sự kiện";
  drawTiles(capstone.map(([label]) => label));
  body.append(create("p", "Khách mở link ngay trước khi đi. Chọn cách giúp họ tìm lịch và đường đi, kể cả khi mạng yếu."));
  const result = create("div");
  result.setAttribute("aria-live", "polite");
  capstone.forEach(([label, options], row) => {
    const field = create("label", label, "reader-field");
    const input = create("select");
    input.append(...options.map(([copy], index) => new Option(copy, String(index))));
    input.value = String(project[row]);
    input.addEventListener("change", () => {
      project[row] = Number(input.value);
      projectReviewed = false;
      result.replaceChildren();
    });
    field.append(input);
    body.append(field);
  });

  function review() {
    const list = create("ul");
    capstone.forEach(([, options], row) => list.append(create("li", options[project[row]][1])));
    const panel = create("div", undefined, "reader-feedback");
    panel.append(list, create("p", "Nhờ một người mới tìm giờ, mở bản đồ và thử lại khi ảnh tải chậm."));
    result.replaceChildren(panel);
  }

  const button = create("button", "Xem nhận xét", "back");
  button.type = "button";
  button.addEventListener("click", () => {
    projectReviewed = true;
    review();
  });
  body.append(button, result);
  if (projectReviewed) review();
}

function animateSection(section) {
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    section.animate?.(
      [{ opacity: 0.5, transform: "translateY(5px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 200, easing: "ease-out" }
    );
  }
}

function open(index, moveFocus = true) {
  current = index;
  menu.value = String(index);
  body.replaceChildren();
  element("stage").dataset.tone = index < 4 ? "ink" : index < 10 ? "warm" : "moss";
  element("previous").disabled = index === 0;
  element("next").hidden = index === lessons.length;
  element("next").textContent = index === lessons.length - 1 ? "Bài tổng hợp" : "Bài tiếp";
  if (index === lessons.length) renderCapstone();
  else renderLesson();
  animateSection(body);
  showProgress();
  if (moveFocus) element("title").focus();
}

lessons.forEach(([group, law], index) => menu.add(new Option(group + " · " + law, String(index))));
menu.add(new Option("Bài tổng hợp", String(lessons.length)));
// Focus stays in the menu: arrow keys can change it several times before the reader is done choosing.
menu.addEventListener("change", () => open(Number(menu.value), false));
element("previous").addEventListener("click", () => open(current - 1));
element("next").addEventListener("click", () => open(current + 1));
const slideSection = element("presentation");
const quizSection = element("reader");
const advance = element("advance-slide");
const surface = element("slide-surface");
const caption = element("scene-caption");
const map = createStoryMap(element("map-viewport"), element("map-world"), element("map-route"), lessons);
createPlate(element("cover-canvas")).open(0, true);

let slide = 0;
let demoTimer;

function openSlide(index, focusPosition = false) {
  clearTimeout(demoTimer);
  slide = index;
  const [group, , page] = lessons[index];
  const [title, idea, example, takeaway] = presentation[index];
  element("intro").hidden = true;
  quizSection.hidden = true;
  slideSection.hidden = false;
  const last = index === presentation.length - 1;
  element("slide-position").textContent = `${index + 1}/${presentation.length}`;
  advance.textContent = last ? "Vào bài thực hành" : "Bấm hoặc chạm để tiếp";
  element("previous-slide").disabled = index === 0;
  if (last && document.activeElement === element("skip-slides")) focusPosition = true;
  element("skip-slides").hidden = last;
  element("slide-chapter").textContent = group + " · tr. " + page;
  element("slide-title").textContent = title;
  element("slide-idea").textContent = idea;
  element("slide-example").textContent = example;
  element("slide-takeaway").textContent = takeaway;
  caption.textContent = sceneCaptions[index][0];
  const travelTime = map.open(index);
  demoTimer = setTimeout(() => {
    map.demonstrate();
    caption.textContent = sceneCaptions[index][1];
  }, travelTime + 450);
  if (focusPosition) advance.focus();
  if (slideSection.getBoundingClientRect().top < 0) slideSection.scrollIntoView();
}

function nextScene() {
  if (slide < presentation.length - 1) {
    openSlide(slide + 1);
    return;
  }
  openQuiz();
}

function openQuiz() {
  clearTimeout(demoTimer);
  slideSection.hidden = true;
  quizSection.hidden = false;
  open(current);
}

element("start").addEventListener("click", () => openSlide(0, true));
advance.addEventListener("click", nextScene);
element("previous-slide").addEventListener("click", () => openSlide(slide - 1, slide === 1));
element("skip-slides").addEventListener("click", openQuiz);
surface.addEventListener("click", () => {
  if (!window.getSelection()?.toString()) nextScene();
});
element("review-slides").addEventListener("click", () => openSlide(Math.min(current, presentation.length - 1), true));
slideSection.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.repeat) return;
  if (event.key === "ArrowLeft" && slide > 0) {
    event.preventDefault();
    openSlide(slide - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    nextScene();
  }
});
element("start").hidden = false;
