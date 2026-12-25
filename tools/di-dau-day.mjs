#!/usr/bin/env node
// Plays many rounds of "Đi đâu đây?" with made-up players and prints how they went. It cannot show whether the game is fun.
//   node tools/di-dau-day.mjs          600 rounds for every line, about 20 seconds
//   node tools/di-dau-day.mjs 2000     more rounds
// "careful": tries every dot, imagines 14 random ends for each, and takes the best one. "random": any dot.
import { fileURLToPath } from "node:url";
import * as R from "../choi/di-dau-day/rules.js";

export const seeded = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const any = (list, random) => list[Math.floor(random() * list.length)];
const finish = (game, random) => { while (!R.stuck(game)) game.path.push(any(R.moves(game), random)); return game; };
function careful(game, random, tries = 14) {
  const wanted = game.wants[R.drawer(game)]; let best = -1, choice;
  for (const dot of R.moves(game)) {
    let score = random() * .5;
    for (let k = 0; k < tries; k++) if (R.last(finish({ ...game, path: [...game.path, dot] }, random)) === wanted) score++;
    if (score > best) { best = score; choice = dot; }
  }
  return choice;
}
export function rounds(players, who, count, random) {
  const wins = Array(players).fill(0), lengths = []; let nobody = 0, yen = 0, one = 0, decided = 0, forced = 0;
  for (let k = 0; k < count; k++) {
    const game = R.deal(players, k % players, random), thinker = Math.floor(k / players) % players; let at = 0, only = 0;
    while (!R.stuck(game)) {
      const seat = R.drawer(game), may = R.moves(game); if (may.length === 1) only++;
      R.draw(game, who === "careful" || who === "one" && seat === thinker ? careful(game, random) : any(may, random));
      if (game.places[game.path.at(-1)]) at = R.turn(game);
    }
    const { place, winner } = R.ending(game), length = R.turn(game); lengths.push(length); decided += at / length; forced += only / length;
    if (!place) yen++; if (winner === null) nobody++; else { wins[(winner - game.first + players) % players]++; if (winner === thinker) one++; } // counted by order of play
  }
  lengths.sort((a, b) => a - b); const share = n => Math.round(n / count * 100);
  return { players, who, turns: +(lengths.reduce((a, b) => a + b) / count).toFixed(1), shortest: lengths[0], "5%": lengths[Math.floor(count * .05)], "95%": lengths[Math.floor(count * .95)],
    "wins by order %": wins.map(share).join(" / "), "careful one %": who === "one" ? share(one) : "", "each other %": who === "one" ? Math.round((count - nobody - one) / count / (players - 1) * 100) : "", "nobody %": share(nobody), "Yên %": +(yen / count * 100).toFixed(1), "decided at %": Math.round(decided / count * 100), "only one dot %": Math.round(forced / count * 100) };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const count = Number(process.argv[2]) || 600, only = Number(process.argv[3]);
  console.table((only ? [only] : R.PLAYERS).flatMap(players => ["careful", "one", "random"].map(who => rounds(players, who, count, seeded(players * 7 + 1)))));
}
