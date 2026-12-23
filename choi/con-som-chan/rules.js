// The bag, the cat and the arithmetic. No page and no clock in here, so all of it can be tested on its own.
import { BAGS, THINGS, OPENING, CAT, CAT_OUT, CAT_IN, PACKED, LOOK, LOOKED, EMPTY, FOLDS, SPILL, ZIP, ALL_IN, ORDER } from "./story.js";

export const SPOTS = Object.keys(LOOK);
const TICKETS = [10, 20, 30, 45, 60, 90, 120, 180];
const LONG = [60, 90, 120, 180, 240, 300, 420, 600];
// Someone who needed minutes the first time must find a fitting ticket the second time.
export const tickets = last => last > 150 ? LONG : TICKETS;

export const pack = round => ({ round, left: new Set(BAGS[round]), cat: "tap", pats: 0, looked: new Set(), full: false, folds: 0, spill: 0, zip: 0, done: false, words: OPENING[round] });

// One tap on one thing. Changes the state, says what happened and tells which step the time belongs to.
export function tap(state, thing) {
  const say = (step, words) => { state.words = words; return step; };
  const into = (item, step = item) => {
    if (state.cat === "cap") return say("meo", CAT_IN);
    state.left.delete(item);
    return say(step, state.left.size ? PACKED[item] : PACKED[item] + " " + ALL_IN);
  };
  if (state.cat === "cap" && (thing === "meo" || thing === "cap")) { state.cat = "di"; return say("meo", CAT_OUT); }
  if (state.cat === "tap" && (thing === "meo" || thing === "tap")) {
    if (++state.pats === 3) state.cat = "cap";
    return say("meo", CAT[state.round][state.pats - 1]);
  }
  if (thing === "sach") return into("sach");
  if (thing === "tap") return into("tap", "meo");
  if (SPOTS.includes(thing)) {
    if (state.looked.has(thing)) return say("but", LOOKED);
    if (state.looked.size < 2) { state.looked.add(thing); return say("but", LOOK[thing]); }
    if (state.cat !== "cap") state.looked.add(thing);
    return into("but"); // the pen is always in the last place you look
  }
  if (thing === "binh") {
    if (state.full) return into("binh");
    state.full = true;
    return say("binh", EMPTY);
  }
  if (thing === "ao") return state.folds < 2 ? say("ao", FOLDS[state.folds++]) : into("ao");
  if (thing === "mau") return state.spill < 3 ? say("mau", SPILL[state.spill++]) : into("mau");
  if (thing === "cap") {
    if (state.left.size) return say("khoa", "Còn thiếu: " + [...state.left].map(item => THINGS[item]).join(", ") + ".");
    state.done = state.zip === 1;
    return say("khoa", ZIP[state.zip++]);
  }
  return null;
}

// Milliseconds per step become whole seconds that add up to the total on the receipt.
export function receipt(spent) {
  const rows = ORDER.filter(step => step in spent).map(step => ({ step, exact: spent[step] / 1000, seconds: Math.floor(spent[step] / 1000) }));
  const total = Math.max(1, Math.round(rows.reduce((sum, row) => sum + row.exact, 0)));
  let missing = total - rows.reduce((sum, row) => sum + row.seconds, 0);
  for (const row of [...rows].sort((a, b) => (b.exact - b.seconds) - (a.exact - a.seconds))) if (missing-- > 0) row.seconds++;
  return { total, rows: rows.map(({ step, seconds }) => ({ step, seconds })) };
}

export const time = seconds => {
  const minutes = Math.floor(seconds / 60), rest = seconds % 60;
  if (minutes && rest === 30) return `${minutes} phút rưỡi`;
  return [minutes && `${minutes} phút`, (rest || !minutes) && `${rest} giây`].filter(Boolean).join(" ");
};

export const off = ({ guess, total }) => Math.abs(total - guess);
export const kind = run => off(run) <= 2 ? "near" : run.total > run.guess ? "over" : "under";

export function compare(first, second) {
  const better = off(first) - off(second);
  if (better > 0) return `Lần hai đoán sát hơn ${time(better)}.`;
  if (better < 0) return `Lần hai còn lệch hơn ${time(-better)}. Mèo vui lắm.`;
  return "Hai lần lệch y như nhau.";
}
