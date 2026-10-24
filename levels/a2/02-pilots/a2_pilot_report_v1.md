# A2 Pilot Report v1 — Chapters C01–C02

**Date:** 13 October 2026
**Scope:** A2-C01 Describing People and First Impressions; A2-C02 Talking About Friends and Relationships. Generated from `a2_canonical_syllabus_v1_locked.md` against the live `lc-lesson/0.2` / `lc-chapter/0.2` engine. **Stopped after C02 per the handoff; C03+ awaits batch-standard approval.**

## 1. Generated content

| Chapter | Files | Lessons | Screens | AI scenarios |
|---|---|---:|---:|---|
| A2-C01 | `ch01-…/data/` (chapter + 5 lessons) | 5 (4 + checkpoint) | 44 | AI-01 practice (revise an impression), AI-02 checkpoint (describe Omar) |
| A2-C02 | `ch02-…/data/` (chapter + 5 lessons) | 5 (4 + checkpoint) | 43 | AI-01 practice (normal arguments), AI-02 checkpoint (photo wall) |

Lesson titles, sequence, objectives and `introduces_core_language` flags follow the locked syllabus exactly; no lessons added or removed.

## 2. Screen variety and language budget

- **C01 types:** choice 11 · notice 5 · situation 3 · speaking 3 · pronunciation 3 · dialogue 2 · comparison 2 · language_card 2 · guided_exchange 2 · reorder 1 · text_input 1 · ai_setup/ai_conversation 2×2 · openings/intro 5.
- **C02 types:** choice 11 · notice 7 · situation 3 · speaking 3 · pronunciation 3 · guided_exchange 3 · dialogue 1 · comparison 1 · language_card 1 · reorder 1 · ai pairs 2×2 · openings/intro 5. No language-card trains; cards are broken by checks and use, per the A1-C05-L01 reference shape.
- **New productive language per teaching lesson (target 5–8):** C01: 6 / 6 / 3 / 0 / 0 · C02: 6 / 7 / 5 / 0 / 0. L03 of C01 is deliberately light (because/so are function words). Integration lessons and checkpoints introduce zero new core; `at first` and `agree` are glossed exposure only.
- **Recycling:** every `recycled_language` item tagged by source (`(C01)`, `(C02)`, `(A1-Cnn)`); A1 material recycled: C07 adjectives, C06 family, C17 free time, C22 want to, C09/C10 time phrases.
- **Pronunciation:** one intelligibility focus each lesson where meaningful — word stress (C01-L01, C02-L01), soft/uncertain intonation (C01-L02), sentence stress (C01-L03, C02-L02), linking `Call_him / Help_her` (C02-L03) per the chapter focus.

## 3. Validator results

`npm run content:validate` per chapter: **0 errors, 0 warnings** for all 12 files (2 chapter + 10 lesson files). For comparison, the A1 canonical bundle currently reports pre-existing issues (e.g. `chapter-07/02-lesson.json` support.kind error, untriggered retry-target warnings) — untouched, confirming A2 was held to a stricter standard without modifying A1.

## 4. Test results

- Full server suite (`npm test`): **191/191 pass** (includes answer-pattern, checkpoint-scoring, validator and frontend-copy sync tests).
- Matcher sweep (scratchpad script over all A2 answer specs): **37/37 specs** accept their own model sample and contraction variants (`He is` = `He's`).
- Behaviour cases: natural alternatives accepted (case/punctuation/contraction tolerant), incomplete answers hit authored near misses, unrelated answers hit `feedback_no_match`. Every bold model answer in feedback is machine-verified as accepted (validator rule).
- Dry-run import (`content:import --dry-run`, nothing written): both chapters plan cleanly — EN-A2 course + chapter + 5 lessons + 44/43 screens each.

## 5. Checkpoint transfer analysis

- **Architecture preserved:** 5 scored items (4 item screens + scored conversation), 1 critical item, weights 10/20/20/50, `can_do_min` 2, `other_items_min_percent` 70, conversation-based mastery — identical to live A1.
- **C01:** fresh context (Mia's study group, not the garden); critical **listening** item tests trait-supported-by-evidence vs guessed-appearance, exactly per the locked evidence plan; conversation requires two traits, one careful (`seems`), one evidenced reason, and correcting a wrong guess with evidence.
- **C02:** fresh context (photo wall); critical **reading** item resolves `hers` across two messages, per the evidence plan; conversation requires relationship, shared activity, admitted disagreement and a pronoun-based reason.
- **Replay control:** checkpoint-vs-practice first-model-answer overlap = **0 / 0** (checkpoint values changed: Omar kind/helps-new-students vs practice patient/homework; Samira colleague/lunch/books vs practice neighbour/cook/music). Shared *frames* (`…is my…`, `We sometimes disagree about…`) are the taught chunks and intentionally recur with new values.
- **Retry:** every retry target carries a checkable `trigger` (4 learner moves + 1 critical screen per chapter); `retry_variation` gives changed characters and details for full retries.

## 6. Problems found and fixed during authoring

1. Pattern syntax: alternation inside optionals must be parenthesised (`[(very|a little)]`); 25+ patterns corrected, validator confirms.
2. CEFR scope leaks: `Maybe` (C17 language) removed from two character lines; `I can tell him everything` declared as an explicit taught chunk in C02-L01 (object pronouns systematised in L03).
3. Cast integrity: a stimulus voiced as non-cast "Dana" reframed as Mia reading Dana's reply.
4. Transfer: 5 literal practice/checkpoint model-answer overlaps found by audit and removed by changing checkpoint values (see §5).

## 7. Remaining blockers

1. **End-to-end play-through not yet performed** (normal pass, deliberate critical failure, targeted retry → mastery). Validator + dry-run + real import success is *not* a play-test.
2. **Real import completed 17 Oct 2026 (owner go-ahead):** course `EN-A2` ("English A2") created in `languacinema-db` with both chapter rows, 10 lesson nodes and 87 screens, verified in MongoDB. The legacy empty "English Mastery (A2)" tree still exists; the trees API sorts by name, so "English A2" is picked first — consider removing or renaming the legacy tree to avoid future ambiguity.
3. **Audio not generated:** edge-tts returned 403 (upstream Bing speech token rejected) during the C01 import; C02 was imported `--no-audio`. The app will retry synthesis on first play, but if the 403 persists, lessons play without audio until edge-tts is updated or an alternative voice route is configured.
4. **Pre-existing repo issue (not A2):** `src/controllers/ttsAudio.ts` has strict-TS errors that break type-checked ts-node; `content:import` only runs with `TS_NODE_TRANSPILE_ONLY=1` (the same mode `npm test` uses). Worth an engineering fix before batch imports.
5. **Visuals:** image briefs are authored; no illustrations generated. Character reference sheets resolve to the A1 ch01 sheets.
6. Pre-existing A1 bundle validator issues remain as-is (policy: never modify A1 for A2).

## 8. Batch readiness verdict

**The A2 production template is ready for 3–5-chapter batches**, with these provisos: run the real import + play-through gate on C01–C02 first and get the batch standard approved; keep the authoring checklist from §6 (pattern syntax, scope control, cast-only voices, overlap-free checkpoint values, triggered retries); C22's writing-led checkpoint must follow the locked connected-writing rule (scored `text_input` details + conversation component + unscored authentic email).
