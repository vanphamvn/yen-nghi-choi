// Nhiệm vụ mật: draw a mission, do it, come back and press one of two buttons. Nothing is stored or sent, so both
// buttons work from the start: someone may come back hours later to a page that has been loaded again.
import { MISSIONS, JOKES, SAY, DRAW, deck } from "./viec.js";
import { envelope, lamp } from "./art.js";

const $ = id => document.getElementById(id);
const next = { mission: deck(MISSIONS), lot: deck(JOKES.lot), lo: deck(JOKES.lo) };
const HOLD_MS = 350;
let last = -HOLD_MS;

// A double tap is one press. Keyboard presses are never blocked.
const press = (id, action) => $(id).addEventListener("click", event => {
  if (event.detail > 0 && event.timeStamp - last < HOLD_MS) return;
  last = event.timeStamp;
  action();
});

function draw() {
  const { words, video, how } = next.mission();
  $("panel").dataset.state = "mission";
  if ($("say").textContent !== SAY.rule) $("say").textContent = SAY.rule; // a swap must not read the rule out again
  $("mission").textContent = words;
  $("draw").textContent = DRAW.swap;
  $("how").hidden = !video;
  if (video) { $("how").href = "/choi/chua-ai-chi/#" + video; $("how").textContent = how; }
}

// The mission stays on the table: a button pressed by accident takes nothing away.
function end(how) {
  $("panel").dataset.state = how;
  $("say").textContent = next[how]();
  $("draw").textContent = DRAW.again;
  $("say").scrollIntoView({ block: "nearest" }); // on a short screen the joke may be above the edge
}

$("envelope").innerHTML = envelope;
$("lamp").innerHTML = lamp;
$("say").textContent = SAY.start;
$("draw").textContent = DRAW.first;
press("draw", draw);
press("lot", () => end("lot"));
press("lo", () => end("lo"));
for (const id of ["draw", "lot", "lo"]) $(id).disabled = false;
