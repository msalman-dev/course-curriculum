> Current status — 25 October 2026: the owner reopened English A1/A2 for revision. The earlier locked baseline is historical. Read `../../00-project/revisions/2026-10-25-a1-a2-batch1/revision_report_v1.md` and the changed-chapter previews before using these files. Current live schema, matcher, audio and player checks remain pending.

# English A2 — curriculum area

**Status: CANONICAL / LOCKED.** Approved by the content owner on 13 October 2026. Pilot lesson production (C01–C02) follows the locked syllabus.

Staged from curriculum proposal bundle v3 after verification against the live repo (see the verification record inside the canonical file).

## Layout

- `00-canonical/a2_canonical_syllabus_v1_locked.md` — **the locked A2 source of truth**: chapter map, exit promise, all 149 lesson outlines, progression/audit, 27-row checkpoint evidence plan, plus the engine verification record and the binding C22 connected-writing rule. Do not change without explicit content-owner approval.
- `02-pilots/` — pilot chapter lesson JSON (C01–C02 first), following the A1 pilot conventions.
- `01-curriculum-development/` — the v3 planning bundle verbatim (chapter map, lesson outlines, progression and audit, checkpoint evidence, structured JSON, Claude Code handoff). The only edit: the progression file's stale "v2" heading corrected to v3.

Reference datasets were copied into `../../references/datasets/` (original A2 course dataset; Master Language Content Reference) and `../../references/cefr/` (CEFR Original Content Reference). They are read-only coverage checks under the declared source priority; never copy their exercise wording.

## Production sequence

Follow `01-curriculum-development/en_a2_claude_handoff_v3.md`: produce pilot chapters A2-C01 and A2-C02 only, run the quality gates, stop for batch-standard approval, then proceed in bounded batches.

## Known constraints (verified against the engine)

1. **Connected writing (C22/C27):** no rubric/human/LLM writing evaluation exists; the matcher is pattern-based and binary. Score discrete written details via `text_input` items, keep a conversation component for Can-Do/mastery, and present the full email as an authentic task with honest, non-scored feedback.
2. **Mastery requires a conversation:** `checkpointScoring.ts` derives Can-Do (and `mastered`) from conversation turns only; every checkpoint, including writing-led C22, needs a scenario component.
3. **Git tracking:** per owner decision (13 Oct 2026), `.gitignore` now tracks `levels/de/`, `levels/a1/00-canonical/` + A1 README, and all of `levels/a2/`. Large reference datasets, A1 pilots/production/archive and other resources remain ignored.
4. Never modify A1 or German content for A2; never restore A1 JSON from old archives.
