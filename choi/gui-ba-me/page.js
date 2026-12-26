import { message, times } from "./rules.js";

const $ = id => document.getElementById(id);
const PAGE = { title: "Yên Coffee & Tea, Láng Dài", url: "https://yencafeday.com/choi/gui-ba-me/" };
const now = new Date();
const groups = new Map();
for (const { words, part } of times(now.getHours() * 60 + now.getMinutes())) {
  if (!groups.has(part)) groups.set(part, Object.assign(document.createElement("optgroup"), { label: part }));
  groups.get(part).append(new Option(words, words));
}
$("time").append(...groups.values());

// Opens the phone's share sheet. True when it did its work or was closed again; false when this phone cannot do it.
let sharing = false;
async function share(what) {
  if (sharing) return true;
  sharing = true;
  try { await navigator.share(what); return true; }
  catch (error) { return error.name === "AbortError"; }
  finally { sharing = false; }
}
const copy = text => Promise.resolve().then(() => navigator.clipboard.writeText(text)).then(() => true, () => false);

function tell(words) { $("told").textContent = words; $("plain").hidden = true; }
// The finished message, or nothing when no time was chosen yet
function written() {
  tell("");
  if ($("time").value) return message($("time").value);
  tell("Chọn giờ về đã.");
  $("time").focus();
}
async function copyMessage(text) {
  if (await copy(text)) return tell("Chép rồi. Mở chỗ hay nhắn với ba mẹ, dán vô là gửi được.");
  // an old browser, or one inside a chat app: the words are selected, ready for the phone's own copy menu
  tell("Máy này không cho chép tự động. Nhấn giữ câu dưới đây rồi bấm Sao chép.");
  $("plain").textContent = text;
  $("plain").hidden = false;
  getSelection().selectAllChildren($("plain"));
}
$("time").addEventListener("change", () => tell(""));
$("copy").addEventListener("click", () => { const text = written(); if (text) copyMessage(text); });
$("share").addEventListener("click", async () => {
  const text = written();
  if (text && !await share({ text })) copyMessage(text); // text only: some apps drop it when a link comes along
});
$("share-page").addEventListener("click", async () => {
  $("page-told").textContent = "";
  if (navigator.share && await share(PAGE)) return;
  $("page-told").textContent = await copy(PAGE.url) ? "Chép link rồi. Dán vô chỗ hay nhắn với ba mẹ là gửi được." : "Máy này chưa gửi được. Chép giùm: yencafeday.com/choi/gui-ba-me";
});

// without a share sheet, copying is the main button
if (!navigator.share) { $("share").remove(); $("copy").className = "go"; $("share-page").textContent = "Chép link trang này"; }
for (const id of ["composer", "send", "send-page"]) $(id).hidden = false;
