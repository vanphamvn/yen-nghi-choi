// "Tắm cho Mực": Yên's own story, eight pages. Loaded only when a family opens it.
import { K, P, G, L, R, W, B, shape, line, oval, box, cut, put, scene, na, ngoai, ba, dog, muddy, palm, sun, tub, bubbles, drops, SKY, LEAF, WALL, ground, specks, roof } from "../art.js";

const MUD = "#8f6238";
const yard = scene => box(0, 0, 400, 300, SKY) + shape("M0 204q100-30 220-8t180-8v40H0z", LEAF) + ground(216) + specks(230) + (scene || "");
const puddle = (x, y, a, b) => oval(x, y, a, b, MUD) + oval(x - a * .3, y - b * .2, a * .3, b * .25, "#b08050");
const soap = (x, y) => cut(box(x - 13, y - 8, 26, 16, "#8fcfae", 5));
const shake = (x, y, size = 1) => put(x, y, size, line("M-58-18q-10 8 0 18M-70-24q-14 12 0 30M58-18q10 8 0 18M70-24q14 12 0 30", K, 3));
const cloth = (x, y) => cut(shape(`M${x} ${y}h54l4 58q-30 8-62 0z`, P)) + line(`M${x} ${y + 12}h55M${x - 2} ${y + 44}h59`, R, 4);

export default {
  ask: { vi: "Giờ con tắm cho Mực nữa, hay thôi?", en: ["Would you wash him again?", "tam-hoi"] },
  pages: [
    {
      vi: ["Con Mực dơ quá.", "Bùn từ đầu tới đuôi."],
      en: [["The dog is very dirty.", "tam-do"], ["There is mud from his head to his tail.", "tam-bun"]],
      art: scene(yard(), sun(348, 48), puddle(290, 276, 88, 13), put(262, 272, 2.100, muddy()), put(92, 278, 1.260, na({ look: 6, mouth: "oh", right: [13, -66, 30, -64, 9, -80] })))
    },
    {
      vi: ["Na múc một thau nước.", "Ba cầm cục xà bông."],
      en: [["Na gets a tub of water.", "tam-thau"], ["Dad gets the soap.", "tam-xa-bong"]],
      art: scene(yard(), cut(shape("M300 216q-16-46 10-66h54q26 20 10 66z", "#a8603a")) + oval(337, 151, 31, 7, "#9cc3d3"), put(86, 264, 1.140, na({ look: 5, right: [13, -66, 32, -58, 42, -46] })), put(176, 284, 1.050, tub()), put(268, 280, 1.200, ba({ look: -4, left: [-18, -104, -40, -104, -44, -126] })), soap(214, 122))
    },
    {
      vi: ["Ủa, Mực đâu rồi?", "Nó trốn sau cây dừa."],
      en: [["Where is the dog?", "mua-cho"], ["He is hiding behind the palm tree.", "tam-tron"]],
      art: scene(yard(), put(312, 262, 1.500, muddy()), put(296, 268, 1.700, palm(0, 0, 130, 6)), put(146, 274, 1.140, ba({ look: 5, mouth: "oh", right: [18, -104, 38, -112, 16, -146] })), put(62, 278, 1.140, na({ look: 6, right: [13, -66, 32, -74, 44, -80] })))
    },
    {
      vi: ["Ba bồng Mực vô thau.", "Ùm! Ba ướt."],
      en: [["Dad puts him in the tub.", "tam-bong"], ["Splash! Dad is wet.", "tam-ba"]],
      art: scene(yard(), sun(46, 46), put(270, 270, 1.300, ba({ look: -4, mouth: "oh", left: [-18, -104, -44, -90, -62, -72], right: [18, -104, 36, -92, 30, -66] })), put(150, 284, 1.350, tub(put(4, -22, 1.120, muddy()))), drops(146, 176, 1.500), drops(272, 74, .9))
    },
    {
      vi: ["Na xoa xà bông.", "Mực lắc mình. Na ướt."],
      en: [["Na rubs on the soap.", "tam-xoa"], ["He shakes. Na is wet.", "tam-na"]],
      art: scene(yard(), put(84, 276, 1.360, na({ look: 5, mouth: "laugh", right: [13, -66, 34, -64, 50, -62], left: [-13, -66, -32, -78, -34, -98] })), put(238, 284, 1.400, tub(put(4, -22, 1.120, dog))), bubbles([[198, 196, 11], [214, 182, 13], [234, 192, 12], [254, 186, 14], [274, 196, 11], [204, 152, 9], [186, 226, 9], [296, 224, 10], [312, 120, 7], [334, 146, 5], [290, 100, 5]]), shake(238, 206, 1.300), drops(84, 126, 1))
    },
    {
      vi: ["Ngoại đem khăn ra.", "Mực lắc nữa.", "Ngoại cũng ướt."],
      en: [["Grandma brings a towel.", "tam-khan"], ["He shakes again.", "tam-lac"], ["Now Grandma is wet too.", "tam-ngoai"]],
      art: scene(yard(), put(106, 280, 1.300, ngoai({ look: 4, mouth: "oh", left: [-18, -104, -30, -88, -6, -80], right: [18, -104, 40, -96, 44, -80] })), cloth(108, 172), put(284, 272, 1.750, dog), shake(280, 210, 1.300), drops(284, 168, 1.700), drops(106, 72, .9))
    },
    {
      vi: ["Xong rồi!", "Mực sạch bong.", "Ai cũng ướt nhẹp."],
      en: [["All done!", "tam-xong"], ["The dog is clean.", "tam-sach"], ["Everyone is wet.", "mua-uot"]],
      art: scene(yard(), sun(352, 44), oval(210, 284, 170, 10, "#a9c4c6"), put(66, 268, 1.060, ngoai({ mouth: "laugh", look: 3 })), put(150, 270, 1.120, ba({ look: 3 })), put(226, 276, 1.120, na({ mouth: "laugh", look: 4 })), put(326, 276, 1.360, dog), line("M284 176v18M275 185h18M366 186v14M359 193h14M330 158v14M323 165h14", P, 4), drops(66, 92, .65), drops(150, 82, .65), drops(226, 142, .65))
    },
    {
      vi: ["Mực chạy ra vườn.", "Nó lăn xuống bùn."],
      en: [["The dog runs to the garden.", "tam-vuon"], ["He rolls in the mud.", "tam-lan"]],
      art: scene(box(0, 0, 400, 300, SKY), cut(box(20, 112, 92, 86, WALL)), roof(8, 114, 116), box(76, 142, 24, 56, W), shape("M0 190q100-20 220-4t180-6v120H0z", "#b8bf70"), [[40, 232], [92, 262], [350, 214], [376, 256], [150, 214]].map(([x, y]) => put(x, y, 1, line("M0 0v-16", G, 3) + shape("M0-6q-18-2-20-16 16 0 20 16zM0-6q18-2 20-16-16 0-20 16z", L))).join(""), puddle(240, 264, 124, 24), put(240, 172, 1.900, muddy(), 180), oval(236, 268, 92, 11, MUD), drops(236, 214, 2.200).replaceAll("#6fa3bd", MUD), put(64, 206, .42, na({ mouth: "oh", left: [-13, -66, -32, -72, -22, -92], right: [13, -66, 32, -72, 22, -92] })))
    }
  ]
};
