// Solving the Procrastination Puzzle: homework under a blanket. Every "Để mai" grows one more scary part,
// every pull shows what the part really was. The sheet of paper underneath never changes.
import { element, hold, leaves, show } from "/choi/doc-sach/sach.js";

const NIGHTS = [
  { day: "Tối thứ Hai", words: "Bài tập nằm dưới mền. Hình như nó có mắt." },
  { day: "Tối thứ Ba", words: "Bạn đi ăn kem. Kem ngon, mà cứ thấy ai ngó mình. Nó mọc sừng rồi." },
  { day: "Tối thứ Tư", words: "Bạn coi hoạt hình, cười có nửa miệng. Nó mọc thêm đuôi." },
  { day: "Tối thứ Năm", words: "Bạn dọn phòng. Tự nhiên siêng ghê. Giờ nó có răng luôn. Mai nộp rồi." }
];
const PARTS = [
  { name: "mắt", really: "Mắt là hai cái nút áo." },
  { name: "sừng", really: "Sừng là hai cây bút chì." },
  { name: "đuôi", really: "Đuôi là dây sạc." },
  { name: "răng", really: "Răng là cái lược." }
];
const SHEET = "Hết mền rồi. Dưới này có một tờ giấy. Một tờ thôi.";
const NAMED = "Có tên rồi. Vậy là bắt đầu rồi đó.";

let night = 0;  // how often it was put off
let pulled = 0; // how many parts have been explained
let named = false;

const box = (x, y, w, h, fill, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const at = (x, y, scale, inner, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale})">${inner}</g>`;
const comb = box(-26, -12, 52, 9, "#e58b4a", 4) + [-23, -15, -7, 1, 9, 17].map(x => shape(`M${x} -4h6l-3 17z`, "#e58b4a")).join("");
const cable = line("M-24 8C-34 -12 -8 -16 -4 0S18 14 14 -2 26 -12 30 -2", "#fffdf6", 5) + box(25, -5, 13, 9, "#dfe5e6", 2) + box(38, -3, 6, 5, "#8a949a", 1);
const pencil = shape("M-30 -5H16V5H-30z", "#f0c14b") + shape("M16 -5 30 0 16 5z", "#efe3c8") + dot(27, 0, 2.500, "#171a1c") + box(-34, -5, 8, 10, "#e2a9a0", 2);
const button = dot(0, 0, 11, "#f0c14b") + dot(0, 0, 8, "#dba92f") + [[-3, -3], [3, -3], [-3, 3], [3, 3]].map(([x, y]) => dot(x, y, 1.700, "#644629")).join("");
const THINGS = [at(262, 190, .9, button) + at(286, 180, .9, button), at(48, 200, .85, pencil, -8) + at(52, 184, .85, pencil, 7), at(276, 206, .85, cable), at(118, 207, .7, comb)];
const EVENINGS = ["",
  at(270, 62, 1, shape("M-13 0H13L0 34z", "#d9a35c") + dot(-7, -6, 10, "#e2a9a0") + dot(7, -6, 10, "#efe3c8") + dot(0, -17, 10, "#7d8f3a")),
  at(268, 64, 1, box(-27, -22, 54, 40, "#171a1c", 5) + box(-21, -16, 42, 28, "#8fb3d4", 2) + dot(-6, -4, 6, "#f0c14b") + line("M2 4q6 5 12 0M-10 -22-18 -34M10 -22 18 -34", "#171a1c", 3)),
  at(270, 60, 1, line("M12 -34-6 10", "#b98b55", 6) + shape("M-16 4 6 12 0 36-30 24z", "#f0c14b") + line("M-18 12-22 24M-10 14-13 29M-2 16-5 32", "#b3682d", 2))
];

// The blanket: as tall as the parts still hiding in it.
function lump(shown) {
  if (!shown) return at(84, 178, 1, shape("M-58 14Q-64 -6 -30 -8 0 -20 34 -8 62 -6 56 14z", "#6a2028") + line("M-44 4Q-10 -10 44 4M-20 -8-26 12M14 -11 18 12", "#a3202b", 4));
  const parts = [
    dot(-19, -62, 12, "#f0c14b") + dot(19, -62, 12, "#f0c14b") + dot(-16, -60, 5, "#171a1c") + dot(22, -60, 5, "#171a1c") + (shown > 2 ? line("M-34 -82-10 -74M34 -82 10 -74", "#171a1c", 5) : ""),
    "", "", shape("M-30 -36H30L24 -20 18 -34 12 -18 6 -34 0 -18-6 -34-12 -18-18 -34-24 -20z", "#fffdf6")
  ];
  const behind = (shown > 1 ? shape("M-52 -82-62 -132-24 -100zM52 -82 62 -132 24 -100z", "#3b2114") : "") + (shown > 2 ? line("M66 -14C112 -8 104 -66 84 -56 74 -48 92 -40 98 -50", "#3b2114", 10) : "");
  const cloth = shape("M-80 0Q-88 -62 -52 -92 0 -124 52 -92 88 -62 80 0 66 -9 53 0 40 -9 27 0 13 -9 0 0-13 -9-27 0-40 -9-53 0-66 -9-80 0z", "#6a2028")
    + line("M-79 -36Q0 -52 79 -36M-66 -76Q0 -92 66 -76M-40 -98Q-48 -50 -42 -6M40 -98Q48 -50 42 -6", "#a3202b", 5);
  return at(160, 192, .46 + .19 * shown, `<g class="lump" style="--k:${shown}">${behind + cloth + parts.slice(0, shown).join("")}</g>`);
}
const sheet = signed => at(180, 140, 1, box(-44, -56, 88, 112, "#0003", 2) + box(-48, -60, 88, 112, "#fffdf6", 2) + box(-40, -50, 34, 5, "#6a2028", 2)
  + (signed ? line("M-2 -45q5 -11 9 -1t9 0 9 -1 8 1", "#3f6f9a", 3) : line("M-2 -44H34", "#b9b3a4", 1.500)) + line("M-40 -28H30M-40 -14H30M-40 0H30M-40 14H30M-40 28H8", "#c2d5e3", 2), 5);

function scene(grown, open, signed) {
  const shown = grown + 1 - open;
  return `<svg viewBox="0 0 320 220" aria-hidden="true">${box(-600, -200, 1520, 420, "#39465a")}${box(-600, 168, 1520, 252, "#8d5a34")}${box(-600, 163, 1520, 6, "#fbf8ee")}
    ${box(18, 18, 62, 66, "#fbf8ee", 2)}${box(24, 24, 50, 54, "#161d2c")}${dot(56, 42, 9, "#f0c877")}${line("M49 24V78M24 51H74", "#fbf8ee", 3)}
    ${open ? "" : EVENINGS[grown]}${shown ? "" : sheet(signed)}${lump(shown)}${PARTS.map((part, which) => which <= grown && which >= shown ? THINGS[which] : "").join("")}</svg>`;
}

function pose(words) {
  const left = night + 1 - pulled;
  element("day").textContent = NIGHTS[night].day;
  element("leaves").innerHTML = leaves(4, night);
  element("art").innerHTML = scene(night, pulled, named);
  element("words").textContent = words;
  element("later").hidden = pulled > 0 || night === 3;
  element("pull").textContent = named ? "Bữa nay vậy thôi" : !left ? "Viết tên lên đó" : pulled ? "Kéo tiếp" : "Kéo mền";
  hold();
}

function later() {
  night++;
  pose(NIGHTS[night].words);
  if (element("later").hidden) element("pull").focus({ preventScroll: true });
}

function pull() {
  if (named) return finish();
  if (pulled > night) {
    named = true;
    return pose(NAMED);
  }
  const part = PARTS[night - pulled++];
  pose(part.really + (pulled > night ? " " + SHEET : ""));
}

function finish() {
  const grown = PARTS.slice(1, night + 1).map(part => part.name);
  element("end-title").textContent = night ? `Bạn nuôi nó thêm ${night} bữa.` : "Nó chưa kịp mọc sừng.";
  element("result").textContent = night ? `Nó mọc thêm ${grown.join(", ")}. Còn tờ giấy thì y như bữa thứ Hai.` : "Bạn kéo mền ngay tối thứ Hai. Thử để tới thứ Năm coi nó ra sao.";
  element("before").innerHTML = scene(night, 0, false);
  element("after").innerHTML = scene(night, night + 1, true);
  document.querySelector("#end details").open = false;
  show("end", "end-title");
}

function start() {
  night = pulled = 0;
  named = false;
  pose(NIGHTS[0].words);
  show("room", "day");
}

element("hero").innerHTML = scene(1, 0, false);
element("begin").addEventListener("click", start);
element("again").addEventListener("click", start);
element("later").addEventListener("click", later);
element("pull").addEventListener("click", pull);
