// "Mưa tới rồi!": Yên's own story, eight pages. Loaded only when a family opens it.
import { SKIN, K, P, G, L, R, W, B, shape, line, oval, box, cut, put, scene, na, ngoai, me, ba, conical, sleeper, dog, palm, cloud, rain, drops, shoe, table, room, pane, LEAF, WALL, ground, specks, roof } from "../art.js";

const DARK = "#b3c1c6", WET = "#c9ab74";
const wind = (x, y, size = 1) => put(x, y, size, line("M0 0h52q14 0 12-12-8-8-14 2M10 12h70q14 2 10 14-8 6-12-4M-8 24h40", P, 4));
const home = cut(box(236, 92, 170, 130, WALL)) + box(330, 128, 46, 94, W) + roof(222, 94, 200);
const shirt = (x, y, fill, turn = 0, size = 1) => put(x, y, size, cut(shape("M-22 0l12-2q10 8 20 0l12 2 12 22-12 6-5-8v40h-34V20l-5 8-12-6z", fill)), turn);
const poles = line("M28 250V78M250 250V78", W, 8) + line("M28 90Q140 112 250 90", "#5a5148", 3);

export default {
  ask: { vi: "Trời mưa, con chạy đi lấy cái gì trước?", en: ["What would you save from the rain?", "mua-hoi"] },
  pages: [
    {
      vi: ["Mây đen kéo tới.", "Gió thổi vù vù."],
      en: [["Dark clouds are coming.", "mua-may"], ["The wind is blowing.", "mua-gio"]],
      art: scene(box(0, 0, 400, 300, DARK), shape("M0 204q100-30 220-8t180-8v40H0z", LEAF), ground(218), specks(232), home, palm(70, 250, 176, 46), cloud(56, 46, 1.2), cloud(176, 34, 1.35, "#6b7a83"), cloud(320, 40, 1.1), wind(140, 112), wind(30, 164, .8), put(190, 268, 1.060, dog))
    },
    {
      vi: ["“Mưa tới rồi!”", "Ngoại la lớn."],
      en: [["“The rain is coming!”", "mua-toi"], ["Grandma shouts.", "mua-la"]],
      art: scene(box(0, 0, 400, 300, DARK), ground(218), specks(232), home, cloud(60, 40, 1.300, "#6b7a83"), cloud(196, 34, 1.1), put(142, 276, 1.300, ngoai({ left: [-18, -104, -44, -112, -24, -126], right: [18, -104, 44, -112, 24, -126], mouth: "laugh" })), line("M70 118l-20-8M66 140H44M70 162l-20 8M214 118l20-8M218 140h22M214 162l20 8", R, 5))
    },
    {
      vi: ["Mẹ chạy lấy đồ phơi.", "Một cái áo bay mất tiêu!"],
      en: [["Mom runs to get the clothes.", "mua-me"], ["One shirt flies away!", "mua-ao"]],
      art: scene(box(0, 0, 400, 300, DARK), shape("M0 204q100-30 220-8t180-8v40H0z", LEAF), ground(220), specks(234), cloud(70, 36, 1.2), cloud(300, 34, 1.3, "#6b7a83"), poles, shirt(70, 98, "#3f6f9a", -6), shirt(214, 97, P, 7), put(142, 278, 1.140, me({ left: [-18, -104, -44, -120, -52, -132], right: [18, -104, 42, -122, 44, -142], look: 3, mouth: "oh" })), shirt(330, 104, "#e9b13c", -26, 1.1), wind(276, 194, .9))
    },
    {
      vi: ["Ba hốt lúa vô bao.", "Lẹ lên, lẹ lên!"],
      en: [["Dad puts the rice into a sack.", "mua-lua"], ["Quick, quick!", "mua-le"]],
      art: scene(box(0, 0, 400, 300, DARK), shape("M0 200q100-30 220-8t180-8v40H0z", LEAF), ground(212), cloud(80, 40, 1.3, "#6b7a83"), cloud(312, 36, 1.2), oval(128, 262, 120, 26, "#e2b64d") + line("M40 262h30M90 252h34M150 268h30M190 256h28M100 274h26", "#b98d2b", 3), cut(shape("M40 262q26-52 60-52t58 52z", "#eec25c")) + line("M76 240h12M100 228h12M112 248h14M70 254h10", "#b98d2b", 3),
        cut(shape("M278 278q-14-50 4-86h64q18 36 4 86-36 10-72 0z", "#d9c8a0")) + oval(314, 193, 33, 9, "#e2b64d") + line("M282 214h64M276 240h78", "#b8a67a", 2), put(212, 280, 1.140, ba({ left: [-18, -104, -46, -86, -62, -64], right: [18, -104, 44, -98, 62, -86], look: 4, mouth: "oh" })), line("M140 206 96 246", W, 6), cut(shape("M82 236l24 20-16 14-22-18z", "#7b4c26")))
    },
    {
      vi: ["Na lượm dép.", "Có năm chiếc.", "Còn một chiếc đâu?"],
      en: [["Na picks up the shoes.", "mua-dep"], ["There are five.", "mua-nam"], ["Where is the last one?", "mua-dau"]],
      art: scene(box(0, 0, 400, 300, DARK), cut(box(96, 40, 310, 190, WALL)), line("M96 100h304M96 160h304", "#d3b272", 2), box(300, 76, 66, 146, W), ground(214), box(88, 214, 320, 16, "#c79a6a"), cloud(28, 36, 1.1, "#6b7a83"), put(170, 280, 1.440, na({ left: [-13, -66, -32, -62, -38, -76], right: [13, -66, 32, -62, 38, -76], look: 4, mouth: "oh", bare: true })), shoe(112, 164, B, -14), shoe(228, 164, B, 14), shoe(276, 262, "#3f6f9a", -8), shoe(322, 272, "#3f6f9a", 10), shoe(366, 258, G, -4))
    },
    {
      vi: ["Ào! Mưa xuống.", "Ai cũng ướt nhẹp."],
      en: [["Splash! Here is the rain.", "mua-xuong"], ["Everyone is wet.", "mua-uot"]],
      art: scene(box(0, 0, 400, 300, "#9fb1b9"), ground(210, WET), oval(90, 280, 70, 9, "#8fb0bd"), oval(300, 284, 84, 9, "#8fb0bd"), cloud(80, 26, 1.4, "#5f6e77"), cloud(230, 20, 1.5, "#6b7a83"), cloud(370, 30, 1.2, "#5f6e77"),
        put(64, 272, 1, ngoai({ mouth: "laugh", look: 2, left: [-18, -104, -36, -100, -20, -152], right: [18, -104, 34, -84, 28, -64] })), put(154, 274, 1.040, me({ mouth: "oh", look: 2 })), put(338, 274, 1.080, ba({ mouth: "smile", look: -3, left: [-18, -104, -36, -84, -30, -60] })), put(248, 278, 1.060, na({ mouth: "laugh", left: [-13, -66, -32, -78, -34, -102], right: [13, -66, 32, -78, 34, -102] })), rain("#e4eef1", 270), drops(64, 108, .7), drops(338, 102, .7))
    },
    {
      vi: ["Vô nhà rồi. Đếm lại coi.", "“Ủa, con Mực đâu?”"],
      en: [["Now they are in the house.", "mua-vo"], ["“Where is the dog?”", "mua-cho"]],
      art: scene(room(), pane(28, 40, "#9fb1b9"), put(35, 47, [.195, .2], rain("#e4eef1")), pane(284, 40, "#9fb1b9"), put(291, 47, [.195, .2], rain("#e4eef1")), oval(204, 282, 130, 9, "#9fc0cc"), put(52, 272, 1.020, ngoai({ look: -3, mouth: "oh" })), put(138, 276, 1.100, me({ look: -5, mouth: "oh", left: [-18, -104, -38, -112, -16, -146] })), put(330, 276, 1.120, ba({ look: 5, mouth: "oh", right: [18, -104, 38, -112, 16, -146] })), put(236, 280, 1.160, na({ mouth: "oh", left: [-13, -66, -30, -56, -34, -72], right: [13, -66, 30, -56, 34, -72] })))
    },
    {
      vi: ["Mực nằm dưới gầm bàn, khô queo.", "Chiếc dép cũng ở đó."],
      en: [["He is under the table. He is dry.", "mua-ban"], ["The last shoe is there too.", "mua-kho"]],
      art: scene(room(206), pane(284, 26, "#9fb1b9"), put(291, 33, [.195, .2], rain("#e4eef1")), table(36, 118, 328, 158), put(120, 108, .8, conical), put(196, 264, 2.050, sleeper), shoe(98, 272, G, -6), line("M150 178h14l-14 16h14M174 154h10l-10 12h10", P, 3.400))
    }
  ]
};
