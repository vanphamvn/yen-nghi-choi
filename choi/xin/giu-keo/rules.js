// Giữ kèo: every promise and every sentence, and the few rules of a deal. No page in here, so Node can test it.
// {ai} and {Ai} are the adult (see say() in chung.js). ___ is a blank to fill in by hand.
// On the paper nobody is named inside their own line: "con" in the adult's promises is always the teenager.
import { say } from "../chung.js";

export const MOST = 2; // promises of the teenager
export const TRIALS = {
  lan: { name: "Một lần", line: "Một lần. Xong thì ngồi nói lại." },
  "hai-tuan": { name: "Hai tuần", line: "Hai tuần. Tới ngày ___ thì ngồi nói lại." },
  thang: { name: "Một tháng", line: "Một tháng. Tới ngày ___ thì ngồi nói lại." }
};

// about: goes after "vụ". next: goes after "Con xin". note: only where the trial needs a word more.
export const DEALS = {
  "sinh-nhat": {
    deal: "Đi sinh nhật bạn ___, ngày ___.",
    child: ["___ giờ là có mặt ở nhà.", "Trễ thì gọi trước, không đợi {ai} gọi.", "Nói trước ai chở đi, ai chở về.", "Đổi chỗ thì báo liền, kể cả đổi qua quán kế bên."],
    adult: ["Không gọi mười phút một lần.", "Con gọi báo trễ thì nghe hết câu đã.", "Lo chỗ nào thì nói trước khi con đi.", "Con về thì cho cất dép xong rồi hãy hỏi."],
    trials: ["lan"],
    about: "đi sinh nhật", next: "lần tới ở lại thêm nửa tiếng"
  },
  "ve-tre": {
    deal: "Về trễ một tiếng, tới ___ giờ.",
    child: ["Tới giờ là có mặt ở nhà, không phải đang trên đường.", "Trễ thì gọi trước, không đợi {ai} gọi.", "Đi đâu, với ai thì nói trước khi đi.", "Sáng hôm sau vẫn tự dậy."],
    adult: ["Không gọi mười phút một lần.", "Chưa tới giờ hẹn thì chưa hỏi “về chưa”.", "Con gọi báo trễ thì nghe hết câu đã.", "Để đèn trước nhà cho con."],
    trials: ["lan", "hai-tuan", "thang"],
    about: "về trễ", next: "thêm một bữa trong tuần, cũng về giờ đó"
  },
  "nuoi-meo": {
    deal: "Nuôi một con mèo, tên ___.",
    child: ["Cho mèo ăn, thay nước mỗi ngày, không đợi nhắc.", "Dọn khay cát mỗi ngày, kể cả ngày làm biếng.", "Mèo làm bể đồ thì ra dọn, không đứng cười.", "Đi chơi xa thì nhờ trước người cho mèo ăn."],
    adult: ["Thấy con quên thì nhắc một câu, không làm giùm luôn.", "Giận con thì nói con, không đòi cho mèo đi.", "Cho mèo một chỗ nằm trong nhà, chỗ ___.", "Muốn vuốt mèo thì cứ vuốt, khỏi giấu."],
    trials: ["hai-tuan", "thang"], note: "Rước mèo về là chuyện lâu dài. Tính kỹ rồi hãy rước.",
    about: "con mèo", next: "cho mèo vô phòng con ngủ"
  },
  "hoc-dan": {
    deal: "Học ___, thứ ___ mỗi tuần.",
    child: ["Đi đủ buổi, kể cả bữa làm biếng.", "Tự tập ở nhà, mỗi ngày ___ phút.", "Bài trên trường làm xong rồi mới tập.", "Hết thích thì nói thẳng, không nghỉ ngang."],
    adult: ["Không hỏi “chừng nào giỏi”.", "Nhà có khách thì không kêu con biểu diễn.", "Coi con tập, dở cũng coi hết.", "Bữa nào chở được, bữa nào không thì nói trước."],
    trials: ["hai-tuan", "thang"],
    about: "lớp học mới", next: "học tiếp tới hết học kỳ"
  },
  "bot-hoc": {
    deal: "Bớt buổi học thêm môn ___, thứ ___.",
    child: ["Buổi đó tự học ở nhà, từ ___ giờ tới ___ giờ.", "Bài nào không hiểu thì hỏi liền, không để dồn.", "Điểm môn đó sao thì nói vậy, kể cả bữa xui.", "Không lấy nguyên buổi đó ra lướt điện thoại."],
    adult: ["Không xếp buổi khác vô chỗ trống đó.", "Một bài điểm thấp thì hỏi con trước, chưa bắt học lại liền.", "Giờ con tự học thì ghé coi một lần thôi.", "Muốn coi tập vở thì hỏi con một tiếng."],
    trials: ["hai-tuan", "thang"],
    about: "bớt học thêm", next: "giữ lịch này tới hết học kỳ"
  },
  "go-cua": {
    deal: "Vô phòng con thì gõ cửa.",
    child: ["Nghe gõ thì trả lời liền, không giả bộ ngủ.", "Đóng cửa thôi, không khóa.", "Tới bữa thì tự ra ăn, không đợi kêu hoài.", "Vô phòng {ai} cũng gõ cửa."],
    adult: ["Gõ xong thì đợi con trả lời rồi mới vô.", "Có chuyện gấp thì vừa gõ vừa kêu.", "Thấy cửa đóng thì hỏi một câu, chưa lo liền.", "Nhắc cả nhà gõ cửa luôn."],
    trials: ["hai-tuan", "thang"],
    about: "gõ cửa", next: "sáng Chủ nhật được ngủ tới ___ giờ, khoan gõ"
  }
};

export const WORDS = {
  child: "Con giữ gì?", childHow: "Chọn một hai cái giữ được thiệt.",
  adult: "{Ai} giữ gì?", adultHow: "Đưa máy cho {ai} chọn một cái. {Ai} chưa rảnh thì chọn tạm, lát hỏi {ai} chịu không.",
  trial: "Thử bao lâu?", trialHow: "Hết hạn thì ngồi nói lại, đổi gì thì đổi.",
  tooMany: "Hai cái thôi. Kèo ngắn dễ giữ hơn.",
  noChild: "Chọn ít nhất một cái. Không hứa gì hết thì khó nói chuyện.",
  noAdult: "{Ai} cũng giữ một cái. Có một bên giữ thì là nội quy, chưa phải kèo.",
  noTrial: "Chọn một cái. Thử thì phải có ngày hết.",
  tonight: "{Ai} ơi, kèo mình đây. {Ai} coi có chỗ nào cần sửa không?",
  paper: "Lấy một tờ giấy nhỏ. Con chép phần con, {ai} chép phần {ai}. Chỗ trống thì hỏi nhau rồi điền."
};

// "Tới hẹn rồi": three answers. It needs only the request and the person, because nobody's deal is stored.
export const ANSWERS = [
  { id: "giu", name: "Giữ được", small: "Cả hai bên đều giữ.", title: "Giữ được rồi",
    before: "Cảm ơn {ai} trước. Rồi xin thêm một chút thôi:",
    speech: "{Ai} ơi, kèo vụ {about} mình giữ được rồi. Con xin {next}, {ai} thấy sao?",
    after: "{Ai} nói chưa thì giữ kèo cũ thêm một lần nữa. Kèo cũ vẫn là kèo." },
  { id: "lo", name: "Lỡ rồi", small: "Phần của con.", title: "Lỡ rồi thì nói",
    before: "Nói trước khi {ai} hỏi. Khỏi kể tại ai, tại cái gì.",
    speech: "{Ai} ơi, con lỡ kèo vụ {about} rồi. Con xin lỗi. Thứ ___ mình hẹn lại nha?",
    after: "Nói xong thì nghe {ai} nói. Hẹn lại nhỏ hơn lần trước cũng được." },
  { id: "ben-kia", name: "Bên kia lỡ", small: "Phần của {ai}.", title: "{Ai} lỡ phần của {ai}",
    before: "Có khi {ai} quên thiệt. Đợi lúc hai bên đang vui rồi nói, một lần thôi.",
    speech: "{Ai} ơi, kèo vụ {about}, chắc {ai} quên phần của {ai} rồi. Mình coi lại chung nha?",
    after: "Nếu cái đó khó giữ quá thì đổi cái khác. Con cũng vậy." }
];

export const empty = request => ({ child: [], adult: null, trial: DEALS[request.id].trials.length === 1 ? DEALS[request.id].trials[0] : null });
// Returns false, and changes nothing, when it would be one promise too many. The order on the paper is the order of the list.
export function toggle(picked, index) {
  if (picked.child.includes(index)) picked.child = picked.child.filter(item => item !== index);
  else if (picked.child.length >= MOST) return false;
  else picked.child = [...picked.child, index].sort((a, b) => a - b);
  return true;
}
// The four lines, as on the screen, on the paper and in the picture.
export function lines({ request, person }, picked) {
  const deal = DEALS[request.id], words = text => say(text, person);
  return [
    { id: "deal", label: "Kèo", text: [words(deal.deal)] },
    { id: "child", label: "Con giữ", text: picked.child.map(at => words(deal.child[at])) },
    { id: "adult", label: words("{Ai} giữ"), text: [words(deal.adult[picked.adult])] },
    { id: "trial", label: "Thử", text: [TRIALS[picked.trial].line] }
  ];
}
export function answer({ request, person }, id) {
  const found = ANSWERS.find(item => item.id === id), { about, next } = DEALS[request.id];
  return Object.fromEntries(Object.entries(found).map(([key, text]) => [key, say(text.replace("{about}", about).replace("{next}", next), person)]));
}
