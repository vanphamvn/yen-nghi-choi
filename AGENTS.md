# Current direction (owner decision 2026-12-22)

The owner **stopped Yên Lab game development and the visual novel** (`/tinh-huong/`, epic #218). The focus is now **building knowledge through book reading, community building, and mindfulness**.

- Do **not** build, extend or release Yên Lab games, and do not pick up open Lab tickets (epic #124, #139–#141, #151–#154, #156–#161), unless the owner explicitly reactivates the Lab.
- Do **not** write, illustrate, build or release further visual-novel days, art or engine work, and do not pick up its tickets (epic #218, #223–#229, #244–#247), unless the owner explicitly reactivates it. Do not run the `vn-coordinator` skill, the `vn-day` workflow or the `vn-*` agents.
- Any background or scheduled coordinator for these games, including “Điều phối Yên Lab”, must stop. It is no longer authorized.
- `/lab/` and `/tinh-huong/` are **offline** (owner decision 2026-12-23). The source stays in Git, but both hosts answer 404: `.vercelignore` for Vercel, forced rules in `netlify.toml` for Netlify. Do not link to them or bring them back unless the owner asks.
- **All games are offline, and new games wait (owner decision 2026-12-27).** This covers the games in `/choi/`, `/goi-nuoc/`, `/tim-khac/`, `/meo-ngu/`, `/ve-mai/`, `/quet-la/`, `/doc-gi/`, the family tools with something to play, and the old homepage. Do not publish, link to or bring back a game unless the owner asks. What stays online, the one list, and the way back: `docs/OFFLINE.md`.
- "Mindfulness" is a focus area, not permission to resume these games. Its format, and the community plan, are not decided yet: ask the owner before starting work on them.
- The Phaser 2D game and the older 3D game were **removed from the repository** (owner decision 2026-12-23), with their tests, workflows and skills; they survive only in Git history. Do not restore them unless the owner asks.
- **Cục Yên is retired (owner decision 2026-12-23).** Do not use the mascot, his name, voice or artwork in anything new: pages, features, copy, illustrations, social images. Write as the café instead ("Yên" or "quán"). This overrides every older mention of Cục Yên in this file, `DESIGN.md`, the skills and the docs. Do not design a replacement mascot unless the owner asks. The old homepage `trang-chu.html` still shows him, but nothing links to it.
- **Tools for families** (parents and children together) live in **`/nha-co-con/`** ("Nhà có con", owner decision 2026-12-24), a separate landing page shared by its own link: the homepage and Góc chơi do not link to it. Before building or changing one, read `docs/nha-co-con/BUILD-GUIDE.md`: each tool has its own folder, `/nha-co-con/<name>/`, on a shared kit, and `tools/nha-co-con.mjs` writes its card and its `sitemap.xml` line. Its look is **"Bàn ngoài sân"**, Yên's yard from above (owner decision 2026-12-25; kit in `nha-co-con/ban/`, rules in `DESIGN.md`). "Để con gọi nước" stays at `/goi-nuoc/`, because that link is already shared. Góc chơi (`/choi/`) stays for ages 12 to 18.
- **Short videos for "Chuyện ở Yên"** (`/choi/chuyen-o-yen/`): read `.agents/skills/yen-video/SKILL.md` before making or publishing one (Claude Code entry: `.claude/skills/yen-video/SKILL.md`). One run makes one video and stops when the owner has seen it. Each video needs its own yes from the owner before it goes online.

---

# Web/UI rules (from the 2026-11-19 decision; its Yên Lab priority was superseded on 2026-12-22)

The owner **stopped the Yên Phaser 2D game initiative** and replaced its priority with a lightweight **Yên Lab Beta** page linked from the Yên website, offering optional, evidence-informed interactive calming tools. Do **not** autonomously resume the Phaser roadmap, build sprites, or run continuous game delivery.

**Required for website/UI work:** read `DESIGN.md`, `.agents/skills/yen-ui-craft/SKILL.md`, and its QA checklist before changing the homepage, Yên Lab UI, typography, CSS, web animations or responsive behavior. Claude Code can discover the equivalent entrypoint in `.claude/skills/yen-ui-craft/SKILL.md`. Keep the existing static site and its brand identity; do not introduce heavy UI frameworks by default. Check visual behavior in real browsers and never claim a production deploy without verifying its commit/URL.

Well-being mini tools must have clear start/stop, accessible reduced-motion fallback and no unauthorized health-data capture. Scientific references support only the underlying techniques unless the custom game itself has been tested.

## Archived Yên Lab coordination (stopped 2026-12-22; applies only if the owner reactivates the Lab)

Use one coordinator agent for the active Yên Lab roadmap. The coordinator reads live issues/PRs and `docs/yen-lab/ops/roadmap.json`, selects work whose dependencies are satisfied, and assigns separate file ownership to implementation and independent QA agents. Keep integration, status reconciliation and release decisions with the coordinator; avoid concurrent edits to shared roadmap files.

During an active session, continue from one completed ticket to the next eligible ticket without asking the owner to repeat the prompt. Each implementation prompt session must complete at least one real roadmap ticket against its acceptance criteria, record actual tests/PR/SHA evidence and close it on GitHub. Do not create artificial tickets or close incomplete work to satisfy the minimum. If all eligible work is externally blocked, document the specific blocker and completed investigation honestly.

For source changes: branch → implement → independent review and relevant tests → PR → green CI → merge. User-facing release tickets additionally require actual browser checks and exact production SHA/URL. A docs-only foundation ticket does not imply a runtime release. Reconcile issue state and roadmap status after integration.

The owner separately authorized a background coordinator on 2026-11-19. The enabled task “Điều phối Yên Lab” resumes the loop hourly (the supported maximum frequency), using live repository state and the same acceptance/release gates. Check active runs and open PRs before assigning work to avoid overlapping mutations. Scheduled execution is not an always-running process and an enabled task is not proof that a run succeeded. Do not create additional schedules, paid jobs or services without a new request. Preserve the stopped Phaser initiative.

---

# Yên repository agent instructions

## Art-direction gate (required)

Whenever a task touches Yên 2D sprites, character art, props, backgrounds, sprite sheets, camera/world scale, effects, lighting, textures or animations, **read and apply `.agents/skills/yen-sprite-style/SKILL.md` before editing assets**.

Use the real role PNG sprite sheets as the visual canonical reference. Do not assume that "anime", "warm palette", or technically valid SVG/vector assets will match the existing painted chibi characters.

Never mark game art as visually approved based only on successful unit tests or use the project owner's name as a reviewer without an actual explicit review.

Create an actual contact sheet with at least two reference character poses and each new prop at runtime scale, record visual-review evidence and the actual reviewer identity. The owner explicitly delegated artwork self-review on 2026-11-16 ("ưu tiên tự duyệt artwork trước tôi sẽ kiểm tra sau"): Codex may review and integrate art before owner inspection. Record reviewerType=agent, reviewAuthority=user-delegated and ownerReviewPending=true; never impersonate human signoff.

For user-facing gameplay changes, a GitHub PR is **not** a finished production release. Verify exact commit and READY status of the production target, provide the playable URL, or explicitly report deployment blocked.

## Visual novel scene-composition rule (visual novel stopped 2026-12-22; applies only to fixes on published scenes)

For all work on `/tinh-huong/campaign/` or future illustrated `Một Tháng Không Yên` scenes, **read `.agents/skills/yen-visual-novel-staging/SKILL.md` and `docs/visual-novel/SCENE-SPATIAL-RULES.md` before positioning characters or props**. Cục Yên, employees and customers must stand on the painted floor; coffee equipment and receipts require a painted support surface. Layout coordinates are physical *contact anchors*, not arbitrary image centers. Use `tinh-huong/campaign/scene-composition.mjs` as the source of truth for roles, z-order and furniture-relative y positions, and run `tests/yen-campaign-scene-composition.test.mjs` plus visual browser QA. Do not add prop manipulation to this choice-driven visual novel or treat a reused archived art asset as an instruction to resume Phaser.

## Visual novel epic coordination (#218)

**Stopped 2026-12-22; only if the owner reactivates it:** to continue the 30-day visual novel (VN-P01..P05, VN-F05, VN-F06), use the `vn-coordinator` skill (`.agents/skills/vn-coordinator/SKILL.md`; Claude Code entry `.claude/skills/vn-coordinator/SKILL.md`). It picks work with `node tools/vn-next-work.mjs --gh`, runs one day per PR through the role agents in `.claude/agents/vn-*.md` (writer → independent continuity review → art gaps + wiring → staging → independent QA → release), and alone changes `episodes.json`, the roadmap and issue state. Ticket order and file ownership: `docs/visual-novel/ops/roadmap.json`.

## Limits for automated sessions

Automated sessions are allowed to advance safe, preapproved engineering tasks, tests and GitHub issues without repeated prompts. Account upgrades, external payments, production provider/domain changes, personal-data collection still require actual user authorization. Delegated agent art review is authorized; later owner inspection must remain honestly marked pending.
