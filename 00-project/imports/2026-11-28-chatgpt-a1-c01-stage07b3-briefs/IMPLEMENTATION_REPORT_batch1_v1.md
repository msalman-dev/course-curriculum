# Stage 7B.3 batch 1: implementation report

28 Nov 2026. Lessons A1-C01-L02 "Asking Someone’s Name" (position 2) and A1-C01-L05 "Asking How Someone Is" (position 3), authored from the Chapter 1 Lesson Briefs v1.0 under Content Authoring Standards v2.

**Sources** (from `00-project/imports/2026-11-28-chatgpt-a1-unit01-authoring-handoff/`; SHA-256 verified):
- Educational Specification v1.0 (Stage 6C.4);
- Architecture v1.1;
- the two lesson briefs.

No other lesson was authored.

## What was produced

| | A1-C01-L02 | A1-C01-L05 |
|---|---|---|
| File | `levels/a1/02-pilots/ch01-meeting-someone-new/data/a1_ch1_lesson_02.json` | `…/data/a1_ch1_lesson_05.json` |
| Screens | 15, as the brief plans: S01–S11 kept, S12–S15 new | 28, as the brief plans; all ids new |
| Groups | none (none planned) | 3 sets, 1 sequence; plus 1 matching screen |
| Role cards | S14 (Name: Maya), S11 (Name: Leo) | S18 (Time: صباح) |
| Answer cases | 69 | 104 |

- **Answer cases:** 173 in total, in `…/tests/answer_tests_A1-C01.json` (accepted, near miss and no match for every typed or spoken answer and every guided-exchange turn).
- **Briefs:** in `…/briefs/`.
- **Authoring script:** `author_batch1.py`, kept for provenance; the live files are the source of truth.

**Chapter order (Architecture v1.1):**
- The chapter's `lessons` list is now L01, L02, L05, L03, L06, L07, L04.
- `position` changed in two lessons: L03 is now 4 (its eyebrow now says Lesson 4) and L04 is now 7.
- The old manifest and lessons are backed up in `00-project/backups/2026-11-28-before-c01-batch1/`.
- No placeholder lessons were created. The validator reports "no valid lesson file" warnings for L06 and L07 (not written yet) and for L03, whose existing validator error was already there before this batch: `ai_scenarios[0].turns[3].learner.near_misses` is empty. L03 is rewritten in a later batch.

## Validation (28 Nov 2026)

| Check | Result | Kind of evidence |
|---|---|---|
| App content validator (read-only) + preview contract checker | L02 and L05: 0 errors, 0 warnings | Technical |
| New answer tests | 173/173 | Technical (the app's real matcher) |
| Reference lessons v1.0 (`tools/check_reference_lessons.sh`) | Validator clean, 84/84 tests, both lessons match v1.0, 28 browser checks pass | Technical regression |
| Browser checks (`demo/app/scripts/lesson_checks.mjs`) | 20/20 | Technical, in the built preview |
| Screens reviewed by eye | Every screen in the review-pack PDFs, plus the wrong-answer states in `screens-wrong/` | Author review, not learner evidence |

The browser checks covered:
- support off: no optional Arabic shown, and every required cue, option, matching item, meaning and role fact still shown;
- support on: the Arabic shows as its own right-to-left block;
- set pages, and the sequence frame ("n of N", no repeated titles);
- every wrong choice option (10);
- the matching retry, where wrong pairs come apart and the right pair stays locked;
- 15 near misses and 10 no-matches, each followed by a retry;
- every guided-exchange turn, with the role card in view at each learner turn;
- the lesson end screen, with no page errors.

**Not done:**
- audio: the preview uses the browser voice;
- speech recognition: answers were typed;
- real devices;
- learners: no timings, and the estimated minutes (12 and 18) are not measured.

## Deviations from the briefs, and decisions to review

**A1-C01-L02**

1. **"Nice to meet you" in both roles.** The language ledger says to say it in both roles. The activity plan has the learner *reply* (S11, third turn), not open with it. Saying it first is accepted (S11 accepts it as the reply; S14 accepts it after the name) but not required.
   - The learner first has to say it unprompted in L03 ("respond to Alex’s introduction").
   - If L02 must require it, the smallest change is S14: Alex says "Hi. I'm Alex. What's your name?", and the learner gives the name plus Nice to meet you.
2. **S10 keyword support "on request".** The preview has no on-request support. Instead, S10 shows no support, and its near-miss feedback gives a cue ("Start with What’s …") before the full model in the no-match feedback.
3. **S14 and S11: a bare name ("Maya.").** It counts as a near miss with an encouraging message ("Yes, Maya. Now say it in a sentence: I’m Maya."), not as wrong English. The brief asks for a sentence form.
4. **S11 ends on the learner's reply.** There is no closing character line, so no untaught language is needed; the validator and the preview both handle this.
5. **S13 *You too.*** It is the card's example (with audio), and the English note says it means the same as the target. No separate Arabic meaning, because it is supporting, not core.
6. **S02** keeps the baseline options: Hi., I'm Leo. and My name is Leo.
7. **Typed "whats your name".** The app's matcher has no apostrophe-less *whats*, although it has *im* and *dont*. The learner then sees the model "What's your name?". This is recorded as a matcher gap in `ENGINE_IMPROVEMENTS_FOR_APP.md` 9b; the lesson wasn't changed to work around it.

**A1-C01-L05**

1. **S02: the Arabic time words.** They are optional support (the localized `context`), not shown with support off. The scene isn't tested, and the required meanings come on S03–S05 straight after it. The brief asked for them to be visible; the alternative would be Arabic inside an English base string, which the standards discourage.
2. **S07–S09 prompt.** The prompt is "Say the greeting for this time of day.", with the Arabic cue. "Say the morning greeting" would show the English target word and turn the recall into copying.
3. **Short natural answers are accepted.** "Fine, thanks.", "Good.", "OK, thanks." and "I'm fine, too." are accepted at S26, S17 and S18, alongside the I’m forms the brief lists. Guidelines §10: don't reject a valid reply.
4. **S18 has no closing "Good!".** The brief says to use it only if glossed. The exchange ends on the learner's answer. The required time cue is on the role card (Time: صباح), so it shows even with support off.
5. **Supporting language without its own audio.**
   - *I’m fine, too.* is presented in S14's English note, and *Thank you very much.* in S28's note.
   - *How are you today?* has audio: it is S12's example.
   - If these need audio, the smallest change is a short `notice` with labelled examples.
6. **S24 meaning "تحية بعد الظهر".** This is as the brief gives it; Arabic has no fixed equivalent. An Arabic reviewer should confirm it.
7. **Matching (S06) is recognition only.** Spoken recall follows in S07–S09, as planned.

**Chapter-level, not changed:** the chapter file's `can_do`, `learner_goal` and completion checklist still describe the old four-lesson chapter (no wellbeing or name repair). Update them when the chapter text is reconciled, or with batch 2.

## Preview and tooling changes made during this batch

- **Shared notes in sets.** A note shared by every card in a `set` repeated on each card when support text was on (the localized notes were compared as objects). It is now compared by its text and shown once. Content is unchanged.
- **English inside Arabic support text.** English phrases in right-to-left support text are now each wrapped in `<bdi>`, so "How are you?" keeps its question mark. This also improves the reference lessons' Arabic lines; their content is unchanged and their checks pass.
- **Import tool file names.** `tools/import_lesson.mjs` named a new lesson's file after its *position*, so importing L05 (position 3) would have overwritten L03's file. It now uses the lesson id (`_lesson_05`) and refuses to overwrite another lesson's file.
- **Import with `--force`.** It was used once, because the existing L03 error blocks any import into C01; both new lessons were clean.
- **New check:** `demo/app/scripts/lesson_checks.mjs <lesson ids> --tests <file> [--shots <dir>]` runs the generic browser checks for any lesson.
