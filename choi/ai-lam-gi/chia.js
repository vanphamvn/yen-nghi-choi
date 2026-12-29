// "Ai làm gì?": who does what in a school group task. The rules only: no page, no clock, nothing stored or sent.
// A job is a plain text. A person is a number, 0 to 5, shown as a cup. `rnd` can be replaced, so tests can repeat a draw.
export const CUPS = ["Ly đỏ", "Ly vàng", "Ly xanh dương", "Ly hồng", "Ly xanh lá", "Ly tím"];
export const SPEAK = "Đứng nói", HAND_IN = "Nộp bài";
/** The jobs on offer. The first five are ticked when the page opens. */
export const JOBS = ["Tìm bài", "Viết bài", "Làm slide", SPEAK, HAND_IN, "Bấm slide", "Dò lỗi", "Vẽ, trang trí", "Quay clip", "In bài"];
export const TICKED = 5, MIN_JOBS = 2, MAX_JOBS = 12, MAX_LETTERS = 30;

export function shuffle(list, rnd = Math.random) {
  const all = [...list];
  for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
  return all;
}

/** A typed job, tidied. Gives "" when there is nothing left. */
export const tidy = words => words.normalize("NFC").replace(/\s+/g, " ").trim().slice(0, MAX_LETTERS).trim();
/** The job in the list with the same words, large or small letters. */
export const same = (list, words) => list.find(job => job.toLocaleLowerCase("vi") === words.toLocaleLowerCase("vi"));

/**
 * One draw. The slips are shuffled here, before anybody picks one, and the machine also draws who goes first.
 * As many jobs as people, or more: one slip for each job. Nobody has more than one slip more than anybody else.
 * Fewer jobs than people: everybody gets exactly one slip, so some jobs are on two slips. Speaking is shared first, handing in last.
 */
export function deal(jobs, people, rnd = Math.random) {
  const spare = Math.max(0, people - jobs.length), middle = shuffle(jobs.filter(job => job !== SPEAK && job !== HAND_IN), rnd);
  const order = [...jobs.filter(job => job === SPEAK), ...middle, ...jobs.filter(job => job === HAND_IN)];
  const extra = Array.from({ length: spare }, (_, at) => order[at % order.length]);
  return { people, first: Math.floor(rnd() * people), slips: shuffle([...jobs, ...extra], rnd).map(job => ({ job, who: null })) };
}
export const drawn = draw => draw.slips.filter(slip => slip.who !== null).length;
/** Whose turn it is, or null when every slip is taken. */
export const turn = draw => drawn(draw) < draw.slips.length ? (draw.first + drawn(draw)) % draw.people : null;
/** Takes a slip for the person whose turn it is. A slip that is already open stays as it is. */
export function take(draw, at) {
  const slip = draw.slips[at], who = turn(draw);
  if (!slip || slip.who !== null) return null;
  slip.who = who;
  return who;
}
/** The jobs of each person, in the order they were ticked. */
export const plan = (draw, jobs) => Array.from({ length: draw.people }, (_, who) => jobs.filter(job => draw.slips.some(slip => slip.who === who && slip.job === job)));

export const holders = (plan, job) => plan.flatMap((mine, who) => mine.includes(job) ? [who] : []);
/** What `who` could get for `job`: one job of somebody else, never one they already share. */
export const swaps = (plan, who, job) => plan.flatMap((theirs, other) => other === who || theirs.includes(job) ? [] : theirs.filter(give => !plan[who].includes(give)).map(give => ({ other, give })));
export const helpers = (plan, job) => plan.flatMap((mine, who) => mine.includes(job) ? [] : [who]);

/** One job for one job, so everybody keeps as many as before. The old plan is not touched. */
export const swap = (plan, who, job, other, give) => plan.map((mine, at) => at === who ? mine.map(x => x === job ? give : x) : at === other ? mine.map(x => x === give ? job : x) : [...mine]);
/** More people on the same job. Nobody loses anything. */
export const join = (plan, job, people) => plan.map((mine, at) => people.includes(at) && !mine.includes(job) ? [...mine, job] : [...mine]);

/** " (cả nhóm)", " (chung với Ly đỏ, Ly tím)" or nothing. */
export function shared(plan, job, who) {
  const all = holders(plan, job), others = all.filter(at => at !== who);
  return !others.length ? "" : all.length === plan.length ? " (cả nhóm)" : ` (chung với ${others.map(at => CUPS[at]).join(", ")})`;
}
/** The plain list for the group chat. Real names are typed there, by the group, and never here. */
export const list = plan => ["Ai làm gì?", ...plan.map((mine, who) => `${CUPS[who]} (___): ${mine.map(job => job + shared(plan, job, who)).join(", ")}`)].join("\n");

/** How the slips fall, said before the draw. */
export function rule(jobs, people) {
  const each = Math.floor(jobs / people), more = jobs % people;
  if (jobs < people) return `${jobs} việc, ${people} người: mỗi người bốc 1 lá. Có việc hai người trở lên làm chung.`;
  if (!more) return `${jobs} việc, ${people} người: mỗi người bốc ${each} lá.`;
  return `${jobs} việc, ${people} người: ${more} người bốc ${each + 1} lá, còn lại ${each} lá.`;
}
