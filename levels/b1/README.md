# English B1 — curriculum area

**Latest sample:** B1-C04-L02 R3 uses supported story learning after the owner rejected the exam-heavy R2. Feedback pending; no course-wide approval. See `00-project/reviews/2026-10-27-learning-flow/review.md` from the root.

**Quality reset, 27 October 2026:** Earlier drafts need substantial pedagogical rework. Bulk expansion is paused. Try the rebuilt B1-C04-L02 benchmark in `demo/index.html#B1-C04-L02` from the curriculum root; owner feedback is pending. Historical local checks below are not learning-quality approval.

**Status: FULL AUTHORING DRAFTS — local coverage/consistency review complete; editorial, observed-performance and live release gates pending.** Current v0.4 working design has25 chapters/157 full drafts. C21 adds stable L07 at position3; original IDs remain intact.

See `../../00-project/reviews/2026-10-26-b1-complete-draft-review/whole_b1_review_v1.md` from this folder, and the corresponding JSON for exact paths/checks.

## Current design package

- `01-curriculum-development/en_b1_syllabus_and_lesson_outlines_v0.4.md` — current design, chapter evidence plans and lesson outlines.
- `01-curriculum-development/en_b1_curriculum_review_report_v1.md` — findings, corrections, remaining gates and evidence limits.
- `01-curriculum-development/en_b1_progression_recycling_matrix_v1.md` — 40 feature pathways; commitments also appear in planning JSON.
- `01-curriculum-development/en_b1_core_lexical_families_v1.md` — selected minimum lexical scaffold; exhaustive per-text inventory remains for authoring.
- `01-curriculum-development/en_b1_source_coverage_decisions_v1.md` and JSON ledger — all 423 supplied B1 reference rows assigned a disposition.
- `01-curriculum-development/en_b1_b2_handoff_requirements_v1.json` — nine requirements for actual B2 placements.
- `01-curriculum-development/en_b1_outline_id_crosswalk_v0.3_to_v0.4.json` — moved planning IDs only; existing runtime IDs are unchanged.

Earlier v0.2/v0.3 documents are preserved as the audit trail. Planning JSON is not importable lesson JSON. All C01–C25 now have full drafts. Independent performance, current-player import/evaluation and recorded audio remain pending.

## Layout

- `01-curriculum-development/B1_curriculum_review_v0.2.md` — proposed B1 syllabus: A2 → B1 boundary audit, exit standard, introduced/recycled language map, 25 chapter cards, approval blockers. Verbatim from the content owner.
- `02-pilots/ch01-getting-to-know-someone-better/source/` — the B1 C01 pilot pack v0.1 as delivered: seven Markdown lesson scripts, chapter review, manifest, combined file. Verbatim; these are the editorial source.
- `02-pilots/ch01-getting-to-know-someone-better/data/` — the same chapter mapped onto the live `lc-chapter/0.2` / `lc-lesson/0.2` contract. **This is what the app imports.**
- `02-pilots/b1_pilot_report_v1.md` — mapping decisions, validation, play-through and open blockers.

## Importing

```
cd server
TS_NODE_TRANSPILE_ONLY=1 npm run content:import -- resources/course-curriculum/levels/b1/02-pilots/ch01-getting-to-know-someone-better/data
```

Creates/updates the `EN-B1` course ("English B1"). Re-importing updates in place.

## Constraints carried over from A1/A2 (verified against the engine)

1. **No live LLM conversation.** "AI conversation" screens are scripted scenarios matched against answer patterns; B1's open-ended roleplays are authored as scripted turns with generous accepted patterns.
2. **No free-writing evaluation.** Long writing tasks are split into sentence-level `text_input` steps plus an unscored model text (the A2 connected-writing rule).
3. **Mastery requires a conversation.** Can-Do (and `mastered`) comes from the checkpoint scenario's required turns only (0–3 via the support ladder).
4. **Cast voices.** Every speaker needs a voice in `server/src/modules/course-content/lessonAudio.ts`; the B1 cast is registered there.
5. Never modify A1, A2 or German content for B1.


## Latest continuation —26 October2026: B1 full drafting finished

**All157 B1 lessons across25 chapters now have full authoring drafts.** Added C23–C25:18 lessons/124 screens (5/6/7 lessons). Whole-B1 review also added two separate independent C01 checkpoint artifacts, repaired C06/C08 model-pattern mismatches and fixed broad-pattern support in the local preview. B1 contains1,244 screens. Active English totals: **454 full drafts /292 outlines /746 entries /126 chapters**, with **4,046 demo screens**. B2 has152 outline-only lessons; C1 has140. Full drafting is not live/editorial release approval.

The whole-B1 coverage/consistency check verifies157 files,25 checkpoints,40 feature paths, all selected lexical-schedule reference IDs and nine actual B2 handoff placements. It is a data/placement review plus focused editorial work, not a human approval of every sentence. Independent speaking/writing, pronunciation, audio, current-player schema/import/scoring/support/transcript and retry delivery remain pending.

Next production: **B2 C01–C04 full content**, starting from the existing v0.1 design and verified B1→B2 handoff; preserve B1 drafts. Do not add advanced narrative/aspect/reporting before the planned baseline retrieval. B1 C21 teaching order remains L01,L02,L07,L03,L04,L05,L06. Keep the separate A1/A2 and full English A1–C1 editorial/live review open (C03 name/form-writing; deeper C06/C09/C10–C12; delayed evidence C06/C09/C16/C25). German full development remains unfinished. C2 and website artwork stay deferred.

Read `00-project/reviews/2026-10-26-b1-complete-draft-review/whole_b1_review_v1.md` and `00-project/reviews/2026-10-26-b1-c23-c25/batch_review_v1.md` from the root. The final mission collects independent update, notes and reflection separately and has an authored fresh partner pack; no automated proficiency certification is claimed.
