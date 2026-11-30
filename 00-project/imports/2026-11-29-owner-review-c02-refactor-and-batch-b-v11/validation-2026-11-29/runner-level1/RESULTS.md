# Test run: Level 1 (2026-11-29T21:22)

**Version tested:** git db0cad9 with 335 uncommitted files; preview `demo/index.html` 543419696a77529f (built 2026-11-29T20:16:37.086Z, snapshot 2026-11-29).
Content: A1-C01 data 7b1f873634b8100e, tests 634fbd677495ba78; A1-C02 data f04478cfdaa5a113, tests 36f04f5187dbae0f.
Workers: 2.

**Why this scope:**
- Level 1 requested for A1-C01, A1-C02.

| Suite | Result | Summary | Time | Why it ran |
|---|---|---|---|---|
| validator_A1-C01 | pass | 0 errors, 12 warnings / Proposed screens and answer tests: clean | 3s | Level 1: app validator, proposed-contract checker, app-matcher answer cases and preview guard cases |
| validator_A1-C02 | pass | 0 errors, 11 warnings / Proposed screens and answer tests: clean | 3s | Level 1: app validator, proposed-contract checker, app-matcher answer cases and preview guard cases |
| snapshot_A1-C01-v1.0 | pass | same     a1_ch1_lesson_06.json / same     a1_ch1_lesson_07.json | 1s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-batch-a-v1.0 | pass | same     a1_ch2_lesson_06.json / == accepted answer cases (accepted_cases_A1-C02-batch-a.json): 52 entries, same; 12 REVISED with their lessons (superseded by A1-C02-batch-a-v1.1) | 1s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-batch-a-v1.1 | pass | same     a1_ch2_lesson_06.json / == accepted answer cases (accepted_cases_A1-C02-batch-a.json): 45 entries, same | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |

**Not run:**
- lx_checks: not affected at Level 1 (LX capabilities in A1-C01 (scene sequence, explorer, cue images, three-speaker dialogue, speaker reveal, 320 px, audio navigation))
- checkpoint_checks: not affected at Level 1 (checkpoint scoring, single attempts, skips, practice retries, role visibility (A1-C01-L04))
- c02_checks: not affected at Level 1 (A1-C02 Batch A (L02, L06, L03): explorer layouts, per-turn instructions, short-answer guard, topic policy)
- c02b_checks: not affected at Level 1 (A1-C02 Batch B (L08, L07, L04, L09): group perspective, practice cards, guard, topic policy)
- reference_lessons: reference lessons not affected below Level 3

Raw output and screenshots are beside this file. All of this is technical evidence, not learner evidence.
