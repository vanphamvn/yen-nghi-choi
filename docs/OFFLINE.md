# What is offline, and how to bring it back

**All games are offline by owner decision 2026-12-27, and new games wait.** Do not link to a game, bring one back or publish a new one unless the owner asks. Nothing was deleted: every file is still in Git, and the games' own tests still run.

The one list is [`.vercelignore`](../.vercelignore). Vercel does not publish what is on it; Netlify answers 404 through the rules in [`netlify.toml`](../netlify.toml). `node --test tests/not-found-offline.test.mjs` checks that both say the same, and that no page that is online links to, or needs, something offline.

## The line between the two
Offline: a page the visitor plays. Online: a page they only watch or read, and one tool that writes a message.

| Online | Why |
|---|---|
| `/`, `/soon/` | the front door and the invitation |
| `/choi/` with `/choi/chuyen-o-yen/` and `/choi/chua-ai-chi/` | videos |
| `/choi/nhan-thay-co/` | writes a message to a teacher; not linked. It needs four files inside `/choi/xin/` and `/choi/hieu-nhau/`, so those stay online |
| `/nha-co-con/` with `/nha-co-con/doc-cho-nghe/` | short stories to read aloud |

## Bring one game back
1. Take its line out of `.vercelignore` and its rule out of `netlify.toml`.
2. Put its line back in `sitemap.xml`.
3. Put its card back. In Góc chơi: `git show 2d76010:choi/index.html` has all the cards, the four groups and the words of the page, `git show 2d76010:tests/goc-choi.test.mjs` and `git show 2d76010:tests/goc-choi.spec.mjs` their tests. A family tool: `node tools/nha-co-con.mjs the` writes the card and the sitemap line by itself (only `/goi-nuoc/` needs its sitemap line by hand).
4. Links from other pages to it were removed too: `git show 2d76010:nha-co-con/index.html` ("Bên Góc chơi").

5. The homepage button has gone to the videos, "Chuyện ở Yên", since 2026-12-27 (owner). Before that it was "Góc chơi" and opened `/choi/`. Ask the owner which one it should be; the browser tests of Xạo! and "Đi đâu đây?" that start on `/` expect a link to `/choi/` there.

`robots.txt` and `vercel.json` still name the game folders on purpose: Google has to be able to visit an address to see that it is gone.

## Bring everything back
Revert the merge of the pull request "All games go offline", then run the tests.
