// What may be shown, and how. No page code here, so the tests can check it without a browser.
const said = (text) => typeof text === "string" && text.trim() !== "";
const named = (d) => Boolean(d) && said(d.name) && said(d.group);

export const canShow = (d) => named(d) && Number.isInteger(d.price) && d.price >= 1000 && d.sold === true;

export const noCaffeine = (d) => d.caffeine === false;

export const priceText = (price) => String(price).replace(/\B(?=(\d{3})+$)/g, ".") + "đ";

// The questions people are shy to ask, and which answers in drinks.js belong to each.
export const QUESTIONS = [
  { ask: "Một ly ngồi tới chừng nào?", needs: ["stay"] },
  { ask: "Đi một mình được không? Học nhóm được không?", needs: ["alone", "group"] },
  { ask: "Có wifi, ổ cắm không? Giờ nào vắng?", needs: ["wifi", "sockets", "quiet"] },
];

// [{ name, drinks }] with the cheapest drink first: by price inside a group, and the groups by their cheapest drink.
// Extras go last whatever they cost. Equal prices keep the order of the data file.
export function menu(drinks, extras = []) {
  const groups = new Map();
  for (const d of drinks.filter(canShow)) {
    const name = d.group.trim();
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(d);
  }
  const last = (g) => Number(extras.includes(g.name));
  return [...groups].map(([name, list]) => ({ name, drinks: list.sort((a, b) => a.price - b.price) }))
    .sort((a, b) => last(a) - last(b) || a.drinks[0].price - b.drinks[0].price);
}

// What the owner still has to tell us, in words. Empty = the page may be opened.
export function missing({ DRINKS, EXTRAS = [], ANSWERS } = {}) {
  const drinks = Array.isArray(DRINKS) ? DRINKS : [], list = [];
  if (!menu(drinks, EXTRAS).some((g) => !EXTRAS.includes(g.name))) list.push("drinks with a price");
  // "not sold" is an answer too, and then the price does not matter
  drinks.forEach((d, n) => { if (!canShow(d) && !(named(d) && d.sold === false)) list.push(`price or "still sold": ${d?.name || "drink " + (n + 1)}`); });
  for (const key of QUESTIONS.flatMap((q) => q.needs)) if (!said(ANSWERS?.[key])) list.push("answer: " + key);
  return list;
}
