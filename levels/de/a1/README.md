# German A1 Course

## Status

Canonical syllabus: **LOCKED** (v1, 2026-10-02)

## Source of Truth

`00-canonical/de_a1_canonical_syllabus_v1_locked.md`

If another German A1 document conflicts with the locked canonical syllabus, the locked syllabus wins.

`00-canonical/de_a1_cast_sheet_v1.md` is the canonical German cast (ids, display names, register, voices). It mirrors `server/src/modules/course-content/courseCast.ts`.

`01-curriculum-development/` is the audit trail: planning files, rationale, risks and decision records. It is not an authoring source.

## Gate before lesson authoring

`01-curriculum-development/de_a1_platform_readiness_checklist_v1.md`. No German lesson JSON is generated until the items a chapter needs are done or explicitly scheduled.

## IDs

All German content uses language-prefixed IDs: `DE-A1-C01`, `DE-A1-C01-L01`, `DE-A1-C01-L01-S01`, `DE-A1-C01-AI-01`, image `de-a1-c01-l01-s01-<slug>`.

## Pilots

- Ch1 Meeting Someone New: authoring brief `02-pilots/ch01-meeting-someone-new/DE_A1_C01_AUTHORING_BRIEF_v1.md` (draft, awaiting review; no lesson JSON yet)
- Ch6 Talking About Your Family

## Version control

This tree (`levels/de/`) is tracked by git through a narrow exception in the root `.gitignore`. The rest of `server/resources/` stays ignored.
