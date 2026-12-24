// Để con đọc cho nghe: the shelf and how pages turn, with nothing about the page, so the tests can read them.
// A story lies in truyen/<id>.js (words, pictures, sounds) and truyen/<id>.svg (cover), and loads only when it is opened.
// A story that is not ours also needs `from`: author, illustrator and links to the source and the licence. They stand on the page.
export const STORIES = [
  { id: "cai-non", vi: "Cái nón của ngoại", en: "Grandma's Hat", pages: 8, credit: "Yên viết, Yên vẽ." },
  { id: "mua-toi", vi: "Mưa tới rồi!", en: "The Rain Is Coming!", pages: 8, credit: "Yên viết, Yên vẽ." },
  { id: "tam-cho-muc", vi: "Tắm cho Mực", en: "A Bath for the Dog", pages: 8, credit: "Yên viết, Yên vẽ." },
  { id: "trai-chuoi", vi: "Ai ăn trái chuối?", en: "Who Ate the Banana?", pages: 8, credit: "Yên viết, Yên vẽ." }
];
// page 0 to many - 1 are the story, page `many` is the question at the end
export const turn = (at, by, many) => Math.max(0, Math.min(many, at + by));
// one line for each credit, so four stories by the same hand do not say it four times
export const credits = stories => [...new Set(stories.map(it => it.credit))].map(credit => {
  const group = stories.filter(it => it.credit === credit);
  return { words: `${group.map(it => `“${it.vi}”`).join(", ")}: ${credit}`, from: group.flatMap(it => it.from || []) };
});
