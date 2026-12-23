// Every scene is 320 × 210. A thing is { name, at: [x, y, width, height] }. Text: docs/teen-corner/sau-tam-hinh.md (approved by the owner on 23.12.2026).
// MINE: the player frames them. "says" is what a neighbour writes when that thing got into the photo.
export const MINE = [
  {
    id: "phong", ask: "Phòng bạn đây. Khoe góc học tập đi.", start: [196, 90], wall: "Hình chụp bức tường. Cũng nghệ thuật.",
    nice: [{ name: "chậu cây", at: [134, 62, 30, 40] }, { name: "đèn bàn", at: [174, 58, 38, 44] }],
    mess: [
      { name: "đống đồ chưa xếp", at: [230, 112, 86, 82], who: "duck", says: "Cái núi sau lưng là núi gì vậy?" },
      { name: "chiếc vớ trên quạt", at: [50, 24, 26, 46], who: "hen", says: "Quạt nhà bạn mang vớ hả?" },
      { name: "tô mì hôm qua", at: [40, 158, 54, 34], who: "dog", says: "Tô mì đó còn ăn không?" },
      { name: "cục dây sạc rối", at: [126, 172, 66, 26], who: "cat", says: "Cuộn len dưới bàn cho mình xin nha." }
    ],
    envy: ["toad", "Phòng gì gọn dữ. Phòng mình thì thôi, khỏi kể."]
  },
  {
    id: "banh", ask: "Bạn vừa nướng cái bánh. Khoe cái bánh thôi nha.", start: [4, 84], wall: "Hình chụp gạch bếp. Gạch cũng đẹp.",
    nice: [{ name: "cái bánh", at: [138, 62, 72, 62] }],
    mess: [
      { name: "bột đổ tùm lum", at: [14, 88, 82, 38], who: "duck", says: "Trong bếp có tuyết hả?" },
      { name: "cái chảo cháy đen", at: [238, 40, 74, 58], who: "dog", says: "Khói kìa! Cái chảo kìa!" },
      { name: "chồng chén dơ", at: [246, 132, 58, 64], who: "cat", says: "Chồng chén đó sắp ngã rồi." },
      { name: "vỏ trứng dưới sàn", at: [120, 172, 76, 26], who: "hen", says: "Khoan. Trứng đó của ai?" }
    ],
    envy: ["hen", "Khéo tay ghê. Mình chiên trứng còn khét."]
  },
  {
    id: "ho", ask: "Đi hồ chơi. Chụp sao cho giống đi du lịch.", start: [100, 90], wall: "Hình chụp khoảng trời trống. Sâu sắc.",
    nice: [{ name: "mặt trời lặn", at: [152, 36, 54, 46] }],
    mess: [
      { name: "thùng rác", at: [10, 96, 52, 72], who: "cat", says: "Du lịch thùng rác hả?" },
      { name: "con vịt đang giật bánh mì", at: [108, 142, 84, 56], who: "duck", says: "Con vịt đó là tôi." },
      { name: "chiếc xe tuột sên", at: [232, 100, 82, 66], who: "turtle", says: "Dắt bộ về hả? Đi chung không?" }
    ],
    envy: ["dog", "Đi chơi hoài, sướng ghê. Mình ở nhà lau nhà."]
  }
];
// THEIRS: a neighbour's finished photo. "out" is what stayed outside the frame.
export const THEIRS = [
  { id: "meo", who: "cat", name: "Mèo", post: "Đọc sách, sống chậm.", start: [14, 56], out: { name: "ti vi", at: [218, 48, 92, 74] }, truth: "Sách cầm cho đẹp. Mèo đang coi hoạt hình." },
  { id: "tho", who: "rabbit", name: "Thỏ", post: "Nhảy phát một, qua luôn!", start: [188, 14], out: { name: "đống sào gãy", at: [12, 120, 108, 74] }, truth: "Đây là lần thứ hai mươi ba. Hai mươi hai cây sào gãy nằm ngoài này." },
  { id: "coc", who: "toad", name: "Cóc", post: "Đứng ngắm mưa, thơ ghê.", start: [18, 66], out: { name: "cửa khóa", at: [220, 54, 72, 118] }, truth: "Cóc quên chìa khóa. Đứng đợi mẹ về." }
];
export const NAMES = { toad: "Cóc", duck: "Vịt", hen: "Gà", dog: "Chó nhà bên", cat: "Mèo", turtle: "Rùa", rabbit: "Thỏ" };
export const IDEA = "Người ta đăng khúc đẹp, khúc dở thì cất. Mình thấy hết khúc dở của mình, mà chỉ thấy khúc đẹp của người ta.";
export const BOOK = "Behind Their Screens";
export const AUTHOR = "Emily Weinstein và Carrie James";
