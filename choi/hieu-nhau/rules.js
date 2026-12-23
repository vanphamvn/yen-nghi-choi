// The rules of the game, without any page code. An answer is 0 or 1; null means "Bỏ qua".
export const FEWEST = 3;

// A question counts only when both people answered it.
export function tally(answers, guesses) {
  let asked = 0;
  let matched = 0;
  answers.forEach((answer, index) => {
    const guess = guesses[index] ?? null;
    if (answer === null || guess === null) return;
    asked++;
    if (answer === guess) matched++;
  });
  return { asked, matched };
}

// Index into a pack's four endings, or null when too few questions are left to say anything.
export function endingIndex({ asked, matched }) {
  if (asked < FEWEST) return null;
  if (matched === asked) return 3;
  if (matched <= 1) return 0;
  return matched <= asked / 2 ? 1 : 2;
}

// The next question the guesser should see: the ones the first person skipped are left out.
export function nextToGuess(answers, from) {
  for (let index = from; index < answers.length; index++) if (answers[index] !== null) return index;
  return -1;
}

// A seasonal pack leaves by itself after its last day, by the clock of the phone. Packs without a date always stay.
export function onShow(pack, now) {
  if (!pack.until) return true;
  const [year, month, day] = pack.until.split("-").map(Number);
  return now < new Date(year, month - 1, day + 1);
}
