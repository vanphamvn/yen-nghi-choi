// The deal as a picture, 900 × 1200, drawn on the visitor's own device and handed to that device. Nothing is sent anywhere.
// Own drawing because /choi/ky-niem.js has room for one sentence only; the care around it is the same as there.
import { insideAnotherApp } from "/choi/ky-niem.js";
import { ART } from "../hinh.js";

const WIDTH = 900, HEIGHT = 1200, EDGE = 56, INSIDE = WIDTH - 2 * EDGE;
const PAPER = "#fbfaf5", BURGUNDY = "#6a2028", BLACK = "#171a1c", SOFT = "#4b4f50", RULE = "#d8ceb4", TINT = "#e9cda6";
const SERIF = "Fraunces, Georgia, 'Times New Roman', serif", SANS = "'Be Vietnam Pro', system-ui, sans-serif";
const FONT_WAIT_MS = 4000; // after that the picture uses the phone's own letters
const TOP = 292, BOTTOM = HEIGHT - 150; // the four lines stand between these

const loadImage = src => new Promise((resolve, reject) => {
  const image = new Image();
  image.onload = () => resolve(image);
  image.onerror = () => reject(new Error("No picture"));
  image.src = src;
});
// Asking with the real text also brings the part of the font that holds the Vietnamese letters.
const loadFonts = text => Promise.race([
  Promise.all(["900 104px " + SERIF, "600 44px " + SERIF, "600 28px " + SANS].map(font => document.fonts.load(font, text))).catch(() => {}),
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
  pen.font = `600 ${size}px ${SERIF}`;
  const blocks = deal.map(line => {
    const rows = line.text.map(text => balance(pen, text.replaceAll("___", "_____"), INSIDE));
    return { line, rows, height: 40 + rows.flat().length * size * 1.3 + (rows.length - 1) * size * .3 };
  });
  return { blocks, size, height: blocks.reduce((sum, block) => sum + block.height, 0) };
}

function compose(pen, art, logo, deal) {
  pen.fillStyle = PAPER;
  pen.fillRect(0, 0, WIDTH, HEIGHT);
  pen.fillStyle = TINT;
  pen.fillRect(WIDTH - EDGE - 276, 48, 276, 196);
  pen.drawImage(art, WIDTH - EDGE - 258, 60, 240, 160);
  const write = (text, font, colour, x, y) => { pen.font = font; pen.fillStyle = colour; pen.fillText(text, x, y); };
  write("Hai bên cùng giữ", `600 28px ${SANS}`, SOFT, EDGE, 100);
  write("Giữ kèo", `900 104px ${SERIF}`, BURGUNDY, EDGE, 212);

  let fitted, size = 50;
  do fitted = measure(pen, deal, size); while (fitted.height + 3 * 44 > BOTTOM - TOP && (size -= 2) > 26);
  const gap = Math.min(76, (BOTTOM - TOP - fitted.height) / 3);
  let y = TOP;
  fitted.blocks.forEach(({ line, rows, height }, at) => {
    if (at) { pen.fillStyle = RULE; pen.fillRect(EDGE, y - gap / 2 - 2, INSIDE, 3); }
    write(line.label, `600 28px ${SANS}`, BURGUNDY, EDGE, y + 26);
    let base = y + 40 + size;
    for (const promise of rows) {
      for (const row of promise) { write(row, `600 ${size}px ${SERIF}`, BLACK, EDGE, base); base += size * 1.3; }
      base += size * .3;
    }
    y += height + gap;
  });

  write("Góc chơi của Yên", `600 26px ${SANS}`, SOFT, EDGE, HEIGHT - 58);
  const width = 190, height = Math.round(width * 585 / 1450), mark = document.createElement("canvas");
  mark.width = width * 2; mark.height = height * 2;
  const ink = mark.getContext("2d");
  ink.drawImage(logo, 0, 0, mark.width, mark.height);
  ink.globalCompositeOperation = "source-in";
  ink.fillStyle = BURGUNDY;
  ink.fillRect(0, 0, mark.width, mark.height);
  pen.drawImage(mark, WIDTH - EDGE - width, HEIGHT - 44 - height, width, height);
}

// Drawn before the tap on purpose: a phone opens the share sheet only right after a touch.
// Resolves to { file, url }, or to null when it could not be made. The caller frees the url.
export async function drawDeal(deal, request) {
  try {
    const drawing = ART[request.id].replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="320" ');
    const [art, logo] = await Promise.all([loadImage("data:image/svg+xml," + encodeURIComponent(drawing)), loadImage("/yen-logo.svg"), loadFonts("Giữ kèo Hai bên cùng giữ Góc chơi của Yên " + deal.flatMap(line => [line.label, ...line.text]).join(" "))]);
    const canvas = document.createElement("canvas");
    canvas.width = WIDTH; canvas.height = HEIGHT;
    compose(canvas.getContext("2d"), art, logo, deal);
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
