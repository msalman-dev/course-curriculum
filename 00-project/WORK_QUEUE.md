# Work queue

Updated 29 Nov 2026. Earlier queues are in `history/2026-10-27-before-consolidation/WORK_QUEUE.md` (historical; B2 C05–C08 bulk production is cancelled).

## Now

1. **Owner review of B1-C04 R4.** Play it in `demo/index.html` and collect notes from the reviewer drawer (Export notes). Revise the chapter from that feedback.
   Files: `levels/b1/02-pilots/ch04-talking-about-progress-and-achievements/data/*.json`. After editing, run `source/render_lesson_script.py` and `tools/validate_with_app.ts` (with `source/answer_tests_r4.json`), then rebuild the preview.

2a. **A1 Chapter 1: accepted (29 Nov 2026), final L02-S10 correction verified.** Snapshot `accepted/A1-C01-v1.0/`. Remaining: final artwork, audio verification, learner testing, production integration (all outside current scope). Keep it stable: run `tools/check_accepted_snapshot.sh 00-project/accepted/A1-C01-v1.0` and the regression suites after any shared-renderer change.

2b. **A1 Chapter 2, Batch A (L02, L06, L03): accepted (29 Nov 2026).** The snapshot is `accepted/A1-C02-batch-a-v1.0/`; check it with `tools/check_accepted_snapshot.sh`.
   - **Legacy L04/L05:** the positions (7, 13) are approved, but the content isn't and still awaits revision.
   - **Chapter 2 Batch B (L08, L07, L04, L09): implemented 29 Nov, waiting for independent educational review** (`imports/2026-11-29-chatgpt-a1-c02-batch-b-design-v1/IMPLEMENTATION_REPORT.md`, four packs). Then apply the review. Don't start Batch C (or author later C02 lessons) before that and before ChatGPT's designs arrive.
     - Reuse the approved capabilities where they fit, with no fixed screen sequence.
     - After changes, run the validator with `tests/answer_tests_A1-C02.json`, `c02_checks.mjs`, `lesson_checks.mjs`, both snapshot checks and the reference checks.

## Next, after the owner's feedback on C04

2. **B1 C01–C03 rebuild in the approved pattern.** C01-L02 is a good base. Keep the IDs, back up first, and give each chapter its own story. Validate each chapter, add answer tests, then rebuild the preview.
3. **B1 C05 onward, one chapter at a time.** Each rebuilt chapter must retrieve earlier B1 language inside new situations.

## In parallel (independent of the C04 decision)

4. **Make A1 and A2 pass the app validator.**
   - Add `near_misses` everywhere and fix the A1-C03-L07, A1-C06-L02 and A1-C07-L03 fields.
   - Fix the A2 legacy branch and completion fields.
   - See `reviews/2026-10-27-claude-reset/audit_findings_raw.md` §1.6.
5. **Reconcile the A1 pilots with `00-canonical/a1_canonical_import_bundle_v2` field by field** (68 ids differ), then propose a re-sync of the app's bundled copy.
6. **A1/A2 teaching fixes,** in this order:
   - fix the listening items without audio (A1-C03-L03-S08, A2-C14-L01-S03, A2-C24-L05-S03; check A2-C12-L04-S06);
   - remove A2's quiz tails;
   - split A1-C09-L02;
   - rebuild the A2-C27 and A1-C28 missions as recycled-language scenarios;
   - add optional personal turns and slightly thicker scenes.

## Later

7. Rebuild B2 C01–C04, then write the remaining B2 and C1 content.
8. German A2–C1: own syllabus and progression. The reference collection is incomplete, so record the gaps rather than invent sources.
9. Only after content stabilises: course audio via the app pipeline; images stay deferred.

## Rules for every batch

- Validate with the app, test answers, and keep the learner text free of system language.
- Back up before replacing anything, then update this file and `PROJECT_STATE.md`.
- No quota on lesson counts.
