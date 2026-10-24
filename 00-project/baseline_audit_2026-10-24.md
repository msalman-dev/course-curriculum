# Curriculum inventory and baseline findings

Inspected 2026-10-24. 886 files inventoried; 0 JSON parsing errors. File hashes allow later source-change detection.

| Course | Locked syllabus files | Chapters with runtime data | Lesson data files | Screens | Production JSON files |
|---|---:|---:|---:|---:|---:|
| EN A1 | 1 | 28 | 147 | 1069 | 0 |
| EN A2 | 1 | 27 | 149 | 1677 | 0 |
| EN B1 | 0 | 1 | 7 | 83 | 0 |
| EN B2 | 0 | 0 | 0 | 0 | 0 |
| EN C1 | 0 | 0 | 0 | 0 | 0 |
| EN C2 | 0 | 0 | 0 | 0 | 0 |
| DE A1 | 1 | 1 | 5 | 52 | 0 |
| DE A2 | 0 | 0 | 0 | 0 | 0 |
| DE B1 | 0 | 0 | 0 | 0 | 0 |
| DE B2 | 0 | 0 | 0 | 0 | 0 |
| DE C1 | 0 | 0 | 0 | 0 | 0 |
| DE C2 | 0 | 0 | 0 | 0 | 0 |

## Interpretation

- English A1: owner-finalised, locked curriculum, 28 chapters/147 lesson files. Existing canonical import bundle and full-course review are present. Do not regenerate A1.
- English A2: owner-finalised, locked curriculum, 27 chapters/149 lesson files. All chapters exist locally, but this is not a blanket production-readiness claim. Some later reviews explicitly say offline draft.
- English B1: 25-chapter proposal; C01 has seven lesson files. v0.3 adds a full outline and exact A2 prerequisite audit; it remains a draft.
- English B2/C1/C2: no level syllabus or lesson packages found in the initial inventory. Relevant B2/C1 reference rows exist; C2-specific reference dataset is absent.
- German A1: locked syllabus and C01 five-lesson package. README says no lesson JSON, contradicted by files and an authoring review reporting local validation plus dry-run import. Live import is not established.
- German A2–C2: no course files found. Language priority is English and German; images are deferred.
- `03-production/` counts of zero describe folder contents. They do not establish whether lessons were deployed from pilot locations in another checkout.

## Known risks to carry into the final review

- A2 canonical embeds old proposal wording below a newer locked wrapper; use the wrapper status. Do not edit the locked file to clean historical wording during this pass.
- A1/A2/German READMEs describe older pilot stages; they are not reliable lesson-completion ledgers.
- A2 C27 authoring review flags critical listening transcript visibility as unverified. Review with the real player before certifying listening evidence.
- B1 C01 historical report covers an all-correct play-through. Failure, model-support and retry paths were still open. This chat did not rerun those tests.
- Deterministic matchers and scripted conversation cannot by themselves certify extended writing, spontaneous discussion or C-level discourse performance. Preserve authentic tasks and track the assessment gap.
- English legacy IDs omit EN; German IDs use DE. Keep existing IDs and paths to avoid importer breakage.

## Project chat retrieval

Read the accessible recent records from **Plan English Course Development**, **Building B1 Curriculum** and **Chapter 23 Package Generation** on 24 October 2026. They corroborate full-package expectations and B1 draft status. Most assistant outputs were returned as content-reference markers, not full text. Only these records were inspected; no claim that every project chat or original attachment was read. Local saved artifacts are the usable evidence.
