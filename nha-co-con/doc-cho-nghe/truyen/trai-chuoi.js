// "Ai ăn trái chuối?": Yên's own story, eight pages. Loaded only when a family opens it.
import { SKIN, K, P, G, L, R, W, B, shape, line, oval, box, cut, put, scene, na, ngoai, me, ba, dog, banana, bunch, table, chair, peel, room, pane, SKY } from "../art.js";

const mango = (x, y) => cut(shape(`M${x - 13} ${y + 4}q-2-20 14-20 16 2 13 18-3 13-14 13-11-1-13-11z`, "#efad32"));
const guava = (x, y) => cut(oval(x, y, 12, 13, "#a3ad3c")) + shape(`M${x - 4} ${y - 12}l4-5 4 5z`, G);
const day = pane(292, 36, SKY);

export default {
  ask: { vi: "Con đoán ra ai ăn từ lúc nào?", en: ["When did you know who ate it?", "chuoi-hoi"] },
  pages: [
    {
      vi: ["Trên bàn có sáu trái chuối.", "Na đi rửa tay."],
      en: [["There are six bananas on the table.", "chuoi-sau"], ["Na goes to wash her hands.", "chuoi-rua"]],
      art: scene(room(), day, table(24, 182, 200, 96), bunch(6, 124, 106, 1.250), put(306, 280, 1.360, na({ look: 5, right: [13, -66, 30, -70, 38, -84], left: [-13, -66, -28, -72, -36, -86] })))
    },
    {
      vi: ["Một, hai, ba, bốn, năm.", "Mất một trái!"],
      en: [["One, two, three, four, five.", "chuoi-dem"], ["One banana is gone!", "chuoi-mat"]],
      art: scene(room(), day, table(24, 182, 200, 96), bunch(5, 124, 106, 1.250), put(300, 280, 1.360, na({ look: -6, mouth: "oh", left: [-13, -66, -36, -72, -48, -84], right: [13, -66, 32, -72, 20, -92] })))
    },
    {
      vi: ["“Ba ăn phải không?”", "“Không. Ba ăn xoài.”"],
      en: [["“Did you eat it, Dad?”", "chuoi-ba"], ["“No. I ate a mango.”", "chuoi-xoai"]],
      art: scene(room(), pane(30, 36, SKY), put(118, 280, 1.300, na({ look: 6, right: [13, -66, 34, -72, 46, -84] })), put(276, 282, 1.420, ba({ look: -4, left: [-18, -104, -40, -96, -40, -114], right: [18, -104, 36, -84, 28, -64] })), mango(219, 106))
    },
    {
      vi: ["“Mẹ ăn phải không?”", "“Không. Mẹ ăn ổi.”"],
      en: [["“Did you eat it, Mom?”", "chuoi-me"], ["“No. I ate a guava.”", "chuoi-oi"]],
      art: scene(room(), day, put(272, 280, 1.300, na({ look: -6, left: [-13, -66, -34, -72, -46, -84] })), put(120, 282, 1.420, me({ look: 4, right: [18, -104, 40, -96, 40, -114], left: [-18, -104, -36, -84, -28, -64] })), guava(178, 106))
    },
    {
      vi: ["“Mực ăn phải không?”", "Con Mực ngáp một cái."],
      en: [["“Did the dog eat it?”", "chuoi-muc"], ["The dog yawns.", "chuoi-ngap"]],
      art: scene(room(), pane(30, 36, SKY), put(92, 280, 1.260, na({ look: 6, right: [13, -66, 32, -58, 42, -50] })), put(280, 272, 2.300, dog + line("M-32-50q3-3 6 0", K, 3) + oval(-29, -49, 3.2, 3.400, K) + line("M-32-49q3 3 6 0", P, 2) + oval(-42, -36, 7, 8, B) + oval(-41, -32, 4.500, 3.600, "#d98d8b")))
    },
    {
      vi: ["Na thấy cái vỏ chuối.", "Nó nằm dưới ghế ngoại."],
      en: [["Na sees a banana peel.", "chuoi-vo"], ["It is under Grandma's chair.", "chuoi-ghe"]],
      art: scene(room(), day, put(256, 274, 1.500, chair), put(256, 280, 1.250, peel), put(110, 280, 1.360, na({ look: 6, mouth: "oh", right: [13, -66, 32, -56, 40, -40] })))
    },
    {
      vi: ["“Ngoại ăn phải không?”", "Ngoại cười hì hì.", "Cằm ngoại dính chuối."],
      en: [["“Did you eat it, Grandma?”", "chuoi-ngoai"], ["Grandma laughs.", "non-cuoi"], ["There is banana on her chin.", "chuoi-cam"]],
      art: scene(room(320), put(210, 500, 2.700, ngoai({ look: -2, mouth: "laugh" }) + oval(7, -119, 4, 2.600, "#d9a92c") + oval(7, -119.500, 3.500, 2.100, "#fbeaa0") + oval(1.500, -116.500, 2.6, 1.700, "#fbeaa0")), put(62, 360, 1.700, na({ look: 6 })))
    },
    {
      vi: ["Ngoại bẻ cho Na một trái.", "“Suỵt! Hai bà cháu mình ăn.”"],
      en: [["Grandma gives Na a banana.", "chuoi-cho"], ["“Shh! Let's eat together.”", "chuoi-suyt"]],
      art: scene(room(), table(12, 190, 140, 90), bunch(4, 82, 122, 1.100), put(214, 282, 1.330, ngoai({ look: 5, left: [-18, -104, -40, -92, -2, -114], right: [18, -104, 34, -84, 28, -64] })), put(324, 282, 1.300, na({ look: -4, mouth: "laugh", left: [-13, -66, -30, -62, -32, -80], right: [13, -66, 28, -54, 22, -38] })), banana(286, 150, .8, 10))
    }
  ]
};
