// Gửi ba mẹ coi: the times one can choose and the message made from them. Nothing here touches the page, so Node can test it.
export const OPEN = 6 * 60, CLOSE = 22 * 60; // the café's hours, in minutes
const PARTS = [[11, "Sáng"], [13, "Trưa"], [18, "Chiều"], [24, "Tối"]];

// 1050 → { words: "5 giờ rưỡi", part: "Chiều" }. The part of the day is a heading in the list.
export function clock(minutes) {
  const hour = Math.floor(minutes / 60);
  return { words: `${hour > 12 ? hour - 12 : hour} giờ${minutes % 60 ? " rưỡi" : ""}`, part: PARTS.find(([until]) => hour < until)[1] };
}
// Every half hour while the café is open and still to come. Late in the evening nothing is left: then all of them, for tomorrow.
export function times(now) {
  const all = [];
  for (let minutes = OPEN + 30; minutes <= CLOSE; minutes += 30) all.push({ minutes, ...clock(minutes) });
  const ahead = all.filter(time => time.minutes > now);
  const list = ahead.length ? ahead : all;
  // said is what the message says: "9 giờ", or "9 giờ tối" while 9 in the morning is on the list too
  return list.map(time => ({ ...time, said: list.filter(other => other.words === time.words).length > 1 ? `${time.words} ${time.part.toLowerCase()}` : time.words }));
}
export const message = words => `Con đang ở Yên, Láng Dài, với bạn. Khoảng ${words} con về.`;
