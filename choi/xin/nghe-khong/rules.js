// Nghe chữ “không”: every sentence of the tool. No page in here, so Node can test it.
// {ai} and {Ai} are the person who said it (see say() in ../chung.js). {kia} is who they send you to.
import { say } from "../chung.js";

// The owner has not said yes to this line yet. To take it out, make it "": the page then shows nothing in its place.
export const QUIET_LINE = "Nếu ở nhà mà mở miệng ra là sợ bị đánh, thì đây không phải chuyện nói khéo. Tìm một người lớn mình tin.";

const OTHER = { me: "ba", ba: "mẹ", "ba-ngoai": "ba mẹ" };
export const tell = (words, person) => say(words.replaceAll("{kia}", OTHER[person.id]), person);

// heard: what the adult said (silent: they said nothing, so no quotation marks).
// may: two meanings. They are always shown after "Có thể", because nobody can know.
// reply: the one sentence to say back. again: when to ask again.
// The small game before the paper turns is one of two:
//   guess: one answer for each meaning. Neither is right or wrong.
//   pick: three replies with an answer each; the one without words is the reply above.
export const SENTENCES = [
  {
    id: "de-coi", heard: "Để coi.",
    may: ["{ai} chưa kịp nghĩ tới.", "{ai} ngại nói “không” liền."],
    guess: ["Có thể lắm. Chưa nghĩ tới thì hẹn một bữa.", "Có thể lắm. Hẹn được bữa nào là biết liền."],
    reply: "Dạ. Vậy chừng nào con hỏi lại được {ai}?",
    again: "Đúng bữa {ai} hẹn. Không hẹn thì vài bữa nữa, hỏi một lần."
  },
  {
    id: "khong-la-khong", heard: "Không là không.",
    may: ["{ai} đã quyết rồi.", "{ai} đang mệt."],
    pick: [
      { words: "Đi mà, đi mà, đi mà, đi mà!", then: "Bốn lần “đi mà”, vẫn một câu “không”." },
      { then: "Yên cũng chọn câu này. Hỏi xong thì nghe." },
      { words: "Dạ.", then: "Cũng được. {Ai} đang mệt thì vậy là vừa." }
    ],
    reply: "Dạ. Con hỏi một câu thôi: {ai} lo nhất chỗ nào?",
    again: "Hôm nay thì thôi. Khi nào có gì khác trước rồi hỏi lại."
  },
  {
    id: "hoi-nguoi-kia", heard: "Hỏi {kia} con đi.",
    may: ["{ai} không muốn quyết một mình.", "{ai} thấy chuyện này {kia} rành hơn."],
    pick: [
      { then: "Yên cũng chọn câu này. Hỏi {kia}, mà không bỏ quên {ai}." },
      { words: "Dạ.", then: "Được. Mà {ai} nghĩ sao thì vẫn chưa biết." },
      { words: "Vậy là {ai} cho rồi đó nha!", then: "{Ai} chưa nói vậy. {Ai} nhớ rõ lắm." }
    ],
    reply: "Dạ, con hỏi {kia}. Còn {ai} thấy sao?",
    again: "Hỏi {kia} xong thì về nói lại cho {ai} biết. Mỗi người một ý thì xin cả nhà ngồi nói chung một lần."
  },
  {
    id: "thi-xong", heard: "Thi xong rồi tính.",
    may: ["{ai} lo chuyện học.", "{ai} cần thêm thời gian để nghĩ."],
    guess: ["Có thể lắm. Vậy thi trước đã.", "Có thể lắm. Có ngày thi thì cũng có ngày hỏi lại."],
    reply: "Dạ. Vậy tối bữa thi cuối, con hỏi lại nha.",
    again: "Tối bữa thi cuối. Hẹn rồi thì là hỏi, không phải đòi."
  },
  {
    id: "nha-nguoi-ta", heard: "Nhà người ta khác, nhà mình khác.",
    may: ["{ai} không thích bị đem ra so.", "{ai} chưa biết nhà người ta sắp xếp ra sao."],
    pick: [
      { words: "Nhà nào cũng cho, có nhà mình không à!", then: "{Ai} hỏi nhà nào. Kể được đúng một nhà." },
      { words: "Dạ, tại con thấy bạn con được.", then: "Nói thiệt. Mà vẫn còn đang nói chuyện nhà bạn." },
      { then: "Yên cũng chọn câu này. Về lại chuyện nhà mình." }
    ],
    reply: "Dạ. Vậy nhà mình thì sao mới được?",
    again: "Khi làm được điều {ai} vừa nói. Lúc đó khỏi nhắc nhà ai hết."
  },
  {
    id: "ban-lam", heard: "Bận lắm, đừng hỏi.",
    may: ["{ai} bận thiệt.", "{ai} chưa nghe ra bạn xin gì."],
    pick: [
      { words: "Nhanh lắm, có năm phút thôi à!", then: "Nói câu đó là hết năm phút rồi." },
      { then: "Yên cũng chọn câu này. Nhớ phụ thiệt." },
      { words: "Dạ, vậy thôi.", then: "Thôi luôn thì {ai} đâu biết bạn muốn hỏi gì." }
    ],
    reply: "Dạ, vậy lát con hỏi sau. {Ai} cần con phụ gì không?",
    again: "Lúc {ai} ngồi nghỉ được một chút rồi."
  },
  {
    id: "lon-roi", heard: "Lớn rồi mà còn…",
    may: ["{ai} đang nhớ tới một chuyện bạn chưa làm xong.", "{ai} muốn thấy bạn tự lo thêm được chút nữa."],
    pick: [
      { words: "Dạ, con biết rồi.", then: "Câu này {ai} nghe quen lắm." },
      { words: "Lớn rồi mà còn phải xin!", then: "Nghe cũng có lý. Mà không giúp được gì." },
      { then: "Yên cũng chọn câu này. Hỏi rồi thì làm thiệt nha." }
    ],
    reply: "Dạ. {Ai} đang nhắc chuyện nào, để con làm trước?",
    again: "Khi chuyện đó làm xong. Làm trước, hỏi sau."
  },
  {
    id: "con-nho", heard: "Con còn nhỏ lắm.",
    may: ["{ai} lo có chuyện gì thì bạn chưa biết xoay.", "{ai} chưa kịp quen là bạn đã lớn thêm."],
    guess: ["Có thể lắm. Vậy hỏi coi {ai} cần thấy gì.", "Có thể lắm. Mới hôm nào {ai} còn đút cháo."],
    reply: "Dạ. Vậy con làm được gì thì {ai} yên tâm hơn?",
    again: "Khi bạn làm được điều đó vài lần, không cần ai nhắc."
  },
  {
    id: "hoi-do", heard: "Hồi đó {ai} đâu có vậy.",
    may: ["{ai} đang nhớ hồi {ai} bằng tuổi bạn.", "chuyện này còn lạ, nên {ai} chưa yên tâm."],
    pick: [
      { then: "Yên cũng chọn câu này. Nhớ nghe cho hết." },
      { words: "Hồi đó khác, giờ là giờ nào rồi!", then: "Giờ rửa chén." },
      { words: "Dạ, tại giờ khác rồi {ai}.", then: "Đúng là khác. Mà nói vậy thì hết chuyện để nói." }
    ],
    reply: "Dạ. Hồi đó muốn xin chuyện gì thì {ai} nói sao?",
    again: "Nghe hết chuyện hồi đó đã. Rồi hỏi lại chuyện bây giờ, một lần."
  },
  {
    id: "im-lang", heard: "{Ai} im luôn, không nói gì.", silent: true,
    may: ["{ai} đang nghĩ.", "{ai} đang mệt, hay có chuyện khác trong đầu."],
    guess: ["Có thể lắm. Đang nghĩ thì đừng hỏi dồn.", "Có thể lắm. Vậy chưa chắc là tại bạn."],
    reply: "Dạ, {ai} cứ từ từ nghĩ. Mai con hỏi lại nha.",
    again: "Mai, lúc {ai} rảnh tay. Im lặng chưa phải là “được”, cũng chưa phải là “không”."
  }
];

export const quote = (sentence, person) => sentence.silent ? tell(sentence.heard, person) : "“" + tell(sentence.heard, person) + "”";
export const maybe = (meaning, person, also) => (also ? "Cũng có thể " : "Có thể ") + tell(meaning, person);

// The game of one sentence: its question and its choices, each with a dry answer.
export function game(sentence, person) {
  if (sentence.guess) return {
    question: tell(sentence.silent ? "Đoán thử: {ai} im là sao?" : "Đoán thử: {ai} muốn nói gì?", person),
    choices: sentence.may.map((meaning, i) => ({ words: maybe(meaning, person), then: tell(sentence.guess[i], person) }))
  };
  return {
    question: "Thiệt lòng đi: bạn sẽ nói câu nào?",
    choices: sentence.pick.map(choice => ({ words: "“" + tell(choice.words || sentence.reply, person) + "”", then: tell(choice.then, person) }))
  };
}

// The last screen: the rule, the honest card, and when to ask again.
export const RULE = "Hỏi một câu rồi thôi.";
export const DINNER = "Hôm nay không được thì vẫn ăn cơm chung.";
export const HONEST = "Nói khéo cỡ nào cũng có lúc không được. Vậy cũng chưa phải là nói dở.";
export const AGAIN = [
  "Khi có gì đó khác trước. Ví dụ: chuyện {ai} lo, bạn đã tính xong rồi.",
  "Khi tới bữa đã hẹn.",
  "Không phải 5 phút sau. 5 phút thì chưa có gì khác hết."
];
