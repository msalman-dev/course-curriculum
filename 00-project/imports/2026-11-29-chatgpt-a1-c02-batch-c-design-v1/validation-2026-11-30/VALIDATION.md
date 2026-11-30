# Validation: A1-C02 Batch C (L10, L11) and the Information Board

All technical evidence; none of it is learner evidence.

| Check | Result | When |
|---|---|---|
| App validator + contract checker, A1-C02 | 0 errors (L10, L11: 0 errors; each one known warning for its deliberate "Yes, she's." / "Yes, they're." distractor option) | 30 Nov, and every later quick check |
| Answer cases (app matcher) / guard cases | 1,086 / 71 for the chapter at import, including L10/L11's 283 matcher and 32 guard cases | 30 Nov |
| Information Board checker on a deliberately broken copy | Every rule fires (`checker_negative_cases.txt`) | 30 Nov |
| `c02c_checks` (board, guard, L10/L11 screens) | **277/277** (`level4/c02c_checks.txt`) | 30 Nov, Level 4 run |
| `c02b_checks`, `c02_checks`, `lx_checks`, `checkpoint_checks`, reference lessons, C01 `lesson_checks`, snapshots | 577/577, 429/429, 233/233, all pass, pass, pass, unchanged (`level4/`) | 30 Nov, Level 4 run |
| `lesson_checks` for L10 and L11 alone | 18/18 in a separate targeted run on 30 Nov. Reported in the session; its output was not preserved | 30 Nov |
| `lesson_checks` for the whole of Chapter 2 | **Incomplete.** The first run was cut off when the session ended (`lesson_checks_A1-C02.interrupted-session-end.txt`). The rerun was stopped by the owner's no-long-runs instruction after 86 passing checks and no failure (`level4/lesson_checks_A1-C02.txt`) | 30 Nov |

## Changed since these runs (shared presentation only; L10 and L11 content unchanged)

- **Compact perspective scene:** L11-S04.
- **Compact listening player:** L10-S19, L11-S15.
- **Information Board:**
  - now opaque, with conversation lines scrolling in below it;
  - a read-only board without a current card shows as side-by-side profile cards. **L11-S18 is unaffected**, because its turns name the current group.

The chapter-level regression stays pending until chapter acceptance.
