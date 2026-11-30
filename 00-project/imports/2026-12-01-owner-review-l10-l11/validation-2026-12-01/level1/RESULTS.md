# Test run: Level 1 (2026-11-30T21:21)

**Quick run while editing.** This change set needs **Level 2** on the final candidate.

**Version tested:** git eac0979 with 118 uncommitted files; preview `demo/index.html` 739bd4327f108f2c (built 2026-11-30T21:02:52.120Z, snapshot 2026-12-01).
Content: A1-C01 data 7b1f873634b8100e, tests 634fbd677495ba78; A1-C02 data 024f186362dda433, tests 662e27b46d57d75c.
Workers: 2.

**Why this scope:**
- `levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_lesson_10.json` → Level 2: lesson content: validator + that lesson's checks
- `levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_lesson_11.json` → Level 2: lesson content: validator + that lesson's checks
- `levels/a1/02-pilots/ch02-where-are-you-from/tests/answer_tests_A1-C02.json` → Level 2: answer patterns or fixtures: matcher via the validator + the affected lessons' checks

| Suite | Result | Summary | Time | Why it ran |
|---|---|---|---|---|
| validator_A1-C02 | pass | 0 errors, 9 warnings / Proposed screens and answer tests: clean | 7s | Level 1: app validator, proposed-contract checker, app-matcher answer cases and preview guard cases |
| snapshot_A1-C01-v1.0 | pass | same     a1_ch1_lesson_06.json / same     a1_ch1_lesson_07.json | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-L12-v1.0 | pass | same     a1_ch2_lesson_12.json / == accepted answer cases (accepted_cases_A1-C02-L12.json): 2 entries, same | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-L13-v1.0 | pass | same     a1_ch2_lesson_13.json / == accepted answer cases (accepted_cases_A1-C02-L13.json): 0 entries, same | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-batch-a-v1.0 | pass | same     a1_ch2_lesson_06.json / == accepted answer cases (accepted_cases_A1-C02-batch-a.json): 52 entries, same; 12 REVISED with their lessons (superseded by A1-C02-batch-a-v1.1) | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-batch-a-v1.1 | pass | same     a1_ch2_lesson_06.json / == accepted answer cases (accepted_cases_A1-C02-batch-a.json): 45 entries, same | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-batch-b-v1.0 | pass | same     a1_ch2_lesson_09.json / == accepted answer cases (accepted_cases_A1-C02-batch-b.json): 48 entries, same | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |

**Not run:**
- lx_checks: not affected by this change set (LX capabilities in A1-C01 (scene sequence, explorer, cue images, three-speaker dialogue, speaker reveal, 320 px, audio navigation))
- checkpoint_checks: not affected by this change set (checkpoint scoring, single attempts, skips, practice retries, role visibility (A1-C01-L04))
- c02_checks: not affected by this change set (A1-C02 Batch A (L02, L06, L03): explorer layouts, per-turn instructions, short-answer guard, topic policy)
- c02b_checks: not affected by this change set (A1-C02 Batch B (L08, L07, L04, L09): group perspective, practice cards, guard, topic policy)
- c02c_checks: not affected by this change set (A1-C02 Batch C (L10, L11): Information Board (hidden facts, reveals, assisted reveals, current card, read-only board, fresh practice), he/she/they guard, choice text cards, listening, reading)
- c02_l12_checks: not affected by this change set (A1-C02-L12: transcript visibility, reading stimuli, support off, reporting variants and feedback)
- listening_checks: not affected by this change set (Shared Audio Comprehension (listening group fixture) and the compact listening player)
- open_response_checks: not affected by this change set (writing-only open_response: exact text, drafts, submitted record, Arabic checklist, keyboard viewport; speaking regression)
- validator_A1-C01: chapter not affected
- reference_lessons: reference lessons not affected below Level 3

Raw output and screenshots are beside this file. All of this is technical evidence, not learner evidence.
