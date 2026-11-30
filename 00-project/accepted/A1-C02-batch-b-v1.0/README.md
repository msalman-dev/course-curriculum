# A1 Chapter 2 "Getting to Know People", Batch B: accepted snapshot v1.0

**Milestone (owner, 30 Nov 2026):** Batch B v1.1 is educationally accepted, including every earlier requested correction and the focused L08 character-consistency fix. L07 received its complete independent review and is approved.
- **Still pending:** final artwork, audio verification, learner testing and production integration.
- **No redesign.** A change to these lessons needs a new snapshot version.

| Lesson | Position | Title | Screens |
|---|---|---|---|
| A1-C02-L08 | 5 | Talking About Us | 27 |
| A1-C02-L07 | 6 | Talking About Nationalities | 33 |
| A1-C02-L04 | 7 | Talking About Another Person | 15 |
| A1-C02-L09 | 8 | Introducing a Group | 18 |

That is 93 screens; the stable ids are preserved.

**History:**
1. **Design:** ChatGPT's Stage 7B.4.2 design. Batch B v1 was implemented on 29 Nov and migrated to v1.1 in the topic-policy refactor (`00-project/imports/2026-11-29-chatgpt-a1-c02-topic-refactor-v1/`).
2. **First review fixes:** the owner's review (29 Nov) led to L08-S05, S12 and S14, L09-S27 and S31, and the About label الحديث عن (`…-owner-review-c02-refactor-and-batch-b-v11/`).
3. **Acceptance fix:** at acceptance (30 Nov), L08-S02 and S08 lost the shared Egyptian origin of Maya and Mia (Mia's established origin is Italy, L01), and L08-S11 got fictional practice visitors (`…-2026-11-30-owner-acceptance-c02-batch-b/`).

**Accepted capabilities:**
- the multi-participant perspective in `pattern_explorer` (groups, list addressees, referent; About = الحديث عن);
- `role.title` ("Practice card");
- `role` on `text_input`;
- the "Yes, we're." guard.

## What is here

| Folder | Contents | Compared with the live files? |
|---|---|---|
| `lessons/` | The four accepted lesson files | Yes, byte for byte |
| `tests/accepted_cases_A1-C02-batch-b.json` | Their answer cases: 48 entries, 392 app-matcher cases and 21 preview guard cases | Yes, entry by entry |
| `tests/answer_tests_A1-C02.json` | The whole chapter test file at acceptance (Batch C entries included) | No |
| `context/a1_ch2_chapter.json` | The chapter manifest at acceptance (approved title, can-do, goal and completion objectives) | No |
| `contracts/` | The preview contracts at acceptance. They already include the Batch C Information Board, which is backward compatible and not used by these lessons | No |
| `records/` | The owner's review and acceptance, the implementation reports, changes, fixtures, additions and limitations | No |
| `validation/` | Three runs, below | No |

The three validation runs:
- `level4-2026-11-29/`: the full regression on the final candidate of the review fixes;
- `level2-L08-fix-2026-11-30/`: the targeted run for the L08 fix, on the exact preview build `43c168861b6410ae`;
- `at-acceptance/`: the validator on the accepted cases.

`SHA256SUMS` fingerprints every file. Check with `tools/check_accepted_snapshot.sh 00-project/accepted/A1-C02-batch-b-v1.0`.

## Validation (technical evidence only)

| Check | Result | Run |
|---|---|---|
| App validator + contract checker, A1-C02 | 0 errors | every run |
| Accepted answer cases (app matcher) / guard | 392/392 · 21/21 | at acceptance |
| `c02b_checks` (L08, L07, L04, L09) | 579/579 (29 Nov) · 577/577 after the L08 fix (one check per displayed fact; the removed Egypt facts lowered the count) | Level 4 · Level 2 |
| `lesson_checks` | 71/71 (7 C02 lessons, 29 Nov) · L08 after the fix | Level 4 · Level 2 |
| Chapter 1, references, Batch A snapshots | all pass | Level 4 (29 Nov) |

## Known limitations

- **Character consistency:** some practice-card variations recorded in `standards-v2/AMENDMENT-2026-11-29-CHARACTER-CONSISTENCY.md` remain by owner decision (no general character rewrite).
- **Short-answer guard:** preview only and transcript only; the app's matcher still accepts "Yes, we're." (backlog 9f).
- **Untested:** audio (the browser voice is unverified; the L07 stress and L09 this/these items need human-checked recordings), speech recognition, real screen readers, devices and learners.
- **App:** none of the proposed screens or fields exists in the app yet (backlog 9c–9h).
