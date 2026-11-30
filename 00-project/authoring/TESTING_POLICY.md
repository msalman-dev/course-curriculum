# Testing and review-pack policy

Adopted by the owner on 30 Nov 2026. It makes the authoring workflow scale across A1–C1 without lowering quality.

**What never changes:**
- answer correctness;
- educational evidence;
- accessibility;
- Arabic support;
- checkpoint integrity;
- regression before acceptance;
- the main-app restrictions in `AGENTS.md`.

It changes **when** each check runs, not **what** a check requires.

## 1. Four levels

| Level | Name | What runs | Typical time |
|---|---|---|---|
| **1** | Quick validation | For each affected chapter:<ul><li>the app validator with the proposed-contract checker;</li><li>the app-matcher answer cases and the preview guard cases (`validate_with_app.ts --tests`);</li><li>every accepted-snapshot check;</li><li>reference-lesson drift.</li></ul>No browser. | 1–3 min |
| **2** | Targeted testing | Level 1, plus:<ul><li>`lesson_checks.mjs` for the affected lessons (support off/on, wrong answers and near misses from the answer tests, retries, role cards, completion);</li><li>the suites of any changed component or check script.</li></ul> | 5–15 min |
| **3** | Chapter regression | Level 2 for whole chapters: every chapter suite (`c02_checks`, `c02b_checks`, `lx_checks`, `checkpoint_checks`, …), `lesson_checks` for every written lesson, and the reference lessons' runtime checks (`check_reference_lessons.sh`). | 20–40 min in parallel |
| **4** | Full regression | Level 3 for every mapped chapter (`tools/test_impact.json`). | 30–60 min in parallel |

Don't run the full browser regression after every minor content change.

## 2. Choose the level from the change

`node tools/run_checks.mjs --changed <files…>` (or `--since <git-ref>`) picks the level and suites from `tools/test_impact.json`; `--dry-run` shows the plan without running it.

| Change | Level | Runs |
|---|---|---|
| Text-only correction in a lesson (wording, Arabic support, a prompt) | 2 | Validator, snapshots, that lesson's `lesson_checks` |
| Answer patterns, near misses or test fixtures | 2 | Validator (matcher and guard cases), the lessons whose entries changed |
| Chapter metadata | 1 | Validator |
| A preview component (`proposed-screens/<View>.tsx`) | 2 | Its component suites, plus `lesson_checks` for every mapped lesson that uses its screen type |
| A shared preview helper (role card, facts, localisation, types), pictures, the short-answer guard, the lesson-script helper | 3 | Chapter regression for every mapped chapter |
| Global: shell, player, navigation, progress, scoring, shared labels (`messages/`), the check library, the build | 4 | Full regression |
| The contract checker or validator wrapper | 1 | Validators for every mapped chapter, plus the reference lessons |
| Records, plans, documentation, packs, archive | 0 | Nothing |
| **Anything the map doesn't know** | **4** | When the impact isn't certain, test more |

The map starts simple. Add a chapter when its lessons get runtime suites, a suite when one is written, and a rule when a new kind of file appears. Every new suite must name the components it covers.

## 3. Parallel runs

- **Workers:** `run_checks.mjs` runs independent suites in parallel. The default is `--workers 2` (this machine has 4 cores); use 1 for a fully sequential run.
- **Isolation:**
  - each suite is its own process with its own browser;
  - every learner page opens a fresh browser context, so no storage is shared;
  - each suite writes only to its own output file and screenshot folder;
  - the preview is built once, before the run, and read only.
- **Failures:** a suite that fails in parallel is rerun on its own. Both results are kept (`<suite>.txt` and `<suite>.retry.txt`).
  - **Passes only on retry:** reported as **FLAKY**, never as a pass. The run's exit code is 2, and the flakiness is investigated.
  - **Fails both times:** a real failure.

## 4. When to run what

- **During implementation:** Level 1 after each edit (`run_checks.mjs --quick --changed …`: it caps the run at Level 1 and records the level the change set still needs), and the targeted suites for what you touched.
- **On the final candidate:** the complete level the whole change set needs, run once and not repeated after intermediate edits. If a fix is made after it, rerun at the level of that fix. If the fix touches shared code, rerun the full level again.
- **Acceptance gates:** Level 4, or at least Level 3 for the chapter concerned, plus the reference lessons and every snapshot, is required for:
  - accepting a completed chapter or a batch into an accepted snapshot;
  - a major shared-engine change;
  - a release milestone.
- **Exact version:** every run records the content and preview version it tested in `RESULTS.md` and `results.json`:
  - the git commit and the number of uncommitted files;
  - a hash of each chapter's data and tests;
  - the hash and build time of `demo/index.html`;
  - the snapshot generation time.

  The runner refuses a stale preview, one built before the latest source change, unless asked otherwise. Use `--build` to rebuild first.
- **Report every run:** which checks ran, which didn't and why, and why that scope was enough. `RESULTS.md` lists all three.

## 5. Review packs

| Mode | When | Contents | Command |
|---|---|---|---|
| **Full** | New lessons, major redesigns, a lesson's first review, final chapter acceptance | Every screen's screenshots, the full PDF, Markdown and JSON | `node demo/app/scripts/review_pack.mjs <id> [--attach …]` |
| **Delta** | Focused corrections to a reviewed lesson | <ul><li>the updated lesson JSON and Markdown (complete);</li><li>screenshots and PDF pages for the affected screens only;</li><li>the change list, before/after comparisons, changed test fixtures and validation results (`--attach`);</li><li>a reference to the baseline pack</li></ul> | `node demo/app/scripts/review_pack.mjs <id> --delta S05,S12 --baseline <baseline pack> [--attach …]` → `review-packs/<id>-delta.zip` |

- **Delta packs:**
  - they skip unaffected screens and stop playing after the last affected one;
  - when a shared-renderer change alters other screens' presentation, list those screens too (e.g. every perspective screen when a perspective label changes);
  - a full pack can always be made on request.
- **Text only (owner preference, 30 Nov 2026):** `--text-only` makes a pack with no browser or screenshots (the lesson JSON, its readable script and the attachments) in seconds. It is the default way to make packs unless screenshots are asked for.
- **Superseded packs:** they move to `review-packs/superseded-<date>/`.

## 6. Not weakened

- **Answer correctness:** accepted, near-miss and no-match cases still run through the app's matcher. The guard cases still run. Changed fixtures are always recorded.
- **Evidence:** first attempts, retries, hints, models and skips keep their checkpoint and evidence rules. A skip is never a match.
- **Accessibility, Arabic and 320 px:** these are part of `lesson_checks` and the chapter suites, so they run whenever a lesson or component they cover changes.
- **Accepted and frozen content:** the snapshot and reference checks run at every level.
