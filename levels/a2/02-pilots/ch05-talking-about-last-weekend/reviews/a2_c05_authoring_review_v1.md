# A2 Chapter 5 — Authoring Review v1

**Status:** Completed authoring draft; requires live LanguaCinema validation, import dry-run and play-through.

**Canonical outcome:** Describe a past weekend in order, ask what happened, and give one or two extra details.

## Files and counts

- Chapter JSON: `data/a2_ch5_chapter.json`
- Six lesson JSON files, L01–L06 (last is checkpoint)
- Preview and review documents
- **69 screens** across 6 lessons: L01 13, L02 13, L03 13, L04 13, L05 9, L06 8

## Screen-type distribution

- `ai_conversation`: 2
- `ai_setup`: 2
- `checkpoint_intro`: 1
- `choice`: 22
- `comparison`: 4
- `dialogue`: 3
- `language_card`: 4
- `lesson_opening`: 5
- `notice`: 4
- `pronunciation`: 4
- `reorder`: 5
- `situation`: 3
- `speaking`: 4
- `text_input`: 6

## Productive answer coverage
- Independent `speaking` / `text_input` screens: 10
- Scripted learner moves across practice/checkpoint: 9
- Total accepted alternatives: 65
- Total near-miss patterns: 38
- All complete bold feedback models in productive points are present in that point’s accepted list (exact-string static audit).

## Language introduced per lesson

- **L01:** went to · saw · met · bought · stayed at home; recycled: A1-C24: first/then/finally and simple past introduction, A1-C26: conversation follow-ups
- **L02:** visited · watched · played · after that · finally; recycled: A1-C24: first/then/finally and simple past introduction, A1-C26: conversation follow-ups, C05-L01: went/saw/met/bought
- **L03:** What did you do? · Where did you go? · Who did you meet? · Did you ...?; recycled: A1-C24: first/then/finally and simple past introduction, A1-C26: conversation follow-ups, C05-L01: irregular past, C05-L02: sequencing
- **L04:** I didn't ... · two days ago · yesterday · No, I didn’t.; recycled: A1-C24: first/then/finally and simple past introduction, A1-C26: conversation follow-ups, C05-L01: went/stayed, C05-L03: did questions
- **L05:** **No new core language**; recycled: A1-C24: first/then/finally and simple past introduction, A1-C26: conversation follow-ups, C05-L01: past events, C05-L02: order, C05-L03: past questions, C05-L04: did not/ago
- **L06:** **No new core language**; recycled: A1-C24: first/then/finally and simple past introduction, A1-C26: conversation follow-ups, C05-L01–L04: past events, order, did questions and negatives

## Checkpoint design

- Five scored components: two retrieval choices (10%), one critical listening (20%), one scored short-writing correction (20%), scripted Can-Do conversation (50%).
- Five required learner conversation moves.
- Critical listening contains an event missing from the prior written note, preventing answer leakage.
- Fixed Monday as the reference point for `yesterday` and `two days ago`.
- Five learner-move targeted retry rules plus critical-listening targeted retry.
- 0 shared first-model learner answers between practice and checkpoint conversations.
- No new core language in either L05 integration or L06 checkpoint.
- Speaker IDs: `mia`, `leo` and narrator only, matching existing English cast.

## Remaining human / technical checks

1. Run live `lc-lesson/0.2` and `lc-chapter/0.2` validator and actual matcher tests; static shape resemblance is not full schema validation.
2. Check that the pronunciation kind `ed_endings` and all voice ids are valid in the current engine.
3. Confirm narration/reading screens and audio generation in browser, especially Sunday-afternoon critical audio.
4. Confirm matcher accepts short natural answers as well as multi-sentence responses; expand approved alternatives where needed.
5. Confirm runtime scoring and retry-target triggers; the retry format follows earlier packaged A2 examples.
6. Human-review sentence stress and the pace of the listening material.
7. Verify creative visuals against original English cast reference images.

## Structural QA passed

- JSON parses; sequential unique screen IDs; 13/13/13/13/9/8 screens.
- One correct choice option per choice; exact bold-feedback acceptance.
- One checkpoint critical scored choice; weights total 100; retry targets cover critical+all five learner moves.
- No checkpoint first-model-answer replay from practice.

**Not yet certified playable:** live validator, audio pipeline, import and browser play-through remain pending.
