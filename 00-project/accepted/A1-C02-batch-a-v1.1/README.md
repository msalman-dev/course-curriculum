# A1 Chapter 2 "Getting to Know People", Batch A: accepted snapshot v1.1

**Milestone (owner, 29 Nov 2026):** the revised A1-C02-L02 and A1-C02-L03 from the topic-policy refactor are approved. With the unchanged L06, they form accepted Batch A v1.1.
- **Still pending:** final artwork, audio verification, learner testing and production integration.
- **No further redesign pass.** A change to these lessons needs a new snapshot version.

| Lesson | Position | Title | Screens | Since v1.0 |
|---|---|---|---|---|
| A1-C02-L02 | 2 | Talking About Your City and Country | 22 | Topic refactor: 10 activities retired, S35–S39 revised (Japan, Osaka, Rome/Italy) |
| A1-C02-L06 | 3 | Talking About Your Role | 29 | Unchanged (byte-identical to v1.0) |
| A1-C02-L03 | 4 | Checking Personal Information | 32 | Topic refactor: S34 retired; S24, S36, S40 revised (Brazil, Egypt, Japan) |

**What v1.0 is now:** `00-project/accepted/A1-C02-batch-a-v1.0/` stays unchanged as the record of the first acceptance. Its status file (`A1-C02-batch-a-v1.0.status.json`) says L02/L03 are superseded by this version.

**Sources:**
- the refactor: `00-project/imports/2026-11-29-chatgpt-a1-c02-topic-refactor-v1/` (ChatGPT's candidates, applied as supplied);
- the acceptance: `records/OWNER_REVIEW_2026-11-29.md`;
- the vocabulary policy: `00-project/authoring/standards-v2/AMENDMENT-2026-11-29-VOCABULARY-SCOPE.md` (26 core / 8 optional topic words; none of the optional words is required).

## What is here

| Folder | Contents | Compared with the live files? |
|---|---|---|
| `lessons/` | The three accepted lesson files | Yes, byte for byte |
| `tests/accepted_cases_A1-C02-batch-a.json` | The answer cases of the three lessons: 45 entries, 356 app-matcher cases and 18 preview guard cases. The 7 entries of retired screens are gone; L06's 13 entries are identical to v1.0 | Yes, entry by entry against the live test file |
| `tests/answer_tests_A1-C02.json` | The whole chapter test file at acceptance | No: it grows with later lessons |
| `context/a1_ch2_chapter.json` | The chapter manifest at acceptance, with the owner's new title, can-do, goal and completion text, and the 13 lessons unchanged. It is context, not accepted content | No |
| `contracts/` | The preview contracts as of acceptance: `SCREEN_TYPES.md`, `LESSON_FORMAT.md`, `proposed_lc_extensions.ts`, `short_answer_guard.ts`, `PREVIEW_SCREENS_README.md`, `manifest.json` | No |
| `records/` | The owner's review, the refactor's implementation report, `CHANGES_TOPIC_REFACTOR.json`, `TEST_FIXTURE_CHANGES_TOPIC_REFACTOR.json` and `TEST_LIMITATIONS.json` | No |
| `validation/` | The validation of the build at acceptance (`VALIDATION.md`, raw output), plus `at-acceptance/` with the validator on the accepted cases | No |

`SHA256SUMS` fingerprints every file. Check with `tools/check_accepted_snapshot.sh 00-project/accepted/A1-C02-batch-a-v1.1`.

## Known limitations

They are unchanged from v1.0 (see its README):
- the open place slot (L02's personal answer accepts any word);
- the preview-only, transcript-only short-answer guard;
- no pronunciation checking;
- the 14 contractions the app expands;
- temporary pictures and the unverified browser voice;
- no device, screen-reader or learner testing;
- none of the proposed screens exists in the app yet (backlog 9c–9h).

The retired activities are archived in the chapter's `archive/a1_ch2_topic_refactor_retired_2026-11-29.json`; their ids are never reused.
