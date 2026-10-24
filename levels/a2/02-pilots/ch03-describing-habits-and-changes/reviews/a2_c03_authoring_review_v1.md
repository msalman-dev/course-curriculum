# English A2 C03 — Authoring Review v1

## Status

**AUTHORING DRAFT — not independently validated by the LanguaCinema runtime.** Five lessons and one chapter manifest are present.

## Curriculum contract

- Source: approved English A2 v3 chapter C03, *Describing Habits and Changes*.
- Outcome: explain habit frequency, describe a routine problem and give a realistic change with a reason.
- Prerequisite anchor: A1-C09 daily routine; A1-C10 time; A1-C22 plans.
- Lesson order/titles and count preserved exactly.

## Lesson and activity counts

| Lesson | Screens | Core introduced |
|---|---:|---|
| L01 — Explaining How Often I Do Things | 13 | usually, rarely, once a week, twice a week |
| L02 — A Routine That Isn't Working | 13 | habit, screen time, often, because + reason, frequency position with be/action verbs |
| L03 — Making a Small Change | 13 | more often, less often, I want to ..., a realistic small plan |
| L04 — Finding a Better Balance | 9 | (none; recycling only) |
| L05 — Explaining My New Routine | 8 | (none; recycling only) |

**Total screens:** 56. **Total scripted scenarios:** 2 (one practice, one checkpoint).

## Screen-type distribution

- `ai_conversation`: 2
- `ai_setup`: 2
- `checkpoint_intro`: 1
- `choice`: 15
- `comparison`: 3
- `dialogue`: 4
- `language_card`: 6
- `lesson_opening`: 4
- `notice`: 3
- `pronunciation`: 3
- `reorder`: 5
- `situation`: 1
- `speaking`: 3
- `text_input`: 4

## Coverage checks

- L1: calendar and audio frequency; adverb placement; two-day vs one-day distinction.
- L2: short diary about an evening habit, a household chore and a reason; adverbs with be vs action verbs.
- L3: before/after plans; increase/decrease contrast; speech and two-sentence writing.
- L4: no new core language; four-turn conversation with Maya; separate writing retrieval.
- L5: fresh written schedule, new time conflict and new role details; four-turn conversation with Alex.
- Pronunciation: sentence stress on contrasts without demanding native accent.
- Primary lexical items staggered across L1–L3: usually, rarely, once/twice a week, often, habit, screen time, more often, less often; commute/exercise/relax in context.

## Checkpoint evidence

- Four scored non-conversation screens: S03 **critical reading**, S04 frequency retrieval, S05 frequency/word-order control, S06 schedule choice.
- Scored conversation A2-C03-AI-02: 4 required moves (report frequency, explain conflict, propose adjusted plan, personalise a small adjustment).
- Components: retrieval 10, reading 20, language control 20, conversation Can-Do 50.
- Pass: Can-Do ≥2, other-items ≥70%, critical S03 must pass.
- New context: Eva works late Thursday; checkpoint partner Alex, not practice partner Maya.
- Identical practice/checkpoint character lines: **0**.
- Identical first accepted practice/checkpoint learner answers: **0**.

## Technical checks completed (local, not repo)

- JSON parse: all six JSON files serialized.
- Unique screen IDs: pass.
- Correct chapter/lesson identifiers and no new L4/L5 core language: pass.
- All practice speaking/writing and checkpoint learner turns: 3+ accepted variants and 1–2 targeted near misses; bold feedback models appear among accepted variants.
- Critical item and five scoring components (four discrete + conversation): pass.
- Image briefs: end with “No text in the image.”
- No live engine tests, browser runs, audio files, or database imports were possible in this environment.

## Human / repository review requested

1. Verify the actual validator accepts `situation` with text-only note and `audio: null`, and confirms image/cast IDs.
2. Test each matcher pattern in the actual answer engine. Natural paraphrases beyond listed variants may need slot/regex enhancements in the later card quality pass.
3. Check whether targeted-retry `when` clauses are mapped to the engine’s required executable trigger shape; the draft follows the prior C02 JSON format.
4. Confirm optional voice/character artwork resource availability before import.
5. Run checkpoint failure → targeted retry → mastery and confirm that all four speaking moves are graded.
6. Check pronunciation audio/voice generation and browser speech fallback.

## Safe release stage

**Ready for Claude Code repository validation**, not yet verified as playable or mastered.
