// Nhắn thầy cô: the situations, the choices and the two messages. No page in here, so Node can go through every combination.
// {ai} is thầy or cô, {em} is what the pupil calls themself (em or con). ___ stays blank: a name, a class, a lesson, a reason.
// Rules: a reason is never suggested, only a blank for the pupil's own. No sentence says the teacher will agree.
// "Muốn nói riêng" never asks what it is about. docs/teen-corner/nhan-thay-co.md lists every message, and a test compares the two.
import { big } from "../xin/chung.js";

export const TEACHERS = [{ id: "co", word: "cô" }, { id: "thay", word: "thầy" }];
export const SELVES = [{ id: "em", word: "em" }, { id: "con", word: "con" }];
export const LENGTHS = [{ id: "ngan", name: "Ngắn" }, { id: "du", name: "Đủ hơn" }];

export const fill = (words, { teacher, self }) => words
  .replaceAll("{ai}", teacher.word).replaceAll("{Ai}", big(teacher.word))
  .replaceAll("{em}", self.word).replaceAll("{Em}", big(self.word));

const question = (id, name, ask, options, note = "") => ({ id, name, ask, options, note });
const BREAK = { id: "choi", label: "Giờ ra chơi", short: "Giờ ra chơi", full: "Giờ ra chơi bữa nào rảnh," };
const AFTER = { id: "sau", label: "Sau giờ học", short: "Sau giờ học", full: "Sau giờ học bữa nào rảnh," };
const BY_TEXT = { id: "nhan", label: "Qua tin nhắn" };

// what: the middle of the message, given the chosen options by question id. short and full are lists of sentences.
export const SITUATIONS = [
  {
    id: "hieu-bai", name: "Chưa hiểu bài",
    questions: [
      question("cho", "Chưa hiểu", "Chưa hiểu chỗ nào?", [
        { id: "bai-tap", label: "Một bài tập", says: "{Em} chưa hiểu cách làm bài tập ___.", more: "{Em} bị kẹt ở chỗ ___." },
        { id: "khuc", label: "Một phần trong bài", says: "{Em} chưa hiểu phần ___ của bài ___.", more: "{Em} thấy rối nhất là chỗ ___." },
        { id: "het", label: "Gần như cả bài", says: "Bài ___ {em} gần như chưa hiểu gì hết.", more: "{Em} bắt đầu thấy rối từ chỗ ___.", there: "từ chỗ đó" }
      ]),
      question("luc", "Nhờ chỉ", "Nhờ {ai} chỉ lại lúc nào?", [{ id: "tiet", label: "Trong tiết tới" }, BREAK, AFTER, BY_TEXT])
    ],
    what({ cho, luc }) {
      const there = cho.there || "chỗ đó";
      const ask = {
        tiet: ["Tiết tới {ai} giảng lại giùm {em} được không {ai}?", `Tiết tới {ai} giảng lại ${there} giùm {em} được không {ai}?`],
        nhan: ["{Ai} nhắn tin chỉ lại giùm {em} được không {ai}?", `Lúc nào rảnh, {ai} nhắn tin chỉ lại ${there} giùm {em} được không {ai}?`]
      }[luc.id] || [`${luc.short} {ai} chỉ lại giùm {em} được không {ai}?`, `${luc.full} {ai} chỉ lại ${there} giùm {em} được không {ai}?`];
      return { short: [cho.says, ask[0]], full: [cho.says, cho.more, ask[1]] };
    },
    tips: ["Ghi rõ chỗ bị kẹt thì {ai} dễ chỉ hơn."]
  },
  {
    id: "nop-tre", name: "Xin nộp trễ",
    questions: [
      question("han", "Hạn nộp", "Tới hạn nộp chưa?", [
        { id: "chua", label: "Chưa tới hạn", says: ["{Em} xin nộp trễ bài ___."] },
        { id: "roi", label: "Quá hạn rồi", says: ["Bài ___ quá hạn rồi mà {em} chưa nộp.", "{Em} xin lỗi {ai}."] }
      ]),
      question("khi", "Nộp lúc", "Chừng nào nộp được?", [
        { id: "toi-nay", label: "Tối nay" }, { id: "mai", label: "Ngày mai" }, { id: "khac", label: "Bữa khác", when: "Bữa ___" }
      ], "Chọn bữa mình làm kịp thiệt."),
      question("sao", "Lý do", "Có muốn nói lý do không?", [
        { id: "khong", label: "Khỏi nói", says: [] }, { id: "co", label: "Có, để mình tự ghi", says: ["Lý do là ___."] }
      ], "Có thì ghi lý do thiệt. Không muốn nói thì thôi, đừng bịa.")
    ],
    what({ han, khi, sao }) {
      const short = [...han.says, ...sao.says, `${khi.when || khi.label} {em} nộp được không {ai}?`];
      return { short, full: [...short, "Nếu không được thì {ai} nhắn {em} biết nha."] };
    },
    tips: ["{Ai} có thể không cho. Mình hỏi đàng hoàng là được rồi."]
  },
  {
    id: "nghi-hoc", name: "Nghỉ học, cần hỏi bài",
    questions: [
      question("bua", "Nghỉ", "Nghỉ bữa nào?", [
        { id: "nay", label: "Hôm nay", says: "Hôm nay {em} nghỉ học.", then: "bữa nay" },
        { id: "qua", label: "Hôm qua", says: "Hôm qua {em} nghỉ học.", then: "bữa đó" },
        { id: "may", label: "Mấy bữa nay", says: "Mấy bữa nay {em} nghỉ học.", then: "mấy bữa nay" },
        { id: "khac", label: "Bữa khác", says: "Bữa ___ {em} nghỉ học.", then: "bữa đó" }
      ]),
      question("can", "Cần hỏi", "Cần hỏi gì?", [
        { id: "tap", label: "Bài tập về nhà", asks: ["có bài tập gì không", "có bài tập gì, chừng nào nộp vậy"] },
        { id: "hoc", label: "Bài đã học trên lớp", asks: ["lớp học bài nào vậy", "lớp học bài nào, {em} nên coi phần nào trước vậy"] },
        { id: "ca-hai", label: "Cả hai", asks: ["lớp học bài nào, có bài tập gì không", "lớp học bài nào, có bài tập gì, chừng nào nộp vậy"] }
      ])
    ],
    what({ bua, can }) {
      const [short, full] = can.asks.map(ask => `{Ai} cho {em} hỏi ${bua.then} ${ask} {ai}?`);
      return { short: [bua.says, short], full: [bua.says, full, "Lúc nào rảnh {ai} nhắn {em} biết nha."] };
    },
    tips: ["Tin này chỉ để hỏi bài. Còn xin phép nghỉ học thì để người lớn trong nhà nói với trường."]
  },
  {
    id: "kiem-tra", name: "Hỏi lại bài kiểm tra",
    questions: [
      question("chuyen", "Hỏi về", "Muốn hỏi chuyện gì?", [
        { id: "sai", label: "Không hiểu vì sao sai", says: "Bài kiểm tra ___, câu ___ {em} chưa hiểu mình sai chỗ nào.", more: "{Em} muốn hiểu để lần sau khỏi sai chỗ đó nữa.", help: "chỉ giùm {em}" },
        { id: "diem", label: "Cộng điểm thấy lệch", says: "Bài kiểm tra ___, {em} cộng điểm từng câu thì thấy khác với điểm ghi trên bài.", more: "{Em} cộng ra ___, trên bài ghi ___.", help: "coi lại giùm {em}" },
        { id: "on", label: "Không biết nên ôn gì", says: "Coi lại bài kiểm tra ___, {em} chưa biết nên ôn phần nào trước.", more: "Mấy câu {em} sai là câu ___.", help: "chỉ giùm {em}" }
      ]),
      question("luc", "Hỏi lúc", "Muốn hỏi {ai} lúc nào?", [BREAK, AFTER, BY_TEXT])
    ],
    what({ chuyen, luc }) {
      const byText = chuyen.id === "diem"
        ? ["{Ai} coi lại rồi nhắn {em} biết được không {ai}?", "Lúc nào rảnh, {ai} coi lại rồi nhắn {em} biết được không {ai}?"]
        : [`{Ai} nhắn tin ${chuyen.help} được không {ai}?`, `Lúc nào rảnh, {ai} nhắn tin ${chuyen.help} được không {ai}?`];
      const ask = luc === BY_TEXT ? byText : [`${luc.short} {ai} ${chuyen.help} được không {ai}?`, `${luc.full} {ai} ${chuyen.help} được không {ai}?`];
      return { short: [chuyen.says, ask[0]], full: [chuyen.says, chuyen.more, ask[1]] };
    },
    tips: ["Hỏi để hiểu bài thôi. Điểm có khi vẫn y vậy."]
  },
  {
    id: "noi-rieng", name: "Muốn nói riêng một chuyện",
    questions: [
      question("bua", "Gặp", "Muốn gặp {ai} bữa nào?", [
        { id: "som", label: "Hôm nay hoặc ngày mai" }, { id: "tuan", label: "Trong tuần này" }, { id: "nao", label: "Bữa nào cũng được" }
      ]),
      question("luc", "Lúc", "Lúc nào thì dễ nói?", [{ id: "choi", label: "Giờ ra chơi" }, { id: "sau", label: "Sau giờ học" }, { id: "tien", label: "Lúc nào {ai} tiện" }])
    ],
    what({ bua, luc }) {
      const when = luc.id === "tien"
        ? { som: "Hôm nay hoặc ngày mai, lúc nào tiện", tuan: "Trong tuần này, lúc nào tiện", nao: "Bữa nào tiện" }[bua.id]
        : { som: `${luc.label} hôm nay hoặc ngày mai`, tuan: `Trong tuần này, ${luc.label.toLowerCase()} bữa nào rảnh`, nao: `${luc.label} bữa nào rảnh` }[bua.id];
      return {
        short: ["{Em} muốn nói riêng với {ai} một chuyện.", `${when}, {ai} cho {em} gặp một chút ở trường được không {ai}?`],
        full: ["{Em} có một chuyện muốn nói riêng với {ai}.", `${when}, {ai} cho {em} gặp một chút ở trường được không {ai}?`, "Chuyện này {em} xin nói lúc gặp {ai}."]
      };
    },
    urgent: "Chuyện gì đang nguy hiểm thì nói liền với một người lớn bạn tin, đừng đợi tin trả lời.",
    tips: ["Tin này chỉ xin một cái hẹn, khỏi kể chuyện gì trong đó. Muốn có bạn đi cùng thì ghi thêm một câu."]
  }
];

// people: { teacher, self }. answers: { questionId: optionId }; a missing or unknown one counts as the first option.
export const picked = (situation, answers) => Object.fromEntries(situation.questions.map(ask => [ask.id, ask.options.find(option => option.id === answers[ask.id]) || ask.options[0]]));
export function compose(situation, people, answers) {
  const { short, full } = situation.what(picked(situation, answers));
  const write = parts => fill(parts.join(" "), people);
  return {
    ngan: write(["Dạ {ai} ơi, {em} là ___, lớp ___.", ...short]),
    du: write(["Dạ {em} chào {ai}. {Em} là ___, lớp ___.", ...full, "{Em} cám ơn {ai}."])
  };
}
export const blanks = text => text.split("___").length - 1;
