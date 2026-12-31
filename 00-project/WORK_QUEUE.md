# Work queue

**A1 Chapter 3 · December 31 review.** [Reconcile the L05 candidate](handoff/CONTINUE-COURSE-AUTHORING.md#6-reconcile-l05-before-authoring) before starting the checkpoint. Owner acceptance and audio recovery checks remain open. The earlier queue below covers other work.

Updated 29 Nov 2026. Earlier queues are in `history/2026-10-27-before-consolidation/WORK_QUEUE.md` (historical; B2 C05–C08 bulk production is cancelled).

## Now

1. **Owner review of B1-C04 R4.** Play it in `demo/index.html` and collect notes from the reviewer drawer (Export notes). Revise the chapter from that feedback.
   Files: `levels/b1/02-pilots/ch04-talking-about-progress-and-achievements/data/*.json`. After editing, run `source/render_lesson_script.py` and `tools/validate_with_app.ts` (with `source/answer_tests_r4.json`), then rebuild the preview.

2a. **A1 Chapter 1: accepted (29 Nov 2026), final L02-S10 correction verified.** Snapshot `accepted/A1-C01-v1.0/`. Remaining: final artwork, audio verification, learner testing, production integration (all outside current scope). Keep it stable: run `tools/check_accepted_snapshot.sh 00-project/accepted/A1-C01-v1.0` and the regression suites after any shared-renderer change.

2b. **A1 Chapter 2.**
   - **Batch A (L02, L06, L03): accepted.** The revised L02/L03 were accepted by the owner (29 Nov 2026) in `accepted/A1-C02-batch-a-v1.1/`; v1.0 stays as the record. Check both with `tools/check_accepted_snapshot.sh`.
   - **Batch B (L08, L07, L04, L09): accepted** (owner, 30 Nov 2026), snapshot `accepted/A1-C02-batch-b-v1.0/`.
   - **Batch C (L10, L11): owner review 1 Dec (KEEP + IMPROVE) applied; no automated browser acceptance checks (owner, 1 Dec); the owner reviews both manually and confirms acceptance, then snapshot them** (`imports/2026-12-01-owner-review-l10-l11/`). Earlier: (`imports/2026-11-29-chatgpt-a1-c02-batch-c-design-v1/IMPLEMENTATION_REPORT.md`; full packs L10, L11). Then apply the review; snapshot the accepted lessons.
     - Review points:
       - the two-card board collapses the card just completed when the next turn moves to the other group;
       - the choice practice cards use the text card (no Arabic heading);
       - the dialogue practice cards are not shown.
   - **L12: accepted** (30 Nov), snapshot `accepted/A1-C02-L12-v1.0/`. Next for Chapter 2: the pending location move (L03/L08 new snapshot versions), then L13 and the checkpoint (Batch D) when designed and authorised; the chapter-level regression runs at chapter acceptance.
   - **L13: accepted** (1 Dec), snapshot `accepted/A1-C02-L13-v1.0/`. **Pending:** real-phone keyboard test of S07.
   - **Chapter 2 still open:** the focused revision of L03/L06/L08 (owner review, then new snapshot versions), the checkpoint L05 (Batch D, when designed and authorised), L10/L11 acceptance (owner's manual review), and the chapter-level regression at chapter acceptance (the only browser regression, policy §0).
   - **C02 focused revision v1 (L06, L03, L08; context before vocabulary + the location move): imported 1 Dec, waiting for the owner's manual review** (`imports/2026-12-01-chatgpt-c02-focused-revision-v1/`). On acceptance: Batch A v1.2 and Batch B v1.1 snapshots. Character fixes applied 1 Dec (L06-S25, L03-S36, L08-S24, L08-S22); further conflicts reported (`imports/2026-12-01-c02-character-consistency/REPORT.md`), awaiting the owner's scope decision. The checkpoint L05 waits for this acceptance.
   - **Old note:** imported v1 is superseded in design. ChatGPT and the owner approve its experience redesign (`imports/2026-11-30-chatgpt-c02-lx-reset-v1/source/L12_EXPERIENCE_PROPOSAL.md`) first; the shared-audio contract waits for approval (`plans/SHARED_AUDIO_COMPREHENSION_PROPOSAL.md`).
   - **Batch D (L12, L13, the checkpoint L05): don't author** until ChatGPT's designs arrive and the owner authorises them. Later C02 lessons and the checkpoint use only the revised core vocabulary and follow the character amendment (its recorded C02 variations wait for a focused pass).
   - **Legacy L05 (checkpoint):** position 13 approved; content to be redesigned in Batch D. Its title still says "Where Are You From?"; it changes with the redesign.
   - **Future UX refinements (recorded, not now):** a compact perspective layout and clearer multi-person fact cards (backlog 9h); board open-order questions and listening fill-in (9i).
   - **Deferred (main app):** the Topic Explorer, generalised Topics and the Personalised Vocabulary Explorer (backlog). Not now.
   - Reuse the approved capabilities where they fit, with no fixed screen sequence.
   - **Testing:** follow `authoring/TESTING_POLICY.md`: `node tools/run_checks.mjs --changed <files>` picks the level. Use delta packs for focused corrections and full packs for new lessons and chapter acceptance.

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

## GitHub (5 Dec 2026)

- Repo slimmed for its first push (history 209 MB → 20 MB; backup of the old `.git` in `../course-curriculum-git-backup-2026-12-05`). CI: `.github/workflows/preview.yml` (validate + build; Pages deploy behind `PREVIEW_PAGES`). Open: push, enable Pages if wanted, and decide how ChatGPT delivers lessons (pull requests).
