# Reference lessons

Approved by the owner on 28 Nov 2026 as the educational and preview reference for LanguaCinema lessons. They show implementation quality: compact vocabulary sets, grouped recall, matching, required Arabic cues with optional support text, a persistent role card, a primary phrase with alternatives, and separate grammar and writing notices.

They are **examples, not a template**. The educational standard is `00-project/authoring/standards-v2/CONTENT_AUTHORING_GUIDELINES_V2.md` (§15 says what each lesson demonstrates). New lessons choose their own activity sequence from their outcome; the screen counts (18 and 31) are descriptive, not targets.

## v1.0 (28 Nov 2026)

| Lesson | Screens | Live file | Frozen copy |
|---|---|---|---|
| A1-C01-L01 · Saying Hello | 18 | `levels/a1/02-pilots/ch01-meeting-someone-new/data/a1_ch1_lesson_01.json` | `v1.0/A1-C01-L01.json` |
| A1-C02-L01 · Saying Where You Are From | 31 | `levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_lesson_01.json` | `v1.0/A1-C02-L01.json` |

`v1.0/` also holds:
- `SHA256SUMS`, the hashes of the frozen copies;
- each lesson as Markdown;
- the answer regression tests, `answer_tests_A1-C01.json` and `answer_tests_A1-C02.json`. There are 84 cases: ChatGPT's 80 plus cases for the screens changed in the final review.

**Review-pack copies:** the packs write JSON with a 1-space indent, so their copies hash differently: A1-C01-L01 `f727a75262eb…`, A1-C02-L01 `debba2109ec2…` (as in ChatGPT's `standards-v2/SOURCE_REGISTER.json`). Parsed, they are identical to the frozen copies (checked 28 Nov 2026). The frozen hashes in `v1.0/SHA256SUMS` are the authority.

**Known metadata point:** A1-C02-L01 lists *I am from [country]* as `exposure` though S04 presents it; by the v2 rule it would be `supporting`. Not a blocker, and v1.0 stays as frozen; fix it only in a future version if the owner wants.

**Check:** `tools/check_reference_lessons.sh` runs the app's content validator (read-only, from the app repo) with the proposed-contract checks and the answer tests, reports drift from the frozen copies, and runs `demo/app/scripts/pilot_checks.mjs` in the built preview (build it first with `node demo/build_preview.mjs`).

**History:** ChatGPT pilot v1.2 → engine spec v1 group plan → owner review → final corrections. Every step is a script with its backup:

| Step | Script (in `00-project/imports/2026-11-28-chatgpt-engine-improvement-v1/`) | Backup of the input |
|---|---|---|
| Group plan | `apply_to_pilots.py` | `backups/2026-11-28-before-engine-v1-pilots/` |
| Owner review | `refine_pilots_owner_review.py` | `backups/2026-11-28-before-pilot-refinement/` |
| Final corrections | `finalize_reference_v1_0.py` | `backups/2026-11-28-before-reference-v1.0/` |

All 45 v1.2 screen ids are kept. New ids: A1-C01-L01 `S14`, `S15`; A1-C02-L01 `S29A`, `S26A`.

**Changing a reference lesson:** edit the live file, run the check, then freeze a new version folder (`v1.1/`) with its own hashes and tests. Never edit a frozen copy.
