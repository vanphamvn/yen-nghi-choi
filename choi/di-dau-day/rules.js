// "Đi đâu đây?": the rules only, no page code. It can be played on paper: a grid of 6 by 6 dots, 8 places, 8 slips.
// Everyone draws one shared line, one dot at a time. When it is stuck, the last place it reached is where everybody ends up.
export const SIZE = 6, START = 20, LAPS = 2;
export const PLACES = ["bien", "cho", "che", "xeo", "banh", "sach", "phim", "nha"];
export const PLAYERS = [3, 4, 5];

const DOTS = SIZE * SIZE, col = dot => dot % SIZE, row = dot => Math.floor(dot / SIZE);
export const spot = dot => [col(dot), row(dot)];
const steps = (a, b) => Math.abs(col(a) - col(b)) + Math.abs(row(a) - row(b));
const NEAR = Array.from({ length: DOTS }, (_, a) => Array.from({ length: DOTS }, (_, b) => b).filter(b => b !== a && Math.abs(col(a) - col(b)) < 2 && Math.abs(row(a) - row(b)) < 2));
const shuffle = (list, random) => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };

/** Where the places are: never beside each other or beside Yên. The beach is always at the sea, in the last column. */
function map(random) {
  for (;;) {
    const free = shuffle(Array.from({ length: DOTS }, (_, dot) => dot).filter(dot => steps(dot, START) > 1), random), taken = [];
    const beach = free.find(dot => col(dot) === SIZE - 1);
    taken.push(beach);
    for (const dot of free) if (taken.length < PLACES.length && taken.every(other => steps(dot, other) > 1)) taken.push(dot);
    if (taken.length === PLACES.length) return Object.fromEntries(taken.map((dot, at) => [dot, PLACES[at]]));
  }
}

/** A new round. `first` is the player who starts. No two players want the same place. */
export function deal(players, first = 0, random = Math.random) {
  return { players, first, places: map(random), wants: shuffle([...PLACES], random).slice(0, players), path: [START] };
}

export const turn = game => game.path.length - 1;
/** Who draws the step with this number; without a number, the next one. */
export const drawer = (game, step = turn(game)) => (game.first + step) % game.players;
/** The place the line reached last, or null while it has not reached any. */
export const last = game => { for (let at = game.path.length - 1; at > 0; at--) if (game.places[game.path[at]]) return game.places[game.path[at]]; return null; };

// Free dots beside the end of the line. A slanted step may not cut through a slanted step that is already there.
function open(path) {
  const end = path[path.length - 1];
  return NEAR[end].filter(dot => {
    if (path.includes(dot)) return false;
    if (col(dot) === col(end) || row(dot) === row(end)) return true;
    const one = path.indexOf(row(end) * SIZE + col(dot)), two = path.indexOf(row(dot) * SIZE + col(end));
    return one < 0 || two < 0 || Math.abs(one - two) !== 1;
  });
}
const lasts = (path, more) => more <= 0 || open(path).some(dot => lasts([...path, dot], more - 1));

/** The dots the next player may choose. Until everybody has had two turns, a way that ends too early is closed. */
export const moves = game => open(game.path).filter(dot => lasts([...game.path, dot], game.players * LAPS - game.path.length));
/** Dots that look free but are still closed. */
export const closed = game => { const may = moves(game); return open(game.path).filter(dot => !may.includes(dot)); };
/** Choosing this dot ends the round. */
export const isEnd = (game, dot) => !open([...game.path, dot]).length;
export const stuck = game => !open(game.path).length;

export function draw(game, dot) {
  if (!moves(game).includes(dot)) return false;
  game.path.push(dot);
  return true;
}
/** Takes the last step back, for a finger that slipped. */
export const undo = game => { if (turn(game)) game.path.pop(); };

/** How it ended: the place (null: the line reached none, everybody stays at Yên) and who wanted it (null: nobody). */
export function ending(game) {
  const place = last(game), winner = game.wants.indexOf(place);
  return { place, winner: winner < 0 ? null : winner };
}
