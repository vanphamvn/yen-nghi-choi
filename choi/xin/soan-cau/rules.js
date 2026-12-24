// Soạn câu xin: the questions, the answers and the three sentences. No page in here, so Node can go through every combination.
// Every answer carries one whole clause (says), written so that it also works alone. An answer without says is "Chưa biết":
// it is told openly in the second sentence and goes on the list "Hỏi trước đã". A question without an answer counts the same.
import { big, say } from "../chung.js";

export const UNKNOWN = "chua-biet";
const LATER = { id: UNKNOWN, label: "Chưa biết" };
const DARK = "Trời tối mà tự đạp xe về thì {ai} sẽ lo khúc đó nhất. Coi có ai chở được không.";

// noun: how the question is named inside "Còn … thì con chưa biết". why: one line for "Hỏi trước đã".
const question = (id, name, ask, noun, why, options) => ({ id, name, ask, noun, why, options: [...options, LATER] });
const home = why => question("ve", "Mấy giờ về", "Mấy giờ có mặt ở nhà?", "mấy giờ về", why, [
  { id: "sang", label: "Trước khi trời tối", says: "trước khi trời tối con có mặt ở nhà" },
  { id: "tam", label: "8 giờ tối", says: "8 giờ tối con có mặt ở nhà", dark: true },
  { id: "chin", label: "9 giờ tối", says: "9 giờ tối con có mặt ở nhà", dark: true },
  { id: "tre", label: "Trễ hơn 9 giờ tối", says: "hơn 9 giờ tối con mới về tới nhà, con nói trước luôn", dark: true }
]);
// "Nhờ … chở" is a request to the adult, never a fact. A grandmother is not asked to drive, so she does not get that answer.
const ride = (ask, way, why, friends = true) => question("cho", "Ai chở", ask, "ai chở", why, [
  { id: "nguoi-lon", label: "Nhờ {ai} chở", says: `${way} con nhờ {ai} chở nha`, not: "ba-ngoai" },
  ...friends ? [{ id: "ba-me-ban", label: "Ba mẹ bạn chở", says: `${way} có ba mẹ bạn chở` }] : [],
  { id: "nguoi-nha", label: "Người nhà chở", says: `${way} có người nhà mình chở` },
  { id: "xe-dap", label: "Tự đạp xe", says: `${way} con tự đạp xe` }
]);

// groups: which answers share one spoken sentence, in the order they are said. unsure: the end of "Còn … thì con …".
export const PLANS = {
  "sinh-nhat": {
    first: () => "{Ai} ơi, bữa ___ này con xin đi sinh nhật bạn ___.",
    questions: [
      question("dau", "Ở đâu", "Sinh nhật ở đâu?", "ở đâu", "{Ai} sẽ hỏi câu này đầu tiên. Hỏi bạn trước đi.", [
        { id: "nha", label: "Nhà bạn", says: "ở nhà bạn luôn" },
        { id: "quan", label: "Quán ăn, quán nước", says: "ở quán ___" },
        { id: "khac", label: "Chỗ khác", says: "ở ___" }
      ]),
      question("ai", "Có ai", "Ở đó có ai?", "có ai ở đó", "Nói được có ai ở đó thì {ai} đỡ phải đoán.", [
        { id: "ba-me-ban", label: "Có ba mẹ bạn", says: "con đi với ___, có ba mẹ bạn ở đó" },
        { id: "anh-chi", label: "Có anh chị lớn", says: "con đi với ___, có anh chị lớn ở đó" },
        { id: "tui-minh", label: "Chỉ có tụi mình", says: "con đi với ___, không có người lớn ở đó" }
      ]),
      home("Không có giờ về thì {ai} phải ngồi canh cửa. Hỏi bạn chừng nào tiệc xong."),
      ride("Ai chở đi, chở về?", "đi về", "Đường về là chỗ dễ lo nhất. Hỏi coi ai chở được.")
    ],
    groups: [["dau", "ai"], ["ve"], ["cho"]],
    unsure: "chưa biết. Con hỏi bạn rồi nói {ai} liền.",
    last: "{Ai} lo chỗ nào thì nói con nghe nha.",
    timing: "Xin trước mấy ngày. Đừng xin lúc {ai} đang chiên cá."
  },
  "ve-tre": {
    first: () => "{Ai} ơi, bữa ___ này con xin về trễ hơn mọi khi một tiếng.",
    questions: [
      question("lam", "Làm gì", "Trễ một tiếng để làm gì?", "bữa đó làm gì", "{Ai} sẽ hỏi câu này đầu tiên. Hỏi bạn coi bữa đó tính làm gì.", [
        { id: "bai", label: "Làm bài nhóm", says: "con làm bài nhóm" },
        { id: "the-thao", label: "Chơi thể thao", says: "con chơi thể thao" },
        { id: "choi", label: "Ngồi chơi với bạn", says: "con ngồi chơi với bạn thôi, không có gì gấp" }
      ]),
      question("dau", "Ở đâu", "Lúc đó ở đâu?", "ở đâu", "Có chuyện gì thì {ai} còn biết đường mà kiếm.", [
        { id: "truong", label: "Ở trường", says: "lúc đó con ở trường" },
        { id: "nha", label: "Nhà bạn", says: "lúc đó con ở nhà bạn ___" },
        { id: "quan", label: "Quán nước", says: "lúc đó con ở quán ___" }
      ]),
      home("Trễ một tiếng là mấy giờ? {Ai} cần một con số để khỏi ngóng."),
      ride("Lúc về ai chở?", "lúc về", "Trễ một tiếng thì trời có khi tối rồi. Hỏi coi ai chở được.")
    ],
    groups: [["dau", "lam"], ["ve"], ["cho"]],
    unsure: "chưa biết. Con hỏi bạn rồi nói {ai} liền.",
    last: "{Ai} lo nhất khúc nào thì nói con nghe nha.",
    timing: "Xin từ mấy hôm trước. Trễ rồi mới nhắn thì đó là báo tin, không phải xin."
  },
  "nuoi-meo": {
    first: () => "{Ai} ơi, con xin nuôi một con mèo.",
    questions: [
      question("an", "Ai cho ăn", "Ai cho mèo ăn, ai dọn?", "ai cho mèo ăn", "{Ai} sẽ hỏi câu này đầu tiên, vì sợ người đó là {ai}.", [
        { id: "minh", label: "Mình lo hết", says: "con lo cho mèo ăn với dọn dẹp mỗi ngày" },
        { id: "chia", label: "Chia với anh chị em", says: "con với anh chị em chia nhau cho mèo ăn, dọn dẹp" },
        { id: "nho", label: "Có bữa phải nhờ {ai}", says: "con lo cho mèo ăn với dọn dẹp, mà bữa nào con đi học cả ngày thì phải nhờ {ai}" }
      ]),
      question("ngu", "Ngủ ở đâu", "Tối mèo ngủ ở đâu?", "mèo ngủ ở đâu", "Con mèo sẽ tự chọn chỗ. Mình nên chọn trước nó.", [
        { id: "nha", label: "Trong nhà", says: "tối mèo ngủ trong nhà" },
        { id: "phong", label: "Trong phòng mình", says: "tối mèo ngủ trong phòng con" },
        { id: "hien", label: "Ngoài hiên", says: "tối mèo ngủ ngoài hiên" }
      ]),
      question("vang", "Đi vắng", "Cả nhà đi vắng thì ai coi mèo?", "ai coi mèo lúc cả nhà đi vắng", "Nhà đi chơi thì mèo vẫn đói đúng giờ. Hỏi trước coi ai giúp được.", [
        { id: "hang-xom", label: "Nhờ hàng xóm", says: "bữa nào cả nhà đi vắng, con tính nhờ hàng xóm coi giùm" },
        { id: "ban", label: "Nhờ bạn mình", says: "bữa nào cả nhà đi vắng, con tính nhờ bạn con coi giùm" },
        { id: "co-chu", label: "Nhờ cô chú", says: "bữa nào cả nhà đi vắng, con tính nhờ cô chú coi giùm" }
      ]),
      // the price of a cat, never what the family can pay
      question("tien", "Tiền nuôi", "Tiền đồ ăn, tiền thú y thì sao?", "tốn bao nhiêu", "{Ai} sẽ hỏi câu này sớm lắm. Hỏi giá đồ ăn với tiền chích ngừa trước đi.", [
        { id: "biet", label: "Hỏi giá rồi", says: "tiền đồ ăn với thú y con hỏi rồi, chừng ___ một tháng" },
        { id: "gop", label: "Mình góp một phần", says: "tiền đồ ăn với thú y con xin góp một phần" },
        { id: "nho", label: "Phải nhờ {ai}", says: "tiền đồ ăn với thú y thì con phải nhờ {ai} giúp" }
      ])
    ],
    groups: [["an"], ["ngu"], ["vang"], ["tien"]],
    unsure: "chưa tính xong. Tính xong con nói {ai} nghe.",
    last: "{Ai} ngại nhất chuyện gì thì nói con nghe nha.",
    timing: "Nói trước mấy ngày, bữa nào {ai} rảnh. Đừng ôm con mèo về rồi mới xin."
  },
  "hoc-dan": {
    first: answers => ({
      dan: "{Ai} ơi, con xin đi học đàn.", ve: "{Ai} ơi, con xin đi học vẽ.", vo: "{Ai} ơi, con xin đi học võ.", khac: "{Ai} ơi, con xin đi học ___."
    })[answers.mon] || "{Ai} ơi, con xin đi học đàn, vẽ hay võ gì đó.",
    questions: [
      question("mon", "Môn", "Học môn nào?", "chọn môn nào", "Chọn một môn trước đã. Xin hết một lượt thì khó lắm.", [
        { id: "dan", label: "Đàn", says: "" }, { id: "ve", label: "Vẽ", says: "" }, { id: "vo", label: "Võ", says: "" }, { id: "khac", label: "Môn khác", says: "" }
      ]),
      question("luc", "Học lúc nào", "Học lúc nào?", "học lúc nào", "{Ai} sẽ coi có đụng giờ học ở trường không. Hỏi lớp trước đi.", [
        { id: "chieu", label: "Buổi chiều", says: "con học buổi chiều, sau giờ ở trường" },
        { id: "toi", label: "Buổi tối", says: "con học buổi tối, mấy bữa đó con về trễ hơn", dark: true },
        { id: "cuoi-tuan", label: "Cuối tuần", says: "con học cuối tuần" }
      ]),
      ride("Ai chở đi, chở về?", "đi về", "Tuần nào cũng đi, nên chuyện này {ai} tính kỹ lắm.", false),
      question("phi", "Học phí", "Học phí hỏi chưa?", "học phí bao nhiêu", "{Ai} sẽ hỏi câu này sớm lắm. Hỏi lớp một tiếng là biết.", [
        { id: "biet", label: "Hỏi rồi", says: "học phí con hỏi rồi, ___ một tháng" },
        { id: "khong", label: "Lớp không thu tiền", says: "lớp này không thu tiền" }
      ])
    ],
    groups: [["luc"], ["cho"], ["phi"]],
    unsure: "chưa biết. Con coi lại rồi nói {ai} liền.",
    last: "{Ai} thấy sao thì nói con nghe nha.",
    timing: "Xin trước ngày lớp mở cỡ một tuần. Đừng xin lúc {ai} đang dắt xe ra cửa."
  },
  "bot-hoc": {
    first: () => "{Ai} ơi, con xin bớt một buổi học thêm môn ___.",
    questions: [
      question("buoi", "Buổi nào", "Bớt buổi nào?", "bớt buổi nào", "Nói rõ một buổi thì {ai} biết là một, không phải bỏ hết.", [
        { id: "chieu", label: "Buổi chiều trong tuần", says: "con tính bớt buổi chiều thứ ___" },
        { id: "toi", label: "Buổi tối trong tuần", says: "con tính bớt buổi tối thứ ___" },
        { id: "cuoi-tuan", label: "Buổi cuối tuần", says: "con tính bớt buổi cuối tuần" }
      ]),
      question("sao", "Vì sao", "Vì sao muốn bớt?", "vì sao con muốn bớt", "{Ai} sẽ hỏi câu này đầu tiên. Nghĩ ra lý do thiệt trước đã.", [
        { id: "met", label: "Mệt, học không vô", says: "dạo này con mệt, ngồi học mà không vô" },
        { id: "khong-kip", label: "Không kịp làm bài", says: "học nhiều buổi quá, con không kịp làm bài ở trường" },
        { id: "theo-kip", label: "Theo kịp môn đó rồi", says: "môn đó con theo kịp rồi" },
        { id: "kin-lich", label: "Ngày nào cũng kín lịch", says: "ngày nào con cũng có lịch học, con muốn trống một buổi" }
      ]),
      question("gio", "Giờ đó", "Giờ trống đó để làm gì?", "giờ đó để làm gì", "Không nói thì {ai} phải đoán, mà ai đoán cũng ra cái điện thoại.", [
        { id: "nghi", label: "Ngủ bù", says: "giờ đó con ngủ bù" },
        { id: "tu-hoc", label: "Tự học ở nhà", says: "giờ đó con tự học ở nhà" },
        { id: "choi", label: "Chơi", says: "giờ đó con để chơi, con nói thiệt" }
      ])
    ],
    groups: [["buoi"], ["sao"], ["gio"]],
    unsure: "chưa nghĩ ra. Nghĩ xong con nói {ai} nghe.",
    last: "{Ai} lo chỗ nào thì nói con nghe nha.",
    timing: "Nói trước mấy ngày. Đừng xin lúc còn mười phút nữa vô học."
  },
  "go-cua": {
    first: () => "{Ai} ơi, con xin một chuyện nhỏ: vô phòng con thì gõ cửa giùm con nha.",
    questions: [
      question("sao", "Vì sao", "Vì sao muốn gõ cửa?", "vì sao con muốn vậy", "{Ai} sẽ hỏi câu này đầu tiên. Nghĩ sẵn một câu thiệt.", [
        { id: "giat-minh", label: "Hay bị giật mình", says: "con đang ngồi mà cửa mở cái rột là con giật mình" },
        { id: "rieng", label: "Muốn riêng tư một chút", says: "con lớn rồi, con muốn riêng tư một chút" },
        { id: "noi-chuyen", label: "Hay nói chuyện với bạn", says: "nhiều khi con đang nói chuyện với bạn" }
      ]),
      question("mo", "Gõ rồi sao", "Nghe gõ rồi thì sao?", "nghe gõ rồi con làm gì", "Gõ hoài không ai trả lời thì bữa sau hết ai gõ.", [
        { id: "mo", label: "Ra mở liền", says: "nghe gõ là con ra mở liền" },
        { id: "len-tieng", label: "Lên tiếng liền", says: "nghe gõ là con lên tiếng liền" },
        { id: "cham", label: "Có khi hơi chậm", says: "có khi con ra mở hơi chậm, {ai} đợi con chút nha" }
      ]),
      question("khoa", "Khoá cửa", "Cửa có khoá không?", "con có khoá cửa không", "Gõ cửa với khoá cửa là hai chuyện. {Ai} sẽ hỏi cho rõ.", [
        { id: "khong", label: "Không khoá", says: "cửa thì con không khoá" },
        { id: "co-luc", label: "Có lúc khoá", says: "có lúc con khoá cửa, con nói trước luôn" }
      ])
    ],
    groups: [["sao"], ["mo"], ["khoa"]],
    unsure: "chưa nghĩ kỹ. Nghĩ xong con nói {ai} nghe.",
    last: "{Ai} thấy có gì không yên tâm thì nói con nghe nha.",
    timing: "Nói bữa nào đang vui. Đừng nói ngay lúc cửa vừa mở cái rột."
  }
};

export const options = (ask, person) => ask.options.filter(option => option.not !== person.id);
const picked = (ask, answers, person) => options(ask, person).find(option => option.id === answers[ask.id]) || LATER;
export const label = (option, person) => say(option.label, person);
export const answered = (ask, answers, person) => label(picked(ask, answers, person), person);

function again(plan, answers, person) {
  const has = (id, ...values) => values.includes(answers[id]);
  const dark = plan.questions.some(ask => picked(ask, answers, person).dark);
  if (dark && has("cho", "xe-dap")) return DARK;
  if (has("sao", "khong-kip") && has("gio", "choi")) return "Không kịp làm bài mà giờ đó để chơi thì {ai} sẽ hỏi lại liền. Coi câu nào thiệt hơn.";
  return "";
}

// { lines: the three sentences, first: [{ name, why }] still to find out, again: one thing worth a second look or "", timing }
export function compose(request, person, answers) {
  const plan = PLANS[request.id], byId = id => plan.questions.find(ask => ask.id === id);
  const missing = plan.questions.filter(ask => picked(ask, answers, person).id === UNKNOWN);
  const facts = plan.groups.map(group => group.map(id => picked(byId(id), answers, person).says).filter(Boolean)
    // inside one sentence the second clause does not repeat "con"
    .map((clause, index) => index ? clause.replace(/^con /, "") : clause).join(", ")).filter(Boolean).map(clause => big(clause) + ".");
  if (missing.length) facts.push(big(`${facts.length ? "còn " : ""}${missing.map(ask => ask.noun).join(", ")} thì con ${plan.unsure}`));
  const spoken = words => say(words, person);
  return {
    lines: [plan.first(answers), facts.join(" "), plan.last].map(spoken),
    first: missing.map(ask => ({ name: ask.ask, why: spoken(ask.why) })),
    again: spoken(again(plan, answers, person)),
    timing: spoken(plan.timing)
  };
}
