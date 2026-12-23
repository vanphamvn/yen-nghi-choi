// The rules of the four jobs and of the ending, without the page. Nothing here can fail a player: every result is a small story.
export const FULL = 10; // the glass holds ten splashes; one more runs over
export const FAST_MS = 700; // two waves of the fan closer together than this feed the fire
export const LEVEL = { first: 13, second: 6 }; // how far to lift the table leg until the table is straight

export const poured = splashes => splashes > FULL ? "over" : splashes > 4 ? "deep" : "low";
export const tilt = (lift, level) => (level - lift) * .8; // degrees
export const straight = (lift, level) => Math.abs(lift - level) <= 1;
// Slow always helps, so nobody is too slow for this job.
export const stroke = (anger, gap) => gap < FAST_MS ? Math.min(anger + 1, 6) : anger - 1;

// first: the two jobs picked by name; last: the job picked after trying, or null for "don't know yet".
export function ending(first, last) {
  if (!last) return "unsure";
  return first.includes(last) ? "same" : "changed";
}
