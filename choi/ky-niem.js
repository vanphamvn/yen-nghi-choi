// "Giữ làm kỷ niệm": a small portrait picture, drawn on the visitor's own device and handed to that device.
// Nothing is uploaded or kept. Any game with a funny result can use it:
//   const picture = await makePicture({ name, eyebrow, title, line, date });  // when the end screen opens
//   const how = await keepPicture(picture);                                   // straight from the tap
// Make the picture before the tap: a phone opens the share sheet only right after a touch.
const WIDTH = 900, HEIGHT = 1200, EDGE = 40, INSIDE = WIDTH - 2 * EDGE;
const PHOTO = "/assets/quan/cong-quan.webp", LOGO = "/yen-logo.svg";
const PAPER = "#fbfaf5", BURGUNDY = "#6a2028", BLACK = "#171a1c", SOFT = "#4b4f50";
const SERIF = "Fraunces, Georgia, 'Times New Roman', serif", SANS = "'Be Vietnam Pro', system-ui, sans-serif";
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

export async function makePicture({ name, eyebrow, title, line, date }) {
  const fonts = { eyebrow: "600 32px " + SANS, title: "900 104px " + SERIF, line: "600 42px " + SERIF, date: "400 30px " + SANS };
  const [photo, logo] = await Promise.all([loadImage(PHOTO), loadImage(LOGO), loadFonts(Object.values(fonts), [eyebrow, title, line, date].join(" "))]);
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const pen = canvas.getContext("2d");
  const write = (text, font, colour, y) => { pen.font = font; pen.fillStyle = colour; pen.fillText(text, EDGE, y, INSIDE); };

  pen.fillStyle = PAPER;
  pen.fillRect(0, 0, WIDTH, HEIGHT);
  const photoHeight = Math.round(INSIDE * photo.naturalHeight / photo.naturalWidth);
  pen.drawImage(photo, EDGE, EDGE, INSIDE, photoHeight);
  const top = EDGE + photoHeight;
  write(eyebrow, fonts.eyebrow, SOFT, top + 66);
  write(title, fonts.title, BURGUNDY, top + 178);
  pen.font = fonts.line;
  balance(pen, line, INSIDE).forEach((part, at) => write(part, fonts.line, BLACK, top + 254 + at * 56));
  write(date, fonts.date, SOFT, HEIGHT - 58);
  const logoWidth = 210, logoHeight = Math.round(logoWidth * 585 / 1450);
  pen.drawImage(tinted(logo, logoWidth * 2, logoHeight * 2, BURGUNDY), WIDTH - EDGE - logoWidth, HEIGHT - 40 - logoHeight, logoWidth, logoHeight);

  const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", .92));
  if (!blob) throw new Error("This browser cannot make a picture");
  return { file: new File([blob], name + ".jpg", { type: "image/jpeg" }), url: URL.createObjectURL(blob) };
}

// Browsers inside other apps (Zalo, Messenger, Instagram…) ignore a download, or leave the page to show it.
export const insideAnotherApp = agent => /; wv\)|\bFBA[NV]\b|Instagram|Zalo|\bLine\//.test(agent) || (/iPhone|iPad|iPod/.test(agent) && !/Safari\//.test(agent));

// Returns what happened: "shared", "cancelled", "downloaded", or "hold" when the visitor has to press and hold the picture.
export async function keepPicture({ file, url }) {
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

// Later, because a download may still be reading the picture.
export const forgetPicture = ({ url }) => { setTimeout(() => URL.revokeObjectURL(url), 10_000); };
