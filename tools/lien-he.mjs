// Facebook, Zalo and TikTok of Yên on every visitor page. The one place with the addresses.
// After a change: node tools/lien-he.mjs   (then the two builders of Yên Universilly, which import contact() from here)
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

// without the tracking codes that the apps add to a shared link
export const LINKS = {
  Facebook: "https://www.facebook.com/DoanPTC",
  Zalo: "https://zalo.me/0775722586",
  TikTok: "https://www.tiktok.com/@yencafeday",
};
const ICON = {
  Facebook: "M14 8.5V6.6c0-.9.5-1.4 1.6-1.4H17V2h-2.6C11.4 2 10 3.7 10 6.2v2.3H7.5V12H10v10h4V12h2.7l.5-3.5Z",
  Zalo: "M12 3C6.5 3 2 6.700 2 11.300c0 2.600 1.400 4.900 3.700 6.400L5 21.500l4.200-2c.9.2 1.800.3 2.800.3 5.500 0 10-3.800 10-8.400S17.500 3 12 3Zm-3.600 4.800h7.200v1.500l-4.700 4.900h4.800v1.700H8.200v-1.500l4.700-4.900H8.400Z".replace(/(\.\d)00/g, "$1"),
  TikTok: "M16.500 2h-3.400v13.300a2.700 2.700 0 1 1-2-2.600V9.200a6.200 6.200 0 1 0 5.400 6.100V8.600a7.600 7.600 0 0 0 4.300 1.300V6.500a4.300 4.300 0 0 1-4.300-4.500Z".replace(/(\.\d)00/g, "$1"),
};
// only the pictures (owner, 2026-12-29); each one has its name for a screen reader.
// look: "" = a row at the end of a page, "gon" = small, inside a line of text and therefore a span
export const contact = (look = "") => `<${look ? 'span role="group"' : "nav"} class="lien-he${look && " " + look}" aria-label="Nhắn cho quán">${Object.entries(LINKS).map(([name, href]) =>
  `<a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${name} của quán"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${ICON[name]}"/></svg></a>`).join("")}</${look ? "span" : "nav"}>`;
export const SHEET = '<link rel="stylesheet" href="/assets/lien-he.css">';

// [page, look, the text that the block stands before]. A page can have two
export const PAGES = [
  ["index.html", "gon", "</p>\n      <p class=\"soft\""], ["index.html", "", "</main>"],
  ["soon/index.html", "gon", "<script>console.warn"],
  ["404.html", "", "</main>"], ["menu/index.html", "", "</main>"],
  ["choi/index.html", "", "</main>"], ["choi/chuyen-o-yen/index.html", "gon", "<button class=\"dai\" id=\"dai\""], ["choi/chuyen-o-yen/index.html", "", "</main>"],
  ["choi/chuyen-o-yen-english/index.html", "gon", "<button class=\"dai\" id=\"dai\""], ["choi/chuyen-o-yen-english/index.html", "", "</main>"],
  ["choi/chua-ai-chi/index.html", "", "</main>"], ["choi/nhan-thay-co/index.html", "", "</main>"],
  ["nha-co-con/index.html", "", "</main>"], ["nha-co-con/doc-cho-nghe/index.html", "", "</main>"],
];
const OPEN = "<!-- lien-he -->", CLOSE = "<!-- /lien-he -->";

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  for (const path of new Set(PAGES.map(([p]) => p))) {
    const url = new URL("../" + path, import.meta.url);
    let html = readFileSync(url, "utf8").replace(/<!-- lien-he -->[^]*?<!-- \/lien-he -->\n?/g, "");
    for (const [, look, before] of PAGES.filter(([p]) => p === path)) {
      if (html.split(before).length !== 2) throw new Error(`${path}: "${before}" is not there exactly once`);
      html = html.replace(before, () => OPEN + contact(look) + CLOSE + (/^<(\/main|button|script)/.test(before) ? "\n" : "") + before);
    }
    if (!html.includes(SHEET)) html = html.replace("</head>", () => SHEET + "\n</head>");
    writeFileSync(url, html);
  }
  console.log(new Set(PAGES.map(([p]) => p)).size + " pages");
}
