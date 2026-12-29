// Draws the joke certificate. The same picture is shown, printed and saved.
// The name stays in this page: it is not stored, not sent, not in the address and not in the file name.
const canvas = document.getElementById("bang"), c = canvas.getContext("2d"), field = document.getElementById("ten"), said = document.getElementById("bao");
const W = canvas.width, H = canvas.height, MID = W / 2;
const PINE = "#14352b", BRASS = "#a98a45", INK = "#33241a", SOFT = "#6a5542", CHALK = "#eef1e6";
const serif = (size, style = "") => `${style} ${size}px "Old Standard TT","Noto Serif",Georgia,serif`;
const sans = (size, weight = 400) => `${weight} ${size}px "Be Vietnam Pro",system-ui,sans-serif`;
const NAME = "Một ai đó";

// the crest without its words becomes a picture; the words are written by the canvas, which knows the page's fonts
const crest = (async () => {
  const svg = document.getElementById("huy").content.querySelector("svg").cloneNode(true);
  svg.querySelectorAll("text").forEach(t => t.remove());
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  svg.setAttribute("width", 800); svg.setAttribute("height", 904);
  const style = document.createElementNS("http://www.w3.org/2000/svg", "style");
  style.textContent = `svg{fill:none;stroke:${PINE};stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.khien{fill:#fbf7ec;stroke-width:3}.to{stroke-width:2.6}.hoi{stroke-width:3.4}.la{fill:#f3ecdb}.hat,.dac{fill:${PINE};stroke:none}.bang{fill:${PINE};stroke:#f8f2e3}.an{stroke:none}`;
  svg.prepend(style);
  const picture = new Image();
  picture.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(svg));
  await picture.decode();
  return picture;
})();

function line(words, y, font, colour, spacing = 0) {
  c.font = font; c.fillStyle = colour; c.textAlign = "center";
  if ("letterSpacing" in c) c.letterSpacing = spacing + "px";
  c.fillText(words, MID + spacing / 2, y);
  if ("letterSpacing" in c) c.letterSpacing = "0px";
}

// letters along a circle: top true = over the crest, false = on the ribbon, which hangs like a smile
function arc(words, x, y, radius, font, colour, gap, top) {
  c.font = font; c.fillStyle = colour; c.textAlign = "center";
  const letters = [...words], wide = letters.map(l => c.measureText(l).width + gap), all = wide.reduce((a, b) => a + b, 0);
  let at = -all / 2;
  letters.forEach((letter, k) => {
    const turn = (at + wide[k] / 2) / radius * (top ? 1 : -1);
    c.save(); c.translate(x, y); c.rotate(turn); c.fillText(letter, 0, top ? -radius : radius); c.restore();
    at += wide[k];
  });
}

// a name that is too long gets smaller, never cut
function fit(words, y, size, most, colour) {
  c.font = serif(size);
  line(words, y, serif(Math.min(size, Math.floor(size * most / c.measureText(words).width))), colour);
}

function ring(x, y, r) { // where a real one has its seal, this one has a coffee stain
  c.save(); c.strokeStyle = "#7a4a22"; c.lineCap = "round";
  for (const [radius, width, from, to, alpha] of [[r, 15, .3, 4.6, .5], [r, 13, 4.9, 6.2, .42], [r + 12, 3, 1, 3.6, .5], [r - 11, 3, 3.8, 5.9, .4]]) { c.globalAlpha = alpha; c.lineWidth = width; c.beginPath(); c.arc(x, y, radius, from, to); c.stroke(); }
  c.fillStyle = "#7a4a22"; c.globalAlpha = .5;
  for (const [dx, dy, size] of [[r + 44, -30, 8], [r + 62, 6, 5], [-r - 30, 66, 6]]) { c.beginPath(); c.arc(x + dx, y + dy, size, 0, 7); c.fill(); }
  c.restore();
}

function sign(x, y) {
  c.save(); c.translate(x, y); c.scale(2.6, 2.6); c.strokeStyle = "#1d2f6b"; c.lineWidth = 2.6; c.lineCap = "round"; c.lineJoin = "round";
  c.stroke(new Path2D("M0 46c16 -46 30 -62 34 -44s-22 52 -10 48 22 -44 32 -42-10 40 2 38 14 -30 24 -28 0 26 12 22 20 -22 34 -26"));
  c.restore();
}

function draw(picture) {
  const name = field.value.trim().replace(/\s+/g, " ") || NAME;
  const paper = c.createLinearGradient(0, 0, W, H);
  paper.addColorStop(0, "#fbf6e9"); paper.addColorStop(1, "#efe5cc");
  c.fillStyle = paper; c.fillRect(0, 0, W, H);
  c.strokeStyle = BRASS;
  for (const [edge, width] of [[56, 9], [78, 3]]) { c.lineWidth = width; c.strokeRect(edge, edge, W - 2 * edge, H - 2 * edge); }

  const s = 1.62, x = MID - 200 * s, y = 128; // the crest is 400 x 452 units
  c.drawImage(picture, x, y, 400 * s, 452 * s);
  arc("YÊN UNIVERSILLY", MID, y + 195.6 * s, 170 * s, serif(33 * s), PINE, 3.5 * s, true);
  arc("HIGHER EDUCATION. LOWER EXPECTATIONS.", MID, y + (420 - 767) * s, 767 * s, serif(13.4 * s), CHALK, .3 * s, false);
  line("EST. MMXXVI", y + 450 * s, serif(15 * s), PINE, 3 * s);

  line("solemnly, and without any authority, awards", 1002, serif(54, "italic"), SOFT);
  fit(name, 1142, 118, W - 380, INK);
  c.strokeStyle = BRASS; c.lineWidth = 3; c.beginPath(); c.moveTo(MID - 520, 1190); c.lineTo(MID + 520, 1190); c.stroke();
  line("the degree of", 1274, serif(54, "italic"), SOFT);
  line("Bachelor of Nonsense", 1420, serif(138), PINE);
  line("Cử nhân Vô tri", 1514, sans(64, 600), PINE);
  line("for exceptionally ordinary confusion", 1624, serif(58, "italic"), INK);
  line("vì đã hoang mang một cách xuất sắc bình thường", 1696, sans(42), SOFT);

  sign(286, 1806);
  c.strokeStyle = SOFT; c.lineWidth = 3; c.beginPath(); c.moveTo(240, 1970); c.lineTo(760, 1970); c.stroke();
  c.save(); c.translate(500 - MID, 0); line("The Professor", 2030, serif(48, "italic"), SOFT); c.restore();
  ring(1330, 1900, 150);

  // the plain words, as large as the rest, inside the picture: they travel with every copy
  c.fillStyle = PINE; c.fillRect(104, 2126, W - 208, 250);
  line("Bằng đùa cho vui của Yên Coffee & Tea", 2212, sans(58, 600), CHALK);
  line("Không phải văn bằng. Không có giá trị học thuật.", 2280, sans(48), CHALK);
  line("A joke by Yên Coffee & Tea. No academic credit.", 2344, serif(48, "italic"), CHALK);
  canvas.setAttribute("aria-label", `Tấm bằng đùa: Yên Universilly trao cho ${name} bằng Bachelor of Nonsense, Cử nhân Vô tri. Không phải văn bằng, không có giá trị học thuật.`);
}

// the fonts come in pieces, and a name can need a piece that is not here yet
const fonts = words => Promise.all([[serif(40), words + "YÊN Bachelor"], [serif(40, "italic"), "The solemnly"], [sans(40), "Không phải văn bằng đã"], [sans(40, 600), "Bằng đùa Cử nhân Vô tri"]].map(([font, text]) => document.fonts.load(font, text).catch(() => {})));
let turn = 0;
async function show() {
  const mine = ++turn, picture = await crest;
  await fonts(field.value + NAME);
  if (mine === turn) draw(picture);
}

field.addEventListener("input", () => { said.textContent = ""; show(); });
document.getElementById("in").addEventListener("click", async () => { await show(); print(); });
document.getElementById("luu").addEventListener("click", async () => {
  await show();
  canvas.toBlob(picture => {
    if (!picture) { said.textContent = "Máy không lưu được ảnh. Bạn chụp màn hình giúp nhà trường nhé."; return; }
    const link = document.createElement("a");
    link.href = URL.createObjectURL(picture);
    link.download = "cu-nhan-vo-tri.png";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
    said.textContent = "Ảnh đã nằm trong mục tải về trên máy bạn.";
  }, "image/png");
});
document.querySelector(".dien").hidden = false;
canvas.hidden = false;
show();
