// answers: true for "tin", false for "xạo", null when skipped.
export const ENDINGS = ["Trật hơi nhiều. Mà giờ biết chiêu rồi đó.", "Nửa tin nửa ngờ. Vậy cũng lành.", "Trật đúng một cái.", "Trúng hết. Cóc hết dám đăng."];
export const ALL_SKIPPED = "Chưa đoán tờ nào hết. Chơi lại không?";
export const NO_MISS = "Đoán tờ nào trúng tờ đó.";

export function outcome(rounds, answers) {
  const right = rounds.filter((round, at) => answers[at] === round.real).length;
  const wrong = rounds.filter((round, at) => answers[at] !== null && answers[at] !== round.real);
  const skipped = rounds.length - right - wrong.length;
  const line = skipped === rounds.length ? ALL_SKIPPED
    : skipped && !wrong.length ? NO_MISS
      : ENDINGS[right < 3 ? 0 : right < 5 ? 1 : right - 3];
  const fooled = wrong.find(round => !round.real);
  const trick = fooled ? `Chiêu gạt được bạn: ${fooled.trick}.`
    : wrong.length ? "Chưa chiêu nào gạt được bạn. Có tin thiệt mà bạn ngờ oan." : "";
  return { right, line, trick };
}
