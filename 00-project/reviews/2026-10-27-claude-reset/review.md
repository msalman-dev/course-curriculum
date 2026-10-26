# Audit, B1-C04 rebuild and app-faithful preview — 27 Oct 2026

Agent handover from ChatGPT to Claude Code. The owner rejected shallow B1 lessons, then rejected an exam-like rebuild of B1-C04-L02 (R2). An R3 was pending. They asked for an audit of real lessons and the demo, one coherent improved chapter, and a preview that looks like the real LanguaCinema app.

Raw evidence: `audit_findings_raw.md` (scan, validator results, qualitative read of 17 lessons, copy sync, originality and coverage). Screenshots: `screenshots/`.

## 1. What the audit found

**The app contract was never checked.** The real player and validator live in `/home/mahmoud/Documents/In-Progress/LanguaCinema` (`web/src/components/course-player/`, `server/src/modules/course-content/lcContent.validate.ts`). I ran the real validator on every chapter folder:

| Level | Chapters clean | Errors | Main causes |
|---|---|---|---|
| A1 | 18 / 28 | 36 | empty `near_misses` (mostly in AI scenarios), a few extra fields |
| A2 | 7 / 27 | 99 | empty `near_misses`, legacy branch/completion fields |
| B1 | 0 / 25 | 2,625 | template fields the app rejects (`model_answer`, `review_criteria`, `assessment_mode`), empty `accepted`, missing images keys |
| B2 | 0 / 4 | 446 | same template |

No B1 or B2 lesson could be imported. Earlier “local checks passed” reports tested a different, private contract.

**The learning problem is real and measurable.**
- **Scene input** averages 2.4 lines per lesson in A1, 3.9 in A2, 2.2 in B1 and 1.7 in B2. B1 has one `language_card` in the entire level.
- **B1/B2 lessons** follow a fact card → gap-fill → boilerplate feedback → ungraded writing pattern.
- **System text shown to learners:** "No automatic analytic grade" (212), "Self/teacher review" (211), "…these patterns are limited" (307), "Fictional" (151).
- **Repeated feedback:** "That wording fits this focused task." (116).

**A1 is the best base, but it needs work.**
- **Keep:** one point per lesson, near-miss feedback that shows how to fix the answer, intonation work and a closing conversation.
- **Fix:** thin scenes, no personal content (imaginary profiles only), a few bolted-on second grammar points (A1-C09-L02) and a mission with no story.
- **A2:** has richer teaching but a systematic quiz tail: 89 of 121 lessons end on a choice after the speaking task. Its mission (C27) is a repeated teaching template.

**R3 of B1-C04-L02** had a story, but:
- it used five demo-only screen types the app can't render;
- every "conversation choice" was correct, so the learner never noticed or fixed anything;
- its target grammar was practised in a single item.

**The ChatGPT demo** was a reviewer workbench, not an app. Every audio button and answer showed system disclaimers. The workbench is archived in `00-project/backups/2026-10-27-legacy-demo-workbench/`.

**Copies are out of sync:**
- 68 A1 ids differ between the pilots and `00-canonical/a1_canonical_import_bundle_v2`, with changes in both directions.
- The app's bundled curriculum is an older snapshot: A1 47 differ, A2 122 differ, B1 only C01.
- Reconcile both field by field. Never copy blindly in either direction.

**Correction to an early note in this session:** A1-C24-L02-S04 and B1-C04-L07-S03 do have audio (a display script hid it). The real listening-without-audio items are A1-C03-L03-S08, A2-C14-L01-S03, A2-C24-L05-S03 and A2-C12-L04-S06 (to check).

## 2. Design decisions (my judgement, not inherited)

- **One story per chapter, with stakes.** Every lesson is a week of the same challenge, and the learner has their own thread. Characters' facts stay consistent across lessons. I checked for and fixed contradictions.
- **Teach in context, briefly.** Each new point gets a scene that uses it, one short explanation with examples and audio, and a check embedded in the teaching screen. There are no separate test screens.
- **Practice is conversation.** Most practice is replying to a character who reacts. A wrong reply gets a natural confused reaction plus a coach note, and the learner tries again. This is the proposed `reply_choice`.
- **Feedback says why and how.** Every wrong option and near miss names the problem and models the fix. Feedback contains no system language.
- **Personal use, ungraded, honestly.** `open_response` gives targeted tips on common errors, an optional self-check and a model with audio. It never pretends to grade.
- **Listening is listening.** `listen_first` hides the text until the learner has heard the conversation.
- **Assessment only in the checkpoint.** It uses the app's real scoring (retrieval 10, listening 20, language control 20, conversation 50), a new person (a reporter) and new facts.
- **No quota.** Seven lessons follow seven learning needs. L05 and L06 add no new grammar.

## 3. What was built

**B1-C04 “The Six-Week Challenge”**: 7 lessons, 76 screens.
- **Files:** `levels/b1/02-pilots/ch04-talking-about-progress-and-achievements/`. Read `source/full_lesson_content_r4.md` for the whole script.
- **Title change:** the chapter was “Talking About Progress and Achievements”. The old title was close to Busuu B1 card UCR-00729 “Talking about achievements”. IDs are unchanged.
- **Kept from earlier work:** Leo's dinner story and the L02 core idea from R3.
- **Closed obligation:** know/own/believe state meanings are taught in L04 and retrieved in L06 and L07.
- **Coverage map:** `source/teaching_and_evidence_map_r4.json` records prerequisites and where each item is introduced, practised, retrieved, transferred and used personally.

**Preview** (`demo/`): a React app that renders lessons with the real app's course-player components and real interface messages (English/Arabic), via small shims for translations and audio. It builds to one standalone `demo/index.html`. The new screen types are written in the app's style and specified for porting in `demo/app/src/proposed-screens/README.md`. A small reviewer drawer holds the screen JSON, the app validator result per lesson, and notes.

**Tool:** `tools/validate_with_app.ts` runs the app's own validator. It checks proposed screen types separately and runs answer tests through the app's real matcher.

## 4. Evidence — technical vs learning

**Checked:**
- **Validator:** the app validator reports 0 errors and 0 warnings for all of B1-C04, with proposed screens checked separately.
- **Answers:** 185 natural learner answers and typical errors behave as intended through the app matcher (`source/answer_tests_r4.json`).
- **Tips:** the open-response tips were tested on typical errors and on correct sentences; two false positives were found and fixed.
- **Story:** consistency was read through and contradictions fixed.
- **Preview:** a headless Chrome smoke run with screenshots; see the preview report in `demo/README.md` and `screenshots/`.
  - `demo/app/scripts/playthrough.mjs` played **all 76 screens of all 7 lessons** in the preview's player, answering as a good learner would. Every screen unlocked Continue, there were no console errors, and the checkpoint reached its result screen. Screenshots of every screen are in `screenshots/playthrough/`.
  - Whole-course import check from the preview build: 209 of 481 full lessons pass the app validator (A1 130/148, A2 67/149, B1 12/157, B2 0/27).

**Not evidenced:**
- No learner has used the chapter and the owner has not reviewed it.
- It has not been imported into the running app.
- Audio is browser voice in the preview; the app would use edge-tts.
- Speech recognition gives a transcript; it does not judge pronunciation.
- Open responses are not assessed.
- Retrieval of Chapter 4 language in later B1 chapters isn't possible yet, because C05+ are still old drafts.

## 5. Proposed app changes (for the app repo; not made here)

1. Add `reply_choice` and `open_response` screen types and the optional `dialogue.listen_first` field (spec and components in `demo/app/src/proposed-screens/`).
2. Add the missing contractions to the answer matcher's table: I've, you've, we've, they've, haven't, hasn't, didn't, wasn't, weren't, won't, I'd, I'll. Do it in all three copies, with the sync tests. Until then every pattern must list both forms; B1-C04 does this.
3. `recap` is in the validator but the player has no renderer.
4. Re-sync the app's bundled curriculum after A1/A2 reconciliation.

## 6. Coverage gaps and missing originals

- **Missing originals.** Source books/PDFs and most standalone extraction files named in the master dataset are not available locally. `original_b1_full_course_content_dataset.json` is missing. The German A2–C1 reference collection is incomplete. Web registers hold links, not documents. Coverage checks are therefore title/label-level only, with no full originality guarantee.
- **Boundary with A2.** A2 teaches the present perfect only as chunks, so B1-C04-L01 is the first productive present perfect and gets full teaching time. The past-simple follow-ups from A2-C15-L04 are treated as recycled.
- **Rest of B1/B2.** B1 C01–C03 and C05–C25 and B2 C01–C04 remain old drafts that fail the validator and need the same rebuild. B1-C01 L02 is worth keeping as a base.
- **A1/A2 work list.** See `audit_findings_raw.md` §Recommended (prioritised): validator fixes, quiz tail, A1-C09-L02 split, missions, personal turns, thicker scenes, listening items.

## 7. Next

1. **Owner review.** The owner plays B1-C04 in `demo/index.html` and leaves notes in the reviewer drawer (export JSON); revise from that feedback.
2. **Scale only after approval.** Apply the approved pattern to B1 C01–C03 (C01 has a good base), then C05 onward, one chapter at a time, each validated with `tools/validate_with_app.ts`.
3. **A1/A2 in parallel.** Make them validator-clean, then reconcile the A1 bundle, then fix the quiz tails and missions.
4. **Decide** whether to adopt the proposed screen types and the contraction fix in the app.
5. **Optional:** generate real course voices with the app's edge-tts for the preview. This sends lesson lines to Microsoft's TTS service, as the app's import does; it needs the owner's OK.
