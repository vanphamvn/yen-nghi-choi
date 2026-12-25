// The drinks and the money of Để con gọi nước, from above. Decoration only: the words say the same thing.
import { DRINKS, coin, lift } from "../nha-co-con/ban/ve.js";
export const glass = id => `<svg viewBox="-54 -54 118 118" aria-hidden="true">${lift(DRINKS[id])}</svg>`;
export const note = amount => `<svg viewBox="-36 -36 78 78" aria-hidden="true">${lift(coin(amount))}</svg>`;
