# Import record: A1 Unit 1 authoring handoff (ChatGPT, 28 Nov 2026)

**Source:** `~/Downloads/LanguaCinema-A1-Unit01-Authoring-Handoff.zip` (26 files), extracted here unchanged. ChatGPT's `README.md` and `SHA256SUMS.txt` are its own; all 26 SHA-256 sums verified on import (`sha256sum -c SHA256SUMS.txt`). The historical status labels inside the files ("approval pending", "approved_architecture_pilot_scope_only", release gates) are kept as written.

**Owner decisions sent with it (28 Nov 2026):**

1. **New screen types.**
   - The Content Authoring Standards v2 rule stands: existing documented preview capabilities can be used and combined freely.
   - A genuinely new screen type or contract field needs a focused proposal and owner approval before a lesson depends on it.
   - This supersedes the 27 Oct "add freely" instruction.
2. **Approved Unit 1 curriculum: Architecture v1.1.**
   - A1-C01 has 7 lessons and A1-C02 has 13; 20 in total, including checkpoints.
   - The old chapter files are baseline content, not the controlling architecture.
   - Lesson ids are stable and are not display positions.
   - This is the working authoring plan, not a production-release approval.

**Authority:**

| Question | Source |
|---|---|
| Curriculum scope | `01-educational-spec/` (Stage 6C.4, v1.0) |
| Lesson ownership and sequence | `02-architecture-v1.1/` |
| Instructional content | `03-chapter-01-briefs/` (Stage 7B.3, v1.0) |
| Technical contract | `00-project/authoring/SCREEN_TYPES.md`, `LESSON_FORMAT.md`, the checker and reference lessons v1.0 |
| Educational standard | `00-project/authoring/standards-v2/` |

**Cross-checks done on import:**

- `03-chapter-01-briefs/` is byte-identical to `~/Downloads/LanguaCinema-A1-C01-Stage-07B3-Lesson-Briefs-v1/`, which batch 1 was authored from.
- `02-architecture-v1.1/UNIT_01_ARCHITECTURE.json` is identical to `00-project/imports/2026-11-28-chatgpt-a1-unit01-v1.2/architecture-v1.1/UNIT_01_ARCHITECTURE.json` (`de886c58…`).
- The A1-C01 order in the README matches the briefs and the architecture lesson map.

**Applied so far:**

- A1-C01's chapter manifest now lists the v1.1 order. The old manifest is backed up in `00-project/backups/2026-11-28-before-c01-batch1/`.
- Stage 7B.3 batch 1 (L02, L05): see `00-project/imports/2026-11-28-chatgpt-a1-c01-stage07b3-briefs/IMPLEMENTATION_REPORT.md`.
- A1-C02's manifest and content are **unchanged**: no Chapter 2 lessons are authorised yet.
