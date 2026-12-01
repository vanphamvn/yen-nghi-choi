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

function open(index) {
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
  element("title").focus();
}

lessons.forEach(([group, law], index) => menu.add(new Option(group + " · " + law, String(index))));
menu.add(new Option("Bài tổng hợp", String(lessons.length)));
menu.addEventListener("change", () => open(Number(menu.value)));
element("previous").addEventListener("click", () => open(current - 1));
element("next").addEventListener("click", () => open(current + 1));
const slideSection = element("presentation");
const quizSection = element("reader");
const position = element("slide-position");
const playback = element("playback");
const quizButton = element("enter-quiz");
const caption = element("scene-caption");
const map = createStoryMap(element("map-viewport"), element("map-world"), element("map-route"), lessons);
createPlate(element("cover-canvas")).open(0, true);
lessons.forEach(([, law], index) => position.add(new Option(`${index + 1}/${lessons.length} · ${law}`, String(index))));

let slide = 0;
let playing = false;
let reviewing = false;
let completed = false;
let timer;
let tickStart;
let remaining = 0;
let waitingForDemo = false;

function updatePlayback() {
  playback.hidden = completed;
  playback.textContent = playing ? "Tạm dừng" : "Tiếp tục";
  quizButton.hidden = !reviewing && slide !== presentation.length - 1;
  element("playback-status").textContent = completed ? "Đã xem đến phần cuối" : playing ? "Đang tự chạy" : "Đã tạm dừng";
}

function suspendTimer() {
  if (timer === undefined) return;
  clearTimeout(timer);
  timer = undefined;
  remaining = Math.max(0, remaining - (performance.now() - tickStart));
}

function schedule() {
  if (!playing || document.hidden || slideSection.hidden) return;
  tickStart = performance.now();
  timer = setTimeout(() => {
    timer = undefined;
    if (waitingForDemo) {
      showDemonstration();
      schedule();
    } else if (slide < presentation.length - 1) {
      openSlide(slide + 1);
    } else {
      const moveFocus = document.activeElement === playback;
      completed = true;
      playing = false;
      updatePlayback();
      if (moveFocus) quizButton.focus();
    }
  }, remaining);
}

function showDemonstration() {
  waitingForDemo = false;
  map.demonstrate();
  caption.textContent = sceneCaptions[slide][1];
  const words = presentation[slide].join(" ").trim().split(/\s+/).length;
  remaining = Math.max(9500, words * 205);
}

function openSlide(index, focusPosition = false) {
  suspendTimer();
  completed = false;
  slide = index;
  const [group, , page] = lessons[index];
  const [title, idea, example, takeaway] = presentation[index];
  element("intro").hidden = true;
  quizSection.hidden = true;
  slideSection.hidden = false;
  position.value = String(index);
  element("slide-chapter").textContent = group + " · tr. " + page;
  element("slide-title").textContent = title;
  element("slide-idea").textContent = idea;
  element("slide-example").textContent = example;
  element("slide-takeaway").textContent = takeaway;
  caption.textContent = sceneCaptions[index][0];
  const travelTime = map.open(index);
  waitingForDemo = true;
  remaining = travelTime + 1200;
  if (!playing) showDemonstration();
  updatePlayback();
  schedule();
  if (focusPosition) position.focus();
}

element("start").addEventListener("click", () => {
  playing = true;
  openSlide(0, true);
});
position.addEventListener("change", () => openSlide(Number(position.value)));
playback.addEventListener("click", () => {
  playing = !playing;
  if (playing) schedule();
  else suspendTimer();
  updatePlayback();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) suspendTimer();
  else schedule();
});

quizButton.addEventListener("click", () => {
  suspendTimer();
  playing = false;
  slideSection.hidden = true;
  quizSection.hidden = false;
  open(current);
});

element("review-slides").addEventListener("click", () => {
  reviewing = true;
  openSlide(Math.min(current, presentation.length - 1), true);
});
slideSection.addEventListener("keydown", event => {
  if (event.target === position || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const step = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
  const nextSlide = slide + step;
  if (!step || nextSlide < 0 || nextSlide >= presentation.length) return;
  event.preventDefault();
  openSlide(nextSlide);
});
element("start").hidden = false;
