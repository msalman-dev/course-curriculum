# A1 Chapter 2 "Where Are You From?", Batch A: accepted snapshot v1.0

**Milestone (owner, 29 Nov 2026):** the revised Batch A lessons are educationally approved and accepted as reviewed lessons in the standalone preview.
- **Still pending:** final artwork, audio verification, learner testing and production integration.
- **No further redesign pass.**

| Lesson | Position | Title | Screens |
|---|---|---|---|
| A1-C02-L02 | 2 | Talking About Your City and Country | 32 |
| A1-C02-L06 | 3 | Talking About Your Role | 29 |
| A1-C02-L03 | 4 | Checking Personal Information | 33 |

The lessons were authored from ChatGPT's Stage 7B.4.2 design package (`00-project/imports/2026-11-29-chatgpt-a1-c02-batch-a-design-v1/`), then refined after the owner's conditional approval.

## What is accepted and what isn't

- **Accepted:**
  - these three lessons;
  - the `pattern_explorer` layouts `profile`, `visitor_card` and `perspective`;
  - the `notice` `pairs` layout and labelled doors;
  - learner-turn `instruction`;
  - the preview-side short-answer guard, with its documented limitations.
- **Approved as metadata only:** the legacy A1-C02-L04 is now position 7 and L05 position 13. Only `position` changed; **their educational content is not approved**, so they are not in this snapshot.
- **Not part of this snapshot:**
  - A1-C02-L01, which is a frozen reference lesson v1.0 (`00-project/reference-lessons/v1.0/`) and unchanged;
  - L07–L13, which aren't written yet. ChatGPT will supply the Batch B designs.

## What is here

| Folder | Contents | Compared with the live files? |
|---|---|---|
| `lessons/` | The three accepted lesson files | Yes, byte for byte |
| `tests/accepted_cases_A1-C02-batch-a.json` | The answer cases for the three lessons: 52 entries, 366 app-matcher cases and 18 preview guard cases | Yes, entry by entry against the live test file |
| `tests/answer_tests_A1-C02.json` | The whole chapter test file at acceptance (421 matcher and 18 guard cases) | No: it will grow with Batch B |
| `context/a1_ch2_chapter.json` | The chapter manifest at acceptance (13 lessons, Architecture v1.1). It is context, not accepted content | No |
| `contracts/` | The preview contracts these lessons depend on, as of acceptance: `SCREEN_TYPES.md`, `LESSON_FORMAT.md`, `proposed_lc_extensions.ts` (the checker), `short_answer_guard.ts`, `PREVIEW_SCREENS_README.md`, and the picture mapping `manifest.json`. They are identical to the copies in the Chapter 1 snapshot | No |
| `records/` | The implementation reports (first build and review round), `CHANGES.json` (19 review changes), `TEST_FIXTURE_CHANGES.json` and `TEST_LIMITATIONS.json` | No |
| `validation/` | The review-round validation (`VALIDATION.md`, raw output and screenshots), plus `at-acceptance/` with the validator re-run when this snapshot was made | No |

`SHA256SUMS` fingerprints every file. To check that the live lessons and test cases still match, run `tools/check_accepted_snapshot.sh 00-project/accepted/A1-C02-batch-a-v1.0`. A change to an accepted lesson needs a new snapshot version.

## Validation

All of it is technical evidence; none of it is learner evidence.

| Check | Result | When |
|---|---|---|
| App validator and proposed-contract checker, A1-C02 | 0 errors; 13 known warnings (7 lessons not yet written, character art, the deliberate "Yes, I'm." distractor option in L03, a retry-target warning in the legacy L05) | Review build, and re-run at acceptance |
| App-matcher answer cases | 421/421 for the whole chapter; 366/366 for the three accepted lessons | Re-run at acceptance |
| Preview guard cases | 18/18 | Re-run at acceptance |
| `c02_checks.mjs` | 440/440 | Review build |
| `lesson_checks.mjs` (L02, L06, L03) | 32/32 | Review build |
| Reference lessons v1.0 | Unchanged; checks pass | Review build, and re-checked at acceptance |

The browser checks ran on the review build (29 Nov, 15:02–15:26). The lesson files haven't changed since 13:36 that day. The only later change to the preview was the Chapter 1 L02-S10 data-only wording correction, and the Chapter 2 browser checks weren't re-run after it.

## Known limitations

- **Open place slot (L02-S40):** the personal `{place}` answer checks the sentence shape only and accepts any word, such as "I'm from Japanese." It is personal and unscored, and no learner text claims more. A place-selection experience is a future enhancement (backlog 9d).
- **Short-answer guard:**
  - **Preview only:** the app's matcher still accepts "Yes, I'm." and "Yes, you're." because it expands I'm and you're (`records/TEST_LIMITATIONS.json`). The production guard is backlog 9f.
  - **Transcript only:** the guard sees only the typed or transcribed text. A recogniser that writes "I'm" for a spoken "I am" would be rejected, and a bare "I'm" spoken but transcribed as "I am" can't be detected.
- **Speech and pronunciation:** the matcher checks words only, never pronunciation. Speech recognition wasn't tested, because answers were typed in the checks.
- **Contractions:** the app's matcher expands only 14 contractions; others are listed in both forms.
- **Pictures:** temporary (`contracts/manifest.json`). Missing pictures collapse, with their status shown to reviewers only.
- **Audio:** the preview uses the browser voice; recordings haven't been verified.
- **Not tested:** real devices, a real screen reader (only accessible names and roles were checked), and learners.
- **App:** none of the proposed screens or fields exists in the app yet; see `00-project/plans/ENGINE_IMPROVEMENTS_FOR_APP.md` (items 9c–9f).
