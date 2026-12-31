# What is offline, and how to bring it back

**All games are offline by owner decision 2026-12-27, and new games wait.** Do not link to a game, bring one back or publish a new one unless the owner asks. Nothing was deleted: every file is still in Git, and the games' own tests still run.

The one list is [`.vercelignore`](../.vercelignore). Vercel does not publish what is on it; Netlify answers 404 through the rules in [`netlify.toml`](../netlify.toml). `node --test tests/not-found-offline.test.mjs` checks that both say the same, and that no page that is online links to, or needs, something offline.

## The line between the two
Offline: a page the visitor plays. Online: a page they only watch or read, and one tool that writes a message.

| Online | Why |
|---|---|
| `/`, `/soon/` | the front door and the invitation |
| `/menu/` | the drinks the café sells, without prices until the owner gives them |
| `/choi/` with `/choi/chuyen-o-yen/` and `/choi/chua-ai-chi/` | videos |
| `/choi/nhan-thay-co/` | writes a message to a teacher; not linked. It needs four files inside `/choi/xin/` and `/choi/hieu-nhau/`, so those stay online |
| `/choi/yen-universilly/` | short texts to read. See `docs/teen-corner/yen-universilly.md` |
| `/choi/yen-universilly/thi/`, `/choi/yen-universilly/bang/` | a joke exam and a joke certificate, an exception the owner made on 2026-12-29. See `docs/teen-corner/yen-universilly-thi.md` |
| `/nha-co-con/` with `/nha-co-con/doc-cho-nghe/` | short stories to read aloud |

## Bring one game back
1. Take its line out of `.vercelignore` and its rule out of `netlify.toml`.
2. Put its line back in `sitemap.xml`.
3. Put its card back. In Góc chơi: `git show 2d76010:choi/index.html` has all the cards, the four groups and the words of the page, `git show 2d76010:tests/goc-choi.test.mjs` and `git show 2d76010:tests/goc-choi.spec.mjs` their tests. A family tool: `node tools/nha-co-con.mjs the` writes the card and the sitemap line by itself (only `/goi-nuoc/` needs its sitemap line by hand).
4. Links from other pages to it were removed too: `git show 2d76010:nha-co-con/index.html` ("Bên Góc chơi").

5. The homepage button is called "Chuyện ở Yên" since 2026-12-27; it opened the videos until 2026-12-31 and opens `/choi/` since then (owner). Before that it was "Góc chơi" and opened `/choi/`. Ask the owner which one it should be; the browser tests of Xạo! and "Đi đâu đây?" that start on `/` expect a link to `/choi/` there.

`robots.txt` and `vercel.json` still name the game folders on purpose: Google has to be able to visit an address to see that it is gone.

## Bring everything back
Revert the merge of the pull request "All games go offline", then run the tests.

## Staff SOP: offline except checklist forms (owner decision 2026-12-27)
Only `/sop/checklist/` and its six opening/closing form pages are published. The `.vercelignore` allowlist excludes all other `/sop/` files; Netlify prunes its build checkout via `tools/prune-sop-publish.mjs`. This includes former cloud checklist, legacy dashboard, recipe, training, management and inventory paths. No database or browser localStorage records are deleted. The employee forms keep their existing v2 keys, require a name to copy a report, and support a manual-copy fallback. Source remains in Git; this is not repository access control. Restore via reviewed changes to both deployment allowlists and navigation, not by silently publishing more SOP pages.

### Owner checklist exception
The owner explicitly requested publishing `/sop/checklist/chu-quan/` as an unlisted direct-link page. This is the only extra SOP page; no link in public or staff navigation or sitemap. It is not authentication or access control. It has no remote data calls, stores progress locally, and keeps 37 owner tasks plus 91 matching staff verification tasks. Other SOP remains offline.
