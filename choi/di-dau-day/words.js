// Every word of "Đi đâu đây?" that is not already in index.html. docs/teen-corner/di-dau-day.md lists them for approval; a test compares the two.
// {ai} is a player, {cho} a place, {muon} what somebody wants, {n} {m} numbers.
export const PLAYER = ["Nón đỏ", "Nón vàng", "Nón xanh", "Nón tím", "Nón trắng"];
// name on the map, what somebody wants ("muốn ăn chè"), and what it is like once everybody is there
export const PLACE = {
  bien: ["Biển", "ra biển", "Biển đẹp. Mà quên đem đồ tắm."],
  cho: ["Chợ", "đi chợ", "Tới nơi thì chợ vừa dọn."],
  che: ["Quán chè", "ăn chè", "Quán còn đúng một ly."],
  xeo: ["Bánh xèo", "ăn bánh xèo", "Đợi tới lượt thì hết bột."],
  banh: ["Sân banh", "đi đá banh", "Tới nơi mới nhớ: không ai đem banh."],
  sach: ["Nhà sách", "đi nhà sách", "Vô rồi im re, khỏi nói chuyện."],
  phim: ["Rạp phim", "đi coi phim", "Phim chiếu được một tiếng rồi."],
  nha: ["Về nhà", "đi về nhà", "Rủ nhau đi chơi, rồi nhà ai nấy về."]
};
// what the player says when it is their turn. Chosen without looking at what they want, so it gives nothing away.
export const SAID = ["Đâu cũng được.", "Sao cũng được.", "Tùy mấy bạn.", "Gì cũng chịu.", "Hỏi bạn kia đi.", "Ờ, đi thì đi.", "Miễn vui là được.", "Đừng hỏi mình."];
export const WAY = { "0,-1": "Đi lên", "0,1": "Đi xuống", "-1,0": "Qua trái", "1,0": "Qua phải", "-1,-1": "Chéo lên trái", "1,-1": "Chéo lên phải", "-1,1": "Chéo xuống trái", "1,1": "Chéo xuống phải" };
export const T = {
  count: "{n} người",
  // looking in secret
  pass: "Đưa máy cho {ai}.",
  again: "{ai} cầm máy lên.",
  away: "Người khác ngó chỗ khác giùm.",
  hold: "Nhấn giữ để coi trong bụng muốn đi đâu",
  holdAgain: "Nhấn giữ để coi lại",
  want: "Muốn {muon}",
  kept: "Nhớ rồi",
  // drawing
  turn: "Tới {ai}",
  first: "Để máy giữa bàn. Chấm một chấm vàng để vẽ đường.",
  next: "Chấm một chấm vàng để đi tiếp.",
  now: "Kẹt bây giờ là tới:",
  nowhere: "Chưa ghé đâu hết.",
  dead: "Chấm đỏ là đường cụt, vô là hết ván.",
  gate: "Chỗ có rào: hai vòng đầu chưa vô được.",
  deadShort: "đường cụt, hết ván",
  undo: "Lỡ tay",
  forgot: "Quên rồi",
  map: "Bản đồ. Đường đang ở {cho}.",
  between: "giữa đường",
  // stuck
  stuck: "Hết đường!",
  arrive: "Cả đám tới:",
  stay: "Ngồi lại Yên.",
  toGuess: "Ai muốn đi đâu?",
  // guessing
  guess: "{ai} muốn đi đâu?",
  guessHow: "Cả đám bàn rồi chấm một chỗ. {ai} làm thinh.",
  guessLine: "Khúc đường có màu là của {ai} vẽ.",
  guessed: "Đoán xong rồi. Muốn đổi thì chấm lại.",
  skip: "Khỏi đoán",
  truth: "Coi thiệt nè",
  // the end
  nobody: "Cả đám tới đây mà hổng ai muốn.",
  won: "{ai} muốn tới đây từ đầu mà hổng nói.",
  yen: "Bàn một hồi, ngồi lại Yên.",
  yenJoke: "Thôi, kêu thêm nước.",
  said: "Miệng nói đâu cũng được. Trong bụng thì:",
  right: "Đoán trúng",
  wrong: "Đoán: {cho}",
  score: "Cả đám đoán trúng {n}/{m}.",
  idea: "Lần sau nói thiệt thử coi.",
  more: "Ván nữa",
  stop: "Nghỉ"
};
export const fill = (words, values = {}) => words.replace(/\{(\w+)\}/g, (_, name) => values[name]);
