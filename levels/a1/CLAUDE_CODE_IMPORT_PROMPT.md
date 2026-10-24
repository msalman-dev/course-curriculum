# Task: Import and technically finalize the canonical A1 English course

Use the attached `a1_canonical_import_bundle_v1` as the only A1 content source for this import.

## Goal
Import all 28 A1 chapters into the current repository, adapt generated placeholders to the existing runtime/schema, run all validators/tests, and freeze the canonical A1 IDs only after a clean pass.

## Non-negotiable curriculum rules
- Preserve chapter order, titles, Can-Dos, lesson architecture, target language, checkpoint intent, and A1/A2 scope.
- Do not add new lessons or grammar during technical import.
- The revised canonical chapters are already resolved: Ch6, Ch7, Ch10, Ch11, Ch16, Ch24, Ch28.
- Learner-facing scripted roleplay is called **Conversation Practice**, never AI.

## Required technical migration
1. Read `manifest.json` and import chapters 01–28 in order.
2. Convert all human-readable retry/support `when` conditions to the repository-native machine `trigger` schema. Do not invent a new trigger contract; use the existing repository implementation.
3. Convert internal `ai_setup` / `ai_conversation` placeholders to the repository's current scripted Conversation Practice implementation.
   - Preserve scenario IDs.
   - Preserve speaker turns, learner moves, accepted answers, near misses, feedback, branches, support levels, and checkpoint Can-Do rubric.
4. Remove unsupported/out-of-schema fields rather than inventing runtime behavior.
5. Preserve all valid stable IDs where possible. If an ID must change for repository constraints, produce an explicit old→new ID map.
6. Preserve checkpoint rule:
   - Can-Do score >= 2
   - non-Can-Do items >= 70%
   - critical item correct
   - Can-Do 3 + pass = mastered
7. Preserve targeted retry semantics and latest-evidence replacement behavior already implemented in the app.
8. Keep image aspect ratios 3:2 or 1:1 and preserve briefs ending exactly with `No text in the image.`
9. Keep cast limited to maya, leo, alex, mia, narrator.

## Validation
Run:
- repository schema/content validator
- unit/integration tests relevant to lesson runtime
- ID uniqueness checks
- scenario/branch integrity checks
- checkpoint scoring/retry tests
- any snapshot/content tests used by the app

Fix genuine runtime/schema defects only. Do not rewrite learner content unless a validator failure requires it.

## Deliverables
- Clean imported A1 course
- Validator/test output
- List of files changed
- Machine-trigger migration summary
- Conversation Practice migration summary
- Any old→new ID map
- Remaining blockers, if any

`PRE_IMPORT_REPORT.md` is context only. The repository validator and code contracts are authoritative for technical shape.
