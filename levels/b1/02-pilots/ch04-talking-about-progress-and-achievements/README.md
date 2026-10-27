# B1-C04 — The Six-Week Challenge (R4, 27 Oct 2026)

**Status:** whole-chapter rebuild, pending owner review. Not approved, not imported into the app, no learner evidence.
Folder name and lesson IDs are unchanged; the chapter was titled “Talking About Progress and Achievements” before R4.

One connected story: friends at a community centre each learn one new thing in six weeks and show it at a Show & Share evening.
The learner follows one guided challenge (baking bread) and uses their own real or imagined challenge in the open tasks.

| Lesson | Week | Learning need | Screens |
|---|---|---|---|
| L01 Have You Ever Tried It? | 1 | life experience: Have you ever…? / I’ve never… | 15 |
| L02 What Happened That Time? | 2 | from experience to one occasion in the past | 13 |
| L03 What Have You Finished So Far? | 3 | already / just / yet / so far | 12 |
| L04 How Long Have You Done It? | 4 | for / since; know, have, own, believe without -ing | 12 |
| L05 Sharing a Progress Update | 5 | read and write an update: now → one moment → next | 10 |
| L06 Comparing Our Progress | 6 | conversation that changes time; reactions | 9 |
| L07 Show & Share: Chapter 4 Checkpoint | 6 | transfer with a new person and new facts | 7 |

Files:
- `data/` — lesson JSON (source of truth). Uses the app’s `lc-lesson/0.2` shape plus proposed types and fields listed in `tools/proposed_lc_extensions.ts`; see `demo/app/src/proposed-screens/README.md`.
- `source/full_lesson_content_r4.md` — readable script, generated from `data/` by `source/render_lesson_script.py`.
- `source/teaching_and_evidence_map_r4.json` — prerequisites, where each item is introduced, practised, retrieved and transferred, and what is not evidenced.
- `source/answer_tests_r4.json` — natural learner answers checked against the app’s real matcher.
- `source/author_c04_r4.py` — writes `data/` and is kept in sync with it. Edit the script and rerun it, then rerun `render_lesson_script.py`. It overwrites `data/`, so don't hand-edit the JSON unless you stop using the script.

Check (technical only): from the LanguaCinema `server/` folder run
`TS_NODE_PROJECT=$PWD/tsconfig.json npx ts-node --transpile-only <curriculum>/tools/validate_with_app.ts <this folder>/data --tests <this folder>/source/answer_tests_r4.json`.

Earlier versions (original drafts, R2, R3) are in `00-project/backups/2026-10-27-b1-c04-before-r4/` and git history. Review: `00-project/reviews/2026-10-27-claude-reset/review.md`.
