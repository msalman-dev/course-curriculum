# English A2 C21 — Authoring Review v1

**Status:** Authoring draft, local structural QA passed. Live LanguaCinema repo checks pending.

## Scope and immutable curriculum match

- Locked chapter: **A2-C21, Explaining Device and Internet Problems**.
- All six learner-facing titles exactly match canonical v3.
- Four teaching lessons, one integration, one checkpoint. L05 and L06 introduce **zero new core language**.
- Prerequisites recycled: A1-C27, A2-C04, A2-C17. Forward recycling: C22, C26 and C27.
- Uses existing English Leo, Alex, Maya, Mia; no new character or voice IDs.
- Scenario: original event ticket recovery; new transfer scenario: unrelated photo upload fault.

## Files and counts

- `7` JSON files: one chapter, six lessons.
- Lesson screens: **13, 13, 13, 13, 9, 8** = **69**.
- Scripted conversations: 2 (one practice, one checkpoint).
- Screen distribution: ai_conversation 2, ai_setup 2, checkpoint_intro 1, choice 18, comparison 4, dialogue 4, language_card 8, lesson_opening 5, notice 4, pronunciation 4, reorder 6, situation 1, speaking 5, text_input 5.
- Activity codes: AT-07 5, AT-08 6, AT-11 4, AT-13 1, AT-16 5, AT-26 4, AT-28 5, AT-37 12.
- Productive standalone speaking/writing points: **10** (at least 3 accepted variants + 2 near misses each).
- Conversation required learner turns: practice **5**, checkpoint **5**.
- All productive turns/screens across speaking/writing and conversations: **20**; authored near-miss patterns: **40**.

## Introduced/recycled language

| Lesson | Productive core | Exposure / bounded support |
|---|---|---|
| L01 | device, app, screen, battery, connection, The screen is blank. | online, ticket page |
| L02 | it keeps ...ing, notification, error message, online | usually, now |
| L03 | check the connection, restart, password, download, upload | Have you tried ...? (fixed support chunk) |
| L04 | It works now., It still does not work., What should I try next?, I tried ... | The app has stopped. (fixed chunk only) |
| L05 | None (recycling only) | — |
| L06 | None (recycling only) | — |

Recycling is explicit in lesson `target_language.recycled_language` and top-level `recycled_language` in all six lessons.

## Assessment evidence

- 5 scored components: retrieval (S04+S06) 10; listening (S03) 20; language control (S05) 20; conversation (AI-02) 50. Total **100**.
- One critical screen: S03, **actual audio** with a failed restart not stated in the earlier status note.
- Transfer is not a replay: practice event ticket/confirmation download → checkpoint tablet/photo upload and disconnected Wi-Fi; exact first accepted practice vs checkpoint dialogue answers: **0 overlaps**.
- Critical failure micro retry: S03; each required learner move has a targeted retry. 6 entries, and all five move focus cards appear in checkpoint accepted patterns.
- Language control: order **Check the connection, then try again.**
- Scored feedback never asks for a second attempt.

## Automated static checks performed

- JSON serialisation and reparse: pass.
- Lesson schema top-level key sets aligned with C10 reference, including checkpoint scoring/results: pass.
- 69 unique, sequential screen IDs and unique image IDs: pass.
- Core-free L05/L06: pass.
- Correct component weight sum, critical screen, scored-screen flags: pass.
- At least three authored accepted answers and two near misses for every standalone productive point and every conversation learner turn: pass.
- Every complete bold feedback model in productive screens/turns occurs as an authored accepted answer: pass.
- First accepted learner models are distinct across both scripted conversations: pass.
- Retry focus text matches an accepted checkpoint learner response: pass.

## Explicit repository checks still needed

1. Run the live `lc-lesson/0.2` and `lc-chapter/0.2` validators, including all activity field validations.
2. Run real answer-pattern matcher tests (surface strings can match static patterns but this local audit does **not** execute runtime matcher).
3. Confirm that the live cast and TTS renderer accept every character and pronunciation focus.
4. Dry-run import into the A2 course and verify no effects on English A1.
5. Play every lesson and checkpoint; run incorrect critical audio answer and failing learner moves through targeted retry/mastery.

**Do not treat this authoring draft as imported or play-tested.** No earlier chapter or original proposal file has been modified.
