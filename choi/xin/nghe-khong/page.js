import { $, button, chosen, open, picker } from "/choi/xin/chung.js";

const now = chosen(location.search);
picker($("pick"), now);
$("begin").append(button("Bắt đầu", () => open("end"))); // @@
