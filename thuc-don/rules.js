// What may be shown, and how. No page code here, so the tests can check it without a browser.
export const canShow = (d) => Boolean(d) && typeof d.name === "string" && d.name.trim() !== "" && typeof d.group === "string" && d.group.trim() !== ""
  && Number.isInteger(d.price) && d.price >= 1000 && d.sold === true;

export const noCaffeine = (d) => d.caffeine === false;

export const priceText = (price) => String(price).replace(/\B(?=(\d{3})+$)/g, ".") + "đ";

// [{ name, drinks }] in the order of the data file; a group with nothing to show is left out.
export function menu(drinks) {
  const groups = new Map();
  for (const d of drinks.filter(canShow)) {
    const name = d.group.trim();
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push(d);
  }
  return [...groups].map(([name, list]) => ({ name, drinks: list }));
}
