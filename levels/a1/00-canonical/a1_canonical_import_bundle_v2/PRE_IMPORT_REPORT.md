# A1 Canonical Pre-Import Technical Validation v2

## Result

**PRE-IMPORT STRUCTURAL PASS**

- Chapters: **28**
- Lessons: **146**
- Screens: **1051**
- Scripted scenarios: **56**
- Structural errors: **0**
- Structural warnings: **0**
- Human-readable `when` fields requiring repo-native trigger migration: **431**
- Internal `ai_setup` / `ai_conversation` placeholder screens requiring runtime adaptation: **112**
- Learner-facing literal `AI` hits outside internal scenario data: **0**

## Completed in this pass

Legacy Chapter 1 Lessons 1–2 were normalized from the old compatibility shape to `lc-lesson/0.2`. See `MIGRATION_NOTES.md`.

## Still requires the actual repository

1. Convert human-readable `when` conditions to the existing machine `trigger` contract.
2. Adapt `ai_setup` / `ai_conversation` placeholders to the existing scripted Conversation Practice components.
3. Run the repository validator and tests.
4. Remove any fields the real schema rejects.
5. Verify checkpoint scoring/retry behavior in runtime.
6. Freeze stable IDs only after a clean repository pass.

This bundle is now clean enough to begin the real repo import.
