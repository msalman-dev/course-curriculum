# English A2 Chapter 6 — Authoring Review v1

**Status:** Draft for integration, not runtime-certified.

**Canonical outcome:** Tell a simple story about important changes in your life or someone else’s life.

## Files and screens

- `data/a2_ch6_chapter.json` and 5 `lc-lesson/0.2` JSON files
- 1 preview and 1 review document
- **56 screens:** L01 13, L02 13, L03 13, L04 9, L05 8

## Screen types

- `ai_conversation`: 2
- `ai_setup`: 2
- `checkpoint_intro`: 1
- `choice`: 18
- `comparison`: 3
- `dialogue`: 3
- `language_card`: 3
- `lesson_opening`: 4
- `notice`: 3
- `pronunciation`: 3
- `reorder`: 4
- `situation`: 2
- `speaking`: 3
- `text_input`: 5

## Production language and recycling

- **L01:** was born in · moved to · started school · changed; recycled: A1-C06: family and people, A1-C03: dates, years and personal details, A2-C05: past events and first/then/after that
- **L02:** grew up · before that · after that · when I was ...; recycled: A1-C06: family and people, A1-C03: dates, years and personal details, A2-C05: past events and first/then/after that, C06-L01: was born in, moved to, started school
- **L03:** got a job · got married · important memory · When did ...? · Where did ...? · That sounds interesting.; recycled: A1-C06: family and people, A1-C03: dates, years and personal details, A2-C05: past events and first/then/after that, C06-L01: life milestones, C06-L02: sequencing and grew up
- **L04:** **No new core language**; recycled: A1-C06: family and people, A1-C03: dates, years and personal details, A2-C05: past events and first/then/after that, C06-L01: was born, moved, started school, changed, C06-L02: grew up, before/after/when, C06-L03: job/married, past follow-ups and simple reactions
- **L05:** **No new core language**; recycled: A1-C06: family and people, A1-C03: dates, years and personal details, A2-C05: past events and first/then/after that, C06-L01: past milestones, C06-L02: ordering and time links, C06-L03: past questions and reactions

## Productive matcher coverage
- Speaking/writing exercise screens: 8
- Scripted conversation learner moves: 10
- Accepted variants (literal entries): 54
- Near-miss patterns: 36
- Static checks: every complete bold feedback model appears as an accepted answer; every productive point has >=3 accepted variants and >=2 near-misses.

## Checkpoint evidence

- 5 scored components using the established **retrieval 10 / second skill 20 / language-control 20 / scripted Can-Do 50** architecture (four scored screens plus conversation).
- S03 is **critical reading**, as specified by the approved A2 curriculum. S04 independently checks new audio.
- **Technical note:** current A2 drafting precedent names the 20-point scoring component `listening` even when its single critical screen is a reading task. This ID must be reviewed against actual `checkpointScoring.ts` before import; do not claim the engine measures reading automatically from the label.
- 5 scored conversation learner turns, all required; targeted retry rules for critical reading + five moves.
- The checkpoint timeline and audio detail differ completely from practice content.
- 0 identical first accepted model responses between L4 scripted practice and L5 checkpoint.
- L04 and L05 introduce no new core language.

## Originality and pedagogy

- L01: born, moved, started school, changed, explained through timeline.
- L02: grew up, before/after, when I was; reading and oral retelling.
- L03: jobs/marriage treated as *possible*, not universal, milestones; interview questions and short reaction.
- L04: integrated interview and short written display note.
- L05: new person Nadia; separate reading and audio; event order error to correct; own question.
- Recycled A2-C05 past forms and sequencing, plus A1 family and numeric details.

## Checks performed

- JSON parses; 5 lessons, 56 sequential unique screen IDs, one correct choice option per item.
- Chapter and lesson titles match the approved A2 v3 plan.
- No new core language in integration/checkpoint.
- Exact feedback model acceptance, image brief suffixes, cast speaker/audio coherence, checkpoint weights, retry count and practice-transfer model comparison.
- Archive integrity checked.

## Still required before release

1. Live LanguaCinema validator/schema and English matcher tests, including realistic contractions/slot handling.
2. Repository validation of the C06 critical-reading mapping to the fixed 20-point component.
3. Browser TTS, listening, written timeline display, scored conversation and targeted-retry play-through.
4. Human check of dates read aloud (e.g. 1997) and image consistency with the real English cast.
5. Verify language scope stays within the locked syllabus and that alternative correct responses get accepted.

**Release status: authoring draft; not yet certified playable.**
