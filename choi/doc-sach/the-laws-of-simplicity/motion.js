const TAU = Math.PI * 2;
const mix = (a, b, p) => a + (b - a) * p;
const gold = "#f6cb87";
const cream = "#fff1d7";
const coral = "#f4866d";
const aqua = "#81d9ca";
const quiet = "#718da0";

function materials(ctx) {
  function path(points, color, width = 1, fill) {
    ctx.beginPath();
    points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function orbit(x, y, rx, ry, angle, color, width = 1, end = TAU) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, end);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function dot(x, y, radius, color) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, TAU);
    ctx.fillStyle = color;
    ctx.fill();
  }

  function paper(x, y, width, height, color, rotation = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    const surface = ctx.createLinearGradient(0, -height / 2, 0, height / 2);
    surface.addColorStop(0, color);
    surface.addColorStop(1, "#9b8064");
    ctx.shadowColor = "#0007";
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = surface;
    ctx.fillRect(-width / 2, -height / 2, width, height);
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "#fff5db88";
    ctx.strokeRect(-width / 2, -height / 2, width, height);
    ctx.restore();
  }

  function text(value, x, y, color = cream, size = 22) {
    ctx.fillStyle = color;
    ctx.font = size + "px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText(value, x, y);
  }

  return { path, orbit, dot, paper, text };
}

const scenes = [
  ({orbit,dot}, p) => {
    for (let i = 0; i < 10; i++) {
      orbit(300, 205, mix(201 - i * 6, 130, p), mix(47 + i * 10, 130, p),
        mix(i * .31, 0, p), i % 3 === 0 ? aqua : gold);
    }
    dot(300, 205, 8 + p * 16, cream);
  },
  ({paper}, p) => {
    for (let i = 8; i >= 0; i--) {
      const angle = i * TAU / 9;
      const radius = i ? mix(138, 27, p) : 0;
      paper(300 + Math.cos(angle) * radius, 205 + Math.sin(angle) * radius * .72,
        i ? mix(56, 18, p) : mix(70, 110, p), i ? mix(84, 32, p) : mix(100, 146, p),
        i ? gold : cream, mix(angle / 5, .06, p));
    }
  },
  ({dot,orbit}, p) => {
    const colors = [gold, aqua, coral];
    colors.forEach((color, group) => {
      const x = 155 + group * 145;
      orbit(x, 205, 62, 84, 0, p > .75 ? color : "#ffffff26");
      for (let i = 0; i < 12; i++) {
        const seed = group * 12 + i;
        dot(mix(76 + (seed * 137) % 450, x + (i % 3 - 1) * 23, p),
          mix(84 + (seed * 71) % 240, 170 + Math.floor(i / 3) * 25, p), 7, color);
      }
    });
  },
  ({orbit,path,dot,text}, p) => {
    for (let i = 0; i < 36; i++) {
      const a = i * TAU / 36;
      path([[300 + Math.cos(a) * 121, 204 + Math.sin(a) * 121],
        [300 + Math.cos(a) * 131, 204 + Math.sin(a) * 131]], quiet, i % 3 ? 1 : 2);
    }
    orbit(300, 204, 105, 105, -Math.PI / 2, gold, 8, mix(TAU * .86, TAU * .34, p));
    path([[300, 204], [300 + Math.sin(p * 2) * 78, 204 - Math.cos(p * 2) * 78]], cream, 3);
    dot(300, 204, 8, cream);
    text(p > .5 ? "Chờ ít hơn" : "Đang chờ", 300, 371, cream);
  },
  ({path,dot,paper}, p) => {
    paper(300, 197, 360, 154, "#364e59");
    const wave = Array.from({length: 55}, (_, i) => [135 + i * 6, 196 + Math.sin(i * 1.9) * Math.sin(i * .18) * 55]);
    path(wave, aqua, 2);
    const edge = mix(126, 210, p);
    path([[edge, 123], [edge, 271]], gold, 4);
    dot(edge, 296, 12, gold);
    path([[130, 296], [edge, 296]], gold, 2);
  },
  ({paper,orbit}, p) => {
    for (let i = 0; i < 8; i++) {
      const x = 90 + i * 60;
      paper(x, 212, 31, mix(170, i === 4 ? 232 : 32 + i * 6, p), i === 4 ? coral : aqua, -.12);
    }
    orbit(330, 212, 49 + 13 * p, 143, .12, gold);
  },
  ({paper,path,dot}, p) => {
    for (let i = 0; i < 3; i++) {
      const x = 164 + i * 137;
      paper(x, 195, 88, 166, i === 1 && p > .5 ? gold : cream);
      dot(x + 24, 218, 5, "#522e21");
    }
    path([[82, 321], [300, 321], [300, mix(321, 275, p)]], aqua, 4);
    dot(300, mix(321, 275, p), 8, aqua);
  },
  ({orbit,dot}, p) => {
    for (let i = 0; i < 12; i++) {
      const angle = i * TAU / 12;
      const lift = mix(12, 68, p);
      orbit(300 + Math.cos(angle) * lift, 205 + Math.sin(angle) * lift, 44, mix(34, 78, p),
        angle + Math.PI / 2, i % 2 ? gold : coral, 2);
    }
    dot(300, 205, mix(24, 15, p), cream);
  },
  ({paper,path,text}, p) => {
    paper(mix(243, 193, p), 190, 185, 160, cream, -.1);
    path([[110, 139], [193, 200], [278, 139]], "#5b4134", 2);
    path([[294, 205], [mix(318, 389, p), 205]], aqua, 3);
    paper(445, 205, 112, mix(67, 110, p), aqua, .06);
    text(p > .5 ? "Xem lại" : "Bản nháp", 445, 211, "#22251f", 20);
  },
  ({paper,path}, p) => {
    paper(300, 200, 264, 167, cream);
    paper(300, 200, 164, 94, "#253744");
    path([[168, 305], [432, 305]], gold, 3);
    const y = mix(305, 149, p);
    path([[218, y], [382, y]], coral, 3);
    path([[218, y - 9], [218, y + 9]], coral, 3);
    path([[382, y - 9], [382, y + 9]], coral, 3);
  },
  ({paper,dot,orbit}, p) => {
    for (let i = 0; i < 7; i++) {
      paper(mix(230 + i * 23, 300, p), mix(219 + i * 5, 205, p), 105, 154, i === 6 ? cream : gold,
        mix(-.37 + i * .12, -.08, p));
    }
    orbit(300, 205, 112, 112, 0, aqua, 2);
    dot(mix(370, 300, p), 205, mix(6, 21, p), coral);
  },
  ({paper,path,dot}, p) => {
    for (let i = 0; i < 6; i++) {
      paper(mix(245, 190, p), 102 + i * 39, 116, 21, i % 2 ? quiet : aqua, -.08);
    }
    path([[265, 205], [mix(285, 391, p), 205]], gold, 3);
    paper(420, 205, 91, 143, cream, .14);
    path([[389, 232], [411, 196], [431, 213], [449, 174]], "#343d38", 4);
    dot(449, 174, 6, coral);
  },
  ({path,dot,orbit}, p) => {
    for (let i = 0; i < 8; i++) {
      const a = i * TAU / 8;
      const x = 300 + Math.cos(a) * 153;
      const y = 203 + Math.sin(a) * 107;
      path([[mix(x, 300, p), mix(y, 203, p)], [x, y]], i % 2 ? aqua : gold, 2);
      dot(x, y, 12, i % 2 ? aqua : gold);
    }
    orbit(300, 203, 38, 38, 0, cream, 2);
    dot(300, 203, 12, cream);
  },
  ({path,paper,text}, p) => {
    path([[151, 141], [445, 141], [445, 272], [151, 272]], gold, 2, "#ffffff10");
    path([[447, 183], [467, 183], [467, 232], [447, 232]], gold, 2);
    for (let i = 0; i < 6; i++) {
      if (i < mix(6, 3, p)) paper(179 + i * 47, 206, 31, 96, i < 3 ? aqua : coral);
    }
    text(p > .5 ? "Đủ dùng" : "Chạy liên tục", 300, 328);
  },
  ({paper,orbit,path,dot}, p) => {
    paper(296, 201, 171, 174, cream, -.12);
    path([[219, 251], [274, 169], [311, 213], [342, 155], [375, 250]], gold, 2, "#4b5f54");
    dot(314, 151, 16, coral);
    for (let i = 0; i < 4; i++) orbit(300, 202, mix(132 + i * 22, 105 + i * 24, p), 129 + i * 15, i * .45, i % 2 ? aqua : gold);
  }
];

export const sceneActions = [
  ["Gom về một điểm", "Nhiều hướng cùng tranh sự chú ý.", "Một điểm chính cho người xem biết nên nhìn đâu."],
  ["Bớt các nút phụ", "Chín thao tác cùng xuất hiện.", "Việc chính nổi lên. Các phần phụ lùi về sau."],
  ["Xếp theo nhóm", "Các mục đang nằm lẫn nhau.", "Ba nhóm cho thấy mỗi mục nên nằm ở đâu."],
  ["Rút nhịp chờ", "Phần vòng sáng tượng trưng cho thời gian chờ.", "Nhịp chờ ngắn lại. Thời gian đọc được tính riêng."],
  ["Kéo mép đoạn âm", "Mép trái đánh dấu điểm bắt đầu.", "Đưa mép sang phải để bỏ đoạn im ở đầu."],
  ["Tạo một điểm nhấn", "Mọi phần nặng như nhau về thị giác.", "Các phần lùi lại làm nổi rõ điểm chính."],
  ["Đánh dấu lối vào", "Ba cánh cửa nhìn giống nhau.", "Một dấu hiệu tại chỗ nối bản đồ với cánh cửa đúng."],
  ["Mở kỷ niệm", "Một hình nhỏ đánh dấu khoảnh khắc.", "Chi tiết có ý nghĩa được dành một lần xuất hiện riêng."],
  ["Hiện bước xem lại", "Bản nháp vẫn nằm ở phía người gửi.", "Bước xem lại giúp dự đoán điều xảy ra sau khi bấm."],
  ["Tách hai phép đo", "Một đường đo ở ngoài khung.", "Đường đo bên trong chỉ rõ chiều còn thiếu."],
  ["Gộp phần lặp", "Nhiều tấm cùng mô tả một chuyện.", "Một tấm giữ phần có ích, những phần trùng được gộp."],
  ["Dời việc xử lý", "Các lớp hình phải sẵn sàng trước khi dùng.", "Đưa khâu xử lý ra sau để phần chính hiện sớm."],
  ["Mở nguồn dùng chung", "Từng nơi giữ một bản riêng.", "Các nơi cùng dẫn về một nguồn có thể dùng lại."],
  ["Giảm phần tiêu hao", "Các khối tượng trưng cho công suất đang dùng.", "Giảm phần chạy dư và giữ công việc ở mức đủ dùng."],
  ["Giữ một kỷ niệm", "Một vật nhỏ chứa cả câu chuyện.", "Nhìn lại điều khiến anh muốn giữ vật đó."]
];

function draw(canvas, index, progress) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const width = canvas.width;
  const height = canvas.height;
  ctx.setTransform(width / 600, 0, 0, height / 410, 0, 0);
  const background = ctx.createRadialGradient(330, 176, 18, 300, 210, 340);
  const glow = index < 4 ? "#284857" : index < 10 ? "#533a41" : "#304c49";
  background.addColorStop(0, glow);
  background.addColorStop(1, "#0a161e");
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, 600, 410);
  const m = materials(ctx);
  for (let x = 30; x < 600; x += 30) m.path([[x, 0], [x, 410]], "#ffffff0b");
  for (let y = 30; y < 410; y += 30) m.path([[0, y], [600, y]], "#ffffff0b");
  for (let k = 0; k < 58; k++) m.dot(18 + (k * 143) % 568, 13 + (k * 113) % 382, k % 7 === 0 ? 1.6 : .75, "#f8cf8d51");
  scenes[index](m, progress);
}

export function createPlate(canvas) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let frame;
  let value = 0;
  let scene = 0;

  function animate(to, duration) {
    cancelAnimationFrame(frame);
    if (reduced.matches) {
      value = to;
      draw(canvas, scene, value);
      return;
    }
    const from = value;
    const start = performance.now();
    function update(now) {
      const fraction = Math.min(1, (now - start) / duration);
      value = mix(from, to, 1 - (1 - fraction) ** 3);
      draw(canvas, scene, value);
      if (fraction < 1) frame = requestAnimationFrame(update);
    }
    frame = requestAnimationFrame(update);
  }

  return {
    open(index, cover = false) {
      cancelAnimationFrame(frame);
      scene = index;
      value = cover && reduced.matches ? 1 : 0;
      draw(canvas, scene, value);
      if (cover && !reduced.matches) animate(1, 1000);
    },
    demonstrate(show) {
      animate(show ? 1 : 0, 860);
    }
  };
}
