// Yên Universilly, final exam: every word of it. After a change run: node tools/yen-universilly-thi/build.mjs
// ask: the question (Vietnamese, the English words in <b>). from: the lecture it comes from.
// say: the options, [text, what the school answers when it is chosen, language of the option]. right: the number of the right one, from 0.
// why: the true explanation. It has to stay true without the joke.
// Family edition, no swear words; the joke is on the language and the school, never on the person who answers.
export const QUESTIONS = [
  { from: "ENG101", ask: "Có người nói <b>Let that sink in</b>. Họ muốn bạn làm gì?", right: 1,
    say: [["Mở cửa cho cái bồn rửa vào nhà.", "Hiếu khách thật. Nhưng ngoài cửa không có cái bồn nào."], ["Để điều đó thấm từ từ vào đầu.", "Đúng. Cứ từ từ, nhà trường không vội."], ["Thả một món gì đó xuống nước.", "Món đó vô tội."]],
    why: "<b>sink</b> là danh từ thì nghĩa là bồn rửa, là động từ thì nghĩa là chìm. <b>Let that sink in</b> là cách nói thân mật: để điều đó thấm vào đầu." },
  { from: "ENG102", ask: "Bạn ngồi ở quán, đợi một người bạn. Trong tiếng Anh, bạn là gì?", right: 2,
    say: [["A waiter", "Nếu vậy thì bàn bên đang gọi bạn đó.", "en"], ["A weighter", "Chữ này nhà trường chưa từng thấy.", "en"], ["Someone who is waiting", "Đúng. Dài hơn, nhưng không ai đưa bạn cái khay.", "en"]],
    why: "<b>waiter</b> là người phục vụ bàn. Người đang đợi thì nói <b>I’m waiting for a friend</b>." },
  { from: "ENG103", ask: "Ngày xưa, <b>pineapple</b> là từ chỉ cái gì?", right: 0,
    say: [["Quả thông", "Đúng. Quả dứa tới sau, và lấy luôn cái tên."], ["Quả táo mọc trên cây thông", "Cây thông xin phép không bình luận."], ["Miếng dứa trên pizza", "Khoa Toán đã cấm bàn chuyện này."]],
    why: "<b>pineapple</b> từng nghĩa là quả thông. Người ta thấy quả dứa giống quả thông nên gọi theo. Bây giờ quả thông là <b>pine cone</b>." },
  { from: "ENG106", ask: "Câu nào đúng tiếng Anh chuẩn?", right: 1,
    say: [["Sleep is importanter than homework.", "Ý thì hay. Ngữ pháp thì cần ngủ thêm.", "en"], ["Sleep is more important than homework.", "Đúng. Nhà trường cũng đồng ý với nội dung.", "en"], ["Sleep is more importanter than homework.", "So sánh hai lần, vẫn chưa hơn.", "en"]],
    why: "Tính từ dài thì so sánh hơn bằng <b>more</b>: <b>more important</b>. Đã có <b>more</b> thì không thêm <b>‑er</b> nữa." },
  { from: "ENG107", ask: "Điền vào chỗ trống: “<b>___ coffee is getting cold.</b>”", right: 0,
    say: [["Your", "Đúng. Uống đi rồi thi tiếp.", "en"], ["You’re", "“You are coffee.” Nghe cũng êm, nhưng không phải.", "en"], ["Yours", "Gần rồi. Dư một chữ s.", "en"]],
    why: "<b>your</b> = của bạn, đứng trước danh từ. <b>you’re</b> = you are. <b>yours</b> đứng một mình: <b>This coffee is yours</b>." },
  { from: "ENG108", ask: "Đồng nghiệp viết: “<b>Sorry, I overlooked your email.</b>” Chuyện gì đã xảy ra?", right: 2,
    say: [["Họ đã giám sát email của bạn.", "Đó là oversaw. Email của bạn chưa quan trọng tới vậy."], ["Họ đứng trên cao nhìn xuống email.", "Overlook có nghĩa này thật, nhưng dành cho căn phòng nhìn ra vườn."], ["Họ bỏ sót email của bạn.", "Đúng. Gửi lại thôi."]],
    why: "<b>overlook</b>: bỏ sót, không để ý thấy. <b>oversee</b> (quá khứ là <b>oversaw</b>): giám sát. Hai chữ trông như anh em mà tính nết ngược nhau." },
  { from: "ENG109", ask: "Chữ B trong <b>debt</b> từ đâu ra?", right: 1,
    say: [["Viết tắt của Bank.", "Hợp lý tới mức đáng ngờ. Nhưng không phải."], ["Người ta thêm vào sau, cho giống chữ Latin.", "Đúng. Vô làm rồi mới xin việc."], ["Hồi xưa đọc to lắm, sau này nó mệt.", "Đó là chuyện chữ K trong knife."]],
    why: "Tiếng Anh mượn chữ này từ tiếng Pháp cổ, lúc đó viết là <b>dette</b>. Chữ B được thêm vào sau cho giống chữ Latin <b>debitum</b>, và chưa bao giờ được đọc." },
  { from: "PHI102", ask: "Chủ nhật bạn không làm gì hết. Câu nào đúng tiếng Anh chuẩn?", right: 0,
    say: [["I didn’t do anything.", "Đúng. Và chúc mừng ngày chủ nhật.", "en"], ["I didn’t do nothing.", "Trong bài hát thì gặp hoài. Trong bài thi thì không.", "en"], ["I did anything.", "Nghe như bạn đã làm rất nhiều chuyện.", "en"]],
    why: "Nói <b>I did nothing</b> hoặc <b>I didn’t do anything</b>. Tiếng Anh chuẩn chỉ dùng một chỗ phủ định trong câu này." },
  { from: "ECO101", ask: "Giá ly cà phê không đổi. Hôm nay bạn mua hai ly thay vì một. Đó là gì?", right: 2,
    say: [["Inflation", "Giá đứng yên mà. Chỉ có bạn di chuyển.", "en"], ["A discount", "Bạn trả nhiều hơn mà gọi là giảm giá, khoa Kinh tế rất cảm động.", "en"], ["Spending more", "Đúng. Khoa Kinh tế gọi là lòng nhiệt tình có hậu quả tài chính.", "en"]],
    why: "<b>inflation</b> (lạm phát) là khi mức giá chung tăng theo thời gian. Mua nhiều hơn với giá cũ thì chỉ là chi nhiều hơn." },
  { from: "ROM101", ask: "“<b>Horror films are not my cup of tea.</b>” Người nói câu này muốn nói gì?", right: 1,
    say: [["Phim kinh dị không phải là trà.", "Về mặt hoá học thì đúng. Về mặt tiếng Anh thì chưa."], ["Họ không hợp gu với phim kinh dị.", "Đúng. Rủ họ coi phim khác đi."], ["Họ muốn uống trà trong lúc coi phim.", "Cũng nên. Nhưng câu này không nói vậy."]],
    why: "<b>not my cup of tea</b>: không hợp gu của tôi. Câu này lịch sự, dùng được cho phim, nhạc, món ăn." }
];

// Part two (EXM001): three questions nobody can answer, and one real one. Full credit for finding it.
export const IMPOSSIBLE = {
  right: 2,
  say: [
    ["If you expected this question, is it still a question?", "Nếu bạn đã đoán trước câu này, nó còn là câu hỏi không?", "Khoa Triết đã uống ba ly cà phê vì câu này. Vẫn chưa ai ra."],
    ["What does the K in “knife” think about its job?", "Chữ K trong “knife” nghĩ gì về công việc của mình?", "Chữ K từ chối trả lời. Nó im lặng chuyên nghiệp."],
    ["What is the past tense of “go”?", "Quá khứ của “go” là gì?", "Đúng. Đây là câu duy nhất trả lời được: went. Bạn được trọn điểm phần này."],
    ["How many cups of tea does it take to finish a silence?", "Cần mấy ly trà để uống hết một khoảng lặng?", "Hội đồng đang uống thử ly thứ tư."]
  ],
  why: "<b>go</b> – <b>went</b> – <b>gone</b>. Ngày xưa <b>went</b> là quá khứ của <b>wend</b>, rồi bị <b>go</b> mượn luôn tới giờ. Ba câu còn lại không có đáp án, kể cả ở phòng giáo sư."
};

// The mark does not change the result: everybody passes. [from how many right answers, words]
export const RESULTS = [
  [10, "Đúng hết. Nhà trường bắt đầu nghi bạn từng học ở trường khác."],
  [7, "Khá lắm. Đủ để tự tin, chưa đủ để đi sửa lưng người khác."],
  [4, "Một nửa thì hiểu, một nửa thì hiểu có giới hạn. Đúng tinh thần nhà trường."],
  [0, "Không sao. Lời giải nằm ngay dưới từng câu, và nhà trường không gọi về cho ai."]
];
