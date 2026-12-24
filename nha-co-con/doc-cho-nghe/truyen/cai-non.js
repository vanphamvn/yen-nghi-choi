// "Cái nón của ngoại": Yên's own story, eight pages. Loaded only when a family opens it.
// Every English sentence stands next to the name of its sound in ../tieng/.
import { SKIN, SHADE, K, P, G, L, R, W, B, STRAW, REED, PINK, shape, line, oval, box, cut, put, scene, na, ngoai, conical, eared, hen, egg, sleeper, dog, palm, sun, basket, SKY, LEAF, WALL, ground, specks, roof, rick } from "../art.js";

export default {
  ask: { vi: "Con mà là ngoại, con có cho gà mượn nón không?", en: ["Would you lend your hat to a hen?", "non-hoi"] },
  pages: [
    {
      vi: ["Trời nắng. Ngoại sắp đi chợ.", "“Nón đâu rồi ta?”"],
      en: [["It is sunny. Grandma is going to the market.", "non-cho"], ["“Where is my hat?”", "non-dau"]],
      art: scene(box(0, 0, 400, 300, SKY), sun(48, 50), ground(214), specks(226),
        cut(box(214, 92, 170, 126, WALL)), box(318, 126, 48, 92, W), line("M342 126v92", "#4c331c", 2), roof(200, 94, 200), line("M232 134h16", W, 5), line("M240 134v9", W, 4),
        put(176, 262, 1.04, ngoai({ left: [-18, -104, -40, -96, -23, -146], right: [18, -104, 34, -84, 30, -62], look: 2, mouth: "oh" })), put(207, 206, .92, basket), put(92, 270, 1, na({ look: 4 })))
    },
    {
      vi: ["Na coi trong bếp.", "Có nồi, có chảo.", "Không có nón."],
      en: [["Na looks in the kitchen.", "non-bep"], ["There is a pot. There is a pan.", "non-noi"], ["There is no hat.", "non-khong"]],
      art: scene(box(0, 0, 400, 300, "#d9b77e"), line("M0 60h400M0 120h400M0 180h400", "#cba56a", 2), ground(236, "#b98a5a"),
        cut(box(150, 74, 220, 9, W)), line("M186 84v14M262 84v12M330 84v14", "#4c331c", 3),
        cut(oval(186, 122, 24, 24, "#33383b"), line("M186 100v-6", "#33383b", 6)) + oval(186, 122, 17, 17, "#4a5054"), cut(shape("M238 96h48l-4 40q-20 6-40 0z", "#c9ced0"), line("M236 104q-9 4 0 12M288 104q9 4 0 12", "#c9ced0", 4)) + line("M242 110h40", "#a9afb2", 3), cut(oval(330, 118, 17, 21, "#b98a55")) + line("M318 110q12 7 24 0M316 120q14 8 28 0", "#8f6637", 2),
        cut(box(180, 206, 196, 60, "#a8603a", 4)), shape("M214 266v-26q0-14 18-14t18 14v26zM296 266v-26q0-14 18-14t18 14v26z", "#3b1c10"),
        cut(shape("M278 172h72l-8 36h-56z", "#33383b"), line("M274 172h80", "#4a5054", 7), oval(314, 164, 7, 5, "#4a5054")),
        put(98, 276, 1.300, na({ left: [-13, -66, -30, -76, -20, -96], look: 5, mouth: "flat" })))
    },
    {
      vi: ["Na coi ngoài dây phơi.", "Có áo, có khăn.", "Không có nón."],
      en: [["Na looks at the washing line.", "non-day"], ["There is a shirt. There is a towel.", "non-ao"], ["There is no hat.", "non-khong"]],
      art: scene(box(0, 0, 400, 300, SKY), shape("M0 206q60-34 130-10t150-6 120 8v40H0z", LEAF), ground(222), specks(236), sun(346, 44),
        line("M30 262V70M372 262V70", W, 9), line("M30 84Q200 116 372 84", "#5a5148", 3),
        cut(shape("M52 90l22-3 9 8 10-6 22 5 9 26-14 5-4-9v50H62v-50l-5 8-13-7z", "#4a7d67")), cut(shape("M236 98l58-3v84l-58 4z", P)) + line("M236 112l58-3M236 166l58-4M236 120l58-3", R, 4), cut(shape("M310 94l46-7-2 40 4 44-17 1-8-34-6 36-17 1z", K)),
        line("M76 86v9M106 88v9M244 94v10M286 92v10M318 90v9M350 84v10", "#d08a52", 4),
        put(176, 274, 1.240, na({ right: [13, -66, 34, -78, 44, -92], left: [-13, -66, -24, -54, -18, -40], look: 5, mouth: "flat" })))
    },
    {
      vi: ["Na coi trên võng.", "Có con Mực đang ngủ.", "Không có nón."],
      en: [["Na looks in the hammock.", "non-vong"], ["The dog is sleeping.", "non-ngu"], ["There is no hat.", "non-khong"]],
      art: scene(box(0, 0, 400, 300, "#d5e0c4"), shape("M0 190q90-30 200-8t200-6v50H0z", LEAF), ground(218), specks(232), palm(176, 246, 200, -10), palm(376, 246, 204, -8),
        line("M172 138 196 164M372 138 350 164", "#8c1219", 4), cut(shape("M194 162q80 96 158 0 4 50-34 66-46 16-92 0-34-18-32-66z", "#8c1219")), put(273, 212, 1.220, sleeper), shape("M196 176q14 48 78 52t76-52q4 38-30 52-46 16-92 0-30-14-32-52z", "#a63a32"), line("M214 196l10 32M242 214l6 22M272 220v20M302 214l-6 22M332 196l-10 32", "#8c1219", 2.4),
        put(82, 276, 1.300, na({ right: [13, -66, 31, -58, 17, -71], look: 5, mouth: "oh" })))
    },
    {
      vi: ["“Cục tác! Cục tác!”", "Tiếng gì sau nhà vậy?"],
      en: [["“Cluck! Cluck!”", "non-ga"], ["What is that noise behind the house?", "non-gi"]],
      art: scene(box(0, 0, 400, 300, SKY), shape("M120 200q80-26 160-6t120-8v40H120z", LEAF), ground(216), specks(230), palm(384, 236, 190, -16),
        put(268, 256, 1.180, rick), put(330, 262, .8, shape("M26-20q18-12 14-34-12-4-20 8z", "#5a2c17") + shape("M22-24q8-16 2-30-10 4-12 18z", "#7c3f20")), line("M352 190l12-12M362 206l17-5M344 178l4-16", R, 5),
        put(96, 276, 1.240, na({ right: [13, -66, 27, -66, 20, -84], look: 6, mouth: "oh" })), cut(box(0, 60, 74, 206, WALL)), line("M0 110h74M0 190h74", "#d3b272", 2), cut(shape("M0 62h96L70 22H0z", "#a4502f")), line("M20 56l3-28M42 56l1-28M64 56l-4-28", "#8a3f22", 2), oval(76, 212, 7, 7, SKIN))
    },
    {
      vi: ["Nón đây rồi!", "Con gà nằm trong nón.", "Có năm cái trứng."],
      en: [["Here is the hat!", "non-day-roi"], ["The hen is sitting in it.", "non-nam"], ["There are five eggs.", "non-trung"]],
      art: scene(box(0, 0, 400, 300, "#dcb95e"), line("M20 40q40 20 90 8M140 26q50 22 110 6M280 44q50 14 100-6M30 104q26 12 60 6M320 110q30 12 66 0M16 176q20 10 46 6M344 184q20 8 42 2", "#b8923a", 3.400), shape("M0 236q200-40 400 0v64H0z", "#c9a145"), line("M20 268q40-12 90-6M280 262q50-6 100 8M150 286q60-8 110 0", "#a07a28", 3.400),
        put(200, 196, 2.150, hen()), [[112, 184, -24], [138, 188, 6], [250, 188, -6], [274, 186, 12], [298, 180, 28]].map(([x, y, turn]) => put(x, y, 1.45, egg(0, 0, turn))).join(""),
        cut(shape("M74 184Q200 222 326 184L213 262q-13 8-26 0z", STRAW)) + line("M96 199q104 32 208 0M124 218q76 22 152 0M154 238q46 13 92 0", REED, 3), line("M74 184Q200 222 326 184", REED, 4))
    },
    {
      vi: ["Ngoại cười:", "“Thôi, cho gà mượn.”"],
      en: [["Grandma laughs.", "non-cuoi"], ["“All right. The hen can borrow it.”", "non-muon"]],
      art: scene(box(0, 0, 400, 300, SKY), shape("M0 196q100-30 210-6t190-8v44H0z", LEAF), ground(216), specks(232), put(326, 262, 1.250, rick),
        put(300, 246, .86, hen(false)), [[264, 240, -20], [275, 243, 6], [320, 243, -6], [331, 242, 10], [341, 238, 26]].map(([x, y, turn]) => put(x, y, .62, egg(0, 0, turn))).join(""), cut(shape("M246 240q56 16 112 0l-50 34q-6 4-12 0z", STRAW)) + line("M260 249q42 12 84 0M278 261q24 6 48 0", REED, 2),
        put(96, 278, 1.200, ngoai({ left: [-18, -104, -36, -86, -20, -74], right: [18, -104, 40, -92, 54, -82], look: 5, mouth: "laugh" })), put(192, 284, 1.100, na({ right: [13, -66, 32, -58, 42, -50], look: 5 })))
    },
    {
      vi: ["Ngoại đội nón của Na đi chợ.", "Nón màu hồng,", "có hai cái tai."],
      en: [["Grandma goes to the market in Na's hat.", "non-doi"], ["It is pink.", "non-hong"], ["It has two ears.", "non-tai"]],
      art: scene(box(0, 0, 400, 300, SKY), sun(338, 48), shape("M0 168h400v60H0z", "#b7c06a"), line("M0 182h400M0 198h400", "#94a24c", 3), Array.from({ length: 13 }, (_, i) => line(`M${14 + i * 31} 180l-4-9M${14 + i * 31} 180l4-9M${28 + i * 31} 198l-4-10M${28 + i * 31} 198l4-10`, L, 2.400)).join(""), palm(34, 206, 142, 10), ground(214), shape("M0 262q200-34 400-10v48H0z", "#c9a96c"),
        put(222, 274, 1.240, ngoai({ left: [-18, -104, -34, -86, -32, -62], right: [18, -104, 42, -108, 40, -136], look: 5, mouth: "laugh", hat: put(0, -149, 1.220, eared) })), put(182, 206, 1, basket),
        put(92, 280, 1.040, na({ left: [-13, -66, -26, -52, -22, -40], right: [13, -66, 32, -78, 34, -104], look: 5, mouth: "laugh" })), put(330, 284, .960, `<g transform="scale(-1 1)">${dog}</g>`))
    }
  ]
};
