# Project state

Updated 27 Oct 2026 (Claude Code). The history before consolidation is in `history/2026-10-27-before-consolidation/PROJECT_STATE.md`.

## Where things stand

| Course | Content | App validator (27 Oct) | Teaching quality |
|---|---|---|---|
| EN A1 | 28 chapters, 148 lessons | 18/28 chapters clean; 36 errors | Best base. Needs thicker scenes, personal turns, fixes to bolt-ons and the mission. |
| EN A2 | 27 chapters, 149 lessons | 7/27 clean; 99 errors | Rich teaching, but most lessons have a quiz tail and the C27 mission is a template. |
| EN B1 | 25 chapters, 157 lessons | C04 clean; the other 24 fail (about 2,600 errors) | **C04 rebuilt (R4), pending owner review.** C01 is a good base. Everything else is a thin template and needs a rebuild. |
| EN B2 | 24 chapters planned; C01–C04 drafted (27 lessons), 125 outlines | 0/4 clean | Same thin template; rebuild after B1. |
| EN C1 | 22 chapters, 140 outlines | — | Design only. |
| DE A1 | Locked syllabus; C01 pilot, 5 lessons | C01 clean (4 warnings) | Not reviewed this session. A2–C1 not started; the reference collection is incomplete. |

The validator figures are technical import checks only. There is no learner evidence for any level.

## Latest work (27 Oct 2026)

- **Audit** of real lessons, the app contract and the old demo: `reviews/2026-10-27-claude-reset/review.md`, with raw evidence in `audit_findings_raw.md`.
- **B1-C04 “The Six-Week Challenge” rebuilt:** 7 lessons, 78 screens, one story.
  - App validator: 0 errors, 0 warnings. 204 answer tests pass through the app matcher.
  - Know/own/believe obligation closed in L04.
  - Chapter renamed from “Talking About Progress and Achievements” (near-match to a Busuu title); IDs kept.
  - Backup: `backups/2026-10-27-b1-c04-before-r4/`.
- **Preview rebuilt** (`demo/`) on the real app player components, with three proposed screen types: `reply_choice`, `open_response` and `dialogue.listen_first`. The old ChatGPT workbench is in `backups/2026-10-27-legacy-demo-workbench/`.
- **Preview re-synced with the app's redesign (31 Oct).** It now uses the app's ExperienceProvider, its new player, and its tokens and dark theme. This fixed the `useExperience must be used within ExperienceProvider` crash. See `demo/README.md` § Keeping the preview in step with the app.
- **State files consolidated** (this file, START_HERE, WORK_QUEUE, AGENTS.md).
- **Owner review notes on L01 handled** (`notes/languacinema-review-notes-2026-10-27.json`): L01 is now 15 screens, with new S07A and S10A and unchanged IDs otherwise. New `word_forms` type, completed states, honest speech/typing notes, and a neutral open-response state. See `reviews/2026-10-27-claude-reset/owner_notes_b1_c04_l01.md`. On 28 Oct the owner said L01 is right, and the same fixes were applied to matching screens in L02–L06. 200 answer tests pass. Then the L02 notes (28 Oct) were applied, with redundant ones skipped. New proposed field `notice.examples[].label`; open-response "spotted" messages now say only what was detected.

## Latest (27 Nov 2026)

- **The app moved to a new learning engine (13 Nov).** It converts our `lc-lesson/0.2` files to its `lc-lesson/1` with `npm run content:convert`; the old course player is gone. The preview is pinned to the app's last old-player commit (2fa540f) so it keeps building.
- **Authoring kit** (`00-project/authoring/`): the lesson format, `SCREEN_TYPES.md` (generated, real examples), and ChatGPT prompts to create, review and revise lessons and to propose new screen types.
- **Tools:** `tools/import_lesson.mjs` imports outside lessons and validates first. `demo/app/scripts/review_pack.mjs` makes a PDF, Markdown and screenshots per lesson or chapter. The reviewer panel has a "Download lesson content" button.
- **Open decision for the owner:** keep reviewing in the pinned preview, or move the preview onto the new engine, which needs converted lessons and engine-side activities for the proposed screen types.

## Owner decisions (27 Oct 2026)

- New screen types may be added freely in the demo. The owner will port them, and the matcher contraction fix, to the app after all lessons are finished. Don't change the app until then.
- No generated audio: the preview uses the browser voice for every chapter. 226 B1-C04 lines were voiced once via edge-tts before this instruction arrived; all the files were deleted and never embedded.

## Waiting on the owner

- Feedback on B1-C04 R4 after testing the demo: story, pace, difficulty, practice, correction, personal tasks, checkpoint.

## Known blockers and risks

- **A1 copies are out of sync:** the pilot data and the canonical import bundle differ in 68 ids. The app's bundled copy is an older snapshot.
- **The matcher lacks contractions** (I've, haven't, hasn't, didn't, …). Every B1+ pattern must list both forms.
- **Missing source originals:** the source books/PDFs, `original_b1_full_course_content_dataset.json` and German A2–C1 references. Originality checks are title/label-level only.
