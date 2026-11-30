# Test run: Level 1 (2026-11-30T15:21)

**Quick run while editing.** This change set needs **Level 2** on the final candidate.

**Version tested:** git 1f98e44 with 4 uncommitted files; preview `demo/index.html` 12bab805947268eb (built 2026-11-29T23:04:07.763Z, snapshot 2026-11-29).
Content: A1-C01 data 7b1f873634b8100e, tests 634fbd677495ba78; A1-C02 data d7248c8cdcf176c7, tests ec45057586dba717.
Workers: 2.

**Why this scope:**
- `levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_lesson_12.json` → Level 2: lesson content: validator + that lesson's checks
- `levels/a1/02-pilots/ch02-where-are-you-from/tests/answer_tests_A1-C02.json` → Level 2: answer patterns or fixtures: matcher via the validator + the affected lessons' checks

| Suite | Result | Summary | Time | Why it ran |
|---|---|---|---|---|
| validator_A1-C02 | pass | 0 errors, 10 warnings / Proposed screens and answer tests: clean | 2s | Level 1: app validator, proposed-contract checker, app-matcher answer cases and preview guard cases |
| snapshot_A1-C01-v1.0 | pass | same     a1_ch1_lesson_06.json / same     a1_ch1_lesson_07.json | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-batch-a-v1.0 | pass | same     a1_ch2_lesson_06.json / == accepted answer cases (accepted_cases_A1-C02-batch-a.json): 52 entries, same; 12 REVISED with their lessons (superseded by A1-C02-batch-a-v1.1) | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-batch-a-v1.1 | pass | same     a1_ch2_lesson_06.json / == accepted answer cases (accepted_cases_A1-C02-batch-a.json): 45 entries, same | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-batch-b-v1.0 | pass | same     a1_ch2_lesson_09.json / == accepted answer cases (accepted_cases_A1-C02-batch-b.json): 48 entries, same | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |

**Not run:**
- lx_checks: not affected by this change set (LX capabilities in A1-C01 (scene sequence, explorer, cue images, three-speaker dialogue, speaker reveal, 320 px, audio navigation))
- checkpoint_checks: not affected by this change set (checkpoint scoring, single attempts, skips, practice retries, role visibility (A1-C01-L04))
- c02_checks: not affected by this change set (A1-C02 Batch A (L02, L06, L03): explorer layouts, per-turn instructions, short-answer guard, topic policy)
- c02b_checks: not affected by this change set (A1-C02 Batch B (L08, L07, L04, L09): group perspective, practice cards, guard, topic policy)
- c02c_checks: not affected by this change set (A1-C02 Batch C (L10, L11): Information Board (hidden facts, reveals, assisted reveals, current card, read-only board, fresh practice), he/she/they guard, choice text cards, listening, reading)
- validator_A1-C01: chapter not affected
- reference_lessons: reference lessons not affected below Level 3

Raw output and screenshots are beside this file. All of this is technical evidence, not learner evidence.
