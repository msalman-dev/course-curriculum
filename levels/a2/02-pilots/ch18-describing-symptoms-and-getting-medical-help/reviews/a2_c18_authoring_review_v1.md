# A2-C18 — Authoring Review v1

## Status
Original authored content package. **Local structural QA PASS; repository/browser compatibility UNVERIFIED.**

## Files
- `data/a2_ch18_chapter.json`
- `data/a2_ch18_lesson_01.json` to `data/a2_ch18_lesson_05_checkpoint.json`
- `EN_A2_C18_LESSON_PREVIEW_v1.md`
- `reviews/a2_c18_authoring_review_v1.md`

## Counts
- Five lessons; **56 total screens**: 13 / 13 / 13 / 9 / 8.
- Two scripted conversations: A2-C18-AI-01 (practice), A2-C18-AI-02 (checkpoint).
- Per lesson types: {"A2-C18-L01": {"lesson_opening": 1, "dialogue": 1, "choice": 4, "language_card": 2, "comparison": 1, "notice": 1, "pronunciation": 1, "speaking": 1, "text_input": 1}, "A2-C18-L02": {"lesson_opening": 1, "dialogue": 1, "choice": 3, "language_card": 2, "comparison": 1, "notice": 1, "reorder": 1, "pronunciation": 1, "speaking": 1, "text_input": 1}, "A2-C18-L03": {"lesson_opening": 1, "dialogue": 1, "choice": 3, "language_card": 2, "comparison": 1, "notice": 1, "reorder": 1, "pronunciation": 1, "speaking": 1, "text_input": 1}, "A2-C18-L04": {"lesson_opening": 1, "choice": 3, "reorder": 1, "ai_setup": 1, "ai_conversation": 1, "speaking": 1, "text_input": 1}, "A2-C18-L05": {"checkpoint_intro": 1, "situation": 1, "choice": 3, "reorder": 1, "ai_setup": 1, "ai_conversation": 1}}
- Productive screens: 8 (not counting scripted conversation moves).
- Conversation learner turns: 5 practice + 5 checkpoint.

## Introduced vocabulary and phrases
| Lesson | Introduced core language |
|---|---|
| L01 | headache; cough; fever; stomachache; dizzy; pain; symptom; I've got a ... |
| L02 | How long have you had it?; I've had a headache for two days.; I've had a cough since Monday.; since Monday; for two days |
| L03 | appointment; available; medicine; pharmacy; rest; take ... twice a day; Do I need to ...?; confirm an appointment time |
| L04 | None — recycle only |
| L05 | None — recycle only |

## Recycling
| Lesson | Sources |
|---|---|
| L01 | A1-C21: basic body parts and asking for help; A2-C17: simple advice |
| L02 | A2-C18-L01: headache, cough, fever, dizzy; A1-C10: dates and days |
| L03 | A2-C18-L01: symptom descriptions; A2-C18-L02: duration chunks; A1-C10: telling the time; A2-C17: asking for advice |
| L04 | A2-C18-L01: cough, dizzy, symptom descriptions; A2-C18-L02: since Monday, duration; A2-C18-L03: appointment, label, rest, need to, medicine |
| L05 | A2-C18-L01: stomachache and pain; A2-C18-L02: since Monday; A2-C18-L03: appointment, checking time, medicine label, rest; A2-C18-L04: checking instructions and asking follow-up questions |

## Checkpoint and scoring
- 5 scored components (S03 critical audio, S04 and S06 retrieval, S05 language control, AI-02 conversation). Four scored non-conversation screens.
- Weights 10/20/20/50; critical S03; can_do_min 2; other_items_min_percent 70.
- 5 required dialogue turns; 6 targeted retry entries (one critical + five learner moves).
- Practice first-model answers: ["I have a cough and I feel dizzy.", "I've had a cough since Monday.", "Tuesday at four thirty is fine, thanks.", "It says to rest today and check the medicine label.", "Do I need to rest tomorrow too?"]
- Checkpoint first-model answers: ["I have a stomachache.", "I've had a stomachache since Monday.", "It is on Friday at ten fifteen.", "I need to rest today and check the medicine label.", "Do I need to call the pharmacy if I have a question?"]
- **Identical first-model answers: 0**. Same fixed communicative functions are retained where natural.
- New symptom, place, interlocutor, appointment time and critical audio change; no practice-script replay.

## Static checks
- All JSON parses; 56 unique sequential screen IDs and current `lc-lesson/0.2` / `lc-chapter/0.2` labels.
- No new core language in integration/checkpoint; recycling populated.
- All speaking/text_input near misses' bold suggested answers are accepted; productive no-match models are accepted.
- Both scripted conversations have listed natural variants and targeted near misses.
- No unsupported new scoring-component ID invented.
- Visual prompts end `No text in the image.`

## Repository verification required before import
1. Run the *live* content validator, matcher/unit tests, and dry-run import. This is not a substitute for them.
2. Verify the English cast names/voice IDs and reference-image paths from the live A1 registry.
3. Verify checkpoint scoring, branch triggers and five-turn mastery behaviour in `checkpointScoring.ts`.
4. Confirm the critical audio appears only as audio before answer submission; do not show its transcript or correct time on earlier screens.
5. Confirm `Do I need to ...?` and `I've had ... for/since ...` are accepted by the real matcher as listed (not assumed).
6. Review sound, natural pacing and stage suitability. The illustrative label/directions are fictional and do not constitute medical advice.
7. Confirm correct chapter-to-chapter routing against the live repository's Chapter 19 entry.

**Result:** READY FOR REPOSITORY VALIDATION, not yet certified playable.
