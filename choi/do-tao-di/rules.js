// The rules of "Đố tao đi", without any page code.
export const MOST = 5; // questions in one round
export const LONGEST = 240; // characters in one question or one answer

// Typed or pasted text on its way to the screen: one line, no invisible control or direction marks. Accents and emoji stay as they are.
export function clean(text) {
  return text.normalize("NFC").replace(/\s+/gu, " ").replace(/[\p{Cc}\u200B\u200E\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/gu, "").trim();
}

// Is there anything to read? A field with only spaces, or only accents without a letter, counts as empty.
export const written = text => /[\p{L}\p{N}\p{P}\p{S}]/u.test(clean(text));

// A round is a row of question numbers. The first in the row is asked. `back` holds the ones that were asked before.
export const newRound = count => ({ row: Array.from({ length: count }, (_, at) => at), done: [], back: [] });

// Got it: the question leaves the row. Not yet: it goes to the end and is asked again. The round is over when the row is empty.
export function answered({ row, done, back }, got) {
  const [now, ...rest] = row;
  if (now === undefined) return { row, done, back };
  return got ? { row: rest, done: [...done, now], back } : { row: [...rest, now], done, back: back.includes(now) ? back : [...back, now] };
}
