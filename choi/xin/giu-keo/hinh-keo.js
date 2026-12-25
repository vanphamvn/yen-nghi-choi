// The deal as a picture, 900 × 1200, drawn on the visitor's own device and handed to that device. Nothing is sent anywhere.
// Own drawing because /choi/ky-niem.js has room for one sentence only; the care around it is the same as there.
import { insideAnotherApp } from "/choi/ky-niem.js";
import { ART } from "../hinh.js";

const WIDTH = 900, HEIGHT = 1200, EDGE = 78, INSIDE = WIDTH - 2 * EDGE;
const INK = "#1a0e2c", YELLOW = "#ffd21a", CAPTION = "#ffec8a", SHOUT = "#d8102b", PLAQUE = "#7a1520", CHILD = "#8fdcff", ADULT = "#ff9440";
const FONT = "'Shantell Sans', sans-serif", PLACE = "/choi/truyen-tranh/tranh/ngay.webp";
const FONT_WAIT_MS = 4000; // after that the picture uses the phone's own letters
const TOP = 424, BOTTOM = HEIGHT - 152; // the four lines stand between these

const loadImage = src => new Promise((resolve, reject) => {
  const image = new Image();
  image.onload = () => resolve(image);
  image.onerror = () => reject(new Error("No picture"));
  image.src = src;
});
// Asking with the real text also brings the part of the font that holds the Vietnamese letters.
const loadFonts = text => Promise.race([
  Promise.all(["800 104px " + FONT, "800 44px " + FONT, "700 28px " + FONT].map(font => document.fonts.load(font, text))).catch(() => {}),
  new Promise(resolve => setTimeout(resolve, FONT_WAIT_MS))
]);

function wrap(pen, text, width) {
  const rows = [""];
  for (const word of text.split(" ")) {
    const longer = (rows.at(-1) + " " + word).trim();
    if (rows.at(-1) && pen.measureText(longer).width > width) rows.push(word); else rows[rows.length - 1] = longer;
  }
  return rows;
}
// The same number of rows, but of similar length, so no word is left alone on the last one.
function balance(pen, text, width) {
  let best = wrap(pen, text, width);
  for (let narrower = width - 20; best.length > 1 && narrower > width / 2; narrower -= 20) {
    const next = wrap(pen, text, narrower);
    if (next.length > best.length) break;
    best = next;
  }
  return best;
}
// Everything as large as fits: { rows, height } for each of the four lines at this size of letters.
function measure(pen, deal, size) {
  pen.font = `800 ${size}px ${FONT}`;
  const blocks = deal.map(line => {
    const rows = line.text.map(text => balance(pen, text.replaceAll("___", "_____"), INSIDE));
    return { line, rows, height: 40 + rows.flat().length * size * 1.3 + (rows.length - 1) * size * .3 };
  });
  return { blocks, size, height: blocks.reduce((sum, block) => sum + block.height, 0) };
}

// The same picture as on the page: a place at Yên, and the deal as a board on two cords, one from each side.
function compose(pen, { art, place, logo }, deal) {
  pen.lineJoin = pen.lineCap = "round";
  pen.fillStyle = "#fff";
  pen.fillRect(0, 0, WIDTH, HEIGHT);
  const write = (text, font, colour, x, y) => { pen.font = font; pen.fillStyle = colour; pen.fillText(text, x, y); };
  const panel = (x, y, width, height, fill, edge = 8) => { pen.fillStyle = fill; pen.fillRect(x, y, width, height); pen.strokeStyle = INK; pen.lineWidth = edge; pen.strokeRect(x + edge / 2, y + edge / 2, width - edge, height - edge); };

  const high = HEIGHT - 128;
  panel(18, 18, WIDTH - 36, high, CHILD);
  if (place) {
    const scale = Math.max((WIDTH - 52) / place.width, (high - 16) / place.height), width = (WIDTH - 52) / scale, height = (high - 16) / scale;
    pen.drawImage(place, (place.width - width) / 2, (place.height - height) / 2, width, height, 26, 26, WIDTH - 52, high - 16);
  }
  panel(WIDTH - 46 - 332, 46, 332, 220, YELLOW);
  pen.drawImage(art, WIDTH - 46 - 324, 55, 316, 197.500);
  // big yellow letters with an ink edge and a red shadow
  pen.font = `800 104px ${FONT}`;
  for (const [away, colour] of [[10, SHOUT], [0, INK]]) { pen.strokeStyle = pen.fillStyle = colour; pen.lineWidth = 20; pen.strokeText("Giữ kèo", 50 + away, 168 + away); pen.fillText("Giữ kèo", 50 + away, 168 + away); }
  write("Giữ kèo", `800 104px ${FONT}`, YELLOW, 50, 168);
  pen.font = `700 28px ${FONT}`;
  panel(46, 214, pen.measureText("Hai bên cùng giữ").width + 32, 52, CAPTION, 4);
  write("Hai bên cùng giữ", `700 28px ${FONT}`, INK, 62, 249);

  panel(46, TOP - 48, WIDTH - 92, BOTTOM - TOP + 80, "#fff");
  for (const [from, to, colour] of [[26, 92, CHILD], [WIDTH - 26, WIDTH - 92, ADULT]]) {
    pen.beginPath(); pen.moveTo(from, 300); pen.quadraticCurveTo(to, 306, to, TOP - 26);
    for (const [width, stroke] of [[24, INK], [13, colour]]) { pen.lineWidth = width; pen.strokeStyle = stroke; pen.stroke(); }
  }

  let fitted, size = 48;
  do fitted = measure(pen, deal, size); while (fitted.height + 3 * 40 > BOTTOM - TOP && (size -= 2) > 24);
  const gap = Math.min(72, (BOTTOM - TOP - fitted.height) / 3);
  let y = TOP;
  fitted.blocks.forEach(({ line, rows, height }, at) => {
    if (at) { pen.fillStyle = INK; pen.fillRect(EDGE, y - gap / 2 - 2, INSIDE, 4); }
    write(line.label, `700 28px ${FONT}`, PLAQUE, EDGE + (at ? 0 : 44), y + 26); // the first label stands beside the cord
    let base = y + 40 + size;
    for (const promise of rows) {
      for (const row of promise) { write(row, `800 ${size}px ${FONT}`, INK, EDGE, base); base += size * 1.3; }
      base += size * .3;
    }
    y += height + gap;
  });

  write("Góc chơi của Yên", `700 28px ${FONT}`, INK, 26, HEIGHT - 44);
  const width = 176, height = Math.round(width * 585 / 1450), mark = document.createElement("canvas");
  panel(WIDTH - 18 - width - 32, HEIGHT - 100, width + 32, 84, PLAQUE, 6);
  mark.width = width * 2; mark.height = height * 2;
  const ink = mark.getContext("2d");
  ink.drawImage(logo, 0, 0, mark.width, mark.height);
  ink.globalCompositeOperation = "source-in";
  ink.fillStyle = "#fff";
  ink.fillRect(0, 0, mark.width, mark.height);
  pen.drawImage(mark, WIDTH - 18 - width - 16, HEIGHT - 58 - height / 2, width, height);
}

// Drawn before the tap on purpose: a phone opens the share sheet only right after a touch.
// Resolves to { file, url }, or to null when it could not be made. The caller frees the url.
export async function drawDeal(deal, request) {
  try {
    const drawing = ART[request.id].replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" ');
    const [art, logo, place] = await Promise.all([loadImage("data:image/svg+xml," + encodeURIComponent(drawing)), loadImage("/yen-logo.svg"), loadImage(PLACE).catch(() => null), loadFonts("Giữ kèo Hai bên cùng giữ Góc chơi của Yên " + deal.flatMap(line => [line.label, ...line.text]).join(" "))]);
    const canvas = document.createElement("canvas");
    canvas.width = WIDTH; canvas.height = HEIGHT;
    compose(canvas.getContext("2d"), { art, logo, place }, deal);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", .92));
    canvas.width = canvas.height = 0; // gives the memory back at once
    return blob && { file: new File([blob], "giu-keo.jpg", { type: "image/jpeg" }), url: URL.createObjectURL(blob) };
  } catch {
    return null;
  }
}
// "shared", "cancelled", "downloaded", or "hold" when the visitor has to press and hold the picture.
export async function keep({ file, url }) {
  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return "shared";
    } catch (error) {
      if (error.name === "AbortError") return "cancelled"; // they closed the share sheet: their choice
    }
  }
  if (!("download" in HTMLAnchorElement.prototype) || insideAnotherApp(navigator.userAgent)) return "hold";
  const link = Object.assign(document.createElement("a"), { href: url, download: file.name });
  document.body.append(link);
  link.click();
  link.remove();
  return "downloaded";
}
