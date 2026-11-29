# Stage 7B.3: implementation report (batch 2 corrections and batch 3)

28 Nov 2026.

**Sources:**
- the Unit 1 authoring handoff: educational spec, Architecture v1.1, Chapter 1 briefs (`00-project/imports/2026-11-28-chatgpt-a1-unit01-authoring-handoff/`);
- Content Authoring Standards v2;
- the owner's batch 3 instructions;
- the owner's approval of `role` on `ai_conversation`, on condition that it is a scripted role-play with no AI service and learner-facing names Role-play or Conversation practice.

**Earlier reports:** `IMPLEMENTATION_REPORT_batch1_v1.md` and `IMPLEMENTATION_REPORT_batch2_v1.md`.

**Scope:**
- All seven Chapter 1 lessons now exist in the Architecture v1.1 design.
- Batch 1 (L02, L05) was not changed.
- No Chapter 2 content or Immersive Stories was written, and the reference lessons v1.0 are unchanged.

## Validation (28 Nov 2026)

| Check | Result | Kind of evidence |
|---|---|---|
| App content validator (read-only) + preview contract checker, whole chapter | 0 errors. Warnings: missing character artwork (deferred), and the deliberate written-convention options in L07-S15 and L04-S09 that differ only in case or punctuation (as in L01) | Technical |
| Answer tests (`…/tests/answer_tests_A1-C01.json`) | 444/444: L02 72, L05 104, L03 61, L06 65, L07 44, L04 98 | Technical (the app's real matcher) |
| Reference lessons v1.0 (`tools/check_reference_lessons.sh`) | Validator clean, 84/84, both match v1.0 (fingerprints OK), browser checks pass | Technical regression |
| Lesson browser checks (`lesson_checks.mjs`: L02, L05, L03, L06, L07) | 48/48: support off/on, every wrong option, near misses and no-matches with retries, groups, matching, role cards at every turn, completion | Technical, in the built preview |
| Checkpoint browser checks (`checkpoint_checks.mjs`: L04) | 19/19 (below) | Technical, in the built preview |
| Rendered screens | Review-pack PDFs; wrong-answer and checkpoint states in each pack's `attached/` | Author review, not learner evidence |

Not done: audio (browser voice), speech recognition (answers were typed), real devices, learners. The minutes are estimates.

## Corrections to batch 2

**A1-C01-L03**
- S06 now asks "Introduce Leo to Alex. Say that he’s your friend." and requires *This is my friend, Leo.*
  - *This is Leo.* gets "Yes, that introduces Leo. Now say he’s your friend too: This is my friend, Leo." This is incomplete-task feedback; the sentence isn't treated as wrong.
  - The wrong-name near miss now requires *This is*, so a greeting such as "Good morning, Alex." is no longer misread as a wrong name.
- S12 still accepts *This is Mia.* S16 is unchanged.
- The archived goodbye screens keep their ids, which are never reused.

**A1-C01-L06**
- **S05:** meaning "لا بأس (لا مشكلة)". The note says it accepts an apology.
- **S07:** new listening: Maya says "My name is Maya, not Mia."; the question is "Which name is correct?" (Maya / Mia / Nora).
  - The audio button is labelled "the audio", with no speaker name.
  - The transcript appears only after answering.
- **S08:** a fourth example, *I’m Mia, not Nora.*, labelled "Also correct".
  - I used Nora rather than your *Leo*. S11 asks the learner to say "My name’s Mia, not Leo", so showing that sentence in S08 would turn S11 into copying.
- **S10:** feedback is "Well done! Check the capital letters, any apostrophe, the comma and the full stop."; the two names stay in the prompt.
- *It’s OK* and *No problem* are still accepted, not taught.

## Approved preview extension: role card on `ai_conversation`

- **Contract:** `role: {facts: [{label, value}]}` on an `ai_conversation` screen. It uses the same card and checker rules as speaking and guided exchanges, and the checker also rejects a fact that contains any accepted answer from the scenario's learner turns.
- **Rendering:** sticky under the header (`PreviewCoursePlayer.tsx`, PREVIEW mark).
- **Tested:** on 360×640 and 390×844 screens, in an eight-turn conversation. The card stays in view with Name: Maya and Friend: Mia at every learner turn.
- **Where it's documented:**
  - `SCREEN_TYPES.md` (generator);
  - `LESSON_FORMAT.md`;
  - `demo/app/src/proposed-screens/README.md`;
  - `tools/proposed_lc_extensions.ts`;
  - `ENGINE_IMPROVEMENTS_FOR_APP.md` 9b.
- **Not AI:** `ai_conversation` is documented as a scripted role-play (authored turns, accepted answers, deterministic matching) with no AI service. Learner-facing titles say "Role-play". Real AI conversation is recorded as a future enhancement. The technical ids are unchanged.
- **L03:** keeps its visible scenario goal, without a role card, as you instructed.

## Preview fixes the checkpoint needed

The briefs ask for these behaviours to be verified rather than assumed. Checking them found two gaps in the pinned player:

1. **Scored speaking, text input and pronunciation weren't single-attempt.** Scored choice and reorder were. `AnswerScreenPlus` now takes `singleAttempt` on scored items: one answer, feedback without "Try again", then locked.
2. **A retry after "not yet" replaced the first-attempt evidence.** That was the app's rule D12, "latest evidence replaces". Following your requirement, the retry is now practice:
   - the scored answers and the conversation report keep the first attempt;
   - the practice outcome is stored separately;
   - the result screen shows the first-attempt result with a note ("You practised that part. Your checkpoint result still comes from your first attempt."), and the button then continues.

   This is recorded in the app backlog because it changes D12.

## Batch 3

### A1-C01-L07 "Finishing a Conversation" (position 6; 17 screens, the brief's order)

**What it teaches and tests:**
- **Teaching:** *Bye. / Goodbye.* (one set, a shared note on register); *See you later.* = أراك لاحقًا (S14, before S04 and S08); the four closings (S04, no lead phrase); *OK.* as an acknowledgement, contrasted with *That’s OK.* (S05).
- **Recognition only:** a notice with *Really? / Oh, right. / Great! / Sure.*, each with an Arabic gloss as its label. They are never tested.
- **Recall:** S08 asks for *See you later* from its Arabic cue.
- **Reading (S09):** a new written text; the answer is stated in the text.
- **Listening:** S10 is a new single-speaker introduction with the transcript hidden; S11 is a new reply choice.
- **Then:** pronunciation, a written-convention choice, and the S13 conversation from hello to goodbye.

**Relocated L03 content:** S07→S03/S14, S08→S04, S09→S07, S10→S08/S13. S04A has no image, because the app's image ids can't name a lettered screen.

**Deviations:**
- **S06 glosses:** the Arabic glosses are the example labels. The notice has no other field for them, and they're recognition aids.
- **S09 prompt:** "Read. Who is the friend?" (bounded, taught language) rather than "Friend’s name?".
- **S13:** a closing such as *OK. Bye.* or *Great. See you later.* is also accepted.
- **S16 recap:** titled "Chapter 1 so far"; it covers the whole chapter's moves (six items).

### A1-C01-L04 "Checkpoint: Meeting Someone New" (position 7; 11 screens)

**Ids and order:**
- All seven baseline ids and scenario **A1-C01-AI-02** are kept.
- S02 and S03 change from choice to scored speaking recall (cues ما اسمك؟ and أراك لاحقًا, taught as required content in L02-S05 and L07-S14). Their earlier evidence isn't comparable.
- S08–S11 are new. Order: S01–S05, S08, S09, S10, S06, S07, S11.

**Scoring** (10/20/20/50, unchanged):
- retrieval: S02, S03;
- listening: S04 (critical), S08;
- language control: S05, S09;
- can-do: the role-play.

**Pass rule:** conversation score at least 2, other items at least 70%, critical item right.

**Unscored evidence:**
- S10, reading: retries are allowed and it isn't in any component;
- S11, controlled writing after the role-play: self-checked conventions and construction only, and the results come after it.

**The role-play (S06/S07):**
- **Phases:** one scenario in two phases, with a narrator line, "Later, Alex comes over.", between them.
- **The eight required moves:** greet and ask the name → give the assigned name (Maya) → reply to Nice to meet you → answer how you are and ask back → close → correct the mistaken name ("Hi, Leo.") → accept the apology → introduce your friend (*This is Mia.* also accepted).
- **Role card:** Name: Maya / Friend: Mia.
- **No help phrases:** the "What can I say?" list is empty, because using it isn't recorded as support.
- **Feedback wording:** near-miss feedback has no bold model, so a turn matched after a hint scores 2. The no-match feedback shows the model, so a match after it scores 1.

**Checkpoint tests** (`demo/app/scripts/checkpoint_checks.mjs`; 19/19):

| Requirement | Result |
|---|---|
| Skipped required turn | Reported as `skipped`, conversation score 0, not yet; it never counts as matched |
| Wrong first attempts, then retries | Scored items take one attempt (6/6: no "Try again", first wrong stays wrong). The practice retry after a skip, and after a wrong critical item, leaves the first-attempt result unchanged |
| Support levels and their effect | One turn after "Try again" → 2, passed; after a hint → 2, passed; after the model → 1, not yet; all first try → 3, mastered |
| Role visible throughout | All 8 learner turns, on 360×640 and 390×844 |
| Scored recall | S02 answered wrongly: locked, retrieval 50%, overall pass rules applied |
| Hidden listening transcripts | S04 and S08: audio text absent before answering, shown after |
| Score thresholds and completion | All right: 100 (weights 10/20/20/50). One item wrong: 83%, pass. Two wrong: 67%, not yet. Critical item wrong: not yet |
| Final writing reachable | Yes; the results follow it |

Speech and typing are not recorded separately for scoring in the preview, which is reported as unavailable. No pronunciation, orthography or general speaking claim is made.

## Decisions for you

1. **"Mastered" with an item wrong.** The app's rule labels a pass "mastered" whenever every conversation turn was first try (score 3), even when another item was wrong (83%). If mastery should also need, say, 100% on the other items, that's a scoring-rule change in the app, not content.
2. **Progress after practice.** A learner whose first attempt is "not yet" can practise the part and then continue, but the checkpoint stays "not yet". The app's D12 would have let the retry pass them. The backlog records both options.
3. **The narrator line between the two phases** is the scene change in the preview. Real audio should make it clearly not a character.

## Tooling and records

- **New:** `demo/app/scripts/checkpoint_checks.mjs`.
- **Updated:**
  - `lesson_checks.mjs` (scenario goal check);
  - the import tool (blocks only on errors in the files being imported);
  - `review_pack.mjs --attach`.
- **Backups:**
  - `00-project/backups/2026-11-28-batch2-before-owner-corrections/`;
  - the import backups in `00-project/backups/2026-11-28-import/`.
- **The old L04** is in `00-project/backups/2026-11-28-before-c01-batch1/`.
