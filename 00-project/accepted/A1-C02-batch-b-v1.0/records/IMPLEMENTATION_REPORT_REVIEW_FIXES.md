# A1-C02 owner-review fixes: implementation report

29 Nov 2026. Standalone preview only. Source: the owner's review, recorded verbatim in `REVIEW.md`. **Status: the focused fixes are applied. L08, L04 and L09 are returned for confirmation, and L07, unchanged, for its first independent review. No later lesson was started.**

**Not touched:**
- Chapter 1 and its snapshot;
- the frozen reference lessons;
- L06, L07 and L04's lesson file;
- the checkpoint and later lessons;
- the main app, its databases and import pipeline;
- AI services and final artwork.

**Backup:** `00-project/backups/2026-11-29-before-c02-review-fixes/` (chapter, L04, L07, L08, L09, tests, renderer messages, v1.0 status file, with sums). **Earlier packs:** `review-packs/superseded-2026-11-29/A1-C02-<L>-before-owner-review-fixes(.zip)` (the baselines of the delta packs).

**What is in this folder:**
- **Scripts:**
  - `apply_review_fixes.py` starts from the backup and applies only the listed changes. It asserts that every other screen, id, lesson field and test entry is unchanged.
  - `make_before_after.py` draws the before/after sheets.
- **Records:**
  - `CHANGES.json`: 17 field changes, each with before, after and why;
  - `TEST_FIXTURE_CHANGES.json`: 2 entries rebuilt.
- **Evidence:** `validation-2026-11-29/` and `before-after/`.

## 1. Deferred Topics: Personalised Vocabulary Explorer (documentation only)

The existing backlog section didn't list these requirements explicitly; it only mentioned "optional save and practice". So `00-project/plans/ENGINE_IMPROVEMENTS_FOR_APP.md`, "Future: generalised Topics / Topic Explorer", now has a **Personalised Vocabulary Explorer** subsection:
- browse and search;
- select words or word groups;
- save them to a personal collection;
- practise only the selection, through flashcards, recall, matching, listening and compatible games;
- optional-vocabulary progress tracked apart from course progress.

Nothing is built. ChatGPT's files in `plans/topics/` are unchanged, and their sums still verify.

## 2. Batch A v1.1 accepted

- **The new snapshot:** `00-project/accepted/A1-C02-batch-a-v1.1/` has:
  - L02 (22 screens), L03 (32) and L06 (29, byte-identical to v1.0);
  - their 45 answer entries (356 matcher and 18 guard cases);
  - the contracts, the records (the owner's review, the refactor report and changes) and the validation;
  - SHA-256 fingerprints.
- **v1.0** is unchanged. Its status file now says L02/L03 are superseded by v1.1, and `tools/check_accepted_snapshot.sh` prints "superseded by A1-C02-batch-a-v1.1" instead of "pending review".

## 3. Batch B corrections

| Screen | Change |
|---|---|
| L08-S05 | **Arabic labels:** شخص واحد / شخصان become طالب واحد / طلاب: اثنان أو أكثر and معلم واحد / معلمون: اثنان أو أكثر. **The Arabic explanation** now says لشخصين أو أكثر, matching "For two or more". |
| L08-S12 | **English:** "Use you to ask the group. Use we to answer for the group. Use the full form in a positive short answer." **The Arabic** follows it and ends with the model *Yes, we are.* |
| L08-S14 | **Prompt:** "You are both students. Alex asks: Are you students?" **The Arabic** follows it (أنت وزميلك طالبان، ويسألكما Alex. اختر الرد باسم المجموعة.). The options, the short-answer contrast and the feedback are unchanged. |
| L09-S31 | **The card:** Visitor A (Student · Room A) and Visitor B (Teacher · Room A) replace the recurring Eli and Daniel. **Accepts** "They're in Room A." or "They are in Room A.". **Near misses:** "They're students." *and* "They're teachers." → "Their roles are different. Give the shared room."; "We're in Room A." → "Talk about the other people."; "They're in Room B." → "Check the cards: both are in Room A." |
| L09-S27 | **The card:** Both roles: Teachers; Shared room: Room B. **Accepts** the joined sentence in either order, full, contracted or mixed, and the short forms ("They're teachers and in Room B."). **Near misses:** a fact missing, two sentences without *and*, and the S26 model itself ("They're students and they're in Room A.") → "That is the example. Use the card: teachers, Room B." |
| Perspective (L08-S08/S19, L04-S04, L09-S19) | The About badge's Arabic is **الحديث عن** (renderer messages, `README.md`, `SCREEN_TYPES.md`). The perspective and practice-card contracts are marked approved in `LESSON_FORMAT.md`, the checker header, the preview README and backlog 9h. |
| L04 | No change: the content and its 15 screens are approved as they are. |
| L07 | No change, byte-identical; it still awaits its independent review. |

Screen ids, order and every other field are unchanged.

**Future UX refinements, recorded and not built** (backlog 9h and the preview README):
- a more compact perspective layout;
- clearer multi-person fact cards, as a reusable improvement for the coming information-gap lessons.

## 4. Character consistency

`00-project/authoring/standards-v2/AMENDMENT-2026-11-29-CHARACTER-CONSISTENCY.md`, linked from the standards README and AGENTS.md:
- **The three kinds of people:**
  - recurring characters keep their story facts;
  - fictional practice characters may vary, but not confusingly on adjacent activities;
  - learner-assigned roles are for the task only.
- **Five authoring rules**, including saying in English who the learner is.

It also lists the **known A1-C02 variations**, recorded and not rewritten. Two need the designer's attention:
- **Mia's origin:** "I'm from Italy." in the frozen L01-S10, but "We're from Egypt." in the L08 story and "I'm Egyptian." in L07-S32.
- **Within L09:** Nora and Emma are from the UK on S23, then Egyptian and Japanese on S29.

## 5. Chapter metadata

`a1_ch2_chapter.json`:
- **Owner's wording:** the title "Getting to Know People" (Chapter 1's "next" line already uses it), the can-do, the learner goal and the completion ability.
- **The completion checklist:** it lost the residence and language items. I rewrote it from the Architecture v1.1 outcomes, so **please confirm it**:
  - Say where you're from, with your city, country and role
  - Ask and check personal facts with short answers
  - Talk about yourself and your group with we
  - Say a nationality and give facts about another person
  - Introduce people and say what they share
  - Ask about other people and correct simple misunderstandings (L10/L11, not yet written)
- **Kept:** the 13 lesson ids and order. The folder name and the "next" preview are unchanged.
- **Not changed (outside this pass):** the legacy checkpoint L05, whose content is unapproved, is still titled "Checkpoint: Where Are You From?".

## Answer tests

| Entry | Before | After |
|---|---|---|
| L09-S31 | Room B (Eli/Daniel), 9 cases | Room A (Visitor A/B), 13 cases |
| L09-S27 | Students + Room A, 15 cases | Teachers + Room B, 20 cases, including mixed full/contracted forms and the copied S26 model as a near miss |

- **Guard cases:** L09-S31's guard rejects are kept, and its passes moved to Room A.
- **Everything else** is asserted identical.
- **Full before/after:** `TEST_FIXTURE_CHANGES.json`.

## Validation

See `validation-2026-11-29/VALIDATION.md`.

## Before/after and packs

Under the owner's testing and review-pack policy (30 Nov 2026, `00-project/authoring/TESTING_POLICY.md`):

| Lesson | Pack | Screens in it | Baseline |
|---|---|---|---|
| L08 | **Delta** `review-packs/A1-C02-L08-delta.zip` | S05, S12, S14 (corrected); S08, S19 (perspective: About label) | `superseded-2026-11-29/A1-C02-L08-before-owner-review-fixes.zip` |
| L09 | **Delta** `review-packs/A1-C02-L09-delta.zip` | S27, S31 (corrected); S19 (perspective) | `…/A1-C02-L09-before-owner-review-fixes.zip` |
| L04 | **Delta** `review-packs/A1-C02-L04-delta.zip` | S04 (perspective: About label); content unchanged | `…/A1-C02-L04-before-owner-review-fixes.zip` |
| L07 | **Full** `review-packs/A1-C02-L07.zip` | All 33 screens: its first independent review; unchanged | — |

- **What each delta pack has:**
  - the complete updated lesson JSON and Markdown;
  - screenshots and PDF pages of the listed screens only;
  - `attached/`: `REVIEW.md`, this report, `CHANGES.json`, `TEST_FIXTURE_CHANGES.json`, the before/after sheets and the validation.
- **The before/after sheets** (`before-after/A1-C02-<L>/`) put each screen's earlier pack screenshots beside the new ones:
  - L08 S05, S08, S12, S14, S19;
  - L09 S19, S27, S31;
  - L04 S04.

## Testing scope (why this set of checks)

The change set includes a shared renderer label (`demo/app/src/messages/*.json`, the About badge). `tools/run_checks.mjs --dry-run` maps it to **Level 4 (full regression)**, so the full set ran once on the final candidate:
- the validators for C01 and C02;
- the three snapshot checks and the reference lessons;
- `c02_checks`, `c02b_checks`, `lx_checks` and `checkpoint_checks`;
- `lesson_checks` for every written lesson of C01 and C02.

This run began before the new runner existed, so its suites ran in sequence. Results are in `validation-2026-11-29/VALIDATION.md`.
