# Unit 1 — curriculum handoff for the standalone preview

This bundle packages the existing educational specification v1.0 (Stage 6C.4), approved architecture amendments incorporated in v1.1 (Stage 7A), and Chapter 1 detailed lesson briefs v1.0 (Stage 7B.3). The original files are unchanged; historical status labels and release gates are retained. Use the previously approved 7+13 lesson architecture as the working curriculum plan for preview authoring, not the old chapter files. This is not a production release or a new locked full-level syllabus.

## Authority
- Educational scope: `01-educational-spec/UNIT_01_EDUCATIONAL_SPEC.json` and accompanying Markdown. Later architecture decisions refine placement and workload.
- IDs, positions and ownership: `02-architecture-v1.1/UNIT_01_ARCHITECTURE.json`.
- Chapter 1 implementation details: `03-chapter-01-briefs/CHAPTER_01_BRIEFS.json` and individual briefs. These refine activity plans, not chapter order.
- Technical contract: existing finalized SCREEN_TYPES.md, LESSON_FORMAT.md, checker and reference lessons v1.0 in the standalone repository. Authoring Standards v2 applies.
- The older main-app chapter manifests are baseline/migration evidence, not the authoring plan. Preserve history. Do not edit the main app.

## Chapter order (position is not the lesson ID)

### A1-C01 — Meeting Someone New

| Position | ID | Title |
|---:|---|---|
| 1 | A1-C01-L01 | Saying Hello |
| 2 | A1-C01-L02 | Asking Someone’s Name |
| 3 | A1-C01-L05 | Asking How Someone Is |
| 4 | A1-C01-L03 | Introducing a Friend |
| 5 | A1-C01-L06 | Correcting a Mistaken Name |
| 6 | A1-C01-L07 | Finishing a Conversation |
| 7 | A1-C01-L04 | Checkpoint: Meeting Someone New |

### A1-C02 — Getting to Know People

| Position | ID | Title |
|---:|---|---|
| 1 | A1-C02-L01 | Saying Where You Are From |
| 2 | A1-C02-L02 | Talking About Your City and Country |
| 3 | A1-C02-L06 | Talking About Your Role |
| 4 | A1-C02-L03 | Checking Personal Information |
| 5 | A1-C02-L08 | Talking About Us |
| 6 | A1-C02-L07 | Talking About Nationalities |
| 7 | A1-C02-L04 | Talking About Another Person |
| 8 | A1-C02-L09 | Introducing a Group |
| 9 | A1-C02-L10 | Asking About Another Person |
| 10 | A1-C02-L11 | Asking About a Group |
| 11 | A1-C02-L12 | Understanding People's Introductions |
| 12 | A1-C02-L13 | Writing Your Personal Profile |
| 13 | A1-C02-L05 | Checkpoint: Getting to Know People |

## Next batch (owner authorization required)
Author only A1-C01-L02 (position 2) and A1-C01-L05 (position 3) when the owner sends the accompanying instruction. Keep both frozen reference lessons and all reference tests unchanged. Back up the old standalone C01 chapter manifest before reconciling its order; do not generate placeholder lessons or replace C02 content. If partial chapter manifests trigger missing-file warnings, report them, do not invent content to silence them. Preserve IDs and document migrations. New preview screen types or new contract fields require a focused proposal and owner approval before a lesson depends on them; routine use of existing types needs no separate approval. Keep integration, DB, app checkout and worktrees out of scope. Do not author other lessons yet.

## Verification
The specification JSON SHA-256 matches the architecture input hash. The architecture JSON SHA-256 and specification archive SHA-256 match the Chapter 1 briefs source register. All six brief positions match the architecture, and the C01 order agrees exactly. Files are packaged unchanged. No app or preview tests were run for this handoff.
