# LX Design Audit v1: Batch A refinements and Batch B, implementation report

29 Nov 2026. Standalone preview only.

**Sources:**
- the owner's review of Batch A, which approved `scene_sequence` and `pattern_explorer` and asked for focused refinements;
- `source/DESIGN_SPEC.md` §4 and `source/CHECKPOINT_DECISIONS.md`.

**What is in the repo:**
- **Scripts:** `author_lx_review_and_batch_b.py`, which reads the backup taken before this round. Its output in `staging-review-b/` is identical to the imported files.
- **Change record:** `staging-review-b/MIGRATION.json` (29 changes).
- **Test fixture changes:** `staging-review-b/TEST_FIXTURE_CHANGES.json`.
- **Before/after sheets:** `before-after-review-b/` (30 sheets).
- **Backup:** `00-project/backups/2026-11-29-before-lx-refinements-and-batch-b/`.

**Not touched:**
- the frozen reference JSON (fingerprints OK);
- Chapter 2;
- the main app, its databases, import pipeline and worktrees;
- AI services.

No new lessons were created.

## 1. Batch A refinements

| Screen | Change |
|---|---|
| L05-S14 | notice → `scene_sequence` with one scene: Mia "I'm fine, thanks. And you?", Leo "I'm fine, too." with *too* marked, a required fact too = أيضًا, and the explanation "Use too when you feel the same." as the scene label (optional Arabic). The duplicated paragraph is gone. No new field: an existing scene capability, as asked. |
| L05-S15 | Fresh audio, Mia "I'm fine, thank you. And you?". The correct option and feedback are unchanged; the audio checks were updated. |
| L03-S04 | The temporary picture was redrawn without the heart; same image id. |
| L03-S19 | The note was removed. A compact square picture (Maya and Leo only) uses the existing image slot with aspect 1:1. |
| L03-S13 | The contrast rows follow the selected friend: Leo gets "This is Leo." / "This is my friend, Leo.", Mia the same with her name. Each row is written out with Maya's audio, through the new per-model `contrast`. |
| L03-S11 | The useful language is kept as optional help behind the existing "What can I say?" control, closed by default. "Friend: Mia" stays visible through S12. |
| L06-S08 | "Also correct" follows the selected pair: "I'm Mia, not Nora." (Mia's voice) / "I'm Nora, not Mia." (Nora's voice), with optional Arabic meanings أنا ميا، ولست نورا. / أنا نورا، ولست ميا. The correction exercises and their patterns are unchanged. |

**Shared visual fallback (approved):** a picture without a file now renders nothing, on every screen, including the app's own screens.
- **Learners** never see "Picture coming later".
- **Reviewers:** the reviewer drawer lists each picture as "temporary picture" or "picture missing".
- **Required visual stimuli:** none in these lessons. The rule (a text fallback, or the question must not proceed) is documented.
- **Visual difference:** the frozen reference lessons no longer show their empty placeholder frames. Their JSON is unchanged, and the reference checks pass.
- **L07-S06:** the improved notice-meaning rendering stays as approved.

## 2. Batch B (DESIGN_SPEC §4)

**Speaker reveal (LX-03)** (`speaker_reveal: [{speaker, before, at}]`, on a guided exchange or a scenario):
- **Before the introduction:** the partner is "New visitor" everywhere the learner or a screen reader meets them: the line label, the audio button's name, the role-play header, the setup's "You talk to", the situation, the goal and the hints.
- **After it:** once the introduction line (turn `at`) displays, the real name is shown.
- **Retries and fresh attempts:** a retry that starts later shows the name; a fresh attempt hides it again.
- **Enforced by the checker:** it rejects a name anywhere before the introduction.
- **Unchanged:** voices, answers and branches.

**L02:**
- **S03:** "Listen to Alex and Mia.", a visible dialogue, with no listening claim.
- **S05:** the note and portrait are removed.
- **S12:** a one-line explanation ("Same meaning. The second form is shorter.", my English for the specified Arabic, المعنى نفسه؛ الصيغة الثانية مختصرة.).
- **S08 + S13:** a "Meet someone" set, each card with its own label: "Say it first" (ابدأ التعارف) and "Reply" (ردّ على التحية). Glosses, audio and the You too example are kept; the notes are removed.
- **S10:** speaking → a one-turn `guided_exchange`: "A new visitor", Leo hidden until "I'm Leo.". The hints say "their name".
- **S11:** Maya hidden until "I'm Maya. What's your name?"; title, situation and goal as specified.

**L07:**
- **S02:** "Listen to the ending." with a temporary leaving picture.
- **S14:** note "A friendly way to say goodbye."
- **S04:** two phrases; "See you." with its meaning أراك لاحقًا / إلى اللقاء (new phrase `meaning`).
- **S05:** card → `scene_sequence`, two scenes with required meanings:
  - "You understand", OK = حسنًا / فهمت;
  - "An apology", That's OK = لا بأس (لا مشكلة).
- **S07:** "Alex is leaving. What do you say?"; the wrong feedback says the question starts or continues a meeting.
- **S11:** new audio (Leo "How are you?") and options, so it no longer rehearses checkpoint item S08.
- **S13:** four required moves, with role "Name: Mia" and Alex hidden until "I'm Alex. What's your name?":
  1. greet and ask their name;
  2. give your name and say Nice to meet you, in either order;
  3. answer and ask back;
  4. say goodbye.

  The feedback names what's missing ("Good name. Now say you're happy to meet Alex.", "Good answer. Now ask Alex back.", "Now say goodbye.").
- **Order:**

  ```
  S01 S02 S03 S04A S14 S04 S05 S07 S12 S08 S09 S10 S11 S15 S13 S06 S16
  ```

  (S06 is now "Other short replies", after S13.)

**Checkpoint L04** (eight moves, weights 10/20/20/50 and pass predicates unchanged):
- **Order:**

  ```
  S01 S06 S07 S04 S08 S02 S03 S05 S09 S10 S11
  ```

  The role-play now comes before the standalone items that give away its question, its farewell and the friend construction. Later items can still be primed by the role-play, so they are not independent evidence.
- **S01:** the specified text.
- **S06:** the setup shows "First meet a visitor. Later, talk to Alex and introduce Mia." and "You talk to: New visitor, Alex and Mia".
- **S07:**
  - Leo is hidden until "I'm Leo. What's your name?";
  - the hints before that say "the visitor" / "their name";
  - the narrator line "Later, Alex comes over." is a scene divider labelled "Later" / لاحقًا, with its own audio;
  - the role card stays pinned.
- **S09:** I'm Nora. / i'm Nora. / Im Nora., with matching feedback.
- **S10 and S11** stay unscored, after every scored item.
- **Result screen** (`CheckpointResultPlus`):
  - **Heading:** "Checkpoint passed" (rubric 3) / "Checkpoint passed with support" (rubric 2) / "Not yet — practise and try a new checkpoint." Never "mastered"; the internal state ids are kept.
  - **First-try line:** "All assessed tasks correct on the first try." only when all six scored items and all eight turns were first try.
  - **Breakdown:** a row per component. Reading and writing are listed separately as "Not scored".
  - **Practice list:** "Practise this" lists every wrong scored item, even after a pass.
- **Attempts:**
  - **Practice:** a practice retry still never replaces the first attempt.
  - **Fresh attempt:** "Try a new checkpoint" starts one, with a new attempt number and reset answers, support state and speaker reveal. Earlier results stay in "Earlier attempts in this session".
  - **Persistence:** the preview keeps nothing after a reload; it claims no durable history.
- **Skips:** a skipped turn is never counted as matched.

## 3. Changed test fixtures (recorded, not hidden)

Answer tests went from 444 to **454**. Details are in `TEST_FIXTURE_CHANGES.json`.
- **`A1-C01-L02-S10` → `A1-C01-L02-S10#1`:** the screen became a guided exchange. "Hello, Leo. What is your name?" and "Hi, Leo." are now no-match, because the learner doesn't know the name yet.
- **`A1-C01-L07-S13#1/#3/#5` → `#1/#3/#5/#7`:** new fixtures for the four moves. They cover a wrong name, a missing Nice to meet you, a missing ask-back and a wrong closing, with exact feedback.
- **`A1-C01-AI-02#1`:** the same inputs, now also checking the reworded feedback.
- **Browser checks updated for revised questions:**
  - L05-S14/S15 (the new model and audio);
  - the picture fallback (a collapse instead of a one-line fallback);
  - the per-model contrast in the explorer checks;
  - the checkpoint result wording.

## 4. Decisions and limits

1. **L05-S14** shows the explanation as the scene's label and too = أيضًا as a fact tile: existing scene capabilities, no new field.
2. **L02-S12:** the English "Same meaning. The second form is shorter." is my translation of the specified Arabic.
3. **L02-S08/S13:** the notes were removed as "repeated notes". The labels now carry their function.
4. **L07-S05 title** "OK and That's OK" is mine; the spec gives none.
5. **Pictures:** three are drawn here and temporary: the L03 two friends (no heart), the compact S19 picture and the L07 leaving scene.
6. **Speaker reveal** refers to the authored turn index. A branch inserting lines before it is not supported, and none of these lessons has branches. The checker verifies that `at` is a line by that speaker.
7. **Attempt history** lives only in the preview session (in memory); the app backlog records durable attempts (item 9e).

## 5. Validation (final build)

Details and raw output: `validation-2026-11-29-review-b/`.

| Check | Result |
|---|---|
| App validator, A1-C01 | 0 errors; **454/454** answer cases |
| `lx_checks.mjs` | **231/231** |
| `checkpoint_checks.mjs` | **34/34** |
| `lesson_checks.mjs` (5 lessons) | **49/49** |
| New checker rules, negative test | 7 of 7 faults reported |
| Chapter 2 regression | 314/314 + 32/32 + 423/423. The 2 known position errors in the untouched C02 L04/L05 are still open. |
| Reference lessons | Unchanged; checks pass |

**Not tested:** recordings, speech recognition, a real screen reader, devices, learners.

## 6. Review packs

`review-packs/A1-C01-L05.zip`, `L03`, `L06`, `L02`, `L07`, `L04`. Each has this report, `MIGRATION.json`, `TEST_FIXTURE_CHANGES.json`, the validation folder and its before/after sheets.

## 7. Chapter acceptance and final correction (29 Nov 2026)

- **Accepted:** the owner accepted Chapter 1 as a reviewed educational chapter. The snapshot is `00-project/accepted/A1-C01-v1.0/`.
- **Final correction:** L02-S10's end message is now "You met the new visitor.", a neutral wording that stays true after a skipped line. The script is `author_c01_final_correction.py`.
- **After the correction** (`validation-2026-11-29-final/VALIDATION.md`):
  - app validator 0 errors, with 454/454 answer cases;
  - `lx_checks` 233/233, including two new skip checks;
  - `lesson_checks` L02 10/10;
  - the snapshot matches the live files;
  - the reference lessons are unchanged.
- **Review pack:** `review-packs/A1-C01-L02.zip` predates the correction, and its S10 text shows the old message.
