# "Có ai thấy không?": feeling watched

Status: wording approved and release decided by the owner, 23/12/2026, before any test with customers. At `/choi/co-ai-thay/`, with a card in Góc chơi.

Topic 1 from [next-topics.md](next-topics.md): "Chắc ai cũng thấy hết rồi!"

## How it plays
**Two people, one phone, four turns.**
1. One player gets a guest and secretly gives it one awkward thing. The guest stands in a spotlight with eyes all around.
2. They guess: will the other one notice?
3. The other player gets the phone and a job: count the cats. The light is on for 5 seconds (10 if they want).
4. "Mấy con mèo?", then "Mà nãy trong quán có ai bị gì không?"
5. Both answers are shown over the picture, with the guest circled. Then they swap.
6. The end: how often someone was afraid, and how often someone noticed.

**Alone, three turns:** you count the cats, and learn afterwards what a guest was so worried about.

- Clothes and objects only, never bodies or faces.
- When the counter did notice, the page says so. Naming the wrong thing is its own result ("Thấy hụt!") and does not count as noticed.
- After the first turn both players know the trick. Later turns therefore have more cats (4 or 5 at first, 7 or 8 at the end).
- Cats never sit in front of a guest.
- Nothing is stored or sent. The other player's choice is not on the screen when the phone changes hands.

## Things

| Id | Text |
|---|---|
| caphe | Áo dính cà phê |
| dep | Dép chiếc này chiếc kia |
| mac | Quên gỡ mác giá |
| giay | Giấy dính dưới dép |
| moc | Áo còn nguyên cái móc |
| kep | Kẹp phơi đồ còn trên áo |

Seeing nothing: "Không thấy ai bị gì". The hider's guess: "Thấy chắc luôn!" or "Chắc không đâu."

## Results of a turn

| Id | When | Title | Line |
|---|---|---|---|
| safe | afraid, not noticed | Không thấy luôn! | Lo quá trời. Mà người ta mắc đếm mèo. |
| calm | not afraid, not noticed | Không thấy thiệt! | Đoán trúng phóc. |
| blur | the wrong thing was named | Thấy hụt! | Có thấy gì lạ lạ, mà nhìn ra thứ khác. |
| caught | afraid, and noticed | Bị thấy rồi! | Mà rồi sao? Quán vẫn mở, mèo vẫn ngủ. |
| surprise | not afraid, but noticed | Ủa, bị thấy rồi! | Người đếm tinh mắt ghê. |

## Endings

| Id | When | Line |
|---|---|---|
| cool | never afraid, never noticed | Không lo, mà cũng không ai thấy. Khỏe. |
| none | afraid, never noticed | Không lần nào bị thấy. Lo cho mệt. |
| fewer | noticed less often than feared | Có bị thấy, mà ít hơn đã lo. |
| same | as often as feared | Sợ sao thì bị thấy vậy. Bữa nay đoán hay. |
| more | more often than feared | Bữa nay gặp người tinh mắt. Cũng có bữa vậy. |
| sharp | alone, and everything was seen | Bạn tinh mắt ghê. May là không phải ai cũng vậy. |

The idea:

> Mình để ý mình nhiều nhất, nên tưởng ai cũng để ý. Người ta còn mắc lo chuyện của người ta.

Under "Thiệt không?":

> Năm 2000, ba nhà nghiên cứu Gilovich, Medvec và Savitsky nhờ sinh viên mặc một cái áo mắc cỡ rồi đi vô phòng đông người. Ai mặc cũng phải đoán: mấy người nhận ra hình trên áo? Họ đoán gần một nửa. Thiệt ra chưa tới một phần tư.

> Còn trò này ăn gian: Yên bắt người ta đếm mèo mà. Chơi cho vui, không phải thí nghiệm.

## Source
Gilovich, Medvec and Savitsky, "The Spotlight Effect in Social Judgment", *Journal of Personality and Social Psychology* 78(2), 2000, 211–222
([record](https://pubmed.ncbi.nlm.nih.gov/10707330/)). Read in full on 23/12/2026.

- Study 1: 15 students wore the shirt. They guessed 46% of the room could name the face on it; 23% could.
- Study 2 used shirts people liked: 48% guessed, 8% actual. So the effect is not only about embarrassment.
- After 15 minutes of getting used to the shirt, people guessed lower (37% instead of 51%).

**What it does not show**
- The people tested were mostly American university students, and few of them. The authors suspect teenagers feel this more strongly, but say they know of
  no hard evidence.
- People were not simply wrong: in study 1, those who guessed higher were in fact noticed more. And people can also *under*estimate how much they stand out.
- It measured whether others could name the face on a shirt, not whether they laughed or minded.

**The book:** *The Wisest One in the Room* (Thomas Gilovich and Lee Ross) was the candidate. Its free
sample (chapter 1) does not mention this topic, and the only sign found is a passing mention in another author's book. So the game rests on the study alone.
The end screen links to the book for its own first idea, how we judge others from our own seat: "Còn chê người ta thì sao?". See [doc-sach-choi-duoc.md](doc-sach-choi-duoc.md).

## Limits
- It is a game about looking, so blind players cannot play it. The result is described in words.
- The 5 seconds are a guess. Watch the first real pairs: if everyone notices, or nobody ever does, change `SECONDS` in `game.js` or `CATS` in `rules.js`.
