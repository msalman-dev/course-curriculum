# Test run: Level 2 (2026-11-29T22:13)

**Version tested:** git db0cad9 with 392 uncommitted files; preview `demo/index.html` 43c168861b6410ae (built 2026-11-29T22:00:00.278Z, snapshot 2026-11-29).
Content: A1-C01 data 7b1f873634b8100e, tests 634fbd677495ba78; A1-C02 data 16ae925b5ee0c3a3, tests 36f04f5187dbae0f.
Workers: 2.

**Why this scope:**
- `levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_lesson_08.json` → Level 2: lesson content: validator + that lesson's checks
- `levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_chapter.json` → Level 1: chapter metadata: validator (fields, lesson list)
- `demo/app/scripts/c02b_checks.mjs` → Level 2: a check script: rerun that suite
- Lessons checked: A1-C02-L08.

| Suite | Result | Summary | Time | Why it ran |
|---|---|---|---|---|
| validator_A1-C02 | pass | 0 errors, 11 warnings / Proposed screens and answer tests: clean | 4s | Level 1: app validator, proposed-contract checker, app-matcher answer cases and preview guard cases |
| snapshot_A1-C01-v1.0 | pass | same     a1_ch1_lesson_06.json / same     a1_ch1_lesson_07.json | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-batch-a-v1.0 | pass | same     a1_ch2_lesson_06.json / == accepted answer cases (accepted_cases_A1-C02-batch-a.json): 52 entries, same; 12 REVISED with their lessons (superseded by A1-C02-batch-a-v1.1) | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| snapshot_A1-C02-batch-a-v1.1 | pass | same     a1_ch2_lesson_06.json / == accepted answer cases (accepted_cases_A1-C02-batch-a.json): 45 entries, same | 0s | Level 1: accepted snapshot fingerprints and live-file comparison |
| c02b_checks | pass | 577/577 C02 Batch B checks passed | 826s | Level 2: suite of a changed component or script (script) |
| lesson_checks_A1-C02 | pass | ✔ A1-C02-L08 no page errors (wrong first) / All checks passed | 97s | Level 2: the affected lessons |

**Not run:**
- lx_checks: not affected by this change set (LX capabilities in A1-C01 (scene sequence, explorer, cue images, three-speaker dialogue, speaker reveal, 320 px, audio navigation))
- checkpoint_checks: not affected by this change set (checkpoint scoring, single attempts, skips, practice retries, role visibility (A1-C01-L04))
- c02_checks: not affected by this change set (A1-C02 Batch A (L02, L06, L03): explorer layouts, per-turn instructions, short-answer guard, topic policy)
- validator_A1-C01: chapter not affected
- reference_lessons: reference lessons not affected below Level 3

Raw output and screenshots are beside this file. All of this is technical evidence, not learner evidence.
