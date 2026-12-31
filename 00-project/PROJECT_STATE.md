# Project state

**A1 Chapter 3 · December 31 review.** [Reconcile the L05 candidate](handoff/CONTINUE-COURSE-AUTHORING.md#6-reconcile-l05-before-authoring) before starting the checkpoint. Owner acceptance and audio recovery checks remain open. The earlier status below covers other work.

Updated 1 Dec 2026 (Claude Code; testing policy revised: content gets quick validation only, the owner does visual testing, chapter regression at chapter acceptance; Chapter 1 and Chapter 2 Batches A (v1.1) and B (v1.0) accepted; Batch C (L10, L11) with the Information Board implemented, pending review; testing policy approved). The history before consolidation is in `history/2026-10-27-before-consolidation/PROJECT_STATE.md`.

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
- **A1 Chapter 1, Stage 7B.3 (28 Nov): all seven lessons authored** in the Architecture v1.1 order (L01, L02, L05, L03, L06, L07, checkpoint L04). Batches 1 and 2 were approved with corrections; batch 3 (L07, L04) awaits the owner's full Chapter 1 review. Approved along the way: `role` on scripted role-plays (no AI service; learner-facing "Role-play"), scored items take one attempt, retries after "not yet" are practice. Report: `imports/2026-11-28-chatgpt-a1-c01-stage07b3-briefs/IMPLEMENTATION_REPORT.md`. The batch-by-batch record is in `history/2026-11-29-before-lx-batch-a/PROJECT_STATE.md`.
- **LX Design Audit v1, Batch A (29 Nov), pending owner/ChatGPT review.** ChatGPT's audit of the eight lessons (149 screens) is in `imports/2026-11-28-chatgpt-lx-design-audit-v1/source/`; it replaces the earlier "redesign independently" instruction.
  - **Implemented:** L05, L03 and L06 as specified. Two new preview capabilities: `scene_sequence` (L05-S02, L06-S02) and `pattern_explorer` (L03-S13, L06-S08). Also `language_card.facts`, `cue.image`, `role` on `ai_setup`, scenario support text, a preview image adapter (`demo/assets/images/`, temporary pictures), and one-column three-speaker dialogues. L05 order changed (S26 after S11); ids, the scenario id and all accepted answers are unchanged. Nora was added to the C01 cast.
  - **Checks:** see the report. The 444 answer tests are unchanged and pass. The reference lessons are unchanged.
  - **Report and migration:** `imports/2026-11-28-chatgpt-lx-design-audit-v1/IMPLEMENTATION_REPORT.md`. **Packs:** `review-packs/A1-C01-L05.zip`, `L03`, `L06` (with before/after sheets).
  - **Not started:** Batch B (L02, L07, L04: speaker reveal, checkpoint evidence rules), until Batch A is reviewed.
- **A1 CHAPTER 1 ACCEPTED (owner, 29 Nov 2026)** as a reviewed educational chapter in the standalone preview, pending final artwork, audio verification, learner testing and production integration. Snapshot: `accepted/A1-C01-v1.0/` (7 lessons, chapter, 454 tests, contracts, fingerprints, limitations). Final correction: L02-S10 neutral end message (approved). After it: validator 0 errors with 454/454, `lx_checks` 233/233 (with two skip checks), `lesson_checks` L02 10/10, snapshot identical to the live files (`imports/2026-11-28-chatgpt-lx-design-audit-v1/validation-2026-11-29-final/`). No further redesign pass.
- **LX Batch A reviewed, Batch B done (29 Nov), approved.** The owner approved `scene_sequence` and `pattern_explorer` and asked for focused refinements:
  - L05-S14: a two-speaker model, too = أيضًا;
  - L05-S15: fresh audio;
  - L03: no heart in the picture, S19 compact, per-friend contrast, setup help hidden;
  - L06-S08: "Also correct" per pair;
  - missing pictures collapse.

  Batch B followed:
  - **L02:** speaker reveal in S10 and S11, the "Meet someone" set, S12 shorter;
  - **L07:** S05 two scenes, S11 new audio, S13 with four moves and the reveal, new order;
  - **Checkpoint L04:** conversation first, the "Later" divider, Leo hidden until his introduction, S09 with Nora, the new result wording and fresh attempts.

  **Checks:** answer tests 454/454 (changed fixtures recorded). **Report:** `imports/2026-11-28-chatgpt-lx-design-audit-v1/IMPLEMENTATION_REPORT_REVIEW_AND_BATCH_B.md`.
- **LX reset (owner, 30 Nov 2026):** `imports/2026-11-30-chatgpt-c02-lx-reset-v1/`.
  - **Standards:** Learning Experience Design Standards adopted as `authoring/standards-v2/AMENDMENT-2026-11-30-LEARNING-EXPERIENCE-DESIGN.md`. An approved experience design is required before a lesson's JSON; it is linked from AGENTS, the authoring kit (and its ChatGPT zip) and the QA notes.
  - **Shared renderer:** compact perspective scene; compact listening player (`ListeningChoicePlus`) for audio choices, with the same behaviour.
  - **Shared audio:** approved and implemented (`group.mode` "listening" + `group.source`; contract in `plans/SHARED_AUDIO_COMPREHENSION_PROPOSAL.md`; example `#/fixture/listening-group`; `listening_checks.mjs` 51/51). No course lesson uses it yet.
  - **Not implemented:** the audit's screen-level findings (owner decisions). L12 waits for its experience redesign.
- **C02 focused revision v1 (1 Dec 2026), imported, pending owner review:** context before vocabulary in L06 (S30 with the owner's Mia/Maya revision, S31, S17 first), L03 (S16 first) and L08 (S28); the location move as recognition (L03 S45/S46, L08 S29/S30). No answer changes. `imports/2026-12-01-chatgpt-c02-focused-revision-v1/`. The principle is in the guidelines §5.
- **A1-C02 Batch C (30 Nov 2026), implemented, pending independent review:** L10 "Asking About Another Person" (23 screens) and L11 "Asking About a Group" (20), from ChatGPT's design (`imports/2026-11-29-chatgpt-a1-c02-batch-c-design-v1/IMPLEMENTATION_REPORT.md`). **Owner review (1 Dec 2026): KEEP + IMPROVE, eight small content edits applied** (L10-S04/S07/S14/S18, L11-S03/S04/S14/S17; ids, boards and accepted answers unchanged; `00-project/imports/2026-12-01-owner-review-l10-l11/`). ChatGPT's educational review is passed; the automated browser acceptance checks are skipped (owner, 1 Dec 2026). **Acceptance awaits the owner's manual review and confirmation**; then snapshot them.
  - **Information Board** (approved preview extension of `guided_exchange`): hidden facts appear only with their authored reply; a skip reveals "with help"; current group; read-only two-card list. Backlog 9i.
  - **Tests:** 29 new entries (283 matcher + 32 guard cases); `c02c_checks.mjs` 277 checks.
  - **Final candidate:** a Level 4 regression (`validation-2026-11-30/level4/`).
  - **Packs:** full `review-packs/A1-C02-L10.zip` and `A1-C02-L11.zip`.
- **A1-C02 Batch B ACCEPTED (owner, 30 Nov 2026):** snapshot `accepted/A1-C02-batch-b-v1.0/` (L08, L07, L04, L09; 93 screens).
  - **L08 fix:** S02/S08 no longer give Maya and Mia a shared Egyptian origin; S11's practice roles are fictional visitors. Level 2 run, then the delta pack `review-packs/A1-C02-L08-delta.zip`.
  - **Chapter metadata:** approved, with the nine completion objectives.
  - **Topics:** the Personalised Vocabulary Explorer requirements are accepted (documentation only).
- **Testing and review-pack policy (owner, 30 Nov 2026):** `authoring/TESTING_POLICY.md`.
  - Four levels chosen by the change: `tools/run_checks.mjs` with the impact map `tools/test_impact.json`.
  - Parallel runs, with failed suites rerun alone and recorded (FLAKY is never a pass).
  - One complete regression on the final candidate; full regression as the acceptance gate.
  - Full vs delta review packs (`review_pack.mjs --delta`).
- **A1-C02 Batch C design received (30 Nov 2026; history, implemented the same day):** `imports/2026-11-29-chatgpt-a1-c02-batch-c-design-v1/` (L10 23 screens, L11 20 screens, the proposed Information Board extension). Not implemented until the owner accepts the Batch B fixes and approves the Information Board.
- **A1-C02 owner review of the refactor and Batch B v1.1 (29–30 Nov 2026):** `imports/2026-11-29-owner-review-c02-refactor-and-batch-b-v11/`.
  - **Approved:** the vocabulary policy (26 core / 8 optional); L02/L03 (snapshot `accepted/A1-C02-batch-a-v1.1/`); the group-perspective and practice-card contracts; L04's content; L09's focus.
  - **Fixed:** L08-S05 (Arabic labels), S12 (explanation), S14 (the learner is in the group); L09-S27 (Teachers + Room B), S31 (Visitor A/B in Room A); the About badge is الحديث عن.
  - **Chapter:** now titled "Getting to Know People", with new can-do, goal and completion. The checklist was rewritten by Claude, for confirmation.
  - **Records:** the Personalised Vocabulary Explorer is in the Topics backlog; the character-consistency amendment (`standards-v2/AMENDMENT-2026-11-29-CHARACTER-CONSISTENCY.md`) is in force.
  - **Tests:** 803 matcher + 39 guard cases.
  - **Packs:** delta packs `review-packs/A1-C02-L08-delta.zip`, `L09-delta`, `L04-delta`; a full `A1-C02-L07.zip` (unchanged, first review).
- **A1-C02 topic-policy refactor and Batch B v1.1 (owner, 29 Nov 2026), history; reviewed 29 Nov):** `imports/2026-11-29-chatgpt-a1-c02-topic-refactor-v1/IMPLEMENTATION_REPORT.md`.
  - **Policy:** essential vocabulary in the course, broader topic vocabulary in a future optional Topic Explorer.
    - The amendment is `authoring/standards-v2/AMENDMENT-2026-11-29-VOCABULARY-SCOPE.md`.
    - C02 now has 26 core lexical targets and 8 optional topic words.
    - The Topic Explorer is deferred: "Future: generalised Topics" in `plans/ENGINE_IMPROVEMENTS_FOR_APP.md`, references in `plans/topics/`.
  - **Lessons:**
    - L02 has 22 screens and L03 has 32, from ChatGPT's candidates; the accepted v1.0 snapshot is unchanged, and its status file marks them revised.
    - Batch B v1.1 supersedes v1: L08 27, L07 33 (unchanged), L04 15, L09 18.
    - 33 retired activities are archived; L01, L06 and Chapter 1 are untouched.
  - **Tests:** 792 matcher cases and 39 guard cases; the retired and changed fixtures are recorded.
  - **Packs:** `review-packs/A1-C02-L02.zip`, `L03`, `L08`, `L07`, `L04`, `L09`.
- **A1-C02 Batch B v1 implemented (29 Nov 2026, history; superseded by v1.1 the same day):** from ChatGPT's Stage 7B.4.2 Batch B design (`imports/2026-11-29-chatgpt-a1-c02-batch-b-design-v1/`, `BATCH_B_DESIGN.json` controls).
  - **Lessons:** L08 "Talking About Us" (5), L07 "Talking About Nationalities" (6), L04 "Talking About Another Person" (7; the legacy lesson is archived, retired ids not reused, no migration discrepancy) and L09 "Introducing a Group" (8, with Milestone 2 unscored): 113 screens.
  - **New preview capabilities, pending approval:**
    - the multi-participant perspective in `pattern_explorer` (2–4 people, groups, listeners, referent; badges with their required Arabic);
    - `role.title` ("Practice card");
    - `role` on `text_input`.
  - **Cast:** Nora and Eli join the C02 cast.
  - **Guard:** it already covered "Yes, we're.".
  - **Tests:** 440 new matcher cases (275 from seeds) and 21 guard cases; validator 0 errors.
  - **Report and review points:** `IMPLEMENTATION_REPORT.md` (the review points include recurring names whose practice-card facts change, e.g. L09-S21/S22).
  - **Packs:** `review-packs/A1-C02-L08.zip`, `L07`, `L04`, `L09`.
  - **Next:** Batch C waits for that review.
- **A1-C02 BATCH A ACCEPTED (owner, 29 Nov 2026):** L02, L06 and L03, with the profile, visitor-card, perspective and pairs presentations, per-turn instructions and the preview short-answer guard (with its limitations).
  - **Snapshot:** `accepted/A1-C02-batch-a-v1.0/` (lessons, 366 + 18 answer cases, contracts, records, validation, limitations, fingerprints).
  - **At acceptance:** validator 0 errors, with 421/421 + 18/18 for the chapter and 366/366 + 18/18 for the batch.
  - **Earlier on the review build:** `c02_checks` 440/440 and `lesson_checks` 32/32.
  - **Legacy L04/L05:** the position-only change is approved; their content is not.
  - **Next:** Batch B, but only from ChatGPT's designs.
  - **Deferred** (backlog 9g): the open place slot, transcript-based assessment and the production matcher changes.
- **A1-C02 Batch A review round (29 Nov, history): conditionally approved; refinements applied.**
  - **Explorer layouts:** profile and visitor card; perspective with participants, the speaker marked and an arrow.
  - **L02:** S24 pairs; S39 with per-turn instructions.
  - **L06:**
    - S02 is now a dialogue;
    - S25 has the options Student / Teacher;
    - S27 turns revised (either order accepted).
  - **L03:**
    - S14 pairs, S27 labelled doors, S28 perspective;
    - S42 and S17 simplified;
    - S36/S37 per-turn instructions.
  - **Short-answer guard** in the preview.
  - **Legacy L04/L05** positions set to 7/13, so the chapter has 0 validator errors.
  - **Report:** `imports/2026-11-29-chatgpt-a1-c02-batch-a-design-v1/IMPLEMENTATION_REPORT_REVIEW.md`.
- **A1-C02 Batch A (29 Nov), first implementation (history).** From ChatGPT's Stage 7B.4.2 design: **L02** "Talking About Your City and Country" (32 screens), **L06** "Talking About Your Role" (29, new) and **L03** "Checking Personal Information" (33); 13 new lexical targets, each taught and individually recalled.
  - **Archive:** the old L02/L03 (residence, language, scenario A1-C02-AI-01) is in the chapter's `archive/`.
  - **Manifest:** the chapter lists the 13 v1.1 lessons; the old L04/L05 keep positions 4/5 (two validator errors, owner decision).
  - **Preview:** `pattern_explorer` extended for profiles and perspective; 19 temporary picture placements mapped (11 supplied SVG files in 14 placements, plus 5 flag emoji).
  - **Report:** `imports/2026-11-29-chatgpt-a1-c02-batch-a-design-v1/IMPLEMENTATION_REPORT.md`. **Packs:** `review-packs/A1-C02-L02.zip`, `L06`, `L03`.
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
