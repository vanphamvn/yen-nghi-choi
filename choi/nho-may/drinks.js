// Every word the counter, the guests and the machine say. Documented in docs/teen-corner/nho-may.md.
export const ITEMS = {
  sua: "Sữa đặc", phin: "Phin cà phê", nuoc: "Nước nóng", da: "Đá",
  tra: "Túi trà", duong: "Đường", tac: "Tắc", cacao: "Bột cacao"
};

// needs: [item, what must already be in the glass, what goes wrong otherwise]. Anything not listed may go in at any time.
// hints: the machine gives the reason, never the name of the thing.
export const DRINKS = [
  { id: "suada", name: "cà phê sữa đá", steps: ["sua", "phin", "nuoc", "da"],
    needs: [
      ["phin", "sua", "Phin đậy kín miệng ly rồi. Sữa vô đường nào?"],
      ["nuoc", "phin", "Chưa có cà phê. Khách đâu có gọi nước nóng."],
      ["da", "nuoc", "Cà phê chưa nhỏ giọt nào. Đợi tới đó là đá tan hết."]
    ],
    hints: { sua: "Lát nữa phin sẽ đậy kín miệng ly. Vậy thứ gì phải vô trước?", phin: "Có sữa rồi. Cà phê ở trong cái gì ta?", nuoc: "Cà phê trong phin còn khô queo.", da: "Ly này khách uống lạnh." } },
  { id: "tratac", name: "trà tắc", steps: ["tra", "duong", "nuoc", "da", "tac"],
    needs: [
      ["da", "nuoc", "Lạnh ngắt vầy trà không ra màu."],
      ["da", "tra", "Đá vô rồi thì trà không ra màu nữa."],
      ["da", "duong", "Khoan, còn chua lè. Lạnh rồi đường khó tan lắm."],
      ["tac", "nuoc", "Ly khô queo mà đã vắt tắc rồi."],
      ["tac", "da", "Còn nóng hổi. Tắc vô giờ này dễ đắng."]
    ],
    hints: { tra: "Gọi là trà thì phải có gì trước?", duong: "Tắc chua lắm. Cần thứ gì ngọt, bỏ lúc nóng mới dễ tan.", nuoc: "Khô queo vầy thì trà không ra, đường không tan.", da: "Nóng xong hết rồi. Giờ mới tới lạnh.", tac: "Nguội rồi đó. Tên ly này còn thiếu chữ gì?" } },
  { id: "cacao", name: "cacao sữa đá", steps: ["cacao", "nuoc", "sua", "da"],
    needs: [
      ["nuoc", "cacao", "Nước vô trước thì bột nổi lên thành cục."],
      ["da", "cacao", "Bột mà gặp lạnh là vón cục liền."],
      ["da", "nuoc", "Bột mà gặp lạnh là vón cục liền."],
      ["da", "sua", "Còn đắng nghét. Mà sữa đặc gặp đá là cứng ngắc."]
    ],
    hints: { cacao: "Bột nằm dưới, nước đổ lên trên thì dễ khuấy.", nuoc: "Muốn bột tan thì phải nóng.", sua: "Còn đắng nghét. Thêm gì ngọt ngọt béo béo đi, lúc còn nóng.", da: "Nóng xong hết rồi. Giờ mới tới lạnh." } }
];

export const DAY = [["duck", "suada"], ["cat", "tratac"], ["hen", "cacao"]];
export const NIGHT = [["toad", "tratac"], ["turtle", "suada"], ["rabbit", "cacao"]];
export const NAMES = { toad: "Cóc", duck: "Vịt", cat: "Mèo", hen: "Gà", turtle: "Rùa", rabbit: "Thỏ" };

export const THANKS = {
  tu: { duck: "Ủa, bạn tự pha hả? Ngon dữ.", cat: "Vừa chua vừa ngọt. Duyệt.", hen: "Ngon. Khỏi góp ý." },
  goiy: { duck: "Nghe máy nhắc hoài. Mà ngon.", cat: "Hỏi cũng có nghề ghê.", hen: "Bạn với máy hợp ghê." },
  may: { duck: "Nhanh dữ! Chưa kịp ngồi.", cat: "Rẹt cái có liền. Thích.", hen: "Máy giỏi ghê. Xin một cái về nhà." },
  dung: { toad: "Tối thui mà pha trúng phóc.", turtle: "Ủa, nhanh vậy? Mình chưa kịp ngủ.", rabbit: "Bạn có mắt mèo hả?" },
  mo: { toad: "Hơi lâu, mà ngon.", turtle: "Từ từ. Mình cũng chậm mà.", rabbit: "Nghe lục đục hoài. Mà uống được." },
  nuoc: { toad: "Nước lọc cũng mát.", turtle: "Nước lọc hả? Hợp với mình.", rabbit: "Thôi nước lọc cũng được." }
};
export const WAYS = { tu: "tự pha", goiy: "xin gợi ý", may: "máy làm" };

export const LINES = {
  gioi: "Cúp điện cũng không làm khó được bạn.",
  kheo: "Máy làm giùm mà bạn vẫn pha trúng. Khéo ghê.",
  may: "Lúc máy làm thì thấy dễ ợt. Tới lúc tối thui mới biết mình chưa biết.",
  lon: "Tối thui mà. Ai chẳng lộn."
};
export const IDEA = "Muốn xong cho lẹ thì nhờ máy làm luôn. Muốn tự biết làm thì xin gợi ý thôi.";
export const BOOK = "Co-Intelligence", AUTHOR = "Ethan Mollick";
