# Test run: Level 2 (2026-11-30T15:24)

**Version tested:** git 1f98e44 with 8 uncommitted files; preview `demo/index.html` d9a99c8d9344be17 (built 2026-11-30T15:23:22.690Z, snapshot 2026-11-30).
Content: A1-C01 data 7b1f873634b8100e, tests 634fbd677495ba78; A1-C02 data d7248c8cdcf176c7, tests ec45057586dba717.
Workers: 2.

**Why this scope:**
- `levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_lesson_12.json` → Level 2: lesson content: validator + that lesson's checks
- `levels/a1/02-pilots/ch02-where-are-you-from/tests/answer_tests_A1-C02.json` → Level 2: answer patterns or fixtures: matcher via the validator + the affected lessons' checks
- `demo/app/scripts/c02_l12_checks.mjs` → Level 2: a check script: rerun that suite
- `tools/test_impact.json` → Level 1: test tooling: run the quick level to exercise it
- Lessons checked: A1-C02-L12.

| Suite | Result | Summary | Time | Why it ran |
|---|---|---|---|---|
| validator_A1-C02 | pass | 0 errors, 10 warnings / Proposed screens and answer tests: clean | 3s | Level 1: app validator, proposed-contract checker, app-matcher answer cases and preview guard cases |
| snapshot_A1-C01-v1.0 | pass | same     a1_ch1_lesson_06.json / same     a1_ch1_lesson_07.json | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-batch-a-v1.0 | pass | same     a1_ch2_lesson_06.json / == accepted answer cases (accepted_cases_A1-C02-batch-a.json): 52 entries, same; 12 REVISED with their lessons (superseded by A1-C02-batch-a-v1.1) | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-batch-a-v1.1 | pass | same     a1_ch2_lesson_06.json / == accepted answer cases (accepted_cases_A1-C02-batch-a.json): 45 entries, same | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-batch-b-v1.0 | pass | same     a1_ch2_lesson_09.json / == accepted answer cases (accepted_cases_A1-C02-batch-b.json): 48 entries, same | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| c02_l12_checks | pass | 157/157 L12 checks passed | 85s | Level 2: suite of a changed component or script (script) |
| lesson_checks_A1-C02 | pass | ✔ A1-C02-L12 no page errors (wrong first) / All checks passed | 51s | Level 2: the affected lessons |

**Not run:**
- lx_checks: not affected by this change set (LX capabilities in A1-C01 (scene sequence, explorer, cue images, three-speaker dialogue, speaker reveal, 320 px, audio navigation))
- checkpoint_checks: not affected by this change set (checkpoint scoring, single attempts, skips, practice retries, role visibility (A1-C01-L04))
- c02_checks: not affected by this change set (A1-C02 Batch A (L02, L06, L03): explorer layouts, per-turn instructions, short-answer guard, topic policy)
- c02b_checks: not affected by this change set (A1-C02 Batch B (L08, L07, L04, L09): group perspective, practice cards, guard, topic policy)
- c02c_checks: not affected by this change set (A1-C02 Batch C (L10, L11): Information Board (hidden facts, reveals, assisted reveals, current card, read-only board, fresh practice), he/she/they guard, choice text cards, listening, reading)
- validator_A1-C01: chapter not affected
- reference_lessons: reference lessons not affected below Level 3

Raw output and screenshots are beside this file. All of this is technical evidence, not learner evidence.
