// Text: docs/teen-corner/nhiem-vu-mat.md. The good deed is the game; the page never praises, scolds or keeps count.
// A mission is small, safe, free and done at home. It never touches messages, money or private things.
// `video` is a clip in /choi/chua-ai-chi/ that shows how it is done.
export const MISSIONS = [
  { words: "Rửa chén trước khi có ai kêu.", video: "rua-chen", how: "Coi cách rửa" },
  { words: "Cắm sạc giùm điện thoại của má." },
  { words: "Châm đầy bình nước, không ai hay." },
  { words: "Xếp dép trước cửa cho ngay. Coi ai để ý đầu tiên." },
  { words: "Lau chỗ ngồi ăn trước khi dọn cơm." },
  { words: "Bịch rác gần đầy? Cột lại, thay bịch mới." },
  { words: "Có ai sắp về tới? Để sẵn ly nước chỗ người đó hay ngồi." },
  { words: "Cất chén khô về chỗ cũ. Không được kêu leng keng." },
  { words: "Quét một góc nhà. Đúng một góc thôi, rồi rút." },
  { words: "Đồ phơi khô rồi? Xếp vài cái rồi rút êm." },
  { words: "Cái remote, cây bút, cục gôm: món nào đi lạc thì đem về chỗ cũ." },
  { words: "Cơm ngon? Ghi ra giấy, để chỗ người nấu thấy. Khỏi ký tên." }
];

// Said after "Trót lọt" or "Bị lộ rồi". The page may have been closed for hours, so no joke may need to know the mission.
export const JOKES = {
  lot: [
    "Không dấu vết, không nhân chứng. Chỉ có con thằn lằn trên tường biết.",
    "Cả nhà sẽ tưởng chuyện này tự nhiên mà có.",
    "Bằng chứng duy nhất là cái mặt đang cười. Cất đi.",
    "Ninja coi xong muốn đi học lại.",
    "Hồ sơ đóng lại. Yên cũng không biết gì hết.",
    "Êm hơn mèo đi trên nệm."
  ],
  lo: [
    "Thua! Điệp viên gì mà dép kêu lẹp xẹp.",
    "Thua! Tội danh: làm lén. Hình phạt: không có.",
    "Thua! Nhà nào cũng có một người có mắt sau lưng.",
    "Thua! Bị bắt tại trận. Khai thiệt đi, khỏi chối.",
    "Thua! Tại đi nhón chân đó. Đi nhón chân là ai cũng nghi.",
    "Thua! Lần sau canh lúc ai cũng mắc coi điện thoại."
  ]
};

export const SAY = {
  start: "Làm một việc nhỏ cho nhà mình mà không ai hay. Bị bắt gặp là thua.",
  rule: "Đừng để ai thấy. Mà có ai hỏi thì cứ nói thiệt, khỏi chối."
};
export const DRAW = { first: "Rút nhiệm vụ", swap: "Đổi cái khác", again: "Rút cái mới" };

/** Gives the whole list in random order, then again in a new order. The same one never comes twice in a row. */
export function deck(list, random = Math.random) {
  let left = [], last;
  return () => {
    if (!left.length) {
      left = [...list];
      for (let at = left.length - 1; at > 0; at--) {
        const other = Math.floor(random() * (at + 1));
        [left[at], left[other]] = [left[other], left[at]];
      }
      if (left.length > 1 && left.at(-1) === last) left.unshift(left.pop());
    }
    return last = left.pop();
  };
}
