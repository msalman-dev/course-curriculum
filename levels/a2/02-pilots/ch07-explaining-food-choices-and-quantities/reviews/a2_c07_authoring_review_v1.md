# English A2 Chapter 7 — Authoring Review v1

**Status:** Authoring draft. Static structural QA passed; NOT validated or play-tested in the live repository.

## Deliverables

- `data/a2_ch7_chapter.json` plus five `lc-lesson/0.2` JSON files.
- Human-readable lesson preview and this authoring review.

## Lesson / screen totals

| Lesson | Objective | Screens |
|---|---|---:|
| L01 — What Can Everyone Eat? | Explain restrictions and food preferences | 13 |
| L02 — What Do We Have? | Check ingredients and availability | 13 |
| L03 — How Much Do We Need? | Ask/give amounts | 13 |
| L04 — Planning a Shared Lunch | Integrate preferences, food availability, and quantities | 9 |
| L05 — Choosing Food for a Group | Transfer checkpoint | 8 |
| **Total** | | **56** |

## Screen type distribution

| Type | Count |
|---|---:|
| ai_conversation | 2 |
| ai_setup | 2 |
| checkpoint_intro | 1 |
| choice | 18 |
| comparison | 3 |
| dialogue | 3 |
| language_card | 3 |
| lesson_opening | 4 |
| notice | 3 |
| pronunciation | 3 |
| reorder | 4 |
| situation | 2 |
| speaking | 3 |
| text_input | 5 |

## Productive answers and feedback

- **48 accepted examples/alternatives** across speaking, text input and scripted learner moves (not unique lexical strings).
- **32 near-miss patterns** across the same points.
- Every productive `feedback_no_match` example and complete bold near-miss model was checked against the same point’s `accepted` values: **pass**.
- Screen IDs unique and sequential: **pass**.
- No unsupported screen types relative to the supplied C06 authoring package: **pass**.

## New and recycled language

- **L1 introduces:** vegetarian, spicy, not too spicy, fresh, healthy. Recycles A1 food and familiar reasons.
- **L2 introduces:** some, any, a lot of, ingredient. Recycles L1 preferences and A1 shopping.
- **L3 introduces:** How much …?, How many …?, a few, a little, too much, sugar, salt, portion. The production examples of a few/a little remain bounded, without expanding to every combination.
- **L4 and L5 introduce no core language**; both declare nonempty recycled metadata.

## Checkpoint audit

- Four scored screens plus four-turn scored conversation = **five scored components**.
- Critical item: `A2-C07-L05-S03`, a reading decision on food suitability and pantry evidence.
- Score weights: 10 retrieval + 20 critical component + 20 language control + 50 Can-Do = **100**.
- `can_do_min=2`, `other_items_min_percent=70`, targeted retry and corresponding accepted focus models.
- First learner model answers common between practice and checkpoint: **0**.
- Exact interlocutor lines common between practice and checkpoint: **0**.
- Retry focus cards for all four required learner moves are accepted by the corresponding checkpoint turn.

## Honest implementation caveats

1. **Reading in a `listening` scoring component.** The locked checkpoint evidence plan asks for reading as critical. The existing C06 authoring pattern uses the component id `listening` for a critical reading screen. This authoring package follows that structure, but the current repository must confirm scoring and feedback labels before import.
2. **Deterministic grading.** Open personal food answers outside enumerated accepted patterns may be incorrectly rejected. The checkpoint uses constrained facts for more reliable matching; test natural alternatives in the real matcher.
3. **Illustration, speech and browser.** Image briefs and audio-text contracts exist, but images were not rendered, voices were not synthesised, and no browser play-through was performed.
4. **Source fidelity:** content is original and follows the approved five-lesson chapter outline. All live integration assumptions require repository validation.

## QA warnings

- None found by the static checks.

## Repository acceptance gates

- Run `npm run content:validate` on this chapter directory and review warnings.
- Verify that all scenario/audio speakers, image fields and accepted patterns match the CURRENT repo schema, not only the supplied C06 package.
- Confirm the 20-point reading-vs-listening component, wrong-critical targeted retry, `scoreCheckpoint` tally and `can_do` mastery.
- Run dry-run import, full deterministic matcher tests, audio checks and browser play-through.
- Do not claim playable status until these gates pass.
