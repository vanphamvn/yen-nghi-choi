// Who stands where, how many cats, and what a turn ends with. Every random choice comes in as `random`, so it can be tested.
export const CAST = ["duck", "toad", "hen", "dog"];
export const PLACES = [58, 160, 262]; // where the three guests in front stand
// [x, y, facing] of the places a cat may sit. None is in front of a guest.
export const PERCHES = [[34, 47, 1], [92, 47, -1], [236, 74, 1], [286, 74, -1], [30, 118, 1], [84, 118, -1], [226, 118, 1], [292, 118, -1], [121, 232, 1], [223, 232, 1]];
const CATS = [[4, 5], [5, 6], [6, 7], [7, 8]]; // later turns are busier: by then both players know the trick

export function shuffle(list, random = Math.random) {
  const copy = [...list];
  for (let at = copy.length - 1; at > 0; at--) {
    const other = Math.floor(random() * (at + 1));
    [copy[at], copy[other]] = [copy[other], copy[at]];
  }
  return copy;
}

export function room(turn, thing, random = Math.random) {
  const star = CAST[turn];
  const [few, many] = CATS[turn];
  const count = random() < .5 ? few : many;
  const others = shuffle(CAST.filter(name => name !== star), random).slice(0, 2);
  const place = Math.floor(random() * 3);
  const guests = PLACES.map((x, at) => ({ x, name: at === place ? star : others.shift(), thing: at === place ? thing : null }));
  return { star, thing, place, guests, cats: shuffle(PERCHES.map((_, at) => at), random).slice(0, count) };
}

// Four numbers in a row that contain the right one, not always in the same position.
export function numbers(count, random = Math.random) {
  const first = Math.max(1, count - Math.floor(random() * 4));
  return [0, 1, 2, 3].map(step => first + step);
}

export function result({ feared, thing, said }) {
  if (said === thing) return feared ? "caught" : "surprise";
  if (said) return "blur";
  return feared ? "safe" : "calm";
}

export function ending(turns) {
  const feared = turns.filter(turn => turn.feared).length;
  const seen = turns.filter(turn => turn.said === turn.thing).length;
  return { feared, seen, kind: seen + feared === 0 ? "cool" : seen === 0 ? "none" : seen < feared ? "fewer" : seen === feared ? "same" : "more" };
}
