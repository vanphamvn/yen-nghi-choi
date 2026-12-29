// A big play button in the middle of a video that waits: every <video> inside <span class="coi">.
// Without this file the browser's own controls are there. While the button shows they are gone, so there are never two play buttons.
for (const film of document.querySelectorAll(".coi > video")) {
  const button = document.createElement("button");
  button.type = "button"; button.className = "nut-coi"; button.hidden = true;
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4.800v14.400a1 1 0 0 0 1.500.9l11.600-7.200a1 1 0 0 0 0-1.800L9.500 3.900A1 1 0 0 0 8 4.800Z"/></svg>'.replace(/(\.\d)00/g, "$1");
  film.after(button);
  let soon = 0;
  const look = () => {
    clearTimeout(soon);
    const waits = film.paused && !film.error && Boolean(film.getAttribute("src")) && (film.ended || film.currentTime < .1);
    if (waits) button.setAttribute("aria-label", "Coi " + (film.getAttribute("aria-label") || "video"));
    button.hidden = !waits;
    film.controls = !waits;
  };
  const start = () => { film.play().catch(look); };
  button.addEventListener("click", () => { start(); film.controls = true; film.focus({ preventScroll: true }); });
  film.addEventListener("click", () => { if (!button.hidden) start(); }); // the picture around it works too
  for (const change of ["play", "playing", "ended", "error"]) film.addEventListener(change, look);
  // a new video in the player usually starts by itself: the button comes only if it does not
  for (const change of ["emptied", "loadstart", "pause", "seeked"]) film.addEventListener(change, () => { clearTimeout(soon); soon = setTimeout(look, 350); });
  look();
}
