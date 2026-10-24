# Canonical Import Bundle v2 — Migration Notes

## Pre-import compatibility normalization completed

Chapter 1 Lessons 1–2 were authored against an older `lc-lesson/0.1` compatibility shape. They have been normalized to `lc-lesson/0.2` **without changing the curriculum**:

- schema version updated to `lc-lesson/0.2`
- explicit image aspect added (`3:2`)
- image briefs normalized to end exactly with `No text in the image.`
- the old typed-name workaround in Ch1 L1 is now a real `text_input` screen
- required `feedback_no_match` fields added to speaking/pronunciation/free-response learner turns

No learner objective, lesson order, target phrase, Can-Do, or checkpoint rule was changed.

## Current pre-import status

- Structural errors: 0
- Structural warnings: 0
- Human-readable `when` fields remain for repository-native trigger migration.
- Internal `ai_setup` / `ai_conversation` screens remain for repository-native scripted Conversation Practice migration.
- No learner-facing literal `AI` strings were detected outside internal scenario data.

The actual repository validator remains authoritative for supported fields and runtime contracts.
