// Each round is one sheet of paper folded in half: [the half you see first, the half that unfolds under it].
// Decoration for the eyes: the words on the page say the same thing.
const B = "#6a2028", R = "#a3202b", O = "#b3682d", G = "#40561f", L = "#7d8f3a", K = "#171a1c", W = "#644629", S = "#47525a", C = "#efe3c8", P = "#fffdf6", Y = "#f0c14b", U = "#8fb3d4", D = "#3f6f9a";
const box = (x, y, w, h, fill, r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const oval = (x, y, a, b, fill) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"/>`;
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const line = (d, stroke, width = 3) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const text = (x, y, size, fill, words, anchor = "middle") => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-family="Be Vietnam Pro,system-ui,sans-serif" font-weight="700">${words}</text>`;
const put = (x, y, scale, inner, turn = 0) => `<g transform="translate(${x} ${y}) scale(${scale}) rotate(${turn})">${inner}</g>`;
const cut = inner => `<g class="cut">${inner}</g>`;
const eye = (x, y, r = 2.6) => dot(x, y, r, K);

// Heads, drawn around 0,0 and about 44 wide.
const toad = dot(-13, -14, 9, L) + dot(13, -14, 9, L) + oval(0, 2, 26, 18, L) + dot(-13, -15, 5.5, P) + dot(13, -15, 5.5, P) + eye(-13, -15) + eye(13, -15) + line("M-15 6Q0 15 15 6", G, 2.6) + dot(-19, 0, 2, G) + dot(20, -2, 2, G);
const duck = dot(0, 0, 20, Y) + shape("M-4 -19Q0 -30 7 -25 3 -23 4 -18Z", Y) + eye(-7, -4) + eye(7, -4) + oval(0, 6, 12, 5.5, "#d2691e") + line("M-9 6H9", "#8d4419", 1.6);
const cat = shape("M-19 -6 -18 -27 -5 -17ZM19 -6 18 -27 5 -17Z", O) + oval(0, 0, 21, 18, O) + line("M0 -17V-10M-7 -16V-11M7 -16V-11", W, 2.4) + eye(-8, -2) + eye(8, -2) + shape("M-3 4H3L0 7Z", B) + line("M0 7Q-4 12 -8 9M0 7Q4 12 8 9", W, 1.8) + line("M-13 5-26 3M-13 8-25 11M13 5 26 3M13 8 25 11", W, 1.4);
const hen = dot(-7, -20, 6, R) + dot(0, -23, 6.5, R) + dot(7, -20, 6, R) + dot(0, 0, 20, P) + eye(-7, -4) + eye(7, -4) + shape("M-6 2H6L0 12Z", "#d2691e") + shape("M-4 11Q0 22 4 11Z", R);
const dog = oval(0, 0, 20, 19, "#d9a066") + shape("M-15 -14Q-32 -12 -27 12 -17 10 -14 -4ZM15 -14Q32 -12 27 12 17 10 14 -4Z", W) + eye(-7, -4) + eye(7, -4) + oval(0, 6, 9, 7, P) + oval(0, 3, 4, 3, K) + line("M0 6V9Q-4 12 -6 9M0 9Q4 12 6 9", K, 1.5);
const rabbit = oval(-9, -29, 6, 17, C) + oval(9, -29, 6, 17, C) + oval(-9, -29, 2.6, 11, "#e2a9a0") + oval(9, -29, 2.6, 11, "#e2a9a0") + oval(0, 0, 20, 18, C) + eye(-7, -3) + eye(7, -3) + shape("M-3 4H3L0 7Z", R) + box(-4, 8, 8, 6, P, 1) + line("M0 8V14", "#bbb", 1);
const turtle = oval(0, 8, 31, 20, W) + line("M-26 6Q-20 -8 -14 -12M26 6Q20 -8 14 -12M-29 14H-16M29 14H16", O, 3) + oval(0, 0, 18, 17, "#a9b86a") + dot(-9, -11, 2.5, G) + dot(6, -13, 2, G) + eye(-6, -4) + eye(6, -4) + line("M-7 6Q0 11 7 6", G, 2.4);
const glasses = `<g fill="none" stroke="${K}" stroke-width="2.4"><circle cx="-8" cy="-3" r="7"/><circle cx="8" cy="-3" r="7"/></g>`;
const snail = shape("M-34 20Q-30 12 -10 12L16 12Q24 10 24 -6 24 -14 32 -14 40 -14 40 -4 40 20 18 20Z", "#d9b27c") + dot(-4, -2, 20, B) + line("M-4 -2Q2 -8 6 0 6 10 -6 10 -18 6 -16 -6 -12 -18 2 -16", "#d88f6a", 3) + line("M29 -14 26 -26M36 -14 39 -26", "#d9b27c", 3) + eye(26, -27, 3) + eye(39, -27, 3) + line("M32 0Q36 2 38 -1", B, 2);
const body = (fill, height = 40) => shape(`M-22 ${height}Q-24 10 0 10T22 ${height}Z`, fill);
export const FACES = { toad, duck, cat, hen, dog, rabbit, turtle, snail };
export const face = name => `<svg viewBox="-34 -36 68 68" aria-hidden="true">${name === "snail" ? put(-2, 6, .72, snail) : name === "rabbit" ? put(0, 12, .8, rabbit) : put(0, 6, .95, FACES[name])}</svg>`;

const bubble = (x, y, w, h, tail) => box(x, y, w, h, P, 12) + shape(tail, P);
const candy = (x, y, fill) => put(x, y, 1, shape("M-28 -11 -13 0-28 11ZM28 -11 13 0 28 11Z", fill) + dot(0, 0, 15, fill) + line("M-7 -8Q2 0 -5 9M5 -9Q12 0 6 9", P, 3));
const glass = (x, y, drink) => shape(`M${x - 11} ${y}H${x + 11}L${x + 8} ${y + 30}H${x - 8}Z`, "#e5eef1") + shape(`M${x - 10} ${y + 8}H${x + 10}L${x + 8} ${y + 30}H${x - 8}Z`, drink);
const ground = (y, fill) => box(0, y, 320, 150 - y, fill, 0);
const cone = (x, y) => shape(`M${x - 9} ${y}H${x + 9}L${x} ${y + 24}Z`, "#d9a066") + dot(x, y - 5, 11, "#e2a9a0") + dot(x + 2, y - 14, 7, P);
const sandals = (x, y) => put(x, y, 1, box(-24, -5, 22, 10, D, 5) + box(3, -4, 22, 10, D, 5) + line("M-18 -4-12 -9-7 -4M9 -3 15 -8 20 -3", B, 3));

const half = inner => `<svg viewBox="0 0 320 150" aria-hidden="true">${inner}</svg>`;
const sheet = (top, bottom) => [half(top), half(bottom)];

export const SHEETS = {
  CS1: sheet(
    line("M52 12V150M52 150H290", S) + cut(box(92, 90, 60, 60, Y, 0) + box(196, 30, 60, 120, "#e58b4a", 0)) + text(122, 80, 17, K, "Chanh") + text(226, 22, 17, K, "Đào"),
    line("M52 14V128H290", S) + cut(box(92, 26.500, 60, 101.500, Y, 0) + box(196, 24, 60, 104, "#e58b4a", 0)) + text(122, 82, 26, K, "98") + text(226, 82, 26, K, "100") + text(40, 134, 16, K, "0") + text(171, 146, 14, K, "ly")),
  CS2: sheet(
    ground(122, L) + cut(put(150, 92, 1.45, snail)) + cut(put(256, 48, 1, shape("M0 -34 8 -18 25 -24 20 -7 36 0 20 8 25 25 8 19 0 35-8 19-25 25-20 8-36 0-20 -7-25 -24-8 -18Z", R) + text(0, 9, 25, P, "×2"))) + line("M36 112H70M28 100H56", P, 4),
    ground(0, L) + box(20, 14, 280, 52, P) + box(20, 80, 280, 52, P) + text(34, 46, 16, K, "Hôm qua", "start") + text(34, 112, 16, K, "Hôm nay", "start") + cut(box(130, 30, 70, 18, O, 9)) + cut(box(130, 96, 70, 18, B, 9) + box(202, 96, 70, 18, B, 9)) + text(165, 44, 13, P, "1 gang") + text(165, 110, 13, P, "1 gang") + text(237, 110, 13, P, "1 gang")),
  CS3: sheet(
    text(160, 34, 25, B, "9 trên 10 khen") + Array.from({ length: 10 }, (_, at) => cut(box(12 + at * 30, 54 + at % 2 * 6, 26, 30, at === 6 ? S : B, 4) + text(25 + at * 30, 76 + at % 2 * 6, 17, P, at === 6 ? "?" : "♥") + box(23 + at * 30, 84 + at % 2 * 6, 4, 66, W, 0))).join(""),
    Array.from({ length: 10 }, (_, at) => box(23 + at * 30, 0, 4, 60, W, 0) + cut(put(25 + at * 30, 56 + at % 2 * 6, .54, (at === 6 ? body(D) + hen : body([B, O, D, R, W][at % 5]) + toad)))).join("") + box(40, 98, 240, 36, P) + text(160, 122, 17, K, "Chín con cóc, một con gà")),
  CS4: sheet(
    line("M150 12V140H306", S) + cut(box(168, 88, 34, 52, L, 0) + box(214, 70, 34, 70, L, 0) + box(260, 50, 34, 90, L, 0)) + [["5", 185, 80], ["6", 231, 62], ["7", 277, 42]].map(([n, x, y]) => text(x, y, 19, K, n)).join("") + cut(put(74, 82, 1.35, body(D) + duck)) + line("M170 62 236 26M222 24 238 25 231 39", R, 4),
    line("M20 10V126H306", S) + [[9, R], [8, R], [4, R], [5, L], [6, L], [7, L]].map(([n, fill], at) => cut(box(36 + at * 45, 126 - n * 10, 34, n * 10, fill, 0)) + text(53 + at * 45, 120 - n * 10, 18, K, n)).join("") + line("M165 14V140", K, 2) + text(98, 145, 14, K, "Bị gấp lại") + text(232, 145, 14, K, "Khoe")),
  CS5: sheet(
    ground(112, "#cbbd98") + cut(oval(150, 106, 92, 32, B) + oval(150, 98, 78, 24, C)) + cut(oval(160, 84, 56, 26, O) + line("M210 90Q236 78 220 60", O, 10) + line("M150 60V72M166 59V71M182 62V74", W, 4)) + cut(put(108, 80, 1.05, shape("M-19 -6 -18 -27 -5 -17ZM19 -6 18 -27 5 -17Z", O) + oval(0, 0, 21, 18, O) + line("M-13 -1Q-9 3 -5 -1M5 -1Q9 3 13 -1", K, 2.4) + shape("M-3 5H3L0 8Z", B))) + text(204, 42, 22, S, "Z") + text(226, 26, 28, S, "Z") + text(186, 54, 17, S, "z"),
    text(16, 24, 16, K, "24 tiếng của mèo", "start") + [[14, B, "Ngủ 14"], [5, O, "Nằm 5"], [3, D, "3"], [2, G, "2"]].reduce(([x, out], [n, fill, words]) => [x + n * 12, out + cut(box(x, 38, n * 12 - 1, 52, fill, 0)) + text(x + n * 6, 70, 15, P, words)], [16, ""])[1] + line("M160 32V96", K, 3) + text(160, 112, 14, K, "nửa ngày") + text(16, 140, 14, K, "3: nhìn cửa sổ · 2: ăn", "start")),
  CS6: sheet(
    text(160, 34, 20, K, "Hôm nay") + [70, 160, 250].map((x, at) => cut(candy(x, 74, [R, G, D][at]))).join("") + cut(box(98, 104, 124, 34, B)) + text(160, 128, 20, P, "10.000 đ"),
    text(160, 34, 20, K, "Hôm qua") + [115, 205].map((x, at) => cut(candy(x, 74, [R, G][at]))).join("") + cut(box(98, 104, 124, 34, S)) + text(160, 128, 20, P, "10.000 đ")),
  AN1: sheet(
    box(50, 14, 220, 136, C, 0) + cut(shape("M38 14H282L268 48H52Z", G) + [68, 116, 164, 212].map(x => shape(`M${x} 14H${x + 24}V48H${x}Z`, P)).join("")) + box(110, 60, 100, 90, W, 0) + box(118, 68, 84, 82, "#2d2016", 0) + cut(box(62, 66, 38, 40, U) + box(220, 66, 38, 40, U)),
    box(50, 0, 220, 128, C, 0) + ground(128, S) + box(110, 0, 100, 128, W, 0) + cut(put(160, 58, 1, box(-64, -42, 128, 88, P, 1) + text(0, -14, 17, K, "Mai nghỉ.") + text(0, 10, 17, K, "Đi đám cưới.") + text(20, 35, 17, B, "Cóc") + dot(0, -38, 5, R), -3)) + cut(put(82, 98, .8, body(B, 38) + toad))),
  AN2: sheet(
    cut(put(160, 98, 1.7, body(P, 50) + rabbit + glasses)) + cut(bubble(212, 26, 94, 44, "M222 60 206 82 242 68Z")) + text(259, 55, 18, B, "Mua đi!") + cut(box(8, 30, 104, 36, B)) + text(60, 54, 16, P, "Chuyên gia"),
    box(122, 0, 76, 34, P, 0) + cut(box(66, 26, 188, 80, "#e2a9a0", 8) + box(66, 26, 188, 16, P, 4)) + text(160, 84, 36, B, "KEM") + cone(98, 14) + cone(226, 14) + cut(dot(104, 116, 21, K) + dot(216, 116, 21, K)) + dot(104, 116, 8, C) + dot(216, 116, 8, C) + line("M254 56H296", W, 6) + line("M10 138H310", S)),
  AN3: sheet(
    cut(put(76, 92, 1.7, body(R, 40) + cat)) + cut(box(140, 24, 164, 126, P, 12) + shape("M144 74 118 88 146 100Z", P)) + text(222, 82, 26, B, "Tôi ghét") + text(222, 118, 26, B, "cá"),
    cut(box(140, 0, 164, 88, P, 12) + box(140, 0, 164, 20, P, 0)) + text(222, 26, 26, B, "nguội.") + text(222, 54, 17, K, "Cá nóng thì") + text(222, 76, 17, K, "cho hai dĩa.") + [84, 226].map(x => cut(oval(x, 124, 60, 17, "#d8d2c0") + oval(x, 120, 60, 17, P) + shape(`M${x - 34} 116Q${x - 6} 96 ${x + 20} 114L${x + 38} 104V128L${x + 20} 118Q${x - 6} 134 ${x - 34} 116Z`, D) + eye(x - 20, 114, 2.4))).join("") + line("M66 86Q58 76 66 68T66 50M94 86Q86 76 94 68T94 50", S, 3)),
  AN4: sheet(
    ground(112, U) + shape("M0 92H92V150H0ZM228 92H320V150H228Z", L) + cut(shape("M66 86H132L124 100H66ZM188 86H256V100H198Z", W)) + line("M76 86V62M116 86V62M70 64H122M204 86V62M244 86V62M198 64H250", W, 5) + cut(put(160, 52, 1, shape("M0 -36 36 26H-36Z", Y) + text(0, 18, 36, K, "!"))),
    [["Thợ cầu", 14], ["Ốc sên", 115], ["Trường", 216]].map(([name, x], at) => cut(box(x, 12, 90, 112, P)) + text(x + 45, 114, 15, K, name) + [put(x + 45, 54, 1, line("M-20 22 12 -12", W, 7) + shape("M4 -26 28 -4 18 6-6 -16Z", S)), box(x + 8, 20, 74, 66, U, 0) + put(x + 42, 58, .72, snail), shape(`M${x + 12} 46 ${x + 45} 22 ${x + 78} 46Z`, R) + box(x + 18, 46, 54, 38, C, 0) + box(x + 38, 60, 14, 24, W, 0)][at]).join("") + text(160, 143, 15, G, "Đang sửa · Đang sửa · Đang sửa")),
  AN5: sheet(
    [[14, 12], [118, 4], [222, 14], [52, 58], [168, 54], [8, 104], [114, 102], [218, 100]].map(([x, y], at) => cut(bubble(x, y, 88, 34, `M${x + 20} ${y + 30} ${x + 16} ${y + 44} ${x + 38} ${y + 32}Z`)) + text(x + 44, y + 23, 15, [B, D, G][at % 3], "Hồ cạn!")).join(""),
    [30, 90, 230, 290].map(x => line(`M${x} 4Q${x} 40 160 48`, S, 2.500)).join("") + cut(put(160, 72, 1.1, body(Y, 40) + duck)) + cut(shape("M210 82H300L288 124H222Z", "#c9c3b2") + oval(255, 82, 45, 8, "#8b8778")) + shape("M216 118Q190 124 186 138H252Q240 128 222 124Z", U) + dot(238, 60, 6, P) + dot(252, 48, 8, P) + dot(268, 62, 5, P) + cut(box(18, 84, 100, 42, B)) + text(68, 111, 17, P, "Vịt đăng")),
  AN6: sheet(
    cut(box(20, 12, 280, 34, B)) + text(160, 36, 19, P, "Thư viện xóm") + box(20, 58, 280, 6, W, 0) + box(20, 128, 280, 8, W, 0) + [30, 46, 60, 80, 96, 112].map((x, at) => box(x, 74 + at % 3 * 7, 13, 54 - at % 3 * 7, [B, G, D, O, S, R][at], 1)).join("") + `<g stroke-dasharray="1 9">${line("M200 122 212 72M252 122 240 72M204 106H248M209 88H243", O, 4)}</g>` + text(276, 112, 34, B, "?"),
    cut(box(34, 8, 252, 132, P)) + [["Sách", "còn"], ["Dù", "còn"], ["Thang", "Gà đang mượn"]].map(([name, state], at) => text(94, 42 + at * 42, 18, K, name, "start") + text(272, 42 + at * 42, 15, at === 2 ? R : G, state, "end") + (at < 2 ? line(`M48 ${56 + at * 42}H272`, "#d8ceb4", 2) : "")).join("") + box(56, 24, 20, 24, B, 1) + shape("M50 78Q66 56 82 78Z", D) + line("M66 78V90", K, 2.500) + line("M58 132 63 104M74 132 69 104M60 122H72M62 112H70", O, 3)),
  CT1: sheet(
    shape("M160 -10 186 30 236 0 230 50 300 44 256 84 320 120 246 120 250 160 70 160 76 120 0 120 64 84 20 44 90 50 84 0 134 30Z", Y) + cut(put(160, 112, 2.1, shape("M-19 -6 -18 -27 -5 -17ZM19 -6 18 -27 5 -17Z", O) + oval(0, 0, 21, 18, O) + dot(-8, -3, 6.500, P) + dot(8, -3, 6.500, P) + eye(-8, -3, 2) + eye(8, -3, 2) + shape("M-3 5H3L0 8Z", B))) + cut(put(54, 40, 1, box(-38, -18, 76, 36, R) + text(0, 8, 23, P, "SỐC!"), -10)),
    cut(shape("M112 0H208Q222 60 206 112H114Q98 60 112 0Z", O)) + shape("M150 0H170V26Q160 38 150 26Z", "#e07f7f") + cut(shape("M94 60H226L212 106H108Z", D) + oval(160, 60, 66, 14, U)) + oval(160, 58, 24, 5, P) + text(160, 92, 17, P, "Nước") + ground(120, "#cbbd98")),
  CT2: sheet(
    cut(put(84, 94, 1.6, body(D, 40) + dog)) + cut(shape("M150 76 236 34V124L150 96Z", R) + box(136, 76, 18, 20, B)) + line("M252 56 284 40M256 78H296M252 100 284 116", R, 6),
    ground(118, S) + cut(box(18, 30, 126, 76, P, 8) + shape("M144 52H172L188 78V106H144Z", R) + box(34, 42, 72, 30, U)) + text(70, 91, 16, B, "KEM") + cone(124, 24) + dot(52, 108, 14, K) + dot(158, 108, 14, K) + [[206, toad, B], [240, hen, G], [276, duck, D]].map(([x, head, fill]) => cut(put(x, 80, .78, body(fill) + head))).join("") + shape("M298 0H320V118H306Z", W) + oval(312, 6, 34, 20, G)),
  CT3: sheet(
    cut(put(78, 100, 1.6, body(B, 40) + duck + shape("M-20 -13Q0 -40 20 -13Z", R) + box(-28, -16, 56, 7, B, 3))) + [[180, 50, D], [252, 42, G], [212, 104, O], [284, 98, S]].map(([x, y, fill]) => cut(shape(`M${x - 22} ${y}Q${x} ${y - 38} ${x + 22} ${y}Z`, fill) + box(x - 32, y - 4, 64, 9, fill, 4))).join(""),
    [[46, 52, cat, G], [104, 46, toad, O], [218, 46, hen, D], [276, 52, dog, B]].map(([x, y, head, fill]) => cut(put(x, y, 1.05, body(fill, 60) + head))).join("") + cut(put(160, 40, 1.2, body(R, 60) + duck)) + box(0, 112, 320, 38, W, 0) + cut(box(116, 82, 88, 34, "#e2a9a0") + box(116, 82, 88, 10, P)) + line("M140 82V68M160 82V66M180 82V68", K, 3) + dot(140, 64, 4, Y) + dot(160, 62, 4, Y) + dot(180, 64, 4, Y)),
  CT4: sheet(
    cut(put(96, 96, 1.6, body(B, 40) + toad)) + cut(put(212, 66, 1.9, glass(0, 0, "#b3682d"))) + line("M250 44 280 34M254 62H286", S, 3) + text(268, 104, 15, K, "không đá"),
    cut(box(20, 44, 124, 78, P, 6) + box(20, 28, 124, 18, D, 6)) + box(32, 56, 100, 54, "#dfe5e6", 3) + text(82, 90, 17, K, "trống") + cut(dot(234, 66, 52, W) + dot(234, 66, 44, P)) + line("M234 66V32M234 66H260", K, 5) + dot(234, 66, 5, R) + text(234, 100, 15, K, "3") + text(234, 142, 16, K, "Xe đá tới")),
  CT5: sheet(
    cut(put(130, 98, 1.75, body(D, 40) + duck)) + cut(line("M112 130 130 150 148 130", R, 6)) + cut(put(248, 76, 1, box(-22, -36, 44, 36, Y, 6) + line("M-22 -28Q-38 -26 -34 -12 -30 -4 -20 -6M22 -28Q38 -26 34 -12 30 -4 20 -6", Y, 6) + box(-6, 0, 12, 18, Y, 0) + box(-20, 18, 40, 10, W) + text(0, -11, 22, B, "1"))),
    box(0, 0, 320, 150, U, 0) + line("M0 50Q20 42 40 50T80 50 120 50 160 50 200 50M0 104Q20 96 40 104T80 104 120 104 160 104 200 104", P, 3) + box(286, 0, 12, 150, R, 0) + Array.from({ length: 8 }, (_, at) => box(286 + at % 2 * 6, at * 19, 6, 19, P, 0)).join("") + cut(put(258, 70, 1.05, duck)) + oval(258, 92, 34, 7, P) + cut(shape("M0 24H78V150H0Z", C) + put(38, 78, 1, body(G, 46) + hen)) + cut(`<circle cx="38" cy="112" r="17" fill="none" stroke="${R}" stroke-width="10"/>`) + text(236, 134, 16, K, "Tới đích")),
  CT6: sheet(
    cut(put(84, 98, 1.6, body(O, 40) + hen)) + cut(put(238, 98, 1.45, body(B, 40) + toad)) + cut(shape("M118 96H160V88L182 102 160 116V108H118Z", P)) + text(238, 46, 34, B, "?"),
    ground(122, "#cbbd98") + cut(shape("M44 0H124V30H44Z", O) + box(30, 28, 110, 14, W) + box(38, 40, 10, 82, W, 0) + box(122, 40, 10, 82, W, 0)) + cut(sandals(86, 112)) + line("M190 86Q160 82 124 104M136 90 122 106 142 108", R, 5) + text(250, 80, 18, K, "Dép nè"))
};
