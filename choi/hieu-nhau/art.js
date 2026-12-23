// Paper-cut pictures for the game, drawn in the café's own colours. Decoration only: the words never depend on them.
const B = "#6a2028", R = "#a3202b", A = "#b3682d", G = "#40561f", g = "#7d8f3a", K = "#171a1c", W = "#644629", S = "#47525a", C = "#efe3c8", P = "#fffdf6", Y = "#f0c877", U = "#8fb3d4";
const LEAF = "M0 0C14-13 44-13 62 0 44 13 14 13 0 0Z";

const text = (x, y, size, fill, words) => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" font-family="Be Vietnam Pro,system-ui,sans-serif" font-weight="700">${words}</text>`;
const box = (x, y, w, h, r, fill, more = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}/>`;
const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const line = (d, stroke, width) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
const piece = inner => `<g class="cut">${inner}</g>`;
const picture = (...pieces) => `<svg viewBox="0 0 160 100" aria-hidden="true">${pieces.map(piece).join("")}</svg>`;
const cup = (x, y, r, drink) => dot(x, y, r, P) + dot(x, y, r * .74, drink) + dot(x - r * .2, y - r * .2, r * .16, "#ffffff66");

export const PICTURES = {
  "ban-be": [
    picture(dot(80, 52, 40, P) + dot(80, 52, 29, C), shape("M58 56C58 40 70 34 82 35 96 36 104 45 102 56 100 66 62 68 58 56Z", A) + line("M68 45 72 57M80 42 83 56M92 44 93 56", "#7c4422", 3), line("M4 20 60 46M2 32 59 51", W, 5), line("M157 84 102 58M151 94 99 64", B, 5)),
    picture(shape("M28 14H132Q142 14 142 24V60Q142 70 132 70H66L44 90 47 70H28Q18 70 18 60V24Q18 14 28 14Z", B) + text(80, 52, 27, P, "tao ổn"), shape("M112 76Q112 68 120 68 124 58 134 62 144 60 146 70 154 72 151 80 148 84 118 83 112 82 112 76Z", S) + line("M121 89 118 95M132 89 129 95M143 89 140 95", U, 3)),
    picture(shape("M16 26Q80 44 144 26 140 88 80 90 20 88 16 26Z", R), shape("M27 31Q80 46 133 31 131 58 80 60 29 58 27 31Z", P) + line("M45 36V56M62 39V59M80 40V60M98 39V59M115 36V56", "#d8cfb8", 2.5), shape("M84 40C94 34 108 38 110 48 100 56 86 52 84 40Z", G) + line("M87 42 105 47", g, 2)),
    picture(dot(66, 50, 43, B) + dot(66, 50, 35, P) + line("M66 21V26M66 74V79M37 50H42M90 50H95", K, 3) + line("M66 50V70", K, 4) + line("M66 50 82 58", R, 5) + dot(66, 50, 4, K), shape("M118 42H150L145 90H123Z", "#dfeaf0") + shape("M120 60H148L145 90H123Z", A) + box(126, 58, 9, 9, 2, "#ffffffaa") + box(136, 64, 9, 9, 2, "#ffffffaa") + line("M140 24 134 58", R, 4)),
    picture(box(8, 10, 92, 80, 8, A) + line("M31 12V88M54 12V88M77 12V88", "#8d4d24", 2), cup(34, 34, 17, W) + cup(72, 38, 17, g) + cup(50, 68, 17, W), cup(133, 66, 17, W)),
    picture(shape("M14 12H64Q72 12 72 20V48Q72 56 64 56H34L18 70 21 56H14Q6 56 6 48V20Q6 12 14 12Z", B) + dot(26, 34, 4, P) + dot(39, 34, 4, P) + dot(52, 34, 4, P), shape("M96 36H146Q154 36 154 44V72Q154 80 146 80H139L142 94 126 80H96Q88 80 88 72V44Q88 36 96 36Z", G) + dot(108, 58, 4, P) + dot(121, 58, 4, P) + dot(134, 58, 4, P), shape("M84 4 72 24 82 25 74 42 94 20 84 19 92 6Z", Y))
  ],
  "di-hoc": [
    picture(box(12, 8, 136, 68, 4, W) + box(18, 14, 124, 56, 2, G) + text(60, 60, 48, C, "?") + line("M86 34H128M86 46H120M86 58H124", "#ffffff66", 3), box(46, 78, 26, 5, 2, P) + box(76, 78, 12, 5, 2, Y), `<g transform="rotate(-14 116 90)">` + box(94, 86, 40, 7, 3, B) + shape("M134 86 143 89.5 134 93Z", K) + "</g>"),
    picture(box(10, 8, 62, 62, 3, W) + box(16, 14, 50, 50, 1, "#1d2a45") + shape("M50 24A14 14 0 1 0 56 46 12 12 0 1 1 50 24Z", Y) + dot(28, 26, 2, P) + dot(26, 50, 1.6, P) + line("M41 14V64M16 39H66", W, 3), shape("M62 52Q88 44 106 54 126 44 152 52V90Q126 82 106 92 88 82 62 90Z", P) + line("M107 55V90", "#cfc4a8", 3) + line("M72 61Q86 57 97 62M72 70Q86 66 97 71M117 62Q130 57 143 61M117 71Q130 66 143 70", S, 2.5)),
    picture(line("M46 52 34 94M114 52 126 94M46 94 114 62M114 94 46 62", W, 6), shape("M40 28Q32 48 40 70 80 88 120 70 128 48 120 28Z", R) + line("M38 40Q80 56 122 40M39 62Q80 80 121 62", Y, 4), `<ellipse cx="80" cy="27" rx="41" ry="14" fill="${C}"/><ellipse cx="80" cy="27" rx="30" ry="9" fill="#d9c69a"/>`, line("M104 20 146 4", W, 5) + dot(103, 21, 6, B)),
    picture(box(4, 6, 152, 88, 5, "#d9cfb6") + box(148, 18, 8, 60, 1, U), [0, 1, 2, 3].flatMap(x => [0, 1, 2].map(y => box(16 + x * 33, 16 + y * 26, 24, 15, 2, y === 2 && x < 2 ? B : y === 1 && x === 3 ? G : A))).join(""), dot(28, 76, 5, C) + dot(61, 76, 5, C), dot(127, 50, 5, C)),
    picture(box(14, 6, 104, 66, 4, K) + box(19, 11, 94, 56, 1, P) + box(29, 44, 12, 16, 1, B) + box(46, 34, 12, 26, 1, A) + box(63, 24, 12, 36, 1, G) + line("M84 26H104M84 36H104M84 46H98", S, 3) + line("M66 72 50 96M66 72 82 96", K, 4), dot(135, 40, 12, S) + line("M126 36H144M125 43H145", "#75828a", 2) + shape("M128 51H142L139 90H131Z", K)),
    picture(`<g transform="rotate(-7 70 50)">` + box(36, 6, 66, 86, 2, P) + line("M46 38H92M46 49H92M46 60H86M46 71H90", "#b9b19c", 3) + dot(56, 22, 9, "none") + line("M48 24A9 8 0 1 0 58 14", R, 3) + line("M74 20H92", S, 3) + "</g>", `<g transform="rotate(28 124 58)">` + box(118, 16, 12, 56, 2, Y) + box(118, 10, 12, 10, 3, R) + shape("M118 72H130L124 88Z", C) + shape("M121.500 81H126.500L124 88Z", K) + "</g>")
  ],
  "dien-thoai": [
    picture(`<g transform="translate(9 6) scale(.88) rotate(-8 80 50)">` + box(50, 2, 60, 98, 9, K) + box(55, 9, 50, 84, 3, "#26354a") + box(62, 34, 32, 18, 3, P) + box(95, 39, 4, 8, 1, P) + box(65, 37, 4, 12, 1, "#e0473c") + text(80, 76, 17, P, "5%") + "</g>", line("M24 26 34 32M18 48H30M24 72 34 66", R, 5), line("M136 26 126 32M142 48H130M136 72 126 66", R, 5)),
    picture(shape("M20 22H140Q152 22 152 34V60Q152 72 140 72H52L30 92 33 72H20Q8 72 8 60V34Q8 22 20 22Z", G), dot(32, 47, 15, P) + shape("M27 38 42 47 27 56Z", G), line("M58 42V52M67 34V60M76 40V54M85 30V64M94 38V56M103 43V51", C, 4) + text(129, 52, 15, C, "3:00")),
    picture(box(14, 8, 88, 24, 10, U) + line("M26 20H78", "#ffffffaa", 5), box(40, 38, 98, 24, 10, B) + line("M54 50H118", "#ffffff88", 5), box(14, 68, 78, 24, 10, U) + line("M26 80H70", "#ffffffaa", 5), dot(127, 28, 23, R) + text(127, 34, 17, P, "99+")),
    picture(shape("M18 10H112Q122 10 122 20V46Q122 56 112 56H48L28 72 31 56H18Q8 56 8 46V20Q8 10 18 10Z", B) + line("M24 26H100M24 40H76", "#ffffff88", 5), shape("M84 74Q118 44 152 74 118 104 84 74Z", P) + dot(118, 74, 13, A) + dot(118, 74, 6, K) + dot(122, 70, 2.5, P)),
    picture(shape("M0 74H160V96H0Z", S) + line("M8 85H28M44 85H64M80 85H100M116 85H136", C, 3), box(14, 34, 52, 42, 1, P) + shape("M6 38 40 8 74 38Z", B) + box(24, 48, 15, 28, 1, W) + `<g transform="rotate(10 52 56)">` + box(46, 45, 13, 22, 3, K) + box(48, 48, 9, 15, 1, U) + "</g>", dot(112, 74, 10, K) + dot(144, 74, 10, K) + dot(112, 74, 4, C) + dot(144, 74, 4, C) + shape("M108 62 122 62 128 50H140L148 66 134 70H112Z", R) + line("M124 50 117 36 108 36", K, 4) + box(126, 44, 20, 6, 3, W)),
    picture(line("M12 88Q34 60 58 66", S, 3) + shape("M56 58 104 14 88 76 74 64Z", P) + shape("M56 58 104 14 74 64Z", C) + shape("M74 64 104 14 78 82Z", "#d3c49f"), dot(122, 58, 10, B) + shape("M104 92Q106 70 122 70 138 70 140 92Z", B), dot(146, 66, 8, G) + shape("M132 92Q134 76 146 76 158 76 159 92Z", G))
  ],
  "ba-me": [
    picture(shape("M8 62H112L102 90H18Z", U) + shape("M8 62H112V69H8Z", "#dfeaf0"), shape("M24 50H96Q92 64 80 64H40Q28 64 24 50Z", P) + shape("M30 38H90Q86 51 76 51H44Q34 51 30 38Z", R) + shape("M22 26H86Q82 39 72 39H36Q26 39 22 26Z", P) + line("M70 26 84 8M78 26 94 12", W, 4), dot(20, 58, 6, P) + dot(31, 63, 7, P) + dot(98, 60, 7, P) + dot(108, 64, 5, P), box(122, 20, 32, 6, 2, W) + box(122, 80, 32, 6, 2, W) + shape("M126 26H150Q150 44 140 53 150 62 150 80H126Q126 62 136 53 126 44 126 26Z", "#dfeaf0") + shape("M130 38H146Q144 46 138 52 132 46 130 38Z", Y) + shape("M128 80Q130 68 138 66 146 68 148 80Z", Y)),
    picture(box(0, 0, 160, 100, 0, "#26354a") + shape("M136 12A17 17 0 1 0 150 38 15 15 0 1 1 136 12Z", Y) + dot(98, 18, 1.8, P) + dot(112, 44, 1.8, P) + dot(20, 16, 1.8, P), box(32, 14, 50, 78, 2, W) + shape("M37 19H77V92H37Z", Y) + shape("M37 19 60 27V98L37 92Z", B) + dot(55, 60, 2.5, Y), shape("M0 90H160V100H0Z", S), shape("M96 78Q104 78 107 84L118 87Q121 92 117 93H95Z", R) + shape("M126 78Q134 78 137 84L148 87Q151 92 147 93H125Z", R)),
    picture(box(0, 80, 160, 20, 0, A), box(42, 6, 76, 82, 3, W) + box(48, 12, 64, 70, 1, K), shape("M50 82Q46 58 60 52 58 34 78 36 86 18 100 34 114 44 110 62 116 74 110 82Z", G) + shape("M58 82Q56 64 74 62 92 62 94 82Z", R) + shape("M80 58Q92 46 106 56L104 72Q90 62 80 70Z", Y), shape("M42 6 18 14V94L42 88Z", A) + dot(24, 54, 2.5, K) + shape("M118 6 142 14V94L118 88Z", A) + dot(136, 54, 2.5, K), shape("M102 74 126 84 122 94 98 86Z", U) + shape("M28 90Q36 84 46 88L58 90V96H28Z", P)),
    picture(shape("M22 46H110Q108 84 82 88H50Q24 84 22 46Z", R) + shape("M50 88H82L85 94H47Z", B), `<ellipse cx="66" cy="46" rx="44" ry="11" fill="${P}"/><ellipse cx="66" cy="46" rx="36" ry="7.5" fill="#d9c69a"/>`, text(66, 34, 36, B, "?"), line("M122 12 134 92M140 10 142 92", W, 5)),
    picture(box(38, 2, 84, 110, 11, K) + box(44, 12, 72, 100, 3, C), box(50, 20, 48, 12, 6, U) + box(50, 37, 58, 12, 6, U), shape("M70 57H106Q112 57 112 63V79Q112 85 106 85H70Q64 85 64 79V63Q64 57 70 57Z", G) + text(88, 77, 17, P, "Ok.")),
    picture(shape("M0 84H160V100H0Z", S) + line("M10 92H34M62 92H86M114 92H138", C, 3), line("M42 70 62 46H96L112 70M62 46 76 70H42M96 46 76 70M96 46 92 34H102M58 46 56 38", R, 5) + box(48, 33, 18, 6, 3, K) + box(26, 44, 24, 5, 2, W), `<circle cx="42" cy="70" r="17" fill="none" stroke="${K}" stroke-width="4"/><circle cx="112" cy="70" r="17" fill="none" stroke="${K}" stroke-width="4"/>` + dot(42, 70, 3, K) + dot(112, 70, 3, K), text(132, 40, 38, B, "?"))
  ],
  "tet": [
    picture(box(0, 88, 160, 12, 0, A), box(8, 6, 60, 84, 3, W) + box(14, 12, 48, 78, 1, "#f6e3ae") + dot(56, 54, 3, K) + dot(38, 30, 12, "#d79a6a") + shape("M26 28Q26 16 38 16 50 16 50 28 38 20 26 28Z", K) + dot(34, 30, 1.6, K) + dot(42, 30, 1.6, K) + line("M34 35Q38 39 42 35", K, 1.8) + shape("M20 90Q20 46 38 46 56 46 56 90Z", R), shape("M96 26H112L118 34 124 26H140L154 46 143 54 139 50V72H97V50L93 54 82 46Z", U) + shape("M99 74H137L140 98H122L118 84 114 98H96Z", U) + dot(108, 46, 3, P) + dot(128, 58, 3, P) + dot(108, 64, 3, P) + dot(106, 88, 3, P) + dot(131, 86, 3, P)),
    picture(shape("M16 6H98Q108 6 108 16V34Q108 44 98 44H48L32 58 34 44H16Q6 44 6 34V16Q6 6 16 6Z", B) + text(57, 34, 24, P, "Lớp?"), shape("M62 52H144Q154 52 154 62V78Q154 88 144 88H128L130 99 114 88H62Q52 88 52 78V62Q52 52 62 52Z", G) + text(103, 78, 21, P, "Lớp???")),
    picture(shape("M80 8 118 18 142 50 118 82 80 92 42 82 18 50 42 18Z", B) + shape("M80 15 113 24 133 50 113 76 80 85 47 76 27 50 47 24Z", R), [[80, 27], [108, 40], [108, 62], [80, 73], [52, 62], [52, 40]].map(([x, y]) => dot(x, y, 11, "#7c1822")).join("") + dot(77, 29, 1.6, C) + dot(111, 42, 1.4, C) + dot(105, 65, 1.6, C) + dot(83, 76, 1.4, C) + dot(49, 60, 1.6, C) + dot(54, 37, 1.4, C), shape("M68 44Q78 36 92 43 98 52 90 60 76 64 67 56Z", Y) + line("M73 48Q82 44 89 49M73 54Q81 51 88 55", A, 2.5)),
    picture(box(54, 4, 52, 88, 8, K) + box(59, 11, 42, 72, 2, U) + shape("M72 32 94 46 72 60Z", P), shape("M0 72 36 58Q50 54 58 60L68 68Q64 76 54 73L44 71 32 92H0Z", "#d79a6a") + shape("M0 66 18 60 26 96H0Z", Y), shape("M160 48 126 36Q112 32 106 40L96 50Q100 58 110 54L120 50 130 72H160Z", "#c98455") + shape("M160 40 142 38 136 76H160Z", G)),
    picture(box(6, 10, 88, 58, 4, K) + box(11, 15, 78, 48, 1, "#26354a") + line("M20 48H56", Y, 5) + line("M61 48H80", "#ffffff66", 5) + box(40, 68, 20, 8, 1, S) + box(26, 76, 48, 5, 2, S), `<g transform="rotate(24 122 54)">` + shape("M114 44H132L128 96H118Z", K) + dot(123, 32, 17, S) + line("M110 25H136M107 33H139M111 41H135M116 19V46M123 16V48M130 19V46", "#8d9aa1", 1.8) + box(111, 45, 24, 6, 2, Y) + "</g>", dot(104, 14, 5, B) + line("M109 14V-2L118 2", B, 3)),
    picture(shape("M14 34Q14 24 24 24H92V74H24Q14 74 14 64Z", G) + line("M30 24V74M50 24V74M70 24V74", Y, 3) + line("M14 49H92", Y, 3), dot(98, 49, 25, G) + dot(98, 49, 21, P) + dot(98, 49, 10, Y) + dot(98, 49, 4, R), dot(134, 66, 22, G) + dot(134, 66, 18, "#e0a94f") + dot(134, 66, 9, Y) + dot(134, 66, 3.5, R))
  ],
  "than-tho": [
    picture(shape("M0 84H160V100H0Z", S) + line("M8 93H30M60 93H84M116 93H140", C, 3), shape("M10 84Q12 74 28 76 34 68 50 71 68 66 76 75 92 74 92 84Z", P) + shape("M24 74Q22 52 48 50 74 52 72 74 60 82 48 76 34 82 24 74Z", "#f0b7a8") + shape("M29 54H67L51 8Z", A) + line("M36 38 56 52M42 24 63 48M60 38 40 52M55 26 34 48", "#7c4422", 2), `<g transform="rotate(-12 124 72)">` + shape("M96 72Q96 62 108 62 118 66 130 62 152 60 152 72 152 82 130 80 118 77 108 82 96 82 96 72Z", G) + line("M106 71Q116 60 134 63", R, 4.5) + line("M106 71Q114 76 119 86 122 94 130 90", R, 4.5) + dot(106, 71, 3.5, K) + dot(134, 78, 2.5, K) + "</g>"),
    picture(box(16, 14, 128, 80, 5, P) + shape("M21 14H139Q144 14 144 19V32H16V19Q16 14 21 14Z", R), [40, 66, 94, 120].map(x => box(x - 2.5, 6, 5, 16, 2.5, K)).join(""), [[34, 48], [65, 48], [96, 48], [127, 48], [34, 76], [65, 76], [96, 76]].map(([x, y]) => shape(`M${x - 11} ${y - 10}H${x + 11}V${y + 5}H${x - 2}L${x - 8} ${y + 11}V${y + 5}H${x - 11}Z`, B) + line(`M${x - 6} ${y - 2}Q${x - 3} ${y - 7} ${x} ${y - 2}T${x + 6} ${y - 2}`, C, 2)).join("")),
    picture(shape("M12 100Q10 66 44 66 78 66 76 100Z", R) + line("M20 90Q44 78 68 92M68 84Q46 98 22 98", "#7c1822", 4), dot(44, 48, 20, "#d79a6a") + shape("M22 46Q20 24 44 24 68 24 66 46 56 34 44 35 32 34 22 46Z", K) + line("M31 44 40 48M57 44 48 48", K, 3) + dot(37, 52, 2, K) + dot(51, 52, 2, K) + line("M37 62Q44 56 51 62", K, 2.5), line("M27 19Q24 7 36 6 50 6 45 15 38 21 37 12 40 3 52 5 65 8 58 18", S, 3), shape("M94 18H144Q154 18 154 28V56Q154 66 144 66H112L92 80 96 66Q86 66 86 56V28Q86 18 94 18Z", G) + text(120, 50, 22, P, "ha ha")),
    picture(shape("M34 92Q20 84 20 46 22 10 52 10 80 12 80 42 78 58 66 66 60 72 58 82 50 98 34 92Z", "#d79a6a") + line("M32 50Q30 22 52 22 68 24 67 42 64 52 56 56", "#8d4d24", 4) + line("M42 50Q44 36 54 40 58 46 48 54 42 62 48 70", "#8d4d24", 4), shape("M100 8H144Q152 8 152 16V32Q152 40 144 40H110L94 50 98 40Q92 40 92 32V16Q92 8 100 8Z", B) + dot(110, 24, 3.5, P) + dot(122, 24, 3.5, P) + dot(134, 24, 3.5, P), shape("M100 54H144Q152 54 152 62V86Q152 94 144 94H100Q92 94 92 86V80L80 74 92 70V62Q92 54 100 54Z", G) + dot(122, 71, 10, Y) + box(117, 80, 10, 7, 2, P) + line("M106 71H103M141 71H138M111 60 109 58M133 60 135 58", Y, 2.5)),
    picture(shape("M14 10H74Q84 10 84 20V50Q84 60 74 60H66L78 76 48 60H14Q4 60 4 50V20Q4 10 14 10Z", B) + line("M16 24H70M16 35H72M16 46H50", "#ffffff88", 5), shape("M82 100Q82 72 116 72 152 72 152 100Z", U) + dot(116, 46, 23, "#c98455") + shape("M91 48Q88 18 116 18 144 18 141 48 134 34 116 36 98 34 91 48Z", W) + line("M102 47Q106 50 110 47M122 47Q126 50 130 47", K, 2.5), box(99, 56, 34, 44, 5, K) + dot(116, 64, 2.5, S) + shape("M88 78Q92 70 102 74V92Q90 94 88 78ZM144 78Q140 70 130 74V92Q142 94 144 78Z", "#c98455")),
    picture(`<g transform="rotate(-12 50 48)">` + shape("M24 38 74 16V80L24 58Z", R) + box(12, 36, 14, 24, 4, B) + box(72, 12, 8, 72, 4, Y) + shape("M30 60H42L46 82H34Z", K) + "</g>" + line("M90 20 102 9M97 31 113 26M99 43H115", R, 5), `<g transform="rotate(7 126 74)">` + box(98, 54, 54, 38, 2, P) + line("M99 55 125 76 151 55", "#cdbf9c", 3) + dot(125, 74, 7, B) + "</g>")
  ]
};

// The café's branch. Each question is one leaf: "on" stays on the branch, "off" has fallen, "skip" is not drawn.
const PLACES = [[52, 91, -62], [88, 86, 38], [122, 78, -72], [160, 66, 30], [196, 53, -78], [238, 36, -22]];
export function branch(states) {
  const leaves = states.map((state, at) => {
    const [x, y, turn] = PLACES[at];
    if (state === "on") return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(.92)"><path class="stay" style="--i:${at}" d="${LEAF}" fill="${B}"/></g>`;
    if (state === "off") return `<g transform="translate(${22 + at * 45} ${132 + (at % 2) * 5}) rotate(${at % 2 ? -14 : 12}) scale(.62)"><path class="fall" style="--i:${at}" d="${LEAF}" fill="${at % 2 ? "#8a6a2a" : A}"/></g>`;
    return "";
  }).join("");
  return `<svg viewBox="0 0 310 146" aria-hidden="true">${line("M14 97C90 94 170 70 246 32", B, 5)}${leaves}</svg>`;
}
export const smallLeaf = `<svg viewBox="-2 -14 66 28" aria-hidden="true"><path d="${LEAF}"/></svg>`;

// Soft leaf shadows falling in from the corners, as on the homepage wall.
export function leafShadows() {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const twig = (ox, oy, angle, length) => Array.from({ length: 13 }, (_, at) => {
    const reach = (at + 1) / 13 * length, turn = angle * Math.PI / 180;
    const x = ox + Math.cos(turn) * reach, y = oy + Math.sin(turn) * reach + Math.sin(at / 4) * 16;
    return `<path transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) rotate(${(angle + (at % 2 ? 58 : -58) + (random() - .5) * 40).toFixed(0)}) scale(${(.8 + random() * .8).toFixed(2)})" d="${LEAF}"/>`;
  }).join("");
  return twig(-10, 60, 28, 330) + twig(620, 20, 140, 330) + twig(-20, 640, -18, 300) + twig(620, 760, 200, 360) + twig(610, 360, 170, 220);
}
