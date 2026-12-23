// Drawn test photos with the marks a phone adds. Never a photo of a real person.
export const MODEL = "KY-NIEM-TEST-PHONE";

// Orientation, phone model and a GPS position, as a camera writes them.
function exif(orientation) {
  const tiff = Buffer.alloc(160);
  tiff.write("II*\0", 0, "latin1");
  tiff.writeUInt32LE(8, 4);
  const entry = (at, tag, type, count, value) => { tiff.writeUInt16LE(tag, at); tiff.writeUInt16LE(type, at + 2); tiff.writeUInt32LE(count, at + 4); if (type === 3) tiff.writeUInt16LE(value, at + 8); else if (typeof value === "string") tiff.write(value, at + 8, "latin1"); else tiff.writeUInt32LE(value, at + 8); };
  tiff.writeUInt16LE(3, 8);
  entry(10, 0x110, 2, MODEL.length + 1, 50);
  entry(22, 0x112, 3, 1, orientation);
  entry(34, 0x8825, 4, 1, 80);
  tiff.write(MODEL, 50, "latin1");
  tiff.writeUInt16LE(4, 80);
  entry(82, 1, 2, 2, "N");
  entry(94, 2, 5, 1, 136);
  entry(106, 3, 2, 2, "E");
  entry(118, 4, 5, 1, 144);
  [10, 1, 107, 1].forEach((number, at) => tiff.writeUInt32LE(number, 136 + at * 4));
  const body = Buffer.concat([Buffer.from("Exif\0\0", "latin1"), tiff]);
  const head = Buffer.from([0xff, 0xe1, 0, 0]);
  head.writeUInt16BE(body.length + 2, 2);
  return Buffer.concat([head, body]);
}

// width and height as the photo should be seen. Its top left corner is red, its top right corner blue.
export async function testPhoto(page, { width = 1200, height = 1600, orientation = 1 } = {}) {
  const base64 = await page.evaluate(async ([width, height, orientation]) => {
    const sideways = orientation === 6 || orientation === 8, canvas = document.createElement("canvas");
    canvas.width = sideways ? height : width;
    canvas.height = sideways ? width : height;
    const pen = canvas.getContext("2d");
    pen.translate(canvas.width / 2, canvas.height / 2);
    pen.rotate({ 1: 0, 3: Math.PI, 6: -Math.PI / 2, 8: Math.PI / 2 }[orientation]);
    pen.translate(-width / 2, -height / 2);
    pen.fillStyle = "#b9d3d9"; pen.fillRect(0, 0, width, height);
    const side = Math.min(width, height);
    pen.fillStyle = "#ff0000"; pen.fillRect(0, 0, side / 4, side / 4);
    pen.fillStyle = "#0000ff"; pen.fillRect(width - side / 4, 0, side / 4, side / 4);
    for (const [at, skin, shirt] of [[.3, "#e6b58c", "#40561f"], [.7, "#c98d62", "#d98a24"]]) {
      const x = width * at, y = height * .5, r = side * .16;
      const round = (dx, dy, size, colour) => { pen.fillStyle = colour; pen.beginPath(); pen.arc(x + dx * r, y + dy * r, size * r, 0, 7); pen.fill(); };
      pen.fillStyle = shirt; pen.fillRect(x - r * 1.2, y + r, r * 2.4, height);
      round(0, -.25, 1.08, "#2b1a12"); round(0, 0, 1, skin); round(-.35, -.1, .1, "#171a1c"); round(.35, -.1, .1, "#171a1c");
      pen.strokeStyle = "#171a1c"; pen.lineWidth = r * .08; pen.beginPath(); pen.arc(x, y + r * .2, r * .4, .3, 2.8); pen.stroke();
    }
    return canvas.toDataURL("image/jpeg", .85).split(",")[1];
  }, [width, height, orientation]);
  const plain = Buffer.from(base64, "base64");
  return { name: "IMG_0042.jpg", mimeType: "image/jpeg", buffer: Buffer.concat([plain.subarray(0, 2), exif(orientation), plain.subarray(2)]) };
}
