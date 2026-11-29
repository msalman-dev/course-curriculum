# A1-C02 Batch A (Stage 7B.4.2): implementation report

29 Nov 2026. Standalone preview only.

**Lessons:** A1-C02-L02 "Talking About Your City and Country" (position 2), A1-C02-L06 "Talking About Your Role" (position 3, new) and A1-C02-L03 "Checking Personal Information" (position 4).

**Source:** ChatGPT's design package, filed unchanged in `source/` with checksums in `SOURCE_SHA256SUMS`.

**Authorisation:** the package authorises these lessons "once the Chapter 1 revision work is accepted". The Chapter 1 LX Batch A is still pending review. I implemented on your explicit instruction in this request, so this batch is reviewable alongside it.

**Not touched:**
- the main app, its databases, import pipeline and worktrees;
- the frozen reference lessons (A1-C01-L01, A1-C02-L01; fingerprints OK);
- Chapter 1 content;
- the other Chapter 2 lessons (L01, L04, L05);
- AI services.

L08 and the later Chapter 2 lessons were not authored.

## 1. Sources checked

- **Design package:** 94 planned screens. All 94 are implemented with the design's ids, all unscored.
- **Baselines:** `A1-C02-L02-BASELINE-ARCHIVE.json` and `A1-C02-L03-BASELINE-ARCHIVE.json` are identical to the live L02 and L03 before this batch.
- **Order:** Architecture v1.1 (handoff, `de886c58…`) gives the 13-lesson order used for the manifest.
- **Backup** taken before any change: `00-project/backups/2026-11-29-before-c02-batch-a/`. It holds the chapter files, the earlier preview build and "before" review packs of the old L02 and L03.

## 2. Translation: design → documented contract

`*-DESIGN.json` is a specification. It was translated by `author_c02_batch_a.py`, and no design-only field (`proposed_type`, `evidence`, `asset`, `aliases`, `engine_boundary`, …) is in the lesson JSON.

| Design | Contract |
|---|---|
| `profile_explorer` (L02-S12, L03-S13, L03-S22) | `pattern_explorer`, extended for profiles: card `name`, facts with required `meaning`, authored `lines` (several speakers), `image`. **Selectors:** L02 cards are named by visitor. L03-S13 cards are the fact labels (same person), and L03-S22 is named by person. |
| `pattern_explorer` with speaker/addressee (L06-S21, L03-S28) | `pattern_explorer`: `speaker` → `addressee` shown as both names, an arrow and a screen-reader sentence; facts; `highlight`; contrast rows. |
| `required_meaning` | `language_card.meaning` (required). |
| `required_labels` | Fact `meaning` (required). L03-S27's room labels became the meaning of a "Room A. Room B." example (see §4). |
| `optional_ar` | `localizations.ar` of the screen's guidance field: subtitle, prompt, intro, explanation, context, goal. |
| `role_facts` | `role.facts` (speaking, guided_exchange). |
| `partner` | `partner.audio`. |
| `group` | `group` (set / sequence) as designed. |
| `models` of a notice | `notice.examples` with `label`; the design's highlights are split per example. |
| `stimulus: {text}` with line breaks | Choice `stimulus.text`; the preview keeps its lines. |
| `cue` with `lang: en` (fact card) | `cue`; the preview shows a multi-line cue smaller, keeping its lines. |
| Assets | `image` descriptors with the ASSET_MAP ids (`a1-c02-…-visual`), mapped in `demo/assets/images/manifest.json`. **SVGs:** the 11 supplied files, in 14 placements. **Flags:** 5 native flag emoji, as in the asset map. All marked `temporary`. |

## 3. Migration (`source/SCREEN_MIGRATION.csv`, followed exactly)

**L02:**
- S01 is kept (content revised).
- S02–S11 are archived, not reused.
- **New:** S12–S42 (31 screens).
- **Order:**

  ```
  S01 S12 S13 S14 S15 S16 S17 S18 S19 S20 S21 S29 S30 S31 S22 S23 S24 S25 S26 S27 S28 S42 S32 S33 S34 S35 S36 S37 S38 S39 S40 S41
  ```

**L06:** a new lesson, S01–S29.
- **Order:**

  ```
  S01–S24 S29 S25 S26 S27 S28
  ```

**L03:**
- S01 and S06 ("And you?") are kept (content revised).
- S02–S05 and S07–S12 are archived, along with scenario **A1-C02-AI-01**; their ids are not reused.
- **New:** S13–S44.
- **Order:**

  ```
  S01 S13 S14 S15 S16 S42 S43 S17 S18 S19 S20 S40 S39 S21 S06 S22 S23 S24 S25 S26 S44 S27 S28 S29 S30 S31 S32 S33 S34 S35 S36 S37 S38
  ```

**Archives:** `levels/a1/02-pilots/ch02-where-are-you-from/archive/a1_ch2_lesson_02_archived_2026-11-29.json` and `…_03_…json`. They hold the full old lessons, including the residence and language content and the scenario. The candidate placement is the later C09 block (not authorised).

**Chapter manifest:**
- `lessons` now lists the 13 Architecture v1.1 lessons in order: L01, L02, L06, L03, L08, L07, L04, L09–L13, L05.
- The lessons without files only produce warnings.
- **Conflict:** the old L04 (position 4, now 7th) and L05 (position 5, now 13th) were not edited, as instructed. The validator therefore reports two position errors in those two files. Fixing them takes a one-field change in each file (`position: 7` and `13`); that is your call.

**Lexical coverage** (`source/LEXICAL_EVIDENCE.csv`, checked against the live files): all 22 rows are taught on a language card and recalled from the required Arabic cue.
- **13 new words:**
  - L02: city, Mexico, Spain, Turkey, United Kingdom, United States;
  - L06: person, student, teacher, class, new, here;
  - L03: right.
- **9 recycled recalls.**

## 4. Decisions and deviations for review

These are recorded in `staging/ADDED.json` and the screens' `authoring_note`.

1. **L03-S27, notice examples:** the design has five examples; the app's notice allows four. "Room A." and "Room B." are one example, "Room A. Room B.", whose label is the required meanings الغرفة A / الغرفة B (shown under it as the meaning). The door picture's plates are blank; the labels are text only, as the asset map asks.
2. **Guided exchanges need a `situation`;** the design gives only internal context. I wrote short ones that reveal no answer:
   - L02-S39: "Role-play: Leo is a visitor."
   - L06-S27: "Role-play: your first day in class."
   - L03-S44: "Role-play: Leo asks about your role."
   - L03-S36: "Role-play: Alex checks your details at reception."
   - L03-S37: "Role-play: a visitor asks you about her room."
3. **Per-turn intent** is not rendered: the learner `move` is internal in the player. Each goal lists the moves in order, and the Arabic goal text (optional) matches it. Showing per-turn intent would need a new rendering decision.
4. **Choice and reorder titles** ("Listen for the country", "Ask about a role", …) have no field in the app's contract, so they are kept only in `authoring_note`.
5. **Natural variants added**, with tests:
   - "Nice to meet you, too, Leo/Alex.";
   - "Yes, I'm Mia." and "OK. Are you a teacher?" (L03-S36);
   - L06-S26 in the opposite order ("I'm a student. I'm Leo."), as the brief allows;
   - the no-shadda Arabic forms معلم / معلمة as near misses.

   Answer patterns were compacted with alternation; every design string still matches as designed (the seed tests prove it).
6. **L03-S06 "And you?":** id and label kept. The target, required meaning وأنت؟ and example come from the design. The old English-prose meaning, note and picture are removed.
7. **L03-S42 "That's right.":** the design's example is the same sentence as the target. I kept it as designed; say if the example should go.
8. **Lesson metadata the design leaves open:**
   - **estimated minutes:** L02 20, L06 18, L03 22, my estimates, not measured;
   - **support ranges:** S0–S1;
   - **completion ability and next-preview lines;**
   - **`exposure`:** the supplied city names, "a person / a class / a new student", and Room A / Room B.
9. **Fictional facts:** the L02-S36 card has "Alex: Ankara, Turkey" and L02-S39 has a Madrid role. The design marks these facts as local to each task, so they are not biographies.
10. **L03 workload:** 33 screens; learner time not measured. Two natural breaks: after S21 (the end of confirmation) and after S44 (the end of rejection and replacement), before the room cycle. I suggest a "Take a break" marker after S44 if trials show fatigue. No target or recall was removed.

## 5. Short-answer normalisation and other limitations (tested, not claimed)

**Short answers:**
- *Yes, I'm.* is accepted wherever *Yes, I am.* is: L03-S21, and S44 turn 1 (*Yes, I'm. And you?*). The matcher expands I'm.
- *Yes, you're.* is accepted for *Yes, you are.* (L03-S37 turn 2).
- **How the lessons handle it:** they teach the full form (S14, S23) and recognise it (S39: *Yes, I'm.* is explained as wrong).
- **App warning:** the validator flags S39's options as "differing only in punctuation". That flag is the same normalisation; the option is deliberate.
- **Not claimed:** no productive rejection is claimed. A strict short-answer guard is in the app backlog (item 9d).

**Open slot:** L02-S40's `{place}` accepts any word ("I'm from Japanese." passes). It checks sentence shape only.

**Articles:**
- **Required in sentences:** *I'm from UK.* gets "Use the before UK." (L02-S28, S42).
- **Optional in recall:** UK, the UK, US and the US are accepted in lexical recall (S26, S27).

All four limitation cases are in the answer tests as what the matcher does today, and listed in `TEST_LIMITATIONS.json`.

## 6. Validation (final build, 29 Nov 2026)

Details and raw output: `validation-2026-11-29/`.

| Check | Result |
|---|---|
| App validator, A1-C02 | New lessons 0 errors. **2 errors in the untouched L04/L05** (positions; owner decision, §3). |
| A1-C02 answer tests | **423/423**, including exact feedback for every seed |
| `c02_checks.mjs` (new) | **314/314** |
| `lesson_checks.mjs` L02, L06, L03 | **32/32** |
| Chapter 1 regression | 444/444 answer tests; 48/48 lesson checks; 182/182 LX checks; 19/19 checkpoint checks |
| Reference lessons v1.0 | Unchanged (fingerprints OK); answer tests and browser checks pass |

**Not tested:** recordings, speech recognition, a real screen reader, devices, learner time, learners.

## 7. Review material

- **Packs:** `review-packs/A1-C02-L02.zip`, `A1-C02-L06.zip`, `A1-C02-L03.zip`.
- **In each pack:** the PDF and screenshots (one per view on the explorer screens). Its `attached/` folder has this report, `SCREEN_MIGRATION.csv`, `ADDED.json`, `TEST_LIMITATIONS.json`, the validation folder and the lesson's design brief.
- **For L02 and L03 only:** the old lesson's review PDF, labelled "before".

**Updated documentation:**
- `SCREEN_TYPES.md` (generated);
- `LESSON_FORMAT.md`;
- `demo/app/src/proposed-screens/README.md`;
- the app backlog item 9d;
- the project records (`AGENTS.md`, `PROJECT_STATE.md`, `WORK_QUEUE.md`).
