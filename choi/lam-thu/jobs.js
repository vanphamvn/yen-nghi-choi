// Four café jobs, each with one gesture and one joke, and a second joke for whoever keeps the job. All words are Yên's own.
import { FULL, LEVEL, poured, straight, stroke } from "/choi/lam-thu/rules.js";

// A turn: words (what the guest says), hint, the two button texts, press("do" | "other"), and result() once it is done.
export const JOBS = {
  tea: {
    name: "Rót trà",
    turn(second) {
      const now = {
        second, splashes: 0, pouring: false, done: false, hold: true,
        words: second ? "Cóc: “Cho đúng một giọt thôi nha.”" : "Vịt: “Cho một ly thiệt bự nha!”",
        hint: "Bấm là rót một chút. Giữ là rót hoài.", do: "Rót", other: "Bưng ra",
        ready: () => now.splashes > 0,
        press(button) {
          if (button === "do") now.splashes++;
          now.done = button === "other" || now.splashes > FULL;
        },
        result() {
          if (second) return now.splashes === 1 ? "Đúng một giọt. Cóc uống nửa giọt, nửa kia xin gói về." : `Dư ${now.splashes - 1} giọt. Cóc xách về đổ thêm vô ao.`;
          return { low: "Vịt nhảy vô ly. Ướt được hai cái chân.", deep: "Vịt nhảy vô ly bơi một vòng. Thì ra đâu có khát.", over: "Trà tràn ra bàn. Vịt kêu cả nhà tới bơi." }[poured(now.splashes)];
        }
      };
      return now;
    }
  },

  board: {
    name: "Vẽ bảng",
    turn(second) {
      const now = {
        second, strokes: [], done: false, draws: true,
        words: second ? "Vẽ con mèo của quán lên bảng nha." : "Bảng trống trơn. Vẽ giùm ly trà đá nha.",
        hint: "Vẽ lên bảng, hoặc bấm “Quẹt đại”.", do: "Quẹt đại", other: "Treo bảng",
        ready: () => now.strokes.length > 0,
        press(button) {
          if (button === "do") now.strokes.push(scribble(now.strokes.length));
          else now.done = true;
        },
        result: () => second ? "Mèo đứng coi hồi lâu. “Ủa, ai đây?”" : "Thỏ chỉ lên bảng: “Cho mình cái này!” Bếp làm ra y chang."
      };
      return now;
    }
  },

  table: {
    name: "Kê bàn",
    turn(second) {
      const now = {
        second, lift: second ? 20 : 0, done: false, slides: true,
        words: second ? "Thỏ: “Bàn này rung hoài!”" : "Rùa: “Ly trà cứ chạy qua một bên.”",
        hint: "Kéo cho mặt bàn bằng.", do: "", other: "Xong",
        ready: () => true,
        press(button) { if (button === "other") now.done = true; },
        result() {
          const ok = straight(now.lift, second ? LEVEL.second : LEVEL.first);
          if (second) return ok ? "Bằng rồi mà vẫn rung. Dòm xuống gầm: Thỏ đang rung đùi." : "Bàn vẫn rung. Dòm xuống gầm: Thỏ đang rung đùi.";
          return ok ? "Bằng rồi! Thiếu cục chêm nên Rùa chui vô thế. Nằm êm quá, ngủ luôn." : "Ly trà chạy một mạch, đổ trúng miệng Rùa. “Cảm ơn nha!”";
        }
      };
      return now;
    }
  },

  calm: {
    name: "Dỗ khách",
    turn(second) {
      let last = -Infinity;
      const now = {
        second, anger: second ? 3 : 4, fast: false, bitten: false, done: false,
        words: second ? "Mèo quán đang quạu. Vuốt giùm vài cái." : "Gà: “Ai ngồi ghế của tui?!”",
        hint: second ? "Vuốt nhẹ thôi." : "Gà nóng quá. Quạt cho nguội.", do: second ? "Vuốt" : "Quạt", other: "Thôi, đủ rồi",
        ready: () => second && now.anger === 0,
        press(button, time) {
          if (button === "other") { now.done = true; return; }
          if (second && now.anger === 0) { now.bitten = now.done = true; return; }
          const before = now.anger;
          now.anger = stroke(before, time - last);
          last = time;
          now.fast = now.anger >= before;
          if (second) now.anger = Math.min(now.anger, 3);
          now.done = !second && now.anger === 0;
          now.hint = now.fast ? (second ? "Mèo quất đuôi. Từ từ thôi!" : "Quạt lẹ quá, lửa bốc thêm! Từ từ thôi.")
            : second ? ["Mèo nhắm mắt. Grừ… grừ…", "Mèo dụi đầu vô tay.", "Mèo hé một mắt."][now.anger] : ["", "Còn hơi hơi giận.", "Gà uống miếng nước.", "Gà bớt đỏ rồi.", "Gà vẫn đỏ rực."][Math.min(now.anger, 4)];
          if (second && now.anger === 0) now.do = "Thêm cái nữa";
        },
        result() {
          if (!second) return "Gà hết giận, quên luôn mình giận chuyện gì. Để lại một cái trứng.";
          return now.bitten ? "Cạp! Mèo nói một cái nữa là dư rồi." : "Mèo ngủ rồi. Giờ thì bạn hết dám nhúc nhích.";
        }
      };
      return now;
    }
  }
};

// A line for whoever does not want to draw: a curly one, a different one each time.
function scribble(turn) {
  const [x, y, wide, high] = [[160, 90, 70, 42], [110, 70, 34, 20], [214, 74, 30, 26], [160, 128, 84, 12]][turn % 4];
  const twist = 1 + Math.random() * 3;
  return Array.from({ length: 34 }, (_, i) => [Math.round(x + wide * Math.sin(i / 33 * 6.3)), Math.round(y + high * Math.cos(i / 33 * 6.3 * twist))]);
}
