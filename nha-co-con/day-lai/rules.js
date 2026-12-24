// Để con dạy lại: the questions, three tiny lessons and the English words, with nothing about the page, so the tests can read them.
import { big } from "../chung.js";
export { big } from "../chung.js";

// The child is "cô" or "thầy" while teaching. {cô} in a text becomes the chosen one, {Cô} with a capital.
export const NAMES = ["cô", "thầy"];
export const fill = (words, name) => words.replaceAll("{cô}", name).replaceAll("{Cô}", big(name));

// The third question changes one thing in the lesson. Which thing depends on the lesson, not on what the parent knows.
export const KINDS = [
  { id: "so", vi: "Bài có số", ask: "Đổi số này thì sao?" },
  { id: "chu", vi: "Bài về chữ", ask: "Đổi chữ này thì sao?" },
  { id: "khac", vi: "Bài khác", ask: "Không có cái này thì sao?" }
];
export const kind = id => KINDS.find(it => it.id === id);
export const ask = (at, id, name) => [fill("Khúc này là sao {cô}?", name), "Cho ví dụ đi.", kind(id).ask][at];

// Stuck: the line to write down for the real teacher. The dots are for the child to fill in.
export const NOTES = ["Cô ơi, khúc ………… là sao vậy cô?", "Cô ơi, ví dụ của ………… là gì vậy cô?", "Cô ơi, đổi ………… thì sao vậy cô?"];
// Questions nobody in the house has to be able to answer
export const RIDDLES = ["Sao bảng đen mà màu xanh vậy {cô}?", "Sao một tuần có bảy ngày vậy {cô}?", "Ai đặt tên cho số tám vậy {cô}?"];
export const toSchool = riddle => "Cô ơi, " + riddle[0].toLowerCase() + fill(riddle.slice(1), "cô");

// rows: what is on the page. points: the row the pupil points at in question 1 and 3. ways: one way to answer, never the only one.
// task, tried, fix: the child sets a small task, the pupil gets it honestly wrong, the child shows where.
export const LESSONS = [
  {
    id: "cong", vi: "8 + 5", kind: "so",
    rows: ["8 + 5 = ?", "5 là 2 với 3", "8 + 2 = 10", "10 + 3 = 13"], points: [1, null, 0],
    ways: ["8 thiếu 2 là tròn 10. Nên {cô} lấy 2 của số 5, còn lại 3.", "Có 8 cái bánh, thêm 5 cái. Bỏ vô 2 cái cho đủ chục, còn 3 cái lẻ.", "Đổi 5 thành 6 thì còn lại 4. Vậy là 14."],
    task: "9 + 4 = ?", tried: ["9 + 1 = 10", "10 + 4 = 14"], fix: "Số 4 cho số 9 hết 1 rồi, còn 3 thôi. 10 thêm 3 là 13."
  },
  {
    id: "ngan-nap", vi: "Ngăn nắp", kind: "chu",
    rows: ["Ngăn nắp", "là đồ nào để đúng chỗ đó."], points: [1, null, 0],
    ways: ["Dép thì lên kệ, tập thì vô cặp. Món nào cũng có chỗ của nó.", "Cái tủ của ngoại đó. Nhắm mắt cũng lấy trúng cuộn chỉ.", "Đổi thành “bừa bộn” là ngược lại liền: kiếm chiếc dép hết buổi sáng."],
    task: "Đặt một câu có chữ “ngăn nắp”.", tried: ["Phòng em rất ngăn nắp,", "chiếc dép nằm trên nóc tủ."], fix: "Dép nằm trên nóc tủ thì chưa ngăn nắp. Dép lên kệ mới phải."
  },
  {
    id: "to-noi", vi: "Tô nổi", kind: "khac",
    rows: ["Tô inox thả vô thau nước: nổi.", "Muỗng inox: chìm.", "Tại trong lòng tô có không khí."], points: [2, null, 2],
    ways: ["Lòng tô đầy không khí, choán nhiều chỗ, nên nước đỡ nổi. Muỗng thì đặc, choán ít chỗ, nước đỡ không nổi.", "Ghe sắt ngoài sông đó. Nặng vậy mà vẫn nổi.", "Múc nước vô đầy tô coi. Hết không khí là tô chìm."],
    task: "Chén inox với nĩa inox, cái nào nổi?", tried: ["Cái nĩa nổi.", "Tại nó nhỏ hơn."], fix: "Nhỏ mà đặc thì vẫn chìm. Em thả vô thau nước coi."
  }
];

export const WORDS = [
  { id: "to", vi: "tô", en: "bowl" },
  { id: "muong", vi: "muỗng", en: "spoon" },
  { id: "com", vi: "cơm", en: "rice" },
  { id: "nuoc", vi: "nước", en: "water" }
];
export const repeat = word => `Repeat after me: ${word.en}.`;

// The address opens the three questions, so a saved link needs one tap in the evening: #hoi, or #hoi=thay when the child is "thầy".
export const toHash = name => name === "thầy" ? "#hoi=thay" : "#hoi";
export const fromHash = hash => hash === "#hoi" ? "cô" : hash === "#hoi=thay" ? "thầy" : "";
