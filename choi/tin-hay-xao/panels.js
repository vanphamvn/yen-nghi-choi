// One comic picture per round: first what the claim shows, then what it left out. No animals: whoever talks stands outside the panel.
// Decoration for the eyes: the words on the page say the same thing. Fields: createPanel() in /choi/truyen-tranh/truyen-tranh.js,
// plus the painted place behind it: place, at (the point that stays in view) and tint.
import { INK, YELLOW, PLAQUE, CHAIR, SHOUT, WOOD, CAPTION, mix, box, dot, oval, shape, cord, stroke, put, sign, label, later, glass, tableTop, lamp, speech, burst } from "../truyen-tranh/truyen-tranh.js";

const candy = (x, y, r, fill) => put(x, y, shape(`M${-r * .8} 0l${-r * 1.05} ${-r * .75}v${r * 1.5}zM${r * .8} 0l${r * 1.05} ${-r * .75}v${r * 1.5}z`, fill) + dot(0, 0, r, fill) + stroke(`M${-r * .5} ${r * .35}Q${-r * .55} ${-r * .55} ${r * .3} ${-r * .6}`, r * .17, "#fff"));
const heart = r => `<path d="M0 ${r * .42}C${-r * .95} ${-r * .15} ${-r * .35} ${-r * .72} 0 ${-r * .2}C${r * .35} ${-r * .72} ${r * .95} ${-r * .15} 0 ${r * .42}z" fill="${SHOUT}"/>`;
const dots = r => [-1, 0, 1].map(at => `<circle cx="${at * r * .38}" cy="0" r="${r * .12}" fill="${INK}"/>`).join("");
const sandals = (x, y, scale = 1, fill = "#4fa3ff") => put(x, y, box(-30, -7, 28, 13, fill, 6) + box(2, -5, 28, 13, fill, 6) + stroke("M-24 -6-15 -14-8 -5M9 -4 17 -12 24 -3", 5, SHOUT), scale);
const cone = (x, y) => put(x, y, shape("M-11 0H11L0 30Z", WOOD) + dot(0, -7, 13, "#ffb3d1") + dot(2, -20, 8, "#fff"));
const arrow = (x, y, turn, words = "") => put(x, y, shape("M-52 -17H14V-36L58 0 14 36V17H-52Z", SHOUT) + words, 1, turn);

// ── Con số: every glass, step and lamp is drawn from its number
const numbers = {
  CS1: { spill: true, place: "ban-tra", at: "50% 100%", tint: "#fff3", near: [0, 10, 96, 101.2], far: [0, 10, -9, 119], up: true, cut: [1, 9, 96, 101],
    draw({ X, Y, t, W, H }) {
      const w = X(3.1) - X(0), foot = Y(0), name = (words, x, n) => label(words, X(x) + w / 2, mix(Math.min(Y(n) + 100, H - 13), Y(58), t));
      return tableTop(W / 2, foot - 2, W * .49) + glass(X(1.4), Y(98), w, foot, "#ffe04a", "#fff27a") + glass(X(5.5), Y(100), w, foot, "#ff9345", "#ffc08a") + name("Chanh", 1.4, 98) + name("Đào", 5.5, 100)
        + later(t, label("98 ly", X(1.4) + w / 2, Y(58) + 31) + label("100 ly", X(5.5) + w / 2, Y(58) + 31) + label("0", 14, foot));
    } },
  CS2: { place: "san", at: "50% 60%", near: [-.2, 2.2, .45, 1.6], far: [-.2, 2.2, -.78, 1.5], up: true,
    draw({ X, Y, t, H }) {
      const z = mix(1.7, 1, t) * Math.min(1, H / mix(200, 250, t));
      const trail = (y, spans) => {
        const wave = "M" + Array.from({ length: spans * 24 + 1 }, (_, at) => X(at / 24) + " " + (Y(y) + Math.sin(at * .8) * 4 * z)).join("L");
        return cord(wave, "#e9fbff", 22 * z - 7) + Array.from({ length: spans }, (_, at) => cord(`M${X(at) + 4} ${Y(y) - 22 * z}Q${X(at + .5)} ${Y(y) - 70 * z} ${X(at + 1) - 4} ${Y(y) - 22 * z}`, YELLOW, 5) + dot(X(at), Y(y) - 16 * z, 5 * z + 1, YELLOW) + dot(X(at + 1), Y(y) - 16 * z, 5 * z + 1, YELLOW)).join("");
      };
      return trail(.85, 2) + label(t > .7 ? "Hôm nay: 2 gang" : "Hôm nay", X(1), Y(.85) + 14 + 22 * z) + trail(-.15, 1) + later(t, label("Hôm qua: 1 gang", X(.5), Y(-.15) + 36));
    } },
  CS3: { place: "vuon", at: "70% 100%", tint: "#fff4", near: [0, 1, 0, 1],
    draw({ X, Y, t, W, H }) { // ten people were asked; nine of them turn out to be family
      const r = mix(Math.min(W / 11.4, H / 4.6), Math.min(W / 13.5, H / 6.2), t);
      return Array.from({ length: 10 }, (_, at) => {
        const other = at === 6, n = at < 6 ? at : at - 1;
        const from = [(at % 5 + .5) / 5 * .92 + .04, at < 5 ? .26 : .67], to = other ? [.86, .5] : [.09 + n % 5 * .135 + (n > 4 ? .067 : 0), n < 5 ? .28 : .62];
        return speech(X(mix(from[0], to[0], t)), Y(mix(from[1], to[1], t)), r, t > .5 && !other ? "#8be28f" : "#fff", other ? dots(r) : heart(r));
      }).join("") + later(t, label("9 khách bà con", X(.36), Y(.94)) + label("1 khách lạ", X(.86), Y(.8)));
    } },
  CS4: { place: "den", at: "48% 40%", tint: "linear-gradient(#120d4dbf,#120d4d66 45%,#120d4d1a)", near: [2.72, 5.35, 4, 7.9], far: [-.45, 5.45, 2.6, 10.3], up: true, cut: [2.62, 5.4, 4.1, 7.9],
    draw({ X, Y }) { const points = [9, 8, 4, 5, 6, 7]; return cord("M" + points.map((n, at) => X(at) + " " + (Y(n) - 27)).join("L"), "#fff3c4", 4) + points.map((n, at) => lamp(X(at), Y(n), n)).join(""); } },
  CS5: { place: "ke", at: "30% 40%", near: [0, 6, 2, 4], far: [-.15, 6.15, -.2, 4.3],
    draw({ X, Y, t }) { // a shelf of 24 boxes, one for every hour
      const colours = ["#2b2f86", "#ff9f4a", "#8fdcff", "#7fe0a4"];
      let svg = box(X(0) - 9, Y(0) - 9, X(6) - X(0) + 18, Y(4) - Y(0) + 18, "#b5642b", 4);
      for (let hour = 0; hour < 24; hour++) {
        const x = X(hour % 6), y = Y(3 - Math.floor(hour / 6)), w = X(1) - X(0), h = Y(1) - Y(0), kind = hour < 14 ? 0 : hour < 19 ? 1 : hour < 22 ? 2 : 3;
        svg += box(x + 4, y + 4, w - 8, h - 8, colours[kind]);
        if (!kind) svg += `<g opacity="${1 - t * .7}">${sign("z", x + w * (.42 + .12 * (hour % 2)), y + h * .62, mix(38, 20, t), "#fff")}</g>`;
      }
      return svg + later(t, label("ngủ 14 tiếng", X(3), Y(3) + 6) + label("nằm 5", X(4), Y(1.5) + 6) + label("cửa sổ 3", X(2.5), Y(.5) + 6) + label("ăn 2", X(5), Y(.5) + 6));
    } },
  CS6: { place: "quay-keo", at: "80% 70%", near: [0, 3, .4, 1.6], far: [0, 3, -1, 1.55], up: true,
    draw({ X, Y, t, W, H }) {
      const r = Math.min(W / 12, H / mix(5, 9.5, t)), row = (y, n) => ["#ff5f73", YELLOW, "#54cf7c"].slice(0, n).map((fill, at) => candy(X(at + .5), Y(y), r, fill)).join("");
      return row(1, 3) + label(t > .7 ? "Hôm nay: 3 viên" : "10.000 đồng", X(1.5), Y(1) + r + 31) + row(-.12, 2) + later(t, label("Hôm qua: 2 viên", X(1), Y(-.12) + r + 31));
    } }
};

// ── Ai nói?: the picture goes and looks where the claim came from
const sources = {
  // true: walk up to the door and read the note yourself
  AN1: { spill: true, place: "ngay", at: "72% 74%", tint: "#fff5", zoom: [1, 1.7], fit: true, near: [0, 320, 0, 250], far: [62, 258, 34, 178],
    draw({ t, place }) {
      return place(box(62, 14, 196, 246, "#b5642b") + box(80, 32, 160, 172, "#5fb3c9") + stroke("M96 60 132 40M96 84 168 42", 6, "#ffffff99") + box(80, 214, 160, 40, "#8a4a1f") + dot(250, 150, 8, YELLOW)
        + put(160, 108, box(-62, -44, 124, 92, "#fff") + dot(0, -44, 6, SHOUT) + (t > .7 ? later(t, sign("Mai nghỉ.", 0, -14, 19) + sign("Đi đám cưới.", 0, 10, 17) + sign("Cóc", 32, 38, 18, SHOUT)) : stroke("M-40 -18H40M-40 0H30M-40 18H12", 5, "#8d86a0")), 1, -3));
    } },
  // the trick: pull back from the name plate, and it stands on an ice cream cart
  AN2: { place: "hoa", at: "60% 90%", tint: "#fff4", fit: true, near: [76, 244, 0, 88], far: [-10, 330, -44, 262], cut: [78, 246, 2, 88],
    draw({ t, place }) {
      return place(cord("M160 74V130", WOOD, 9) + cone(92, 122) + cone(228, 122)
        + box(50, 134, 220, 80, "#ffb3d1", 8) + box(50, 134, 220, 20, "#fff", 4) + sign("KEM", 160, 198, 42, PLAQUE) + cord("M270 160H306", WOOD, 7) + dot(100, 222, 28, "#6d6690") + dot(100, 222, 8, "#fff") + dot(220, 222, 28, "#6d6690") + dot(220, 222, 8, "#fff")
        + box(88, 14, 144, 58, PLAQUE) + box(95, 21, 130, 44, PLAQUE) + sign("Chuyên gia", 160, 51, 23, "#fff") + dot(232, 18, 13, YELLOW) + sign("★", 232, 24, 16)) + "";
    } },
  // the trick: half of the sentence was folded away
  AN3: { place: "ban", at: "50% 80%", tint: "#fff3", fit: true, near: [20, 300, 0, 136], far: [0, 320, -26, 240], cut: [36, 284, 6, 130],
    draw({ t, place }) {
      const open = Math.max(.001, t);
      return place(`<g transform="translate(0 124) scale(1 ${open.toFixed(3)})">${box(40, 0, 240, 104, "#fff")}${stroke("M54 6H266", 3, "#b9b2c6")}</g>` + later(t, sign("nguội.", 160, 158, 34, SHOUT) + sign("Cá nóng thì", 160, 186, 21) + sign("cho hai dĩa.", 160, 212, 21))
        + box(40, 10, 240, 114, "#fff") + box(40, 10, 240, 26, INK) + sign("BÁO LÀNG", 160, 30, 18, "#fff") + sign("“Tôi ghét cá", 160, 90, 32) + (t < .5 ? shape("M40 124H280L268 110H52Z", "#d9d4e4") : ""));
    } },
  // true: three people who do not know each other's papers say the same
  AN4: { place: "vuon", at: "50% 60%", tint: "#fff4", fit: true, near: [0, 320, 0, 230], far: [-6, 326, -6, 240],
    draw({ t, place }) {
      const barrier = put(mix(160, 160, t), mix(150, 216, t), box(-104, -18, 208, 36, "#fff") + [-86, -44, -2, 40].map(x => shape(`M${x} 18 ${x + 22} -18H${x + 42}L${x + 20} 18Z`, SHOUT)).join("") + box(-88, 18, 14, 50, WOOD) + box(74, 18, 14, 50, WOOD) + shape("M0 -118 52 -28H-52Z", YELLOW) + sign("!", 0, -42, 56), mix(1.05, .5, t));
      const papers = [
        ["Thợ cầu", -90, 58, cord("M-22 22 12 -12", WOOD, 7) + shape("M4 -30 32 -4 20 8-8 -18Z", "#8d86a0")],
        ["Ốc sên", 160, -90, box(-38, -30, 76, 58, "#8fdcff") + cord("M-34 12H-10M12 12H34", WOOD, 9) + stroke("M-6 4 2 16M8 4 4 18", 4)],
        ["Trường", 410, 58, shape("M-38 -6 0 -30 38 -6Z", SHOUT) + box(-30, -6, 60, 34, CAPTION) + box(-8, 8, 16, 20, WOOD)]
      ].map(([name, x, y, inner], at) => t > .02 ? put(mix(x, 56 + at * 104, t), mix(y, 66 + at % 2 * 14, t), box(-46, -58, 92, 128, "#fff") + dot(0, -58, 6, SHOUT) + put(0, -14, inner) + sign(name, 0, 38, 17) + later(t, sign("Đang sửa", 0, 59, 15, SHOUT)), 1, [-4, 2, 4][at]) : "").join("");
      return place(barrier + papers);
    } },
  // the trick: a hundred messages, and every string leads to one bathtub
  AN5: { place: "san", at: "50% 60%", near: [0, 1, 0, 1],
    draw({ t, W, H }) {
      const spots = [[.16, .16], [.5, .1], [.84, .17], [.31, .38], [.68, .37], [.12, .6], [.48, .62], [.86, .6], [.28, .84], [.68, .85]], r = mix(Math.min(W / 6.4, H / 4.6), Math.min(W / 14, H / 10), t), k = Math.min(W / 380, H / 230), duck = [W * .3, H * .66];
      const at = spots.map(([x, y], n) => [mix(x, .08 + n * .093, t) * W, mix(y, .13 + n % 2 * .1, t) * H]);
      const drain = put(W * .7, H - 10 * k, stroke("M-84 -8Q-120 -4 -128 0H-40", 6, "#4fa3ff") + shape("M-78 -66H78L62 -6H-62Z", "#fff") + oval(0, -66, 82, 11, "#d9d4e4") + box(-90, -18, 16, 12, "#8d86a0", 3) + [[-30, -92, 9], [-6, -104, 13], [24, -90, 8]].map(([x, y, b]) => dot(x, y, b, "#d9f4ff")).join(""), k);
      return (t > .3 ? at.map(([x, y]) => stroke(`M${x} ${y}Q${mix(x, duck[0], .3)} ${H * .45} ${duck[0]} ${duck[1]}`, 3, "#fff")).join("") + `<g opacity="${(t - .3) / .7}">${drain}</g>` : "")
        + at.map(([x, y], n) => speech(x, y, r, ["#fff", CAPTION, "#8fdcff"][n % 3], sign("Hồ cạn!", 0, r * .13, r * .42))).join("") + later(t, label("Vịt đăng", duck[0], duck[1] + 6, true));
    } },
  // true: the odd thing really hangs on the list
  AN6: { place: "ke", at: "40% 45%", tint: "#fff3", fit: true, near: [0, 320, 0, 220], far: [0, 320, -6, 226],
    draw({ t, place }) {
      const item = (x, name, state, inner, loud) => put(x, 118, box(-46, -54, 92, 146, "#fff") + inner + later(t, box(-46, 52, 92, 40, loud ? YELLOW : "#8be28f") + state.split("/").map((words, at, all) => sign(words, 0, 78 - (all.length - 1) * 8 + at * 16, all.length > 1 ? 15 : 20)).join("")) + sign(name, 0, 42, 18));
      const ladder = t > .5 ? cord("M-18 18-9 -40M18 18 9 -40M-15 2H15M-12 -16H12", WOOD, 5) : `<g stroke-dasharray="3 9">${stroke("M-18 18-9 -40M18 18 9 -40M-15 2H15M-12 -16H12", 5)}</g>` + sign("?", 0, 6, 46, SHOUT);
      return place(box(8, 4, 304, 44, PLAQUE) + sign("Thư viện xóm", 160, 35, 25, "#fff") + item(56, "Sách", "còn", box(-28, 4, 56, 14, SHOUT) + box(-24, -12, 50, 16, "#4fa3ff") + box(-28, -30, 52, 18, YELLOW)) + item(160, "Dù", "còn", shape("M-34 -8Q0 -58 34 -8Q17 -18 0 -8Q-17 -18 -34 -8Z", "#4fa3ff") + stroke("M0 -10V14Q0 22 8 18", 5)) + item(264, "Thang", "Gà đang/mượn", ladder, true));
    } }
};

// ── Chiêu trò: the picture itself plays the trick, then stops
const tricks = {
  // the trick: a huge shout, and behind it a bowl of water
  CT1: { spill: true, place: "quay", at: "30% 80%", zoom: [1.2, 1], near: [0, 1, 0, 1],
    draw({ t, W, H }) {
      const k = Math.min(W / 330, H / 210), r = mix(Math.max(W, H) * .62, 40 * k, t), x = mix(W / 2, W * .16, t), y = mix(H * .52, H * .24, t);
      return put(W / 2, H, tableTop(0, -26, 190) + shape("M-84 -92H84L62 -30H-62Z", "#4fa3ff") + oval(0, -92, 86, 17, "#d9f4ff") + stroke("M-34 -93Q-17 -99 0 -93T34 -93", 3, "#4fa3ff") + sign("Nước", 0, -50, 27, "#fff") + shape("M0 -150Q-13 -128 0 -122Q13 -128 0 -150Z", "#8fdcff"), k) + burst(x, y, r, SHOUT) + burst(x, y, r * .8, YELLOW) + put(x, y, sign("SỐC!", 0, r * .13, r * .44), 1, mix(-6, 8, t));
    } },
  // true, although it shouts: the truck is there, and the sandals already hold a place in the queue
  CT2: { spill: true, place: "ngay", at: "20% 100%", zoom: [1.3, 1], near: [0, 1, 0, 1],
    draw({ t, W, H }) {
      const k = Math.min(W / 350, H / 210), r = mix(Math.max(W, H) * .6, 46 * k, t), x = mix(W / 2, W * .17, t), y = mix(H * .52, H * .24, t);
      const truck = shape("M-94 -108H44V-22H-94Z", "#fff") + shape("M44 -84H78L96 -52V-22H44Z", SHOUT) + shape("M52 -76H74L86 -52H52Z", "#8fdcff") + box(-80, -94, 76, 38, "#ffb3d1") + sign("KEM", -42, -66, 27, PLAQUE) + cone(22, -118) + dot(-56, -20, 18, "#6d6690") + dot(62, -20, 18, "#6d6690");
      const queue = [0, 1, 2, 3].map(at => sandals(104 + at * 50, -8 + at % 2 * -5, .74, ["#4fa3ff", YELLOW, "#54cf7c", "#ffb3d1"][at])).join("");
      return (t > .02 ? put(mix(W * 1.9, W * .5, t), H - 4, box(-400, -14, 900, 20, "#8d86a0") + put(-54, 0, truck) + queue, k) : "") + burst(x, y, r, SHOUT) + burst(x, y, r * .8, YELLOW) + put(x, y, sign("KHẨN!", 0, r * .13, r * .38), 1, mix(-6, 8, t));
    } },
  // the trick: only two doors. Push them aside and the third thing was there all along
  CT3: { spill: true, place: "dem", at: "50% 70%", near: [0, 1, 0, 1],
    draw({ t, W, H }) {
      const k = Math.min(W / 300, H / 200), away = t * W * .37, slant = 16;
      const cake = put(W / 2, H, tableTop(0, -24, 92) + box(-52, -84, 104, 54, "#ffb3d1", 6) + shape("M-52 -84H52V-66Q39 -54 26 -66T0 -66T-26 -66T-52 -66Z", "#fff") + [-26, 0, 26].map(x => box(x - 4, -112, 8, 28, "#8fdcff") + shape(`M${x} -134Q${x - 9} -120 ${x} -116Q${x + 9} -120 ${x} -134Z`, YELLOW)).join(""), k);
      const hat = shape("M-34 6Q-30 -42 0 -42T34 6Z", YELLOW) + oval(0, 8, 56, 11, YELLOW) + stroke("M-33 -4Q0 8 33 -4", 7, SHOUT);
      const broken = `<g transform="scale(2.3)">${shape("M0 18C-40 -6 -15 -32 0 -10C15 -32 40 -6 0 18Z", "#ff8b9a")}</g>` + stroke("M2 -24-10 -6 8 4-4 24", 5);
      const door = (points, fill, x, words, inner) => shape(points, fill) + put(x, H * .44, inner, k * .95) + put(x, H * .44 + 74 * k, sign(words, 0, 0, 25, "#fff"), k);
      return cake + door(`M-900 -400H${W / 2 + slant * (1 + 800 / H) - away}L${W / 2 - slant - away} ${H + 9}H-900Z`, CHAIR, W * .25 - away, "Mua nón", hat) + door(`M${W + 9} -400H${W / 2 + slant * (1 + 800 / H) + 8 + away}L${W / 2 - slant + 8 + away} ${H + 9}H${W + 9}Z`, PLAQUE, W * .75 + away, "Ghét vịt", broken);
    } },
  // true and dull: lift the lid and look
  CT4: { spill: true, place: "may", at: "40% 90%", tint: "#fff3", fit: true, near: [0, 320, 0, 220], far: [0, 320, -8, 226],
    draw({ t, place }) {
      const lid = put(24, 88, box(-8, -30, 176, 30, "#4fa3ff", 6) + box(62, -42, 36, 13, "#fff", 4), 1, -34 * t);
      const clock = dot(0, 0, 42, "#fff") + [0, 90, 180, 270].map(a => `<path d="M0 -35V-29" stroke="${INK}" stroke-width="4" transform="rotate(${a})"/>`).join("") + stroke("M0 0V-27M0 0H21", 6) + dot(0, 0, 4, SHOUT);
      return place(tableTop(160, 206, 172) + lid + box(24, 88, 160, 108, "#d9f4ff", 6) + (t > .15 ? `<g opacity="${Math.min(1, (t - .15) * 2)}">${box(38, 100, 132, 52, "#4a4059")}</g>` : "") + sign("ĐÁ", 104, 184, 27) + later(t, sign("trống", 104, 134, 25, "#fff"))
        + put(252, 0, t < .5 ? glass(-34, 92, 68, 200, "#ffb066", "#ffd9ae").replace(/<rect[^>]*opacity=".6"[^>]*>/g, "") : `<g opacity="${(t - .5) * 2}">${box(-54, 40, 108, 156, "#fff")}${dot(0, 40, 6, SHOUT)}${put(0, 104, clock)}${sign("Xe đá tới", 0, 176, 19)}</g>`));
    } },
  // true: pull back over the whole pond, from the finish to the bank
  CT5: { spill: true, place: "vuon", at: "60% 100%", fit: true, near: [204, 338, 14, 160], far: [-14, 340, -34, 184], cut: [212, 330, 8, 154],
    draw({ t, place, X, Y }) {
      const waves = y => stroke(`M64 ${y}q12 -8 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0`, 4, "#fff");
      return place(box(-200, 58, 800, 140, "#4fa3ff") + [82, 112, 142, 170].map(waves).join("") + shape("M96 118Q180 104 252 116Q180 128 96 118Z", "#d9f4ff")
        + shape("M-200 44H46Q66 60 52 92T62 150 46 198H-200Z", "#ffd9a0") + dot(18, 104, 25, SHOUT) + dot(18, 104, 11, "#ffd9a0") + stroke("M18 80V92M18 116V128M-6 104H6M30 104H42", 6, "#fff")
        + cord("M300 188V22", WOOD, 7) + Array.from({ length: 12 }, (_, at) => box(230 + at % 4 * 17, 24 + Math.floor(at / 4) * 15, 17, 15, (at + Math.floor(at / 4)) % 2 ? INK : "#fff")).join("") + dot(258, 116, 25, YELLOW) + sign("1", 258, 128, 34))
        + later(t, label("Vịt: tới đích", X(262), Y(172)) + label("Gà: còn trên bờ", X(40), Y(172)));
    } },
  // the trick: the finger points away. Turn it round
  CT6: { place: "ban-tra", at: "50% 78%", tint: "#fff5", fit: true, near: [30, 310, 0, 142], far: [0, 320, -8, 240],
    draw({ t, place, X, Y }) {
      const chair = cord("M70 214 156 128M158 214 74 128", INK, 1) + cord("M72 212 152 126M156 212 80 126", "#6d6690", 7) + shape("M66 24H164L158 96H72Z", CHAIR) + cord("M64 20 74 128M166 20 156 128", "#6d6690", 7) + box(58, 112, 114, 18, CHAIR, 5) + cord("M56 88H76M154 88H174", WOOD, 8);
      return place(oval(116, 220, 92, 14, "#6d669088") + chair + (t > .02 ? sandals(114, 212, 1.05) : "") + arrow(mix(242, 246, t), mix(74, 168, t), mix(0, 158, t), t < .3 ? sign("Cóc!", -8, 9, 27, "#fff") : "")) + later(t, label("Dép nè", X(196), Y(232)));
    } }
};

export const PANELS = { ...numbers, ...sources, ...tricks };
