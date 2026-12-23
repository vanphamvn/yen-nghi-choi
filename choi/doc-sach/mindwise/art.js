// Paper-cut people behind the windows. Decoration only: the words never depend on them.
const person = (hair, shirt, face, more = "") => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M0 0H100V100H0Z" fill="#f0c877"/><path d="M18 100C18 76 32 69 50 69S82 76 82 100Z" fill="${shirt}"/><path d="M43 58H57V73H43Z" fill="#d79b6c"/><circle cx="50" cy="44" r="19" fill="#e8b488"/>${hair}${face}${more}</svg>`;
const eyes = '<circle cx="43" cy="45" r="2.2" fill="#2b1a12"/><circle cx="57" cy="45" r="2.2" fill="#2b1a12"/>';
const mouth = d => `<path d="${d}" fill="none" stroke="#6a2028" stroke-width="2.4" stroke-linecap="round"/>`;
const bob = '<path d="M28 56C24 28 34 20 50 20S76 28 72 56L66 56C68 44 64 36 56 34 46 40 36 38 34 42L34 56Z" fill="#2b1a12"/>';
const short = '<path d="M31 42C29 26 38 20 52 20 66 20 72 30 69 42 64 33 54 32 44 33 37 34 33 37 31 42Z" fill="#171a1c"/>';
const bun = '<circle cx="50" cy="17" r="9" fill="#644629"/><path d="M31 44C29 28 38 22 50 22S71 28 69 44C62 34 38 34 31 44Z" fill="#644629"/>';
const cap = '<path d="M31 38C31 24 39 19 50 19S69 24 69 38Z" fill="#a3202b"/><path d="M48 34H80V39H48Z" fill="#6a2028"/>';
const mobile = '<rect x="60" y="66" width="17" height="27" rx="3" fill="#171a1c"/><rect x="62.500" y="69" width="12" height="20" fill="#c2d5e3"/>';

export const PEOPLE = [
  person(short, "#47525a", eyes + mouth("M45 54Q50 58 55 54"), '<path d="M46 56V76M50 57V76M54 56V76" stroke="#fffdf6" stroke-width="2.500"/><path d="M26 74H74Q72 96 50 96T26 74Z" fill="#a3202b"/><path d="M26 74H74V79H26Z" fill="#fffdf6"/><path d="M58 74 84 48" stroke="#644629" stroke-width="3"/>'),
  person(bob, "#40561f", eyes + mouth("M45 55H55"), mobile + '<rect x="66" y="10" width="30" height="20" rx="9" fill="#fffdf6"/><g fill="#6a2028"><circle cx="74" cy="20" r="2.500"/><circle cx="81" cy="20" r="2.500"/><circle cx="88" cy="20" r="2.500"/></g>'),
  person(bun, "#b3682d", eyes + mouth("M44 55Q50 52 56 55"), '<ellipse cx="80" cy="18" rx="18" ry="13" fill="#fffdf6"/><path d="M69 16H91Q89 27 80 27T69 16Z" fill="#a3202b"/><path d="M73 16Q76 11 80 16T87 16" fill="none" stroke="#b3682d" stroke-width="2.500"/><circle cx="68" cy="34" r="3" fill="#fffdf6"/>'),
  person(cap, "#7d8f3a", mouth("M40 45Q43 41 46 45M54 45Q57 41 60 45") + '<path d="M42 51H58Q56 61 50 61T42 51Z" fill="#6a2028"/>', mobile),
  person(bob, "#6a2028", eyes + mouth("M44 56Q50 59 56 54"), '<path d="M66 66H84V80Q84 88 75 88T66 80Z" fill="#fffdf6"/><path d="M84 70Q92 70 90 76T83 80" fill="none" stroke="#fffdf6" stroke-width="3"/><path d="M71 60Q68 56 72 52M79 60Q76 56 80 52" fill="none" stroke="#fffdf6" stroke-width="2.500"/>'),
  person(short, "#3f6f9a", '<path d="M39 46H46M54 46H61" stroke="#2b1a12" stroke-width="2.400" stroke-linecap="round"/>' + mouth("M46 56H54"), '<path d="M30 42C28 12 72 12 70 42" fill="none" stroke="#6a2028" stroke-width="5"/><rect x="26" y="38" width="10" height="17" rx="5" fill="#6a2028"/><rect x="64" y="38" width="10" height="17" rx="5" fill="#6a2028"/>')
];

const shut = (x, y) => `<rect x="${x - 5}" y="${y - 5}" width="70" height="70" fill="#fffdf6"/><path d="M${x} ${y}h60v60h-60z" fill="#40561f"/><path d="M${x} ${y + 10}h60m-60 10h60m-60 10h60m-60 10h60m-60 10h60M${x + 30} ${y}v60" stroke="#2e4014" stroke-width="3"/>`;
export const street = `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice"><path d="M0 0H320V180H0Z" fill="#efe6d0"/><path d="M0 0H320V16H0Z" fill="#b3682d"/>${shut(32, 50)}${shut(228, 50)}<rect x="122" y="42" width="76" height="76" fill="#fffdf6"/><svg x="128" y="48" width="64" height="64" viewBox="0 0 100 100">${PEOPLE[1]}</svg><path d="M116 42h10v76h-10zM194 42h10v76h-10z" fill="#40561f"/><path d="M0 150H320V180H0Z" fill="#59656b"/><path d="M20 150q14-34 28 0zM262 150q18-40 36 0z" fill="#7d8f3a"/></svg>`;
