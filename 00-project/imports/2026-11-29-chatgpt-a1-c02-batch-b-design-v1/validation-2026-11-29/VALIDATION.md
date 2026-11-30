# Validation: A1-C02 Batch B (29 Nov 2026)

These checks ran on the final build. The raw output is in the `.txt` files here, and the screenshots are in `c02b-checks/`.

**Kind of evidence:** all of this is technical. None of it is learner evidence.

| Check | Result |
|---|---|
| App validator + proposed-contract checker, A1-C02 (`validator_A1-C02.txt`) | **0 errors**. 11 known warnings: 4 lessons not yet written, character art, the deliberate distractor options "Yes, I'm." (L03-S39) and "Yes, we're." (L08-S14), and the legacy checkpoint's retry target. 389 proposed screens and fields were checked. |
| App-matcher answer cases | **861/861**: 421 existing, unchanged, plus 440 Batch B (275 from the design's seeds, 165 added) |
| Preview short-answer guard cases | **39/39**: 18 existing plus 21 Batch B ("Yes, we're." and its variants, the you're cases from the design CSV, and the future they/he/she unit cases) |
| New checker rules, negative test | **12/12** broken copies reported: unknown or empty addressee, speaker as addressee, duplicate members, a contradictory shared fact, *we* without the speaker, *you* not the listeners, an unknown referent, 5 participants, an unknown role field, a role translation without a title, a line by an outsider |
| `c02b_checks.mjs` (`c02b_checks.txt`) | **594/594** |
| `lesson_checks.mjs` L08, L07, L04, L09 (`lesson_checks_batch_b.txt`) | **43/43**: support text off and on, wrong answers first, retries, groups, matching, role cards, completion |
| Batch A regression: `c02_checks.mjs` / `lesson_checks.mjs` L02, L06, L03 | **440/440** / **32/32** |
| Chapter 1 regression: `lx_checks.mjs` / `checkpoint_checks.mjs` / `lesson_checks.mjs` (5 lessons) | **233/233** / **34/34** / **49/49** |
| Reference lessons v1.0 | Unchanged; their checks pass |
| Accepted snapshots A1-C01-v1.0 and A1-C02-batch-a-v1.0 | Fingerprints OK. The live lessons are identical, and the 52 accepted Batch A answer entries are unchanged. |

**What `c02b_checks.mjs` covers:**
- **Group perspective** (L08-S08 with 3 people, L08-S19 room check, L04-S04, L09-S19 with 4 people), with support text on and off:
  - every participant with their fixed facts and required meanings;
  - group membership: the outlined box holds exactly its members and shared facts, with مجموعة;
  - per view, the badges Speaking / Listening / About on exactly the right people, with يتحدث / يستمع;
  - the relation row, and the screen-reader sentence ("Maya speaks to Alex about Maya and Mia");
  - speaker and referent shown as different people (L04);
  - only the selected view's lines, each playing exactly its own audio;
  - no autoplay, and audio stops when the view changes;
  - the keyboard choice of a view;
  - Continue only after every view, and audio is not required;
  - no answer recorded;
  - the optional Arabic note shown or hidden;
  - no horizontal scroll at 320 px.
- **Two-person explorers** (accepted L06-S21, L03-S28) still use their own stage.
- **Profiles:**
  - L07-S02: each fact shows its required meaning with its own sentence.
  - L09-S21: member rows, and the mixed pair has no group-nationality sentence.
- **Practice cards:** the heading, its Arabic with support text on and off, and every fact, on speaking and text_input screens. In role-plays the card stays in view at every turn at 320×640.
- **Guard:**
  - L08-S15 rejects "Yes, we're.", "Yes we’re" and "Yes, we're. And you?" with "In a short answer, use the full form: Yes, we are.", then accepts "Yes, we are.".
  - L08-S24, turn 2: "Yes, we're." is rejected, and "Yes, we're from Italy." is accepted.
- **Per-turn instructions** (L08-S24, L07-S32, L04-S28, L09-S29), with support text on and off:
  - one at a time, the current turn's only;
  - shown together with the answer box at 320×640;
  - no model answer before trying.
- **A skipped line** (L04-S28): the end message is the neutral "You practised the conversation.", the line is marked apart, and the screen is recorded as not right on the first try.
- **Required content with support text off:**
  - country labels and meanings in the nationality sets;
  - notice pairs (L08-S05 with شخص واحد / شخصان, L08-S12, L04-S22);
  - the stress marks in L07-S21;
  - the L04-S24 text card;
  - the scene facts in L08-S02, with "Next scene" offered before Continue.
- **Pictures off** (L08-S02, S05, S19; L09-S13, S14): no frames, and the text remains.
- **Whole lessons at 320 px with support text off:**
  - all four lessons play to the end, with no horizontal scroll;
  - recall cues are shown without the answer;
  - listening transcripts and speaker names stay hidden until answered, then the transcript is shown.

**The check script's own defects, fixed before the recorded run:** the first run reported 42 failures. Apart from the crash below, they were mistakes in the checks:
- exact-case text matches against labels that CSS draws in capitals;
- a "model answer" string derived wrongly;
- a wrong expectation for the scene footer;
- the format of the skip record.

The lessons and components were unchanged between the two runs.

**A real defect found and fixed:** the lesson-script export (`demo/app/src/shell/lessonScript.mjs`, used by review packs and the reviewer download) crashed on participants without facts. It now also lists groups, listener lists, referents and role-card titles. Building the packs found a second crash: it read the explorer's `groups` as `word_forms` groups. That code now runs for `word_forms` only. Both fixes touch only the text export, not the player.

**Not tested:**
- recordings: the browser voice is unverified, and the stress and this/these perception items need human-checked audio;
- speech recognition;
- a real screen reader;
- devices;
- learners.
