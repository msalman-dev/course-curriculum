# English A2 C09 — Authoring Review v1

## Status and scope

**Original authoring draft (not imported).** Grounded in the approved English A2 v3 C09 chapter/lesson record; `A2-C09` has the canonical title, six lessons, communicative goal and requested sequence. This package follows the previous Chapter 8 `lc-lesson/0.2` / `lc-chapter/0.2` structures; no live repository validator or browser playthrough was run.

## Files and structural checks

- Data files: `a2_ch9_chapter.json` and six `a2_ch9_lesson_0*.json` lesson files.
- Screens by lesson: **13, 13, 13, 13, 9, 8**; total **69**.
- Screen types: ai_conversation 2, ai_setup 2, checkpoint_intro 1, choice 19, comparison 4, dialogue 4, language_card 8, lesson_opening 5, notice 4, pronunciation 4, reorder 5, situation 1, speaking 5, text_input 5.
- Screen IDs: **69 unique**, sequential within each lesson. IDs/chapter/lesson links checked locally.
- Schema identifiers copied from prior package: `lc-chapter/0.2` and `lc-lesson/0.2`; not checked against live LanguaCinema.
- Core lexical loads: L01 5; L02 4; L03 4; L04 3; L05 0; L06 0.
- In the 27-chapter canonical outline, L04 may introduce limited language; L05 and L06 introduce **no** core language.
- Productive response points (screens + conversation moves): **20**; accepted variants range **3–3**, near misses range **2–2**.
- **60** bold feedback model occurrences checked as exact accepted strings in their screen/turn; **0 mismatches** in those checks.
- Spoken dialogue uses cast IDs `maya`, `alex`, `leo`, `mia`; narrator only for isolated instructional models. Chapter references use existing English-course reference-image conventions.

## Canonical progression and prerequisites

| Lesson | New productive material | Recycled/practised | Output |
|---|---|---|---|
| L01 Choosing from a Menu | menu, starter, main course, dessert, *Could I have ...?* | A1 café, C07 food preferences, *Is there any ...?* | Spoken ingredient question; typed polite menu request |
| L02 Making a Clear Order | *I'd like ...*, with/without, *Anything else?* | Menu choices, requests, quantity | Spoken order for someone else; typed drink order |
| L03 When Something Isn't Right | too + adjective, missing, not enough, Could you change it? | Polite request + food | Spoken missing-item report; typed sauce problem |
| L04 A Busy Restaurant | recommend, not available, bill; reservation receptive | Meal order, with/without, missing/wrong | Spoken alternative, typed bill request |
| L05 Sorting Out Dinner | **none** | All C09 taught language | Five-turn practice + applied exercises |
| L06 Managing a Restaurant Problem | **none** | All C09 taught language | Critical comprehension + five-turn transferred restaurant issue |

No A2-C10 shopping-return structures are required. A1-C12 café, A1-C22 plans and A2-C07 food/quantities are reused. *Could* stays a **bounded polite service request**, not a newly assessed modal paradigm.

## Checkpoint verification

- Four scored screen items: S03 critical audio, S04 retrieval, S05 reorder language control, S06 retrieval.
- One conversation-based Can-Do component: `A2-C09-AI-02`, 5 required learner moves.
- Exactly 5 scored items/components in the supported convention (4 screen tasks + 1 conversation); component weights **10 / 20 / 20 / 50**.
- `critical_screens`: S03. Score requirements: Can-Do min 2; other items min 70%.
- 6 targeted retries: one `critical_screen` + one for each required learner move; all focus cards match accepted answers, with the critical focus a correct factual statement from audio.
- Practice first-model answers vs checkpoint first-model answers: **0 exact matches**. Nonidentical menu, scenario, speaker, problem parameters and solution. Inevitably repeated service chunks remain accepted but not as an identical first model.
- Important: **The critical audio is the only source saying no more tomato soup is available**; the menu/situation states only the soup is cold. Verify the dialogue and playback do not reveal audio answer before S03.

## Risks and runtime gates

1. **Not validated in the live repo.** Claude Code must run `npm run content:validate`, matcher tests and safe dry-run import before release.
2. **Cast/voice references:** `leo` is used as bistro server and `mia` as checkpoint server. Verify the role/cast registry and referenced images in the actual English course. Roles are story-specific, not separate character IDs.
3. **Exact-string acceptance is only statically checked:** additional natural paraphrases may be rejected by deterministic matchers. Expand carefully during the later card QA. Whitespace, contractions and alternative polite forms require live matcher tests.
4. **Score component `listening` for critical audio:** matches previous chapter convention; verify against current engine before import.
5. **No binary audio/images included.** Audio texts and image briefs are authored; TTS and artwork generation remain implementation tasks.
6. **Narrative continuity:** L04 follows a possible fish unavailability while L05 has an independent alternate practice turn with pasta unavailable. L05 represents a separate visit/practice variant, not the exact earlier scene.

## Ready-state

**Complete authoring draft** with locally validated structure, checksum-ready ZIP and review report. **Not certified playable** until live schema validation, matcher tests, audio verification and playthrough succeed.
