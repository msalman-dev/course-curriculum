# Validation: Chapter 1 after the final L02-S10 correction (29 Nov 2026)

**The correction:** the A1-C01-L02-S10 `feedback_success` now reads "You met the new visitor.", which stays true when the learner skips the line. The lesson format has no outcome-specific message for a skipped turn, so neutral wording was used. The preview was rebuilt afterwards (`node demo/build_preview.mjs --as-of 2026-11-29`).

All results are technical evidence; none is learner evidence. Raw output is in the `.txt` files here.

| Check | Result |
|---|---|
| App validator + proposed-contract checker, A1-C01, with `answer_tests_A1-C01.json` (`validator_A1-C01.txt`) | 0 errors, 12 known warnings; **454/454** app-matcher answer cases |
| `lx_checks.mjs` (`lx_checks.txt`) | **233/233**. There were 231 before the correction, plus the two new skip checks: after skipping S10, the end message is "You met the new visitor." and doesn't say "you asked"; Leo's name is still revealed after his introduction line |
| `lesson_checks.mjs A1-C01-L02` (`lesson_checks_L02.txt`) | **10/10** (support off and on, wrong answers first, role cards, completion, no page errors) |
| Accepted snapshot `accepted/A1-C01-v1.0` (`accepted_snapshot.txt`) | Fingerprints OK; all 8 live files are identical to the snapshot. Run again after the browser checks finished |
| Reference lessons v1.0 (`reference_lessons.txt`) | A1-C01-L01 and A1-C02-L01 match v1.0; runtime checks pass |

**Not re-run after the correction,** because it changed L02 data only: `checkpoint_checks.mjs` (34/34) and `lesson_checks.mjs` for the other four lessons. Their 49/49 total included L02. Both last passed earlier the same day, in `../validation-2026-11-29-review-b/`.

**Not tested:** recordings, speech recognition, a real screen reader, devices, learners.
