// "Giữ làm kỷ niệm": a small portrait picture, drawn on the visitor's own device and handed to that device.
// They can add a photo and a finger drawing first, or neither. All of it lives in this page's memory: nothing is uploaded or stored.
// Any game with a funny result can use it, with /choi/choi.css and /choi/ky-niem.css on the page:
//   const souvenir = openSouvenir(emptyElement, { name, eyebrow, title, line, date });  // when the end screen opens
//   souvenir.close();                                                                   // on replay: photo and drawing are gone
// It draws the picture before the tap on purpose: a phone opens the share sheet only right after a touch.
// The camera is the phone's own app, through a file input. The site's headers block the camera for pages, and that stays so.
const WIDTH = 900, HEIGHT = 1200, EDGE = 40, INSIDE = WIDTH - 2 * EDGE;
const PHOTO = "/assets/quan/cong-quan.webp", LOGO = "/yen-logo.svg";
const PAPER = "#fbfaf5", BURGUNDY = "#6a2028", BLACK = "#171a1c", SOFT = "#4b4f50";
const SERIF = "Fraunces, Georgia, 'Times New Roman', serif", SANS = "'Be Vietnam Pro', system-ui, sans-serif";
const COMIC = { gate: "/choi/truyen-tranh/tranh/ngay.webp", signMiddle: 742, ink: "#1a0e2c", yellow: "#ffd21a", caption: "#ffec8a", plaque: "#7a1520", shout: "#d8102b", font: "'Shantell Sans', sans-serif" };
const SIGN_MIDDLE = 322; // where the sign hangs in the gate photo
const COLOURS = [["Đỏ", BURGUNDY], ["Cam", "#d98a24"], ["Xanh lá", "#5c7a2c"]];
const PHOTO_SIDE = 1400; // the longest side of the copy that is kept
const MOST_PIXELS = 110_000_000; // more than this can close the page on a phone
const PICKER_MS = 2500; // no answer from the camera by then: say what else they can do
const FONT_WAIT_MS = 4000; // after that the picture uses the phone's own letters

const loadImage = src => new Promise((resolve, reject) => {
  const image = new Image();
  image.onload = () => resolve(image);
  image.onerror = () => reject(new Error("No picture at " + src));
  image.src = src;
});

// Asking with the real text also brings the part of the font that holds the Vietnamese letters.
const loadFonts = (fonts, text) => Promise.race([
  Promise.all(fonts.map(font => document.fonts.load(font, text))).catch(() => {}),
  new Promise(resolve => setTimeout(resolve, FONT_WAIT_MS))
]);

function wrap(pen, text, width) {
  const lines = [""];
  for (const word of text.split(" ")) {
    const longer = (lines.at(-1) + " " + word).trim();
    if (lines.at(-1) && pen.measureText(longer).width > width) lines.push(word); else lines[lines.length - 1] = longer;
  }
  return lines;
}

// The same number of lines, but of similar length, so no word is left alone on the last one.
function balance(pen, text, width) {
  let best = wrap(pen, text, width);
  for (let narrower = width - 20; narrower > width / 2; narrower -= 20) {
    const next = wrap(pen, text, narrower);
    if (next.length > best.length) break;
    best = next;
  }
  return best;
}

function tinted(image, width, height, colour) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const pen = canvas.getContext("2d");
  pen.drawImage(image, 0, 0, width, height);
  pen.globalCompositeOperation = "source-in";
  pen.fillStyle = colour;
  pen.fillRect(0, 0, width, height);
  return canvas;
}

// The picture follows its page: a page with /choi/truyen-tranh/truyen-tranh.css gets the comic picture, any other page the paper one.
const isComic = () => getComputedStyle(document.documentElement).getPropertyValue("--truyen-tranh").trim() === "1";

const loadAssets = async ({ eyebrow, title, line, date }) => {
  const comic = isComic();
  const fonts = comic ? ["500 30px ", "700 32px ", "800 104px "].map(font => font + COMIC.font) : ["600 32px " + SANS, "900 104px " + SERIF, "600 42px " + SERIF, "400 30px " + SANS];
  const [gate, logo] = await Promise.all([loadImage(comic ? COMIC.gate : PHOTO), loadImage(LOGO), loadFonts(fonts, [eyebrow, title, line, date].join(" "))]);
  return { gate, logo, comic };
};

// The middle of an image, cut to fill a box.
function cover(pen, image, x, y, width, height) {
  const scale = Math.max(width / image.width, height / image.height);
  const [w, h] = [width / scale, height / scale];
  pen.drawImage(image, (image.width - w) / 2, (image.height - h) / 2, w, h, x, y, width, height);
}

function compose(pen, { gate, logo }, { eyebrow, title, line, date }, photo) {
  const write = (text, font, colour, y, width) => { pen.font = font; pen.fillStyle = colour; pen.fillText(text, EDGE, y, width); };
  pen.fillStyle = PAPER;
  pen.fillRect(0, 0, WIDTH, HEIGHT);

  let top, textWidth = INSIDE, titleSize = 104;
  const shape = photo && photo.width / photo.height;
  if (!photo) {
    const height = Math.round(INSIDE * gate.naturalHeight / gate.naturalWidth);
    pen.drawImage(gate, EDGE, EDGE, INSIDE, height);
    top = EDGE + height;
  } else if (shape < .87) {
    // An upright photo, with the gate as a tall strip beside it. Only very long or nearly square ones lose an edge.
    const height = 680, width = Math.round(height * Math.min(.76, Math.max(.56, shape))), left = EDGE + width + 20, strip = WIDTH - EDGE - left;
    cover(pen, photo, EDGE, EDGE, width, height);
    const cut = strip * gate.naturalHeight / height;
    pen.drawImage(gate, SIGN_MIDDLE - cut / 2, 0, cut, gate.naturalHeight, left, EDGE, strip, height);
    top = EDGE + height;
  } else {
    // A wide photo, with the sign at the gate beside the words.
    const height = Math.round(INSIDE / Math.min(1.78, Math.max(1.14, shape)));
    cover(pen, photo, EDGE, EDGE, INSIDE, height);
    top = EDGE + height;
    pen.drawImage(gate, SIGN_MIDDLE - 145, 14, 290, 302, WIDTH - EDGE - 240, top + 24, 240, 250);
    textWidth = INSIDE - 264;
    titleSize = 84;
  }

  write(eyebrow, "600 32px " + SANS, SOFT, top + 62, textWidth);
  write(title, "900 " + titleSize + "px " + SERIF, BURGUNDY, top + 72 + titleSize, textWidth);
  const lineTop = top + 144 + titleSize, room = HEIGHT - 140 - lineTop;
  let size = 42, lines;
  do {
    pen.font = "600 " + size + "px " + SERIF;
    lines = balance(pen, line, textWidth);
  } while ((lines.length - 1) * size * 1.33 > room && (size -= 2) > 24);
  lines.forEach((part, at) => write(part, "600 " + size + "px " + SERIF, BLACK, lineTop + at * size * 1.33, textWidth));

  write(date, "400 30px " + SANS, SOFT, HEIGHT - 58, INSIDE);
  const logoWidth = 210, logoHeight = Math.round(logoWidth * 585 / 1450);
  pen.drawImage(tinted(logo, logoWidth * 2, logoHeight * 2, BURGUNDY), WIDTH - EDGE - logoWidth, HEIGHT - 40 - logoHeight, logoWidth, logoHeight);
}

// The comic picture: ink panels with a white gap between them, the title in big letters, the words in a bubble, the date in a caption box.
function composeComic(pen, { gate, logo }, { eyebrow, title, line, date }, photo) {
  const { ink, font } = COMIC, GAP = 18;
  pen.lineJoin = "round";
  const panel = (x, y, width, height, fill) => {
    if (typeof fill === "string") { pen.fillStyle = fill; pen.fillRect(x, y, width, height); } else fill(x, y, width, height);
    pen.strokeStyle = ink; pen.lineWidth = 8; pen.strokeRect(x + 4, y + 4, width - 8, height - 8);
  };
  const painted = (middleX, middleY, zoom) => (x, y, width, height) => { // a piece of the painted gate around one point
    const scale = Math.max(width / gate.naturalWidth, height / gate.naturalHeight) * zoom, w = width / scale, h = height / scale;
    const keep = (middle, size, whole) => Math.min(whole - size, Math.max(0, middle - size / 2));
    pen.drawImage(gate, keep(middleX, w, gate.naturalWidth), keep(middleY, h, gate.naturalHeight), w, h, x, y, width, height);
  };
  const caption = (words, x, y, size, fill) => { // gives back where it ends
    pen.font = "700 " + size + "px " + font;
    const width = pen.measureText(words).width + 32, height = size * 1.6;
    pen.fillStyle = fill; pen.fillRect(x, y, width, height);
    pen.strokeStyle = ink; pen.lineWidth = 5; pen.strokeRect(x, y, width, height);
    pen.fillStyle = ink; pen.fillText(words, x + 16, y + size * 1.13);
    return x + width;
  };
  pen.fillStyle = "#fff";
  pen.fillRect(0, 0, WIDTH, HEIGHT);

  const shape = photo && photo.width / photo.height;
  let top;
  if (!photo) {
    top = EDGE + 560;
    panel(EDGE, EDGE, INSIDE, 560, painted(560, 470, 1));
  } else if (shape < .87) {
    // An upright photo, with the painted gate as a tall panel beside it.
    const height = 680, width = Math.round(height * Math.min(.76, Math.max(.56, shape))), left = EDGE + width + GAP;
    panel(EDGE, EDGE, width, height, (x, y, w, h) => cover(pen, photo, x, y, w, h));
    panel(left, EDGE, WIDTH - EDGE - left, height, painted(COMIC.signMiddle, 450, 1));
    top = EDGE + height;
  } else {
    const height = Math.round(INSIDE / Math.min(1.78, Math.max(1.28, shape)));
    panel(EDGE, EDGE, INSIDE, height, (x, y, w, h) => cover(pen, photo, x, y, w, h));
    top = EDGE + height;
  }

  // the title leans over the lower edge of the picture, so it needs a thick ink edge and a red shadow
  let size = 112;
  do pen.font = "800 " + size + "px " + font; while (pen.measureText(title).width > INSIDE - 40 && (size -= 4) > 60);
  const base = top + size * .42;
  pen.lineWidth = size * .24;
  for (const [dx, dy, colour] of [[9, 9, COMIC.shout], [0, 0, ink]]) { pen.strokeStyle = pen.fillStyle = colour; pen.strokeText(title, EDGE + 22 + dx, base + dy); pen.fillText(title, EDGE + 22 + dx, base + dy); }
  pen.fillStyle = COMIC.yellow;
  pen.fillText(title, EDGE + 22, base);

  // the bottom row: date, name, the café's sign. A long name takes the whole row, and the date goes above the sign.
  const logoWidth = 190, logoHeight = Math.round(logoWidth * 585 / 1450), plaqueLeft = WIDTH - EDGE - logoWidth - 44, plaqueTop = HEIGHT - 40 - logoHeight - 28;
  const boxWidth = (words, size) => { pen.font = "700 " + size + "px " + font; return pen.measureText(words).width + 32; };
  const bottom = HEIGHT - 94, left = EDGE + 2, space = plaqueLeft - 14 - left, long = boxWidth(date, 32) + 14 + boxWidth(eyebrow, 32) > space;

  // the words: a bubble whose tail points off the page, to whoever played
  const bubbleTop = top + size * .42 + 46, bubbleBottom = HEIGHT - (long ? 196 : 156), room = bubbleBottom - bubbleTop, middle = WIDTH / 2, half = INSIDE / 2 - 3;
  const bubble = grow => { pen.beginPath(); pen.ellipse(middle, bubbleTop + room / 2, half + grow, room / 2 + grow, 0, 0, 7); };
  pen.fillStyle = "#fff"; pen.strokeStyle = ink; pen.lineWidth = 7;
  pen.beginPath(); pen.moveTo(250, bubbleBottom - 40); pen.lineTo(EDGE + 60, bubbleBottom + 42); pen.lineTo(330, bubbleBottom - 24); pen.fill(); pen.stroke();
  bubble(0); pen.stroke(); bubble(-3); pen.fill();
  let letters = 48, lines;
  do {
    pen.font = "700 " + letters + "px " + font;
    lines = balance(pen, line, INSIDE * .76);
  } while (lines.length * letters * 1.25 > room * .72 && (letters -= 2) > 24);
  pen.fillStyle = ink; pen.textAlign = "center";
  lines.forEach((part, at) => pen.fillText(part, middle, bubbleTop + room / 2 + letters * .36 + (at - (lines.length - 1) / 2) * letters * 1.25, INSIDE * .84));
  pen.textAlign = "start";

  if (!long) caption(eyebrow, caption(date, left, bottom, 32, COMIC.caption) + 14, bottom, 32, "#fff");
  else {
    let small = 32;
    while (boxWidth(eyebrow, small) > space && small > 20) small--;
    caption(eyebrow, left, bottom, small, "#fff");
    caption(date, WIDTH - EDGE - 2 - boxWidth(date, 32), plaqueTop - 62, 32, COMIC.caption);
  }
  panel(plaqueLeft, plaqueTop, logoWidth + 44, logoHeight + 28, COMIC.plaque);
  pen.drawImage(tinted(logo, logoWidth * 2, logoHeight * 2, "#fff"), WIDTH - EDGE - logoWidth - 22, HEIGHT - 40 - logoHeight - 14, logoWidth, logoHeight);
}

// Each stroke has a thin paper edge, so it shows on the photo as well as on the paper.
function drawStrokes(pen, strokes) {
  pen.lineCap = pen.lineJoin = "round";
  for (const { colour, points } of strokes) for (const [paint, width] of [[PAPER, 20], [colour, 12]]) {
    pen.strokeStyle = paint;
    pen.lineWidth = width;
    pen.beginPath();
    pen.moveTo(...points[0]);
    points.forEach(point => pen.lineTo(...point));
    pen.stroke();
  }
}

// The browser turns the photo the right way up. Only a small copy of its pixels is kept, never the file with its place and time.
async function openPhoto(file) {
  if (file.type === "image/svg+xml") throw new Error("Not a photo");
  const url = URL.createObjectURL(file);
  try {
    const image = await loadImage(url);
    const { naturalWidth: width, naturalHeight: height } = image;
    if (width * height > MOST_PIXELS) throw new RangeError("Too large");
    const scale = Math.min(1, PHOTO_SIDE / Math.max(width, height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    const pen = canvas.getContext("2d");
    pen.imageSmoothingQuality = "high";
    pen.drawImage(image, 0, 0, canvas.width, canvas.height);
    // a phone short of memory draws nothing at all, without an error
    if (!pen.getImageData(0, 0, canvas.width, canvas.height).data.some(value => value)) throw new Error("Nothing was drawn");
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

// Browsers inside other apps (Zalo, Messenger, Instagram…) ignore a download, or leave the page to show it.
export const insideAnotherApp = agent => /; wv\)|\bFBA[NV]\b|Instagram|Zalo|\bLine\//.test(agent) || (/iPhone|iPad|iPod/.test(agent) && !/Safari\//.test(agent));

// Returns what happened: "shared", "cancelled", "downloaded", or "hold" when the visitor has to press and hold the picture.
async function keepPicture({ file, url }) {
  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return "shared";
    } catch (error) {
      if (error.name === "AbortError") return "cancelled"; // they closed the share sheet: their choice
    }
  }
  if (!("download" in HTMLAnchorElement.prototype) || insideAnotherApp(navigator.userAgent)) return "hold";
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  document.body.append(link);
  link.click();
  link.remove();
  return "downloaded";
}

const PARTS = `
  <div class="kn-look" hidden><canvas class="kn-canvas" width="${WIDTH}" height="${HEIGHT}" role="img"></canvas><img class="kn-image" alt="" width="${WIDTH}" height="${HEIGHT}" hidden></div>
  <div class="kn-tools" role="group" aria-label="Vẽ vô hình" hidden>
    ${COLOURS.map(([name, colour]) => `<button class="kn-colour" type="button" aria-label="Màu ${name.toLowerCase()}" data-colour="${colour}"><i style="background:${colour}"></i></button>`).join("")}
    <button class="back kn-undo" type="button">Lùi một nét</button>
    <button class="back kn-clear" type="button">Xóa nét vẽ</button>
    <button class="go kn-done" type="button">Vẽ xong</button>
  </div>
  <button class="go kn-save" type="button">Giữ làm kỷ niệm</button>
  <p class="kn-say" role="status"></p>
  <div class="kn-extras">
    <button class="back kn-camera" type="button"></button>
    <button class="back kn-draw" type="button">Vẽ vô hình</button>
    <button class="kn-link kn-choose" type="button"></button>
    <button class="kn-link kn-remove" type="button">Bỏ hình chụp</button>
    <p class="fine">Hình chụp chỉ ở trong máy bạn, Yên không nhận.</p>
  </div>
  <input class="kn-camera-input" type="file" accept="image/*" capture="user" hidden>
  <input class="kn-choose-input" type="file" accept="image/*" hidden>`;

export function openSouvenir(host, text) {
  host.innerHTML = PARTS;
  const part = name => host.querySelector(".kn-" + name);
  const canvas = part("canvas"), image = part("image"), pen = canvas.getContext("2d");
  const base = document.createElement("canvas"); // the picture without the drawing
  base.width = WIDTH;
  base.height = HEIGHT;
  let assets = null, photo = null, strokes = [], stroke = null, colour = COLOURS[0][1];
  let picture = null; // a promise of { file, url }, or of null when it could not be made
  let drawing = false, saving = false, closed = false, handedOver = false, opening = 0, pickerTimer = 0;

  const say = words => { part("say").textContent = words; };
  const words = () => [text.eyebrow, text.title, text.line, text.date, photo && "Có hình chụp", strokes.length && "Có nét vẽ"].filter(Boolean).join(". ");

  const paint = () => {
    pen.drawImage(base, 0, 0);
    drawStrokes(pen, strokes);
  };

  async function make() {
    assets ??= loadAssets(text);
    try {
      const loaded = await assets;
      if (closed) return null;
      (loaded.comic ? composeComic : compose)(base.getContext("2d"), loaded, text, photo);
      paint();
      const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", .92)); // pixels only: no place, time or phone model
      return blob && !closed ? { file: new File([blob], text.name + ".jpg", { type: "image/jpeg" }), url: URL.createObjectURL(blob) } : null;
    } catch {
      assets = null; // the next try loads them again
      return null;
    }
  }

  function drop() {
    const wait = handedOver ? 10_000 : 0; // a download may still be reading it
    picture?.then(made => { if (made) setTimeout(() => URL.revokeObjectURL(made.url), wait); });
    handedOver = false;
    image.hidden = true;
    image.removeAttribute("src");
  }

  // After every change: a new picture is ready before they tap.
  function refresh() {
    drop();
    picture = make();
    canvas.hidden = false;
    canvas.setAttribute("aria-label", words());
    controls();
  }

  function controls() {
    part("look").hidden = !photo && !strokes.length && !drawing && image.hidden;
    part("look").classList.toggle("drawing", drawing);
    part("tools").hidden = !drawing;
    part("save").hidden = part("extras").hidden = drawing; // one thing at a time
    part("undo").disabled = part("clear").disabled = !strokes.length;
    part("camera").textContent = photo ? "Chụp lại" : "Chụp chung một tấm";
    part("choose").textContent = photo ? "Chọn hình khác" : "Chọn hình có sẵn";
    part("remove").hidden = !photo;
    host.querySelectorAll(".kn-colour").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.colour === colour)));
  }

  const showPicture = () => part("look").scrollIntoView({ block: "nearest" });

  // ── the photo
  for (const name of ["camera", "choose"]) {
    const input = part(name + "-input");
    part(name).addEventListener("click", () => {
      say("");
      input.value = ""; // so the same photo can be chosen again
      input.click();
      clearTimeout(pickerTimer);
      // Some browsers inside other apps do nothing here, and do not say so.
      pickerTimer = setTimeout(() => { if (!closed && !document.hidden) say("Không thấy gì mở ra? Mở trang này bằng Chrome hay Safari, hoặc vẽ vô hình cũng vui."); }, PICKER_MS);
    });
    input.addEventListener("cancel", () => { clearTimeout(pickerTimer); say(""); });
    input.addEventListener("change", async () => {
      clearTimeout(pickerTimer);
      say("");
      const [file] = input.files;
      if (!file) return; // cancelled: what was there stays
      const mine = ++opening;
      say("Chờ chút, đang mở hình.");
      try {
        const opened = await openPhoto(file);
        if (closed || mine !== opening) return;
        photo = opened;
        say("");
        refresh();
        showPicture();
      } catch (error) {
        if (closed || mine !== opening) return;
        say(error instanceof RangeError ? "Hình này lớn quá. Thử hình khác nha." : "Máy không mở được hình này. Thử hình khác nha.");
      } finally {
        if (mine === opening) input.value = "";
      }
    });
  }
  part("remove").addEventListener("click", () => {
    opening++;
    photo = null;
    say("");
    refresh();
    part("camera").focus({ preventScroll: true });
  });

  // ── the drawing
  part("draw").addEventListener("click", () => {
    drawing = true;
    say("");
    refresh();
    part("colour").focus({ preventScroll: true });
    showPicture();
  });
  part("done").addEventListener("click", () => {
    drawing = false;
    controls();
    part("save").focus({ preventScroll: true });
  });
  part("undo").addEventListener("click", () => { strokes.pop(); refresh(); });
  part("clear").addEventListener("click", () => { strokes = []; refresh(); });
  host.querySelectorAll(".kn-colour").forEach(button => button.addEventListener("click", () => { colour = button.dataset.colour; controls(); }));
  // offsetX and offsetY also hold when the paper lies a little crooked on the table
  const at = event => [event.offsetX / canvas.clientWidth * WIDTH, event.offsetY / canvas.clientHeight * HEIGHT];
  canvas.addEventListener("pointerdown", event => {
    if (!drawing || stroke || event.button) return;
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    stroke = { finger: event.pointerId, colour, points: [at(event)] };
    strokes.push(stroke);
    paint();
  });
  canvas.addEventListener("pointermove", event => {
    if (stroke?.finger !== event.pointerId) return;
    stroke.points.push(at(event));
    paint();
  });
  for (const end of ["pointerup", "pointercancel"]) canvas.addEventListener(end, event => {
    if (stroke?.finger !== event.pointerId) return;
    stroke = null;
    refresh();
  });

  // ── saving
  part("save").addEventListener("click", async () => {
    if (saving) return;
    saving = true;
    say("Chờ chút, hình đang làm.");
    const mine = picture;
    const made = await mine;
    if (closed) return;
    if (!made) {
      if (mine === picture) picture = make(); // ready for the next tap
      say("Chưa làm được hình. Bấm lại thử nha.");
    } else {
      say("");
      const how = await keepPicture(made);
      if (closed) return;
      if (mine === picture && (how === "downloaded" || how === "hold")) {
        handedOver = how === "downloaded";
        drawing = false;
        image.src = made.url; // a real image, because a canvas cannot be pressed and held
        image.alt = words();
        image.hidden = false;
        canvas.hidden = true;
        controls();
        showPicture();
        say(how === "hold" ? "Nhấn giữ hình này để lưu." : "Đã tải hình về. Không thấy thì nhấn giữ hình này để lưu.");
      }
    }
    saving = false;
  });

  function close() {
    if (closed) return;
    closed = true;
    clearTimeout(pickerTimer);
    removeEventListener("pagehide", close);
    drop();
    for (const sheet of [photo, base, canvas]) if (sheet) sheet.width = sheet.height = 0; // gives the memory back at once
    photo = picture = assets = null;
    strokes = [];
    host.replaceChildren();
  }
  addEventListener("pagehide", close); // leaving the page, also when the browser keeps it for the back button

  refresh();
  return { close };
}
