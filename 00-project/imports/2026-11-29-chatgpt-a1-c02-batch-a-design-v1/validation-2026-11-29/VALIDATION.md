# Validation: A1-C02 Batch A (29 Nov 2026)

Raw output is in the `.txt` files here, and the screenshots from `c02_checks.mjs` are in `c02-checks/`.

| Check | Result | Kind of evidence |
|---|---|---|
| App validator (read-only) + proposed-contract checker, A1-C02 | L01, L02, L03, L06: 0 errors. **2 errors**, both in untouched files: L04 position 4 ≠ 7, L05 position 5 ≠ 13 (manifest now in v1.1 order; owner decision). Warnings: 7 lessons not yet written, deferred character art, L03-S39 "Yes, I'm." (deliberate), and an existing L05 retry-target warning. 200 proposed screens/fields checked. | Technical |
| A1-C02 answer tests (`tests/answer_tests_A1-C02.json`) | **423/423**: 55 L01 reference cases, 268 from ChatGPT's seeds (with the exact near-miss feedback), 100 added (articles, contractions, wrong facts, missing moves, wrong order, opposite order, limitations) | Technical; the app's real matcher |
| `c02_checks.mjs` (new) | **314/314** | Technical, in the built preview |
| `lesson_checks.mjs` L02, L06, L03 | **32/32** | Technical, in the built preview |
| Chapter 1 regression | Validator 0 errors with 444/444 answer tests; `lesson_checks` 48/48; `lx_checks` 182/182; `checkpoint_checks` 19/19 | Technical regression |
| Reference lessons v1.0 | Validator clean; answer tests pass; both match v1.0; browser checks pass; `sha256sum -c` OK | Technical regression |

**What `c02_checks.mjs` covers:**
- **The five explorer screens, with support text on and off:** every view must be opened before Continue, with no answer recorded. Each view shows only its own authored text, and its facts, required meanings, card names and speaker → addressee (in words, with an arrow and for screen readers). Every line plays exactly its own text. Changing view stops the audio, and there is no autoplay.
- **All three lessons played at 320 px with support off:**
  - 23 recall screens show the Arabic cue and never the English answer before the attempt;
  - 3 listening items hide the transcript until answered, and their audio button names no speaker;
  - the role card stays in view at every learner turn of the 5 role-plays;
  - no screen scrolls sideways.
- **Specific screens:**
  - the "Yes, I'm." explanation in S39;
  - the multi-line visitor card (L02-S36) and the fact-card cue (L06-S26);
  - the flags and their text labels;
  - the picture-off fallbacks (L02-S12, the flag set, L03-S27).
- **Matching:** malformed matching data is rejected by the checker (unique ids, one-to-one pairs). The UI's wrong-pair, retry and first-check behaviour is covered by `lesson_checks`.

**Not tested:**
- real recordings (browser voice, stubbed in tests);
- speech recognition (answers were typed);
- a real screen reader (names and roles only);
- real devices;
- learner time and learners.

The pictures are temporary.
