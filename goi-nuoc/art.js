// The drinks and the money of Để con gọi nước, from above. Decoration only: the words say the same thing.
import { DRINKS, coin, lift, thing } from "../nha-co-con/ban/ve.js";
export const glass = id => thing(DRINKS[id]);
export const note = amount => `<svg viewBox="-36 -36 78 78" aria-hidden="true">${lift(coin(amount))}</svg>`;
