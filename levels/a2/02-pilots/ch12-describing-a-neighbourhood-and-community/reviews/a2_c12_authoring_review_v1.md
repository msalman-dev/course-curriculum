# English A2 — Chapter 12 Authoring Review v1

**Status:** AUTHORING DRAFT. Local structure/content consistency pass, not a live repository or browser test.

**Schema alignment:** chapter/lesson versions and lesson `kind` (`lesson` for L01–L04; `checkpoint` for L05) mirror the Chapter 10 package.

## Files

- `data/a2_ch12_chapter.json`
- `data/a2_ch12_lesson_01.json` … `data/a2_ch12_lesson_05_checkpoint.json`
- `EN_A2_C12_LESSON_PREVIEW_v1.md`
- `reviews/a2_c12_authoring_review_v1.md`

## Structure

| Lesson | Screens | Core additions |
|---|---:|---|
| L01 — Describing My Area | 13 | neighbourhood, nearby, crowded, quiet, library |
| L02 — What Was Here Before? | 13 | there was, there were, entrance, lift, park |
| L03 — A Problem in the Street | 13 | noisy, traffic, safe, not enough lights, We could + familiar action |
| L04 — Making a Neighbourhood Better | 9 | None |
| L05 — Describing a Place to Live | 8 | None |

**Total:** 56 screens; 2 scripted conversations (one practice, one checkpoint).

**Screen types:** ai_conversation 2, ai_setup 2, checkpoint_intro 1, choice 15, comparison 3, dialogue 3, language_card 6, lesson_opening 4, notice 3, pronunciation 3, reorder 5, situation 1, speaking 4, text_input 4.

**Productive answers:** 17 productive points; 51 first-class accepted literal examples and 34 near-miss patterns.

## CEFR and prerequisite audit

- A1-C13/A1-C14 introduce basic homes and local places; A2-C11 supports giving comparisons and simple reasons. C12 extends these to local change, problems and grounded suggestions.
- L1: there is/are, nearby, neighbourhood, crowded/quiet, library. L2: there was/were, past/now, entrance/lift/park. L3: noisy, traffic, safe, not enough and a **bounded** `We could + familiar action` frame.
- L4/L5 introduce **no new core language**. `We could` is taught and practised in L3 before it is used independently.
- Teacher-facing context may include useful receptive words, but the scored productive answers are grounded in language supplied earlier in the chapter.

## Checkpoint evidence

- **Critical S03:** read a fresh Brook Court resident notice; identify the true evening lighting concern (new place, new data).
- **S04 & S06:** retrieval, 10% in aggregate.
- **S05:** reorder controlled past description, 20%.
- **S03:** 20-point component id is `listening` due to established schema even though the screen is reading; must verify with the live scorer.
- **AI-02:** 4 required learner turns plus optional reason; Can-Do is 50%.
- Pass: `can_do_min=2`, `other_items_min_percent=70`, one critical; mastery requires the scorer to award Can-Do 3.
- **Retry targets:** 1 critical plus 4 required conversational moves; all retry focus cards are accepted answers for the exact learner move.

## Transfer comparison

- Practice: Alex asks for community-centre **benches**; checkpoint: Leo asks about Brook Court **lights** and neighbourhood change.
- Practice / checkpoint first accepted learner models: **0 exact duplicates**. The frame `We could` is recycled, not erased.
- Practice check focuses missing seating; checkpoint critical tests a residents’ notice about visibility.

## Static checks run

- JSON serialization succeeded for all six files.
- Unique sequential screen IDs: 56/56.
- Expected chapter sequence: 13, 13, 13, 9, 8 screens.
- Five scored components (four scored screens plus conversation), one critical; weights add to 100.
- Every scored learner move has 3 accepted examples and at least 2 specific near-miss patterns.
- All model examples in feedback_no_match and targeted retry focus cards checked against accepted strings.
- Scripted conversation practice and checkpoint are separate and use original lines.

## Outstanding repository verification

- Run the live LanguaCinema content validator on the data directory and fix any schema errors/warnings.
- Verify English cast IDs and standard A2 voice references.
- Verify deterministic answer matcher handles natural equivalent variants and punctuation.
- Verify the critical reading task mapped to `listening` under the engine’s checkpoint scoring contract; do not claim reading has audio.
- Run importer dry-run, real playthrough (after approval), targeted wrong answers and retry/mastery.
- A2-C13 next-preview title checked against v3: Giving Clear Directions When Plans Change.

## Pedagogical watch points

- Test whether learners understand suggestions about lighting without requiring uncontrolled modal grammar; L3 teaches the frame.
- Human review: a few accepted examples may be too narrow for open speaking; add engine-supported patterns if play-tests show false negatives.
- Human review: do not assess pronunciation based on browser recognition for the unscored exposure screen.
