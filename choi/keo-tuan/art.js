// Two paper animals at one table, and the drink between them that goes down while the time runs.
// Decoration only: the time left is also on the page as text.
import { FACES } from "/choi/tin-hay-xao/art.js";

const PAIRS = [["dog", "hen"], ["duck", "cat"], ["toad", "rabbit"], ["turtle", "dog"]];
const SHIRTS = [["#3f6f9a", "#a3202b"], ["#40561f", "#6a2028"], ["#b3682d", "#3f6f9a"], ["#a3202b", "#40561f"]];
const DRINKS = ["#5a3620", "#c98b32", "#7d8f3a", "#a3202b"];
const CUP = "M116 26H204L194 146Q193 152 187 152H133Q127 152 126 146Z";

const animal = (x, name, shirt) => `<g class="animal cut"><path d="M${x - 40} 176Q${x - 42} 104 ${x} 104T${x + 40} 176Z" fill="${shirt}"/><g transform="translate(${x} 84) scale(1.450)">${FACES[name]}</g></g>`;
const ice = (x, y, turn) => `<rect x="${x}" y="${y}" width="20" height="20" rx="4" fill="#fffdf6" opacity=".75" transform="rotate(${turn} ${x + 10} ${y + 10})"/>`;

export const table = at => `<svg viewBox="0 0 320 176" preserveAspectRatio="xMidYMax meet"><defs><clipPath id="cup"><path d="${CUP}"/></clipPath></defs>
  ${animal(56, PAIRS[at % 4][0], SHIRTS[at % 4][0])}${animal(264, PAIRS[at % 4][1], SHIRTS[at % 4][1])}
  <rect x="-400" y="152" width="1120" height="24" fill="#874b26"/><rect x="-400" y="152" width="1120" height="5" fill="#c57a45"/>
  <path class="straw" d="M178 60 192 4" stroke="#6a2028" stroke-width="7" stroke-linecap="round"/>
  <path d="${CUP}" fill="#fffdf6" opacity=".62"/>
  <g clip-path="url(#cup)"><g class="drink-in"><rect x="110" y="38" width="100" height="120" fill="${DRINKS[at % 4]}"/><rect x="110" y="38" width="100" height="5" fill="#fff" opacity=".3"/></g>${ice(131, 130, 12)}${ice(152, 133, -8)}${ice(170, 129, 20)}</g>
  <path d="${CUP}" fill="none" stroke="#fffdf6" stroke-width="4"/>
  <rect x="126" y="62" width="68" height="58" rx="4" fill="#fffdf6"/>
  <text id="count" x="160" y="98" text-anchor="middle" font-size="38" font-weight="900" fill="#6a2028"></text><text x="160" y="114" text-anchor="middle" class="unit" font-size="14" font-weight="600" fill="#171a1c">giây</text></svg>`;
