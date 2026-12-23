// What may go into a glass, what the machine hints at, and which line ends the game.
import { ITEMS, DRINKS, LINES } from "./drinks.js";

export const drinkOf = id => DRINKS.find(drink => drink.id === id);

// The reason an item cannot go in now, or "" when it can.
export function wrong(drink, cup, item) {
  if (!drink.steps.includes(item)) return `${ITEMS[item]} hả? Khách gọi ${drink.name} mà.`;
  return drink.needs.find(([what, before]) => what === item && !cup.includes(before))?.[2] || "";
}
export const ready = (drink, cup) => drink.steps.every(item => cup.includes(item));
export const nextStep = (drink, cup) => drink.steps.find(item => !cup.includes(item));
export const hintFor = (drink, cup) => drink.hints[nextStep(drink, cup)];

// day: { drink id: "tu" | "goiy" | "may" }, night: { drink id: number of slips, or null for a glass of water }
export function verdict(day, night) {
  const ids = Object.keys(night);
  const right = ids.filter(id => night[id] === 0).length;
  const machine = ids.filter(id => day[id] === "may");
  if (right === ids.length) return [right, machine.length ? LINES.kheo : LINES.gioi];
  return [right, machine.some(id => night[id] !== 0) ? LINES.may : LINES.lon];
}
