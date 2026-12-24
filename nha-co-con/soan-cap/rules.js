// Để con soạn cặp: the subjects, the things and the week, with nothing about the page.
// What a subject needs is Yên's guess, never a school's list: every family can add and drop things.
import { big } from "../chung.js";
export { big };

export const THINGS = [
  { id: "sach", vi: "sách với tập", en: "my books" },
  { id: "viet", vi: "hộp viết", en: "my pencil case" },
  { id: "thuoc", vi: "cây thước", en: "my ruler" },
  { id: "mau", vi: "hộp màu", en: "my crayons" },
  { id: "giay", vi: "đôi giày", en: "my shoes" },
  { id: "sao", vi: "cây sáo", en: "my recorder" },
  { id: "keo", vi: "kéo với hồ dán", en: "my scissors and glue" }
];
// on the practice table only: nobody needs it for a lesson
export const BALL = { id: "banh", vi: "trái banh", en: "my ball" };
export const TABLE = [...THINGS, BALL];
// on the real list only
export const MORE = [
  { id: "nuoc", vi: "chai nước" }, { id: "ao-mua", vi: "áo mưa" }, { id: "khan", vi: "khăn quàng" }, { id: "bang", vi: "bảng con" },
  { id: "ao", vi: "áo thể dục" }, { id: "compa", vi: "cây compa" }, { id: "may-tinh", vi: "máy tính" }
];
export const REAL = [...THINGS, ...MORE];
export const thing = id => [...REAL, BALL].find(it => it.id === id);

const EVERY = ["sach", "viet"]; // whatever the subject
export const SUBJECTS = [
  { id: "toan", vi: "toán", needs: ["thuoc"] },
  { id: "tieng-viet", vi: "tiếng Việt", needs: [] },
  { id: "tieng-anh", vi: "tiếng Anh", needs: [] },
  { id: "the-duc", vi: "thể dục", needs: ["giay"] },
  { id: "my-thuat", vi: "mỹ thuật", needs: ["mau"] },
  { id: "am-nhac", vi: "âm nhạc", needs: ["sao"] },
  { id: "cong-nghe", vi: "công nghệ", needs: ["keo"] },
  { id: "tin-hoc", vi: "tin học", needs: [] },
  { id: "dao-duc", vi: "đạo đức", needs: [] },
  { id: "tu-nhien", vi: "tự nhiên và xã hội", needs: [] },
  { id: "khoa-hoc", vi: "khoa học", needs: [] },
  { id: "su-dia", vi: "lịch sử và địa lí", needs: [] },
  { id: "trai-nghiem", vi: "trải nghiệm", needs: [] },
  { id: "ngu-van", vi: "ngữ văn", needs: [], older: true },
  { id: "khtn", vi: "khoa học tự nhiên", needs: [], older: true },
  { id: "cong-dan", vi: "giáo dục công dân", needs: [], older: true }
];
export const subject = id => SUBJECTS.find(it => it.id === id);

export const DAYS = [
  { id: "hai", vi: "thứ Hai", en: "Monday" }, { id: "ba", vi: "thứ Ba", en: "Tuesday" }, { id: "tu", vi: "thứ Tư", en: "Wednesday" }, { id: "nam", vi: "thứ Năm", en: "Thursday" },
  { id: "sau", vi: "thứ Sáu", en: "Friday" }, { id: "bay", vi: "thứ Bảy", en: "Saturday" }, { id: "cn", vi: "Chủ nhật", en: "Sunday" }
];
export const SCHOOL_DAYS = DAYS.slice(0, 6);
export const dayOf = id => DAYS.find(it => it.id === id);

// practice: made-up days, and one subject with its one thing
export const TRY = ["the-duc", "my-thuat", "toan", "am-nhac", "cong-nghe"];
export const MADE_UP = [
  { day: "tu", subjects: ["toan", "my-thuat", "the-duc"] },
  { day: "hai", subjects: ["tieng-viet", "am-nhac", "cong-nghe"] },
  { day: "sau", subjects: ["tieng-anh", "am-nhac", "my-thuat"] },
  { day: "nam", subjects: ["toan", "khoa-hoc", "the-duc"] }
];
export const names = ids => ids.map(id => subject(id).vi).join(", ");

// what these subjects ask for, always in the same order
export function needed(subjects) {
  const ids = subjects.length ? [...EVERY, ...subjects.flatMap(id => subject(id).needs)] : [];
  return REAL.map(it => it.id).filter(id => ids.includes(id));
}
export const why = (id, subjects) => EVERY.includes(id) ? "môn nào cũng cần" : names(subjects.filter(one => subject(one).needs.includes(id)));

// a real day: its subjects, and the things this family changed (added when not needed, dropped when needed)
export const EMPTY = { subjects: [], changed: [] };
const swap = (list, id) => list.includes(id) ? list.filter(other => other !== id) : [...list, id];
export function carry({ subjects, changed }) {
  const base = needed(subjects);
  return REAL.map(it => it.id).filter(id => base.includes(id) !== changed.includes(id));
}
export function tapSubject(plan, id) {
  const subjects = swap(plan.subjects, id), before = needed(plan.subjects), after = needed(subjects);
  // a change made for a thing means nothing any more once the subject behind it comes or goes
  return { subjects, changed: plan.changed.filter(one => before.includes(one) === after.includes(one)) };
}
export const tapThing = (plan, id) => ({ ...plan, changed: swap(plan.changed, id) });

// the week lives in the address of the page, after the #: it is never sent anywhere, and nothing is stored
export const toHash = week => {
  const days = SCHOOL_DAYS.map(({ id }) => [id, week[id]]).filter(([, plan]) => plan && (plan.subjects.length || plan.changed.length));
  return days.length ? "#" + days.map(([id, { subjects, changed }]) => `${id}=${subjects.join(".")}${changed.length ? "_" + changed.join(".") : ""}`).join("&") : "";
};
export function fromHash(hash) {
  const known = (words, all) => [...new Set((words || "").split("."))].filter(id => all.some(it => it.id === id)), week = {};
  for (const part of hash.slice(1).split("&")) {
    const [id, rest = ""] = part.split("="), [subjects, changed] = rest.split("_");
    const plan = { subjects: known(subjects, SUBJECTS), changed: known(changed, REAL) };
    if (SCHOOL_DAYS.some(day => day.id === id) && plan.subjects.length + plan.changed.length) week[id] = plan;
  }
  return week;
}

export const tomorrow = now => DAYS[now.getDay()].id; // getDay counts from Sunday, DAYS from Monday: already one day on
// no school on Sunday; Saturday only for a family that filled it in
export function nextSchoolDay(now, week) {
  const id = tomorrow(now);
  return id === "cn" || id === "bay" && !week.bay ? "hai" : id;
}
