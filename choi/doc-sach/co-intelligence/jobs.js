// Five jobs, from easy to hard for a person. What the machine manages follows another order: that is the whole idea.
export const JOBS = [
  { id: "dem", name: "đếm tắc", ask: "Đếm coi có mấy trái tắc.", ok: false, says: "8 trái.", check: "Đếm lại coi. Có bảy trái hà." },
  { id: "ten", name: "đặt tên nước", ask: "Đặt ba cái tên cho ly trà tắc.", ok: true, says: "Chua Ơi. Nắng Đá. Tắc Đường.", check: "Tắc Đường! Ai mà nghĩ ra." },
  { id: "cau", name: "viết câu năm chữ", ask: "Viết một câu đúng năm chữ.", ok: false, says: "Hôm nay quán có bánh mới.", check: "Sáu chữ. Đếm ngón tay cũng ra mà." },
  { id: "tho", name: "làm thơ", ask: "Làm hai câu lục bát tặng con mèo.", ok: true, says: "Mèo nằm ngoài mái hiên trưa<br>Nắng đi một bước, mèo vừa dịch theo", check: "Có vần luôn. Mèo đòi đóng khung." },
  { id: "dich", name: "dịch thực đơn", ask: "Dịch “trà tắc” ra ba thứ tiếng.", ok: true, says: "Kumquat tea. Thé au kumquat. Té de kumquat.", check: "Ba thứ tiếng, chưa tới ba giây." }
];
export const SURE = "Chắc chắn đúng!"; // the machine says this every time, right or wrong

// level: how many of the easiest jobs the player expects the machine to manage
export const matches = level => JOBS.filter((job, at) => at < level === job.ok).length;
