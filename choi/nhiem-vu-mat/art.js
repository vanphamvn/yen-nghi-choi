// An envelope on a café table and the lamp above it. Decoration only: every state is also on the page as text.
import { INK, PLAQUE, CAPTION, YELLOW, box, dot, shape, stroke, sign } from "../truyen-tranh/truyen-tranh.js";

const PAPER = "#e9b872", INSIDE = "#a8702f";

/** Back, flap and front are separate groups, so the note can stand between them and CSS can open the flap. */
export const envelope = `<svg class="back-side" viewBox="0 0 320 170" aria-hidden="true">
    <g class="flap-open">${shape("M10 74L160 4L310 74Z", INSIDE)}</g>${box(10, 72, 300, 94, INSIDE)}</svg>
  <svg class="front-side" viewBox="0 0 320 170" aria-hidden="true">
    ${shape("M10 72L160 128L310 72V166H10Z", PAPER)}${stroke("M12 164L118 113M308 164L202 113")}
    <g class="flap-shut">${shape("M10 72L160 136L310 72Z", PAPER)}${dot(160, 120, 25, PLAQUE)}${sign("MẬT", 160, 126, 17, "#fff")}</g>
    <g class="mark good">${stamp("LỌT", "#1f6b45")}</g><g class="mark seen">${stamp("LỘ", "#b00d22")}</g></svg>`;

function stamp(words, colour) {
  return `<g transform="translate(254 142) rotate(-9)"><rect x="-50" y="-26" width="100" height="50" fill="#fff" stroke="${colour}" stroke-width="5"/><text y="13" font-size="37" fill="${colour}">${words}</text></g>`;
}

export const lamp = `<svg viewBox="0 0 80 110" aria-hidden="true">${stroke("M40 0V46", 5)}
  <circle class="glow" cx="40" cy="72" r="38" fill="${YELLOW}"/>
  <g class="off">${dot(40, 74, 20, "#6d6580")}</g><g class="on">${dot(40, 74, 20, CAPTION)}${stroke("M33 76L38 68L42 78L47 70", 3)}</g>${box(29, 42, 22, 16, INK, 3)}</svg>`;
