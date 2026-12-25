// What the "Để con…" pages share: the stage with its numbered steps, small helpers, the English voice and the share button.
// Nothing is stored or sent. The rules and tests of a tool may import this file too, so nothing here touches the page by itself.
export const money = amount => String(amount).replace(/\B(?=(\d{3})+$)/g, ".");
// the first day of Tết, for words that belong to a season; one place for all tools
export const TET = [new Date(2027, 1, 6), new Date(2028, 0, 26), new Date(2029, 1, 13)];
export const big = words => words[0].toUpperCase() + words.slice(1);
export const $ = id => document.getElementById(id);
export const make = (tag, props = {}, ...children) => { const node = Object.assign(document.createElement(tag), props); node.append(...children); return node; };
export const line = (words, lang = "vi") => make("p", { className: "line", lang }, `“${words}”`);
export function button(words, act, quiet) {
  const node = make("button", { type: "button", className: quiet ? "back" : "go", textContent: words });
  node.addEventListener("click", () => act(node));
  return node;
}

// One practice stage. The page has #play with the [name=step] choices, #seller, #bubble, #who, #line, #actions and #hint.
// paint(step) draws the step; now.said is true once the child has answered. The English step is always called "anh".
export function stage({ hints, paint, reset = () => {}, silence = () => {} }) {
  // the browser may bring back the last choice after a reload
  const now = { step: document.querySelector("[name=step]:checked").value, said: false };
  const speak = words => { $("bubble").textContent = words; $("bubble").lang = now.step === "anh" ? "en" : "vi"; };
  const show = (who, lines, ...actions) => { $("who").textContent = who; $("line").replaceChildren(...lines); $("actions").replaceChildren(...actions); };
  const draw = () => {
    const had = document.activeElement;
    silence();
    $("play").dataset.step = now.step;
    $("hint").textContent = hints[now.step];
    paint(now.step);
    // the thing that was tapped is gone or closed now: go on at the first button under the words
    if (had !== document.body && (!had.isConnected || had.disabled)) $("actions").querySelector("button")?.focus({ preventScroll: true });
  };
  // after a tap the old button is gone, so the focus goes to the button in its place
  const then = change => () => { change(); draw(); $("actions").querySelector("button")?.focus({ preventScroll: true }); };
  for (const input of document.querySelectorAll("[name=step]")) input.addEventListener("change", () => { now.step = input.value; now.said = false; reset(); draw(); });
  return { now, speak, show, draw, then, open() { $("play").hidden = false; draw(); } };
}

// a card to tap on the counter: picture above, name below, and a price if the tool has one. Look: .pick in ban/ban.css
export const picture = svg => make("span", { className: "pic", innerHTML: svg });
export function pick(svg, name, act, price) {
  const node = make("button", { type: "button", className: "pick" }, picture(svg), make("span", { className: "name", textContent: name }));
  if (price !== undefined) node.append(make("span", { className: "price", textContent: money(price) }));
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
