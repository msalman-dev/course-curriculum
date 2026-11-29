# Project state

Updated 28 Nov 2026 (Claude Code). The history before consolidation is in `history/2026-10-27-before-consolidation/PROJECT_STATE.md`.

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
- **A1 Unit 1 pilots → reference lessons v1.0 (28 Nov).** The full step-by-step record is in `history/2026-11-28-before-standards-v2/PROJECT_STATE.md`.
  - ChatGPT's v1.2 pilots were imported: A1-C01-L01 and A1-C02-L01.
  - The engine spec v1 preview features were added: groups, matching, `localizations`, `role`, `cue`, highlights, `lead_first` and `target_language.supporting`.
  - Two owner review rounds were applied. Both lessons are now **approved and frozen**: `reference-lessons/v1.0/`, with SHA-256 fingerprints and 84 answer tests. All 45 v1.2 ids are kept.
  - `tools/check_reference_lessons.sh` passes. ChatGPT's chapter plan (architecture v1.1) is not imported, and the current chapter files are unchanged.
  - **Main-app integration is deferred** (owner, 28 Nov). The backlog is `plans/ENGINE_IMPROVEMENTS_FOR_APP.md`.
- **Content Authoring Standards v2 adopted (28 Nov).** The files are in `authoring/standards-v2/`, unedited, with hashes. The review against the technical contract is in `imports/2026-11-28-chatgpt-authoring-standards-v2/README.md`.
  - **What decides what:** the guidelines are the educational standard, `SCREEN_TYPES.md` and `LESSON_FORMAT.md` are the technical contract, and the reference lessons are examples of quality, not a screen sequence.
  - **Our docs fixed where the guidelines were right:**
    - the full contraction list;
    - no images on letter-suffixed screens;
    - `near_misses` only on typed or spoken answers;
    - the untested proposed types flagged.
  - **Prompts:** create, review and revise now work from the brief and the checklist, and review packs include the guidelines and the checklist.
  - The Chapter 1 specifications and the Stage 6C.4 spec arrived with the handoff below.
- **Owner decisions (28 Nov):** Architecture v1.1 is the approved Unit 1 curriculum: C01 has 7 lessons and C02 has 13. New screen types or fields need a proposal and approval; existing capabilities are free to use. The handoff is in `imports/2026-11-28-chatgpt-a1-unit01-authoring-handoff/` (spec, architecture, C01 briefs; hashes verified).
- **Stage 7B.3 batch 1 authored (28 Nov), pending educational review:**
  - **A1-C01-L02** "Asking Someone’s Name" has 15 screens: S01–S11 kept, S12–S15 new.
  - **A1-C01-L05** "Asking How Someone Is" has 28 screens, at position 3.
  - **C01 manifest:** now in the v1.1 order (backup `backups/2026-11-28-before-c01-batch1/`). L03 is at position 4 and L04 at 7. L06 and L07 aren't written yet, so they show as missing-file warnings.
  - **Checks:** validator 0 errors, 173/173 new answer cases, 20/20 browser checks, reference regression clean.
  - **Review packs:** `review-packs/A1-C01-L02.zip` and `A1-C01-L05.zip`.
  - **Report:** `imports/2026-11-28-chatgpt-a1-c01-stage07b3-briefs/IMPLEMENTATION_REPORT.md`.
  - **Fixed along the way:** the import tool could overwrite another lesson's file; shared notes in sets repeated when support text was on; English inside Arabic support text lost its punctuation.
- **Batch 1 approved with corrections; batch 2 authored (28 Nov):**
  - **L02 corrected:** S14 now requires the learner to give a name *and* say Nice to meet you.
  - **L05 corrected:** recall order changed, pronunciation moved into the first cycle, Thanks recall next to its card, new S26 prompt, S24 Arabic as set by the owner, *I'm fine, too* with audio.
  - **Chapter manifest:** its can-do, learner goal and checklist now follow v1.1.
  - **L03 "Introducing a Friend" (15 screens):** S07–S10 archived for L07 in `archive/`. The learner introduces a friend and uses both L02 roles.
  - **L06 "Correcting a Mistaken Name" (14 screens):** new.
  - **Checks:** chapter validator 0 errors, 301/301 answer cases, 38/38 browser checks, reference regression clean. L03's old error is gone.
  - **Review packs:** L02, L05, L03, L06 in `review-packs/`, each with validation results, the report, the brief, the QA checklist and wrong-answer screenshots.
  - **Open:** scenarios have no pinned role card. Fine for L03; decide before the checkpoint (L04).
- **Batch 2 corrected and batch 3 authored (28 Nov); all seven C01 lessons exist:**
  - **L03:** S06 now requires *This is my friend, Leo*.
  - **L06:** S05 meaning, new S07 listening, an extra S08 example, S10 feedback.
  - **L07 "Finishing a Conversation" (17 screens).**
  - **Checkpoint L04 (11 screens):** scenario A1-C01-AI-02 in two phases with eight required moves; scoring 10/20/20/50.
  - **Approved and documented:** the role card on scripted role-plays (`ai_conversation`).
  - **Preview fixes:** scored speaking takes one attempt; retries are practice and keep first-attempt evidence.
  - **Checks:** validator 0 errors, 444/444 answer cases, 48/48 lesson browser checks, 19/19 checkpoint checks, reference regression clean.
  - **Review packs:** L03, L06, L07, L04.
  - **Report:** `imports/2026-11-28-chatgpt-a1-c01-stage07b3-briefs/IMPLEMENTATION_REPORT.md`.
  - **Next:** the owner's full educational review of all seven C01 lessons.
- **Open decision for the owner:** keep reviewing in the pinned preview, or move the preview onto the new engine, which needs converted lessons and engine-side activities for the proposed screen types.

## Owner decisions (27 Oct 2026)

- New screen types may be added freely in the demo. The owner will port them, and the matcher contraction fix, to the app after all lessons are finished. Don't change the app until then.
- No generated audio: the preview uses the browser voice for every chapter. 226 B1-C04 lines were voiced once via edge-tts before this instruction arrived; all the files were deleted and never embedded.

## Waiting on the owner

- Feedback on B1-C04 R4 after testing the demo: story, pace, difficulty, practice, correction, personal tasks, checkpoint.

## Known blockers and risks

- **A1 copies are out of sync:** the pilot data and the canonical import bundle differ in 68 ids. The app's bundled copy is an older snapshot.
- **The matcher expands only 14 contractions** (I'm, you're, what's, it's, that's, he's, she's, we're, they're, don't, doesn't, isn't, aren't, can't). Every other one (name's, I've, haven't, didn't, …) must be listed in both forms.
- **Missing source originals:** the source books/PDFs, `original_b1_full_course_content_dataset.json` and German A2–C1 references. Originality checks are title/label-level only.
