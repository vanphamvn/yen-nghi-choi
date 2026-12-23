// What a frame shows, and what the neighbours say about it.
export const WIDE = 320, HIGH = 210, FRAME = 120;
const PEEK = .12; // a thing counts as in the photo when this share of it shows
const FOUND = .55; // and as found when most of it does

export const clamp = ([x, y]) => [Math.min(WIDE - FRAME, Math.max(0, x)), Math.min(HIGH - FRAME, Math.max(0, y))];
export function share([left, top, width, height], [x, y]) {
  const across = Math.min(left + width, x + FRAME) - Math.max(left, x);
  const down = Math.min(top + height, y + FRAME) - Math.max(top, y);
  return across > 0 && down > 0 ? across * down / (width * height) : 0;
}
const shows = spot => thing => share(thing.at, spot) >= PEEK;
export const inside = (scene, spot) => ({ nice: scene.nice.filter(shows(spot)), mess: scene.mess.filter(shows(spot)) });
export const found = (scene, spot) => share(scene.out.at, spot) >= FOUND;

// At most two comments: [who, words]. An empty list means the photo shows nothing at all.
export function comments(scene, spot) {
  const { nice, mess } = inside(scene, spot);
  if (mess.length) return mess.slice(0, 2).map(thing => [thing.who, thing.says]);
  return nice.length ? [scene.envy] : [];
}
