# English A2 Chapter 10 — Authoring Review v1

## Source, scope and status

**Original authoring draft; not imported.** Based on the exact `A2-C10` record of approved English A2 v3 (27-chapter / 149-lesson proposal). Preserves all five canonical lesson titles, outcomes, and order, with no new core language in L04 integration or L05 checkpoint. Follows the existing C09 authored `lc-lesson/0.2` and `lc-chapter/0.2` field shapes, not independently verified against the live repository.

## Files and screens

- `a2_ch10_chapter.json` + five individual `a2_ch10_lesson_0*.json` = six JSON files.
- Lesson screen counts: **13, 13, 13, 9, 8**; total **56**.
- Types: `ai_conversation` 2, `ai_setup` 2, `checkpoint_intro` 1, `choice` 14, `comparison` 4, `dialogue` 3, `language_card` 5, `lesson_opening` 4, `notice` 3, `pronunciation` 3, `reorder` 5, `situation` 1, `speaking` 5, `text_input` 4.
- 56 unique and consecutive `A2-C10-Lnn-Snn` screen identifiers. No `recap` screens; all image briefs end with `No text in the image.`
- Core counts L01=7, L02=6, L03=6, L04=0, L05=0.

## Per-lesson language progression

| Lesson | Core introduction | Important recycling | Independent task |
|---|---|---|---|
| L01 Trying On Different Sizes | fit, try on, too tight/loose, comfortable, larger size | A1 clothing, polite requests | Say fit problem; write a larger-size request |
| L02 This One or That One? | this/that/these/those; this/that one | L01 fit and garment names | Contrast near/far options; write these trousers |
| L03 A Problem with My Purchase | receipt; bought yesterday; return/exchange/refund; I'd like to exchange this | L01 fit; L02 demonstratives; A2-C05 past | Ask for a clothing exchange; state when bought |
| L04 At the Returns Desk | **none** | all three teaching lessons; A2-C09 politeness | Scripted exchange + applied speaking/writing |
| L05 Choosing and Exchanging an Item | **none** | all Chapter 10 language | Critical receipt reading + independent service exchange |

## Communication and CEFR

- The goal is a solvable A2 clothing transaction, not a comprehensive explanation of consumer rights or adjective comparative formation.
- Demonstratives *this/that/these/those* are productive; comparative forms are limited to practical **larger/smaller size** expressions, with fuller comparisons reserved for C11.
- Receipt literacy is assessed via a new purchase date, size guide and simple return condition. The transfer is different clothing, assistant, size direction, dates and shop.
- Register and politeness are supported through *Could I ...?*, *I'd like ...*, *please*, and clear explanation of the problem.

## Assessment and quality audit

- Checkpoint scored screen items: S03 critical reading, S04 size choice, S05 language reorder, S06 identification choice; **4 screen items + 1 Can-Do conversation = 5** scored components/items.
- Components weights: retrieval **10**, 20-point comprehension (engine ID `listening`) **20**, language control **20**, Can-Do **50**, total **100**.
- Critical screen S03, `can_do_min: 2`, other items >=70%.
- 5 required scripted learner moves in `A2-C10-AI-02`, S5 support, and **6** targeted retry triggers (5 moves + 1 critical).
- Practice-to-checkpoint first accepted learner model overlap: **0 exact shared lines**. Both teach the same functional moves, but the item (trousers vs jacket), fit problem (tight vs loose), size direction (larger vs smaller), partner (Alex vs Mia), location and receipt details differ.
- Productive points (typed/spoken answers and scripted moves): **19**; all have >=3 accepted patterns and >=2 near misses; accepted count range **3–3**; near misses **2–2**.
- **57** complete bold feedback occurrences match an accepted answer in the same productive screen/turn; **0** mismatches. Static comparison only, not deterministic runtime matcher testing.
- No new *core* targets in integration/checkpoint; recycled-language tags populated.

## Gated runtime checks / caveats

1. Run live LanguaCinema `content:validate`, matcher tests, non-destructive import and browser playthrough. All are **not run** here.
2. **Critical reading on scoring key `listening`:** as seen in earlier A2 drafts, the engine has four established component identifiers and a 20-point comprehension key named `listening`. Confirm reading task compatibility and UI messaging before real import. Do not silently represent it as an audio exercise.
3. Cast uses previously observed English ids `leo`, `maya`, `alex`, `mia`. Confirm names, voice profiles and role-specific visuals against the current live English cast registry before importing.
4. Review matcher behaviour with variants of `this/that/these/those`, *bought* dates and polite exchanges. The authoring package only confirms exact feedback models, not broader natural paraphrases.
5. No binary artwork or TTS audio generated; textual narration, line audio metadata and illustration briefs only.
6. The receipt is presented as multiline text in the critical `choice.prompt` rather than introducing an unverified reading-stimulus field. Confirm the live player renders the entire receipt legibly and does not clip the prompt.

## Status

**Complete structural authoring draft.** Locally verified JSON integrity, basic screen consistency, scoped language, replay comparison, scored-item counts and static feedback. **Not yet certified as playable.**
