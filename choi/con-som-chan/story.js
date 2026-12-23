// Every word the bag-packing game says. The same words are in docs/teen-corner/con-som-chan.md.
export const THINGS = { sach: "sách", tap: "tập", but: "bút", binh: "bình nước", ao: "áo mưa", mau: "hộp màu" };
export const BAGS = [["sach", "tap", "but", "binh", "ao"], ["sach", "tap", "but", "binh", "ao", "mau"]];
export const STEPS = { sach: "Lấy sách", meo: "Dỗ mèo, lấy tập", but: "Tìm bút", binh: "Rót nước", ao: "Gấp áo mưa", mau: "Lượm bút màu", khoa: "Kéo khóa cặp" };
export const ORDER = ["sach", "meo", "but", "binh", "ao", "mau", "khoa"];

export const OPENING = ["Bạn vừa đoán xong thì mèo leo lên tập nằm.", "Vẫn con mèo đó. Vẫn nằm trên tập."];
export const CAT = [
  ["Mèo lim dim. Vẫn nằm.", "Mèo lật bụng. Vẫn nằm.", "Mèo đi rồi. Đi vô cặp."],
  ["Mèo ngáp một cái.", "Mèo giả bộ ngủ.", "Mèo nhảy vô cặp. Quen đường rồi."]
];
export const CAT_OUT = "Bế mèo ra. Mèo không vui.";
export const CAT_IN = "Cặp đang có mèo. Bế nó ra đã.";
export const PACKED = { sach: "Sách vô cặp.", tap: "Tập vô cặp. Còn ấm.", but: "Bút đây rồi! Nằm ở chỗ tìm sau cùng.", binh: "Bình nước vô cặp.", ao: "Áo mưa vô cặp.", mau: "Đủ ba cây. Hộp màu vô cặp." };
export const LOOK = { goi: "Dưới gối có viên kẹo. Không có bút.", non: "Trong nón có chiếc vớ. Không có bút.", dep: "Dưới dép có bài kiểm tra cũ. Không có bút." };
export const LOOKED = "Chỗ này tìm rồi.";
export const EMPTY = "Bình trống trơn. Rót nước cái đã.";
export const FOLDS = ["Gấp một cái.", "Gấp cái nữa. Nó bung ra lại một chút."];
export const SPILL = ["Hộp màu bung nắp. Văng ba cây.", "Lượm một cây.", "Lượm hai cây."];
export const ZIP = ["Kẹt khóa. Kéo lại coi.", "Xong!"];
export const ALL_IN = "Đủ đồ rồi. Kéo khóa cặp thôi.";

export const RESULT = {
  over: "Bạn tưởng nhanh lắm.",
  near: "Sát rạt. Mèo hơi quê.",
  under: "Bạn đoán dư. Mèo thấy mình quậy chưa đủ."
};
export const CHEAT = "Nói thiệt: con mèo ăn gian. Nó đợi bạn đoán xong mới leo lên. Cây bút cũng vậy, tìm chỗ nào trước cũng không có.";
export const HONEST = {
  closer: "Lần hai dễ đoán hơn, một phần vì bạn soạn rồi.",
  other: "Biết trước từng bước mà vẫn lệch. Chuyện đó cũng thường."
};
export const IDEA = "Trước khi nói “còn sớm chán”, kể từng bước ra, rồi nhớ coi lần trước mất bao lâu. Bài nộp thứ Sáu cũng có con mèo của nó.";
