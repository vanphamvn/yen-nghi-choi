// Which dare belongs to which week. Weeks are counted from 1, the week of the first dare.
// Only plain arithmetic on the time since 1970: the phone's own timezone is never asked.
const DAY = 86_400_000;
const WEEK = 7 * DAY;
const VIETNAM = 7 * 3_600_000; // UTC+7 all year, no summer time
const LAST = 5200;

const start = dares => Date.parse(dares[0].monday + "T00:00:00Z");

/** The week number at a moment in time. Before the first dare starts it is already week 1. */
export const weekAt = (dares, now) => Math.min(LAST, Math.max(1, Math.floor((now + VIETNAM - start(dares)) / WEEK) + 1));

/** ?tuan=3 shows week 3. Anything that is not a sensible week number is ignored. */
export function askedWeek(search) {
  const asked = new URLSearchParams(search).get("tuan") || "";
  return /^[1-9]\d{0,3}$/.test(asked) && Number(asked) <= LAST ? Number(asked) : 0;
}

/** Every dare shown up to this week, the latest first and each one once. The first entry is the dare of the week. */
export function shown(dares, week) {
  const list = [];
  for (let at = 1; at <= week; at++) {
    const monday = new Date(start(dares) + (at - 1) * WEEK).toISOString().slice(0, 10);
    const dare = dares.find(one => one.monday === monday) || list.at(-1);
    if (list.includes(dare)) list.splice(list.indexOf(dare), 1);
    list.unshift(dare);
  }
  return list;
}

/** The words on the "Giữ làm kỷ niệm" picture: the dare they played and the day, in Vietnam. No names and no result. */
export function souvenirText(dare, now) {
  const [year, month, day] = new Date(now + VIETNAM).toISOString().slice(0, 10).split("-");
  return { name: `yen-keo-tuan-${year}-${month}-${day}`, eyebrow: "Góc chơi của Yên", title: "Kèo của tuần", line: dare.words, date: `${day}/${month}/${year}` };
}

/** The Monday after this week, written the way people say it: "4/1". */
export function nextMonday(dares, week) {
  const day = new Date(start(dares) + week * WEEK);
  return `${day.getUTCDate()}/${day.getUTCMonth() + 1}`;
}
