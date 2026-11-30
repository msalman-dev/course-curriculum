# A1-C02 topic-policy refactor and Batch B v1.1: implementation report

29 Nov 2026. Standalone preview only. **Status: implemented from ChatGPT's revisions. Six lessons are returned for independent review; later lessons are not started.**

**Not touched:**
- Chapter 1 and its accepted snapshot;
- the frozen reference lessons (C01-L01, C02-L01);
- C02-L06;
- the checkpoint and later lessons;
- the main app, its databases, the import pipeline and worktrees;
- AI services and final artwork.

No Topic feature was built, and no lesson JSON has topic fields. The course works without the future Topic Explorer.

**What is in this folder:**
- **Package:** `source/` (ChatGPT's package; SHA-256 sums verified on arrival).
- **Scripts:**
  - `author_c02_batch_b_v11.py`: Batch B v1.1, ported from the v1 script;
  - `apply_topic_refactor.py`: merges the lessons and archives retired activities;
  - `build_refactor_tests.py`: answer tests.
- **Records:**
  - `CHANGES.json`: per-screen status;
  - `TEST_FIXTURE_CHANGES.json`: retired and rebuilt fixtures;
  - `TEST_LIMITATIONS.json`;
  - `staging-batch-b/ADDED.json`: adaptations beyond literal translation.
- **Evidence:** `validation-2026-11-29/` and `before-after/`.
- **Backup:** `00-project/backups/2026-11-29-before-topic-refactor/` (chapter, the six lessons, tests, image manifest, with sums).
- **Earlier packs:** kept in `review-packs/superseded-2026-11-29/`.

## Task 1: deferred Topics feature (recorded, not built)

- **Backlog:** the authoritative deferred app backlog is `00-project/plans/ENGINE_IMPROVEMENTS_FOR_APP.md`. It has a new section, **"Future: generalised Topics / Topic Explorer (TODO later)"**. It covers:
  - a shared Topic capability generalised from the games' topic model, for vocabulary, lessons, games and other experiences;
  - an Explore Topics page and related-topic recommendations after lessons;
  - optional by construction: no effect on completion or checkpoint eligibility, never a prerequisite;
  - starting from the 11 country–nationality pairs, compatibility, and the design work to do after inspecting the app.
- **Starting point (read only):** the app's existing `GameTopic` Mongoose model, `server/src/modules/games/game-topic.model.ts` (branch feat/seed-data, commit 09ee16f).
- **References:** `TOPICS_DEFERRED_BACKLOG.md`, `TOPIC_SEED.csv` and `TOPIC_LINKS_DESIGN.json` are preserved unchanged in `00-project/plans/topics/`, with sums and a README saying they are not a schema or contract.

## Task 2: educational policy

- **The amendment:** `00-project/authoring/standards-v2/AMENDMENT-2026-11-29-VOCABULARY-SCOPE.md`. The adopted standards stay unedited, and their sums still verify. The standards README lists the amendment.
- **Its rules:**
  - choose vocabulary for the communicative goal, never to exhaust a source's list;
  - classify every item as core, supporting, recognition or optional topic vocabulary;
  - optional topic words are never prerequisites;
  - reuse taught vocabulary naturally;
  - design each lesson around its own objective, not a screen structure;
  - no topic fields in lesson JSON.
- **Chapter 2 scope amendment:** `source/CHAPTER_02_POLICY_OVERLAY.json` and `source/REVISED_LEXICAL_POLICY.csv`.
  - The 13 lesson ids and positions are unchanged.
  - There are 26 core targets and 8 optional topic words.
  - Historical specifications are kept; the overlay supersedes only lexical counts and owners.
- **Also recorded in:** `AGENTS.md`, `PROJECT_STATE.md` and `WORK_QUEUE.md`.

## Task 3: L02 and L03 refactor

**Comparison first:** before applying ChatGPT's candidates, I compared them with the live files.
- **Kept screens:** every screen marked "keep" in `SCREEN_CHANGES.csv` is byte-identical to the live screen. Every screen that differs is marked "revise". So the live files are exactly the packs ChatGPT worked from.
- **Order:** the screen order is preserved.

| Lesson | Before | After | Retired (archived) | Revised | Unchanged |
|---|---|---|---|---|---|
| L02 | 32 | 22 | S15–S21, S32–S34 (the Mexico/Spain/Turkey cycle and redundant recalls) | S35–S39 | 17 |
| L03 | 33 | 32 | S34 (Spain recall) | S24, S36, S40 | 29 |

**The revisions:**
- **L02:**
  - S35 is a listening item (Japan).
  - S36 is a visitor card (Osaka, Japan).
  - S37 and S38 are city and country writing (Osaka / Japan).
  - S39 is the exchange (Rome / Italy).
  - Its metadata: 14 minutes, the core list without the optional countries, completion wording.
- **L03:**
  - S24 is "Are you from Brazil?".
  - S36 has the country Egypt on the card and in turn 2.
  - S40 is "Are you from Japan?".
  - In its metadata, the recycled-language note is updated.

The candidates were applied as supplied; nothing was redesigned. Osaka and Rome are new recognition cities (`exposure`).

**Accepted snapshot:** `00-project/accepted/A1-C02-batch-a-v1.0/` is unchanged. A status file beside it, `A1-C02-batch-a-v1.0.status.json`, outside its fingerprints, records that L02 and L03 were revised and are pending review.
- `tools/check_accepted_snapshot.sh` now reports them as **REVISED**, not CHANGED, while L06 and every other accepted case must still match.
- If the review accepts L02 and L03, they go into a new snapshot version.

## Task 4: Batch B v1.1 (migrated from the v1 implementation)

Batch B v1 was already implemented (pending review), so I **migrated it**: `author_c02_batch_b_v11.py` regenerates the four lessons from `BATCH_B_DESIGN-v1.1.json`.
- **Patterns:** every fact-specific answer pattern I had written for v1 follows the new facts.
- **Unchanged screens:** a screen whose content didn't change keeps its live object verbatim.

| Lesson | v1 | v1.1 | Retired | Revised | New |
|---|---|---|---|---|---|
| L08 | 27 | 27 | – | S18 (not from Japan), S23 (we're from China); S11 one near-miss list (see below) | – |
| L07 | 33 | 33 | – | – (byte-identical) | – |
| L04 | 23 | 15 | S14–S21 (the Mexican/Spanish card, matching and recall screens) | S13 (Maya and Leo introduce themselves), S23 (from Italy), S24 (Sofia is Chinese), S26 (Emma is Japanese), S28 (Eli: Egypt, Egyptian) | – |
| L09 | 30 | 18 | S02–S12 (the nationality bank and recalls), S22, S24, S28 | S19 (we/you/they with Role and Room), S21 (shared vs different roles and rooms), S26/S27 (and-joining with Room A), S29 (shared role and room, Nora's own nationality); S23 one near miss (below) | S31 (shared room), S32 (listening: shared role) |

**Where things are:**
- **Archive:** the 33 retired activities (10 from L02, 1 from L03, 8 from L04, 14 from L09) are in `levels/a1/02-pilots/ch02-where-are-you-from/archive/a1_ch2_topic_refactor_retired_2026-11-29.json`. Each is the live object, with its provenance (accepted Batch A v1.0, or the pending Batch B v1). ChatGPT's own `ARCHIVED_ACTIVITIES.json` is in `source/`. No retired id is reused.
- **Legacy L04:** its archive and migration record from Batch B v1 still stand. Its retired ids, S02/S05/S06/S07/S12, are still not reused.
- **Kept from Batch B v1:** the multi-participant perspective, the practice-card role cards, the short-answer guard requirements, the temporary assets (the v1.1 asset map is identical), Nora and Eli in the cast, and the component checks.

**Two additions of mine, recorded in `ADDED.json`:**
- **L08-S11:** the wrong-country near miss now lists core countries only.
- **L09-S23:** the v1 near miss "They're British." was removed, because British is now an optional word. It was replaced by "They're from the US." → "Check the card: they are from the UK."

**Topic-policy scan:** none of the eight optional words appears in any active content of the six lessons; the only mention is in one internal authoring note. The browser checks repeat this on every rendered screen (below).

## Answer tests

`build_refactor_tests.py` starts from the tests before the refactor:
- **Retired:** the 21 entries of retired screens (73 cases) are removed and kept in `TEST_FIXTURE_CHANGES.json`.
- **Rebuilt in Batch A:** only the revised entries (L02-S37, S38, S39#1; L03-S36#3, S40), from `BATCH_A_CHANGED_TEST_SEEDS.csv` plus adapted cases. ChatGPT's pattern-syntax seeds are expanded into every concrete learner input, e.g. "No, I'm not. I am from Egypt.". The before and after of each rebuilt entry are recorded.
- **Unchanged:** every other Batch A and L01 entry is asserted byte-identical, including the guard cases.
- **Replaced in Batch B:** the 61 v1 entries were replaced by 48 v1.1 entries, from `BATCH_B_ANSWER_TEST_SEEDS-v1.1.csv` plus added cases adapted to the new facts: mixed contractions, punctuation and case, wrong facts, wrong pronoun, missing parts, either order, guard.
- **UI seeds:** the 54 choice, matching and reorder seed rows are checked in the browser.

The guard tests from `BASELINE_SHORT_ANSWER_GUARD_TESTS.csv` (identical to v1) are kept. The future they/he/she unit cases moved from the retired L09-S22 to L09-S31.

## Browser-check updates

- **Batch A suite (`c02_checks.mjs`):** the two checks of the retired L02 country set (flags, pictures off) are replaced by a topic-policy check: the retired screens are gone and the UK/US screens stay. Pictures off is now checked on L02-S13.
- **Batch B suite (`c02b_checks.mjs`):**
  - the L09 nationality-set check is replaced: L04 and L09 have no word cards or matching, and L09 opens with the friends scene;
  - the L04-S24 note text and the L09-S21 mixed-pair check follow v1.1.
- **Both suites:** they now check that no optional topic word appears on any rendered screen of their lessons.

## Points for the review

1. **Recurring names still get different facts on practice cards** (now with core words only):
   - Nora is Australian (L07-S28) and from Italy and Australian (L04-S28), then a teacher in Room A (L09-S21) and Egyptian in Room B (L09-S29).
   - Eli is from Egypt and Egyptian (L04-S28), then a student in Room B (L09-S21/S31).
2. **The v1 report's other points still apply** where their screens remain: L08-S14's English prompt, L08-S05's شخصان, the "About" Arabic, L07-S21 before S22, and the chapter description's old scope.
3. **L09 now has 18 screens:**
   - 15 practise introductions, *this/these*, *we/you/they* and shared versus individual facts (S13–S21, S31, S32, S25–S27, S29);
   - one is a country task (S23, the UK);
   - the other two are the opening and the recap;
   - nationality appears only once, as Nora's own fact in the role-play.

## Validation

See `validation-2026-11-29/VALIDATION.md`.

## Review packs

`review-packs/A1-C02-L02.zip`, `L03`, `L08`, `L07`, `L04` and `L09`.
