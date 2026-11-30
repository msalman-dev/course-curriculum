# A1-C02-L13 "Writing Your Personal Profile": accepted snapshot v1.0

**Status (owner, 1 Dec 2026):** the learning experience and design are approved, with the keyword hints kept in English. The targeted playthrough passed (14/14). This snapshot is the accepted record. A change needs a new version.

**Still pending (not part of this acceptance):**
- **real-device testing of S07 with the on-screen keyboard.** The keyboard-sized viewport check passed (`validation/writing-component/`), but that is not a real device;
- the chapter-level regression, run at chapter acceptance;
- final artwork, real recordings and learner testing.

| | |
|---|---|
| Lesson | A1-C02-L13, position 12, 8 screens S01–S08 (new ids; no earlier L13 existed) |
| Answer tests | none: no matcher-graded answers. S04 and S06 are choices; S07 is ungraded writing, recorded as "submitted" |
| Writing (S07) | `open_response`, writing only. The learner's exact text, first and latest draft, is kept for the session. The example is hidden until asked. Arabic support for the checklist and closing text. Neutral "Not graded" |
| People | Farah and Hiba, fictional, in the model profile only (narrator audio) |

## Validation (technical evidence only)

| Check | Result |
|---|---|
| App validator + contract checker | 0 errors, 0 warnings for L13 (`level1/`) |
| Accepted snapshots | Unchanged |
| Targeted playthrough (`l13_playthrough.mjs`, 390 px, Arabic on) | 14/14. S04/S06: wrong, then right. S07: write, submit, compare, edit, resubmit, with exact drafts and one "submitted" record. The lesson completes |
| Writing component checks (`writing-component/open_response_checks.txt`, on the writing example) | 42/42, including a 320×360 keyboard-sized viewport |

**Note:** the completion screen's accuracy counts only the choice questions, never the writing task.

Preview: `demo/index.html` 739bd4327f108f2c.

Check with `tools/check_accepted_snapshot.sh 00-project/accepted/A1-C02-L13-v1.0`.
