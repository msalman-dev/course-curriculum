# Validation: A1-C02 Batch A review refinements (29 Nov 2026)

These checks ran on the build with these refinements. Raw output is in the `.txt` files here; screenshots are in `c02-checks/`.

| Check | Result | Kind of evidence |
|---|---|---|
| App validator + proposed-contract checker, A1-C02, with `tests/answer_tests_A1-C02.json` | **0 errors** (the legacy L04/L05 now have positions 7/13); 13 known warnings (7 lessons not yet written, deferred art, the deliberate "Yes, I'm." option, an existing L05 retry-target warning); 212 proposed screens/fields checked | Technical |
| App-matcher answer cases | **421/421**: the L06-S27 fixtures were replaced for the revised turns; the matcher limitation cases are kept | Technical; the app's matcher |
| Preview short-answer guard cases (`guard_reject` / `guard_pass`) | **18/18**: straight and curly apostrophes, with and without the comma, a following sentence; full forms and full sentences pass | Technical; `tools/short_answer_guard.ts` |
| `c02_checks.mjs` | **440/440** | Technical, in the built preview |
| `lesson_checks.mjs` L02, L06, L03 | **32/32** | Technical, in the built preview |
| Chapter 1 regression | Validator 0 errors with 454/454; `lx_checks` 231/231; `lesson_checks` 49/49; `checkpoint_checks` 34/34 | Technical regression |
| Reference lessons v1.0 | Unchanged; fingerprints OK; checks pass | Technical regression |

**What `c02_checks.mjs` covers:**
- **Selected views:** each shows its own facts and lines only. In the profile layout, each fact is grouped with its sentence and audio, and every line plays exactly its own text.
- **Visitor card:** only the chosen row's question and answer are revealed.
- **Perspective:** the speaker marked "Speaking" and the arrow follow the selection. Both participants' fixed facts stay the same, the screen-reader sentence is correct, and each model has its own full or contracted forms.
- **Arabic support off:** required meanings stay and optional text goes.
- **Per-turn instructions:**
  - one at a time, the current turn's only;
  - Arabic on and off;
  - on screen with the answer box at 320×640, in long histories (S36 has 4 turns);
  - no hint or model before trying.
- **Short-answer guard in the preview:**
  - S21: "Yes, I’m." / "yes i'm" rejected with "In a short answer, use the full form: Yes, I am.", then "Yes, I am." accepted;
  - S44: "Yes, I'm. And you?" rejected;
  - S37: "Yes, you're." rejected;
  - "No, I'm not. I'm from China." accepted.
- **Revised L06-S27 turns:** either order, the feedback for a missing part, completion.
- **Notices and options:**
  - L02-S24 and L03-S14 pairs;
  - L03-S27 labelled doors (accessible names, meanings, no picture);
  - L06-S25 has two options;
  - L03-S42 has no example.
- **Missing pictures:** no frames.
- **Whole lessons at 320 px:** no sideways scrolling, role cards at every turn, hidden listening transcripts, recall cues without the answers.

**Not tested:**
- recordings;
- speech recognition (a recogniser may write "I'm" for a spoken "I am": see the guard notes);
- a real screen reader;
- devices;
- learners.
