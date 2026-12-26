# Ai làm gì?

Page: `/choi/ai-lam-gi/`. Three to six classmates around one phone split a school group task by drawing paper slips.

**The idea is our own judgement.** There is no study behind it and no teenager has tried it yet. Do not claim that it takes a minute, that it is fair by effort, or that it helps anyone.

**Not open yet.** The owner has not approved the wording. The page has `noindex`, is not in `sitemap.xml`, and nothing links to it.

## The problems it solves, and how

| Problem | Answer |
|---|---|
| One person does everything | The slips fall evenly. A job can be swapped for a job, but not handed over for nothing |
| Nobody wants to speak | Chance decides, in the open. Then a swap, a second speaker, or the whole group with a part each |
| Nobody knows who does what | One line for each person, to copy into their own group chat. They type the names there, at `___` |

## The rules of the split (`chia.js`)

- **As many jobs as people, or more:** one slip for each job. Nobody has more than one slip more than anybody else.
- **Fewer jobs than people:** everybody gets exactly one slip, so some jobs are on two slips or more. "Đứng nói" is shared first, "Nộp bài" last.
- The slips are shuffled before the first pick. The page also draws who goes first, because the first ones may get one slip more.
- The page counts jobs, not how heavy they are. It says so by asking to split a heavy job in two.
- A swap needs both cups to press. A helper presses their own cup. Nobody has to say why not, and the last change can be taken back.
- 2 to 12 jobs, 30 letters each.

## Choices to keep

- People are **cups with a colour name** ("Ly đỏ"), never drinks: the menu is not public yet, and a drink here could look like something Yên sells. Each cup has its own shape too.
- No names on the page, no scores, no word about who is lazy or who is good at what.
- Every job can be swapped or shared, not only speaking. So nobody shows that they are afraid of it by pressing something special.
- Nothing is stored or sent. "Gửi" opens the phone's own share sheet, where the person picks the chat. It is only there when the browser has one.

## To open it, after the owner's yes

1. Take the `robots` line out of `choi/ai-lam-gi/index.html` and change the last test in `tests/ai-lam-gi.test.mjs`.
2. Add `https://yencafeday.com/choi/ai-lam-gi/` to `sitemap.xml`.
3. Add the card to `choi/index.html`, group "Cả đám". Suggested words: **Ai làm gì?** / "Bài nhóm: bốc thăm chia việc, 3 tới 6 người."

## Checks

```
node --test tests/ai-lam-gi.test.mjs
node_modules/.bin/playwright test -c playwright.ai-lam-gi.config.mjs
```

The browser tests use port 4873 (`AI_LAM_GI_PORT`). `SHOTS=<folder>` saves a picture of every screen.
