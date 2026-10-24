# Course Curriculum

## Layout

```text
00-shared/                         HOW the course works (cross-level systems)
  architecture/                    lesson + screen architecture
  activity-system/                 activity type system
  ai/                              AI conversation specification
  assessment/                      checkpoint specification
  standards/                       A1–C1 exit outcomes

levels/<level>/
  00-canonical/                    WHAT the level teaches — authoritative
  01-curriculum-development/       WHY those decisions were made (supporting/audit)
  02-pilots/                       EXPERIMENTS validating how we teach it
  03-production/                   FINAL learner content, after pilot approval
  99-archive/                      OLD / SUPERSEDED — never use as a source

references/                        external datasets, CEFR material, sources
```

## Rules

- Each level's `00-canonical/` locked syllabus is the single source of truth for that level.
  If any other document conflicts with it, the locked syllabus wins.
- `00-shared/` documents apply to every level; levels scale them, they don't fork them.
- Nothing in `99-archive/` may be used by developers or content pipelines.
- Pilot chapters live in `02-pilots/chNN-slug/` with three layers:
  - `internal/` — what we teach, how, and why
  - `learner-experience/` — exactly what the learner sees and does
  - `data/` — machine-readable lesson JSON (`lc-lesson` schema); source of truth for item content
  - `visuals/lesson-NN/` — exactly what it looks like; files named by the `image.id` in the lesson JSON
    (e.g. `a1-c01-l01-s08-listen-repeat.png`), which keeps filenames unique across chapters
  - `reviews/` — pilot and UI review notes
- Documents reference each other by bare filename, so filenames must stay unique across the tree.
