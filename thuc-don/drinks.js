// The menu's only data file. The page shows exactly what is confirmed here and nothing else.
// The owner's list to fill in is docs/thuc-don-can-dien.md. Groups and drinks appear in the order written here.
//
// One drink:
//   { group: "Tên nhóm", name: "Tên món", price: 25000, sold: true, caffeine: null, about: "", photo: "" },
//
//   price     whole đồng. No confirmed price: null, and the drink is not shown.
//   sold      true only when the owner confirmed it is still sold. Anything else: not shown.
//   caffeine  false = the owner confirmed it has none, and the page says "Không caffeine". true or null = no mark.
//   about     one short plain sentence, or "". Taste and ingredients only: no allergy or health claims.
//   photo     file name in /thuc-don/anh/ (the owner's own photo, .webp or .jpg), or "".
// Hot and iced at different prices: write two drinks.
export const DRINKS = [
];
