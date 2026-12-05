# Content Authoring Standards v2

Adopted by the owner on 28 Nov 2026 as the educational standard for LanguaCinema lessons, A1–C1. The four files came from ChatGPT and are kept unedited; their hashes are in `SHA256SUMS`. The import record and the review against the technical contract are in `00-project/imports/2026-11-28-chatgpt-authoring-standards-v2/README.md`.

| File | What it is for |
|---|---|
| [CONTENT_AUTHORING_GUIDELINES_V2.md](CONTENT_AUTHORING_GUIDELINES_V2.md) | **The educational standard:** learning contract, language ownership, rhythm, vocabulary, grammar, skills, support language, feedback, assessment, quality gates. |
| [LESSON_BRIEF_TEMPLATE.md](LESSON_BRIEF_TEMPLATE.md) | Filled in for each lesson **before** its JSON: scope, language ownership, activity sequence, answer-test matrix. |
| [LESSON_QA_CHECKLIST.md](LESSON_QA_CHECKLIST.md) | Lesson and chapter acceptance: PASS / FAIL / NOT APPLICABLE / DEFERRED for each check. |
| [AMENDMENT-2026-11-29-VOCABULARY-SCOPE.md](AMENDMENT-2026-11-29-VOCABULARY-SCOPE.md) | **Owner amendment (29 Nov 2026):** core vs supporting vs recognition vs optional topic vocabulary; no word lists for their own sake; optional topic words never prerequisites. Wins over the guidelines where they differ. |
| [AMENDMENT-2026-11-29-CHARACTER-CONSISTENCY.md](AMENDMENT-2026-11-29-CHARACTER-CONSISTENCY.md) | **Owner amendment (29 Nov 2026):** recurring characters (consistent facts) vs fictional practice characters (may vary, not confusingly) vs learner-assigned roles; known A1-C02 variations recorded, not rewritten. Wins over the guidelines where they differ. |
| [AMENDMENT-2026-11-30-LEARNING-EXPERIENCE-DESIGN.md](AMENDMENT-2026-11-30-LEARNING-EXPERIENCE-DESIGN.md) | **Owner amendment (30 Nov 2026): Learning Experience Design Standards v1.0.** Design before authoring: an approved experience brief per lesson before final JSON (not a template); coherence and naturalness; context choice; meaningful interactions; listening and reading validity; mobile-first visual hierarchy; QA before JSON and after rendering. Wins over the guidelines where they differ. |
| [SOURCE_REGISTER.json](SOURCE_REGISTER.json) | The sources ChatGPT used and their hashes (see the import record for how they map to the files here). |

## Which document decides what

1. **The owner's current request** comes first.
2. **The educational standard** is `CONTENT_AUTHORING_GUIDELINES_V2.md`, together with the approved lesson specification for the lesson.
3. **The technical contract** is `../SCREEN_TYPES.md` and `../LESSON_FORMAT.md`: field names, shapes and what the preview supports. The guidelines never add a field; if a lesson needs one, propose it, get approval, build it, test it, then use it.
4. **Implementation examples** are the reference lessons v1.0 (`00-project/reference-lessons/`): the quality to aim for, **not a screen sequence or screen count to copy**. Choose each lesson's activities from its own outcome.

The deferred app backlog (`00-project/plans/ENGINE_IMPROVEMENTS_FOR_APP.md`) describes app work. It is not a list of features you can use.

## Using them for one lesson

Only once the owner (or ChatGPT on the owner's behalf) has supplied the lesson's educational specification:

1. Fill in the brief, `levels/<level>/02-pilots/chNN-<slug>/briefs/<lesson id>-brief.md`. Briefs are internal; nothing from them goes into the lesson JSON as extra fields.
2. Author the JSON and its answer tests (`{"<screen id>[#turn]": {"accept": [...], "near": [...], "none": [...]}}`).
3. Import it with `node tools/import_lesson.mjs <file.json>`. This validates first and writes only into this repo: the chapter folder and `00-project/backups/`. It never touches the app or a database.
4. Run the quick checks: `node tools/run_checks.mjs --quick --changed <lesson file> <tests file>` (the app validator, the contract checker, the matcher and guard cases, the snapshots and the references).
5. Rebuild the preview (`node demo/build_preview.mjs`). **The owner plays it** (since 1 Dec 2026): support text on and off, wrong answers, hints, retries, groups, the role card and the recap. No automated browser playthrough or screenshots for content.
6. Fill in the checklist, `briefs/<lesson id>-qa.md`. Mark PASS only for what was actually inspected or run.
7. Make a text-only review pack: `node demo/app/scripts/review_pack.mjs <id> --text-only --attach <validation results> --attach <brief> --attach <qa>`. Screenshots only when the owner asks.

The browser suites (`lesson_checks.mjs`, the chapter suites) run when a preview component changes and at chapter acceptance (`../TESTING_POLICY.md` §0).

## Checklist items a tool checks

Everything else on the checklist needs a person who plays and reads the lesson. "Checked" means the tool can fail the item; it doesn't make the item educationally right.

| Checklist item | Checked by |
|---|---|
| Exact schema and preview fields; no undocumented type or property | App validator + `proposed_lc_extensions.ts` (via `validate_with_app.ts`) |
| Group contiguous, same mode/title, allowed size/type, not in a checkpoint | `proposed_lc_extensions.ts` |
| Matching one-to-one, distinct right labels, no item matched to its own text | `proposed_lc_extensions.ts` |
| Required cues visible with support off; Arabic options and matching items taught earlier | `proposed_lc_extensions.ts` (only when the lesson has `localizations`; whole-word match). Reading still needed for cues and meanings |
| Role card doesn't contain an expected answer; cue isn't an accepted answer; highlights appear in their text | `proposed_lc_extensions.ts` |
| Audio speaker resolves to the cast; audio text fits the shown line | App validator |
| Valid alternatives accepted; near misses distinct; feedback models accepted | Answer tests (`--tests`), plus the validator's "never shown" near-miss warning and its bold-model check. The tests are only as good as the cases written |
| Stable ids | Validator (id format); drift check for the reference lessons only |
| Preview states: groups, role card, matching, support on/off, wrong answers and retries | `demo/app/scripts/lesson_checks.mjs <ids> --tests <file> --shots <dir>` for any lesson; `pilot_checks.mjs` for the reference lessons |

**Experience gate (owner, 30 Nov 2026):** before a lesson's final JSON, its experience design (brief) is approved; after import, the rendered review follows the Learning Experience Design Standards §7.

**Writing screens (owner, 30 Nov 2026):** an `open_response` writing task is never graded. The checks prove:
- no microphone;
- empty input blocked;
- exact text kept;
- the example hidden until asked;
- edit and revision with both drafts kept;
- one "submitted" record;
- Arabic checklist and closing text;
- a keyboard-sized viewport.

The check script is `demo/app/scripts/open_response_checks.mjs`. Real devices with the on-screen keyboard are a separate acceptance step.

**When the checks run** (owner, 30 Nov 2026; revised 1 Dec 2026): the testing policy, `../TESTING_POLICY.md`, sets four levels chosen by the change. Content changes get the quick validation only; the owner does the visual testing; component suites run when runtime code changes; chapter regression runs at chapter acceptance. It changes when a check runs, never what an item requires.

Not checked by any tool: learner text free of system words; teaching before use; level suitability; originality; feedback quality; transcripts hidden where audio is required (partly: `transcript_after` is a field, not a check); recap wording.
