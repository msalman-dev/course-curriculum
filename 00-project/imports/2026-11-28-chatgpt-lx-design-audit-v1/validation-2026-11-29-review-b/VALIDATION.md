# Validation: Batch A refinements and Batch B (29 Nov 2026)

These checks ran on the final build. Raw output is in the `.txt` files here; screenshots are in `lx-checks/` and `checkpoint-checks/`.

| Check | Result | Kind of evidence |
|---|---|---|
| App validator + proposed-contract checker, A1-C01, with `tests/answer_tests_A1-C01.json` | **0 errors**; 12 known warnings (deferred art; deliberate case/punctuation options); **454/454** answer cases | Technical; the app's matcher |
| Checker negative test (new rules) | 7 of 7 deliberate faults reported: name in a goal before the introduction; reveal index not a line by that speaker; name in early feedback; divider not on a narrator line; contrast audio ≠ text; bad contrast localization; non-Arabic phrase meaning | Technical |
| `lx_checks.mjs` | **231/231** | Technical, in the built preview |
| `checkpoint_checks.mjs` | **34/34** | Technical, in the built preview |
| `lesson_checks.mjs` A1-C01 L02, L05, L03, L06, L07 | **49/49** | Technical, in the built preview |
| Regression, Chapter 2 | `c02_checks` 314/314; `lesson_checks` 32/32; validator with 423/423 answer cases. The 2 known position errors in the untouched A1-C02 L04/L05 await the owner's decision. | Technical regression |
| Reference lessons v1.0 | Validator clean; answer tests pass; match v1.0; browser checks pass; fingerprints OK | Technical regression |

**`lx_checks.mjs` covers:**
- **Model switching and audio:** each model's own contrast rows only, and each row plays its own audio.
- **L05-S14 and S15:** both speakers named, *too* marked, too = أيضًا with support off, one scene. S15 has fresh audio, a hidden transcript and correct feedback.
- **Optional hints:** the L03-S11 help is closed at first and opens on request.
- **Missing pictures:** they collapse with no frame and no "missing" text, on scenes, the L07-S02 dialogue and an unmapped L02 hero.
- **Speaker reveal** in L02-S10, L02-S11 and L07-S13: no name in text or accessible names before the introduction, including after a wrong hint, and the name after it, at 320 px.
- **L07:** the S05 scenes and the S04 meaning.
- **L02:** the set's labels.

**`checkpoint_checks.mjs` covers:**
- **Wording for every tier:**
  - all right → "Checkpoint passed" + "All assessed tasks correct on the first try.";
  - one item wrong → "Checkpoint passed", no first-try line, the item listed to practise;
  - retry or hint → "Checkpoint passed with support";
  - model, skip, two items wrong or the critical item wrong → "Not yet — practise and try a new checkpoint.";
  - "mastered" never appears.
- **Results:** the breakdown and the unscored reading and writing.
- **First-attempt evidence:** kept after practice.
- **Fresh attempt:** it restarts at S01 as attempt 2, with support reset and the name hidden again. Attempt 1's result is kept unchanged and shown.
- **Speaker reveal:** no name in the setup or before the introduction (text and accessible names), and the name after it.
- **Narrator line:** shown as a "Later" divider.
- **Unchanged from before:** scoring, weights, one attempt per scored item, transcripts, role card at all 8 turns on 360×640 and 390×844, and writing reachable before the results.

**Not tested:**
- real recordings (browser voice, stubbed);
- speech recognition (answers were typed);
- a real screen reader (names and roles only);
- devices;
- learners.

The pictures are temporary.
