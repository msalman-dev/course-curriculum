# Start here — LanguaCinema curriculum

Updated 27 Oct 2026. The pre-consolidation version is in `history/2026-10-27-before-consolidation/START_HERE.md`.

This folder is the source of truth for LanguaCinema course content: English A1–C1, then German. The app that plays it is in `/home/mahmoud/Documents/In-Progress/LanguaCinema`.

## Read in this order

1. `../AGENTS.md` — durable rules and the app contract.
2. `PROJECT_STATE.md` — what exists and how good it is.
3. `WORK_QUEUE.md` — what to do next.
4. `reviews/2026-10-27-claude-reset/review.md` — the latest audit, design principles and evidence limits.
5. `authoring/standards-v2/` — **Content Authoring Standards v2**, the educational standard for new lessons (guidelines, lesson brief, QA checklist). The technical contract is `authoring/SCREEN_TYPES.md` and `LESSON_FORMAT.md`; the examples are `reference-lessons/`.
6. `ORIGINALITY_STANDARD.md` and `QUALITY_STANDARD.md` — originality and completeness standards. Where `QUALITY_STANDARD.md` has older wording, standards v2 takes precedence.

## Try the course

- Open `../demo/index.html` in a browser. It is a standalone preview built with the real app's lesson player.
- Rebuild it after any content change: `node ../demo/build_preview.mjs --as-of YYYY-MM-DD`. The LanguaCinema repo must be present at build time.
- The calibration chapter is **B1 · Chapter 4 · The Six-Week Challenge**.

## Check content against the app

```bash
cd /home/mahmoud/Documents/In-Progress/LanguaCinema/server
TS_NODE_PROJECT=$PWD/tsconfig.json npx ts-node --transpile-only \
  /home/mahmoud/Documents/course-curriculum/tools/validate_with_app.ts <chapter>/data [--tests <answer_tests.json>]
```

## Layout

- `levels/<a1|a2|b1|b2|c1>/` — English. Lesson JSON is in `02-pilots/chNN-*/data/`; planning documents are in `01-curriculum-development/`.
- `levels/de/a1/` — German A1 (locked).
- `references/` — coverage datasets (not learner text) and source registers.
- `00-project/backups/` — copies taken before replacements. `00-project/history/` — superseded state files.
- `tools/` — checks.
