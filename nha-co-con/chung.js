// What the "Để con…" pages share: small helpers, the English voice and the share button. Nothing is stored or sent.
export const $ = id => document.getElementById(id);
export const make = (tag, props = {}, ...children) => { const node = Object.assign(document.createElement(tag), props); node.append(...children); return node; };
export const line = (words, lang = "vi") => make("p", { className: "line", lang }, `“${words}”`);
export function button(words, act, quiet) {
  const node = make("button", { type: "button", className: quiet ? "back" : "go", textContent: words });
  node.addEventListener("click", () => act(node));
  return node;
}

// the season's music box is quiet while the voice speaks (this page may itself lie in the music's frame, see /season/music.js)
function hush(is) {
  let music = window.YenMusic && window.YenMusic.player;
  try { music = music || window.parent.YenMusic.player; } catch { /* no music on this page */ }
  if (music) music.quiet(is);
}
// a sound file loads only after a tap
export function voice(folder) {
  const audio = new Audio();
  audio.preload = "none";
  const silence = () => { audio.pause(); hush(false); };
  audio.addEventListener("ended", () => hush(false));
  addEventListener("pagehide", silence);
  const listen = (file, button) => {
    audio.src = `${folder}${file}.m4a`;
    button.textContent = "Nghe";
    hush(true);
    audio.play().catch(error => {
      hush(false);
      if (error.name !== "AbortError") button.textContent = "Chưa có tiếng, bấm lại nha";
    });
  };
  return { listen, silence };
}

export function shareButton(share) {
  if (navigator.share || navigator.clipboard) $("share").hidden = false;
  $("share").addEventListener("click", async () => {
    try {
      if (navigator.share) return await navigator.share(share);
      await navigator.clipboard.writeText(share.url);
      $("sent").textContent = "Chép link rồi đó. Dán vô Zalo là gửi được.";
    } catch (error) {
      if (error.name !== "AbortError") $("sent").textContent = `Máy này chưa gửi được. Chép giùm: ${share.url.replace(/^https:\/\/|\/$/g, "")}`;
    }
  });
}
