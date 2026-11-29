# Stage 7B.3: implementation report (batch 1 corrections and batch 2)

28 Nov 2026.
- **Sources:** the Unit 1 authoring handoff (educational spec, Architecture v1.1, Chapter 1 briefs; `00-project/imports/2026-11-28-chatgpt-a1-unit01-authoring-handoff/`) and Content Authoring Standards v2.
- **Owner reviews:** batch 1 was reviewed on 28 Nov. The report for that review is `IMPLEMENTATION_REPORT_batch1_v1.md`.
- **Lessons authored:** A1-C01-L02, L05, L03 and L06 only. L07 and the checkpoint L04 are not authored, and A1-C02 is unchanged.

## Validation (all four lessons, 28 Nov 2026)

| Check | Result | Kind of evidence |
|---|---|---|
| App content validator (read-only) + preview contract checker, whole chapter | 0 errors; L02, L03, L05, L06: 0 warnings | Technical |
| Answer tests (`…/tests/answer_tests_A1-C01.json`) | 301/301 (L02 72, L05 104, L03 60, L06 65) | Technical (the app's real matcher) |
| Reference lessons v1.0 (`tools/check_reference_lessons.sh`) | Validator clean, 84/84, both match v1.0, browser checks pass | Technical regression |
| Browser checks (`lesson_checks.mjs`, all four lessons) | 38/38 | Technical, in the built preview |
| Rendered screens | Every screen in the review-pack PDFs, plus the wrong-answer states in `attached/screens-wrong-*` | Author review, not learner evidence |

The browser checks covered:
- support text off: no optional Arabic is shown, and every required cue, option and meaning still is;
- support text on;
- grouped pages and the sequence frame;
- the matching retry;
- 16 wrong options, 26 near misses and 14 no-matches, each followed by a retry;
- 12 conversation turns;
- 14 checks that a role card or scenario goal was in view;
- reaching the end of each lesson, with no page errors.

Chapter warnings: L07 has no file yet (it isn't authored), and the four character reference images are missing (artwork is deferred). L03's old validator error is fixed by the rewrite. Nothing was imported with `--force`.

Not done: audio (browser voice only), speech recognition (answers were typed), real devices, learners. The minutes are estimates.

## Batch 1 corrections (owner review, 28 Nov)

**A1-C01-L02**
- **S14 "Meet Alex".** Alex says "Hi. I'm Alex. What's your name?" (role card: Name: Maya), and the prompt is "Give your name and say that you’re happy to meet Alex." Both moves are required, in either order, with optional Hi/Hello and Alex.
  - A correct name alone gets "Good, that’s your name. Now say you’re happy to meet Alex." This is incomplete-task feedback, not "wrong".
  - "…Nice to meet you, too" gets "Alex hasn’t said Nice to meet you yet, so leave out too."
  - 18 cases.
- **S11** keeps its reply role: it accepts Nice to meet you, too / Nice to meet you / You too.
- **S10 and S11** are marked as scripted rehearsal, not information-gap tasks, because the partner's name is shown.

**A1-C01-L05** (all 28 ids kept)
- **New order:** … S25, S06 (matching), **S16** (pronunciation), **S09, S07, S08** (recall: evening, morning, afternoon), S10, S12, S11, S28, **S27** (Thanks recall straight after the Thanks card), S20 …
  - The recall sequence keeps its group, Arabic cues and neutral prompts.
- **S24 meaning:** "مرحبًا (تحية بعد الظهر)".
- **S26 prompt:** "Answer Leo. Say how you are." Short natural replies stay accepted.
- **S14:** *I’m fine, too.* is now a fifth phrase with its own audio, and the note is shorter. *Thank you very much* stays an optional supporting expression in S28's note.

**Both lessons:** the S11 and S18 success messages now say what was practised. The player shows the success message even after a skipped line, so it shouldn't claim success.

**Chapter manifest:**
- `can_do`, `learner_goal` and the completion checklist now describe the v1.1 chapter: greet, exchange names, ask how someone is, introduce a friend, correct a name, finish a conversation.
- The order is L01, L02, L05, L03, L06, L07, L04.
- No placeholder lessons were created.
- `completion.next_preview` still says "Chapter 2 — Where Are You From?". C02's own title is "Getting to Know People" in v1.1, but C02 isn't authorised yet.

## Batch 2

### A1-C01-L03 "Introducing a Friend" (position 4; 15 screens)

- **Ids:** S01–S06, S11 and S12 kept (content revised); S13–S19 new; S07–S10 archived.
  - The archived farewell screens, and the old scenario, are in `levels/a1/02-pilots/ch01-meeting-someone-new/archive/a1_ch1_lesson_03_archived_2026-11-28.json`, with the L07 ids they move to. The old ids are never reused.
- **Teaching:** *friend* (S04), *This is my friend, Leo.* (S19) and a notice (S13) come before any recognition (S03), recall (S15), construction (S05) or production (S06).

**Deviations and decisions to review:**
1. **Both L02 roles in the S12 scenario**, following the batch 2 instruction:
   - Alex: "Good evening. I'm Alex."
   - Learner: *Nice to meet you.* (the opening role)
   - Alex: "Nice to meet you, too. Who is this?"
   - Learner: *This is my friend, Mia.*
   - Alex: "Nice to meet you, Mia." Mia: "Nice to meet you, too."

   The brief had one learner turn. The added turn uses only taught language: *Who is this?* is taught for recognition in S14, and *Good evening* comes from L05. The reply role is S16, as the brief plans.
2. **Role facts in `ai_conversation`: not a blocker for L03; recorded as a limit.**
   - The contract has no role card for scenarios. The fact (Your friend is Mia) is in the scenario `goal` (shown above the conversation) and `learner_role` (shown on the setup screen S11).
   - The browser check found the goal in view at both learner turns on a 390×844 phone screen.
   - It is not pinned, so a longer scenario would scroll it away. That matters for the checkpoint scenario in batch 3, which has four or more learner turns.
   - Two alternatives, for you to choose before batch 3:
     - (a) the brief's own fallback: a documented `guided_exchange` with a pinned role card. No contract change, but the checkpoint needs scored, single-attempt behaviour that guided exchanges don't have.
     - (b) a proposed `role` field on `ai_conversation`. This is a contract change and needs approval.
3. **Skipped lines.** In scenarios and guided exchanges the player shows the success message even after "Skip this line". The success messages are therefore phrased as practice ("You practised …"). Recorded for the app backlog.
4. **S06:** Alex greets with *Good morning* (L05 recycling). *This is Leo.* is accepted (the task is to introduce him). The success message can't differ by answer, so it says "You introduced your friend to Alex."
5. **S11 "What can I say?"** (help on request) lists *Nice to meet you.* and *This is my friend, …*. This is support on request, not a visible model.
6. **S16** also accepts the learner's own name followed by Nice to meet you.

### A1-C01-L06 "Correcting a Mistaken Name" (position 5; 14 screens, all new ids)

**Sequence:** scene (S02) → *I’m sorry* (S03), *My name’s Mia, not Nora* (S04), *That’s OK* (S05) → two listening choices → a notice (right name first; apostrophe and comma boxed) → reorder → typed correction → spoken correction (S11) → two role-plays: being misnamed and accepting the apology (S12), and apologising (S13).

**Deviations and decisions to review:**
1. **S10:** the two facts are in the prompt ("Your name is Mia. Someone wrote Maya."), because `text_input` has no text stimulus. The writing is checked by self-review: the feedback says to check capitals, apostrophe, comma and full stop; there is no strict grading.
2. ***I’m Mia, not Leo.*** is accepted in S10, S11 and S12 as a natural correction. It isn't modelled; the models teach *My name’s …, not …*.
3. **S12:** *It’s OK* and *No problem* are accepted besides *That’s OK*. The third move (*Nice to meet you, too*) is required, which recycles the L02 reply.
4. **S05 meaning "لا بأس."** This is the same Arabic as L05's *Not bad*. The note and the S12 near miss ("Not bad answers How are you? Here, say That’s OK.") separate the two. An Arabic reviewer should confirm.
5. **S13's role card** shows facts about the other person (Her name: Mia / You said: Maya) under the player's fixed "Your role" heading.
6. **S09's tiles have no punctuation,** so the comma and full stop don't give the order away. The finished sentence is shown with punctuation.

## Tooling

- **`tools/import_lesson.mjs`:** only errors in the files being imported, or in the chapter file, block an import. Errors that other lessons already had are reported but don't block. A file missing from the report counts as an error. This replaced the earlier `--force` workaround.
- **`demo/app/scripts/lesson_checks.mjs`:** now also checks scenarios: a near miss first, and the goal in view at each learner turn.
- **`demo/app/scripts/review_pack.mjs --attach`:** adds the validation results, report, brief, QA checklist and wrong-answer screenshots to a pack.
