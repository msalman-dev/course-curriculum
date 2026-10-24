# English B1 — curriculum area

**Status: PROPOSED — not canonical.** The B1 syllabus (v0.2, 23 October 2026) is a proposal for review; nothing here is locked. Chapter 1 is a pilot, imported into the app for play-testing.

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
