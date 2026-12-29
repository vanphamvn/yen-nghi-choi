// Everything the menu page needs from the owner, in one place. Write only what the owner confirmed.
// While anything is missing, the page shows no drinks and no answers, and tests/thuc-don.test.mjs keeps it closed.
// The owner's list to fill in is docs/thuc-don-can-dien.md.
//
// One drink, in any order (the page puts the cheapest first):
//   { group: "Tên nhóm", name: "Tên món", price: 25000, sold: true, caffeine: null, about: "", photo: "" },
//
//   price     whole đồng. null = not known yet, and the page stays closed.
//   sold      true = on sale, false = not sold now, so not shown and no price needed. null = not known yet, stays closed.
//   caffeine  false = the owner confirmed it has none, and the page says "Không caffeine". true or null = no mark.
//   about     one short plain sentence, or "". Taste and ingredients only: no allergy or health claims.
//   photo     file name in /thuc-don/anh/ (the owner's own photo, .webp or .jpg), or "".
// Hot and iced at different prices: write two drinks.
export const DRINKS = [
];

// Groups that are added to a drink. They go last, or a cheap topping would sit above the cheapest drink.
export const EXTRAS = ["Topping"];

// One short sentence each, as the page will show it. "" = the owner has not answered yet.
// Never write the wifi password here: this file is public.
export const ANSWERS = {
  stay: "",     // Một ly ngồi tới chừng nào?
  alone: "",    // Đi một mình được không?
  group: "",    // Học nhóm được không?
  wifi: "",     // Có wifi không?
  sockets: "",  // Có ổ cắm không?
  quiet: "",    // Giờ nào vắng?
};
