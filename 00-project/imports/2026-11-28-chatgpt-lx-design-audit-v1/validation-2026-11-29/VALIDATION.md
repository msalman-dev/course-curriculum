# Validation, LX Design Audit v1 Batch A (29 Nov 2026)

These checks ran on the final build (`node demo/build_preview.mjs --as-of 2026-11-29`). The raw output is in the `.txt` files here, and the screenshots from `lx_checks.mjs` are in `lx-checks/`.

| Check | Result | Kind of evidence |
|---|---|---|
| App validator (read-only) + proposed-contract checker, whole A1-C01 chapter, with `tests/answer_tests_A1-C01.json` | 0 errors, 12 warnings (deferred character art; deliberate case/punctuation options in L01, L07, L04); 163 proposed screens/fields checked; **444/444** answer cases | Technical; the app's real matcher |
| Checker negative test: 11 deliberate faults in copies of L05, L03, L06 | All 11 reported (12 messages): wrong line audio, another screen's image id, unknown speaker, non-localizable nested field, scored presentation screen, image brief, mark not in text, model audio ≠ model, role card giving the answer, unequal fact labels, language-card mark | Technical |
| `lx_checks.mjs` (new) | **182/182**: scene_sequence (L05-S02, L06-S02), pattern_explorer (L03-S13, L06-S08, support on and off), cue pictures, set thumbnails, L05-S14/S15, L03-S02/S11, L06-S04/S10, a two-speaker regression | Technical, in the built preview |
| `lesson_checks.mjs` L02, L05, L03, L06, L07 | **48/48** (support off/on, every wrong option, near misses, no-matches, groups, matching, role cards at every turn, completion) | Technical, in the built preview |
| `checkpoint_checks.mjs` (L04, unchanged) | **19/19** | Technical regression |
| `check_reference_lessons.sh` | Validator clean, 84/84 answer tests, both references match v1.0, browser checks pass | Technical regression |
| Reference fingerprints | `sha256sum -c`: A1-C01-L01 OK, A1-C02-L01 OK | Technical |

**What `lx_checks.mjs` covers:**
- **Arrival:** no audio plays by itself.
- **scene_sequence navigation:** "Next scene" stays on the screen. Back and segment jumps work, and segments never skip ahead. Continue appears only on the last scene.
- **Audio:**
  - each line plays exactly its own text;
  - changing scene stops the audio, and the next line never starts;
  - each model plays its own sentence, and switching model stops its audio.
- **Never answers:** visiting scenes and choosing models leave the answer log unchanged.
- **At 320 px, with support off and pictures off (`?images=off`):**
  - labels, required cues, name cards and facts stay;
  - the compact fallback is under 60 px, with no empty frame;
  - the last line sits above the footer, and there is no horizontal scroll.
- **Accessibility:**
  - accessible names on the segments;
  - the radio group with checked state on the model cards;
  - marks that differ in shape, and a legend in words;
  - cue pictures that are decorative (empty alt, aria-hidden).
- **Recall screens (S07–S09):** no English greeting or time word is visible before the attempt.
- **Required content with support off:** required meanings and cues stay; optional Arabic is hidden.

**Not tested:**
- real recordings (the preview uses the browser voice, stubbed in tests);
- speech recognition (answers are typed);
- a real screen reader (only the accessible names and roles were checked);
- real devices;
- learners.

Every picture is a temporary schematic.
