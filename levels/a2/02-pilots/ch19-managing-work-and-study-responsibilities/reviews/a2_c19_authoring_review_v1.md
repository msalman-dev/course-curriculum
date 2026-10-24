# A2-C19 — Authoring Review v1

**Status:** AUTHORING DRAFT — live validator, matcher, audio and browser checks pending.

**Curriculum source:** approved A2 v3 Chapter 19; exact six lesson titles and competency progression preserved.

## Inventory and screens

- 1 chapter JSON, 6 lesson JSON, 1 lesson preview, 1 authoring review.
- 69 sequential, unique screens; lessons 13/13/13/13/9/8.
- 2 scripted, deterministic conversations, with 5 required learner moves each.
- Scene, reading, listening, comprehension, noticing, reorder, pronunciation, speaking and short writing are represented.

| Screen type | Count |
|---|---:|
| ai_conversation | 2 |
| ai_setup | 2 |
| checkpoint_intro | 1 |
| choice | 18 |
| comparison | 4 |
| dialogue | 4 |
| language_card | 8 |
| lesson_opening | 5 |
| notice | 4 |
| pronunciation | 4 |
| reorder | 6 |
| situation | 1 |
| speaking | 5 |
| text_input | 5 |

## Productive language staging

- L1: task, shift, deadline, have to, don't have to
- L2: must, mustn't, not allowed to, sign in
- L3: submit, prepare, Could I ...?, Could we change ...?, instead
- L4: project, team meeting, before the deadline, schedule
- L5: no new core language (recycling only)
- L6: no new core language (recycling only)


## Matcher and scoring checks

- 10 independent speaking/text-entry screens.
- 30 concrete accepted alternatives; 20 near-miss rules across those screens.
- Every complete bold answer supplied as productive feedback is one of that item's accepted strings (static exact-string audit).
- Checkpoint has 4 scored non-conversation items plus 1 conversation component: weights 10+20+20+50=100.
- S03 is critical; 1 critical retry and 5 learner-move targeted retry entries.
- `can_do_min: 2`, other-items threshold 70%; checkpoint scenario uses S5 support.
- Practice vs checkpoint first-model exact duplicates: 0.

## Novel transfer and important pedagogical issues

- L5 practise: community presentation, Thursday deadline, Friday alternative, visitor photos rule.
- L6 transfer: science fair, mandatory briefing, prohibited equipment room, optional printed guide, Thursday conflict and six-o'clock solution.
- Clear *mustn't* (= forbidden) versus *don't have to* (= optional) instruction and scored evidence.
- The checkpoint's critical task is **reading**, but the schema's 20-point comprehension scoring component is labelled `listening`. Confirm this in the live repository; do not invent new fields.
- Pattern-graded writing requires accepted alternatives; do not describe it as open-ended writing assessment.
- No productive *going to* or general *will* system is introduced; future commitments use can/need to, agreed times and deadline statements.
- All artwork is image **brief text only** and reference paths follow the earlier English cast convention; actual image assets not created.

**Not performed:** Live LanguaCinema content validator, database import, TTS generation, browser play-through. Do not mark this as production ready until those pass.
