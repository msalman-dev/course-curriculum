# Engine improvements to port to the app

Written 28 Nov 2026 from ChatGPT's *Learning Engine Improvement Specification v1* (`00-project/imports/2026-11-28-chatgpt-engine-improvement-v1/`), then updated the same day with the owner's review of the two pilots. The curriculum repo only finalises content and screens; the owner ports them to the app. This file lists what the **app** needs, mapped to its real files. Nothing has been changed in the app.

Checked against the local app repo `/home/mahmoud/Documents/In-Progress/LanguaCinema`, branch `feat/seed-data`, commit `09ee16f` (27 Nov). The spec read `feat/learning-engine` on GitHub; recheck paths and line numbers when porting.

## Confirmed by the owner (28 Nov 2026)

The direction is approved: compact vocabulary sets, grouped recall sequences, matching, the revised order, and separate Arabic support lines. These requirements are confirmed:

1. **Two correctness bugs (fix first, not optional polish):**
   - **Malformed matching submissions are graded correct.** Matching must enforce pair cardinality (one pair per left item), unique left and unique right ids, valid ids, and the correct relationships.
   - **Accuracy can count an answer twice.** The session stats must de-duplicate by attempt id.
2. **Evidence in groups and matching:** grouped activities keep each child's own attempt records, first-attempt outcome, input modality (speech or typing), support used, progress and reward. In formative retries, correct pairs may stay locked, but a retry never overwrites first-attempt evidence.
3. **Role-plays:** the learner's assigned facts stay visible at every learner turn (a compact role card, e.g. "Country: Japan"). The card never shows the expected sentence. This applies to every role-play component.
4. **Three kinds of content:** target language (never translated); required content, i.e. anything needed to answer, including Arabic meaning cues, recall cues and Arabic options (always shown); optional support (shown or hidden by the learner's support-language setting). **Turning support off must never hide information needed to answer.**
5. **Grouped recall:** keep every recall screen and id; no duplicated headings inside a sequence; the recall cue is prominent; no typed-fallback hint text when the input already offers typing.

## What the preview does now (the contract to port)

| Item | In the preview | Defined in |
|---|---|---|
| Support text (ENG-01) | `localizations: {ar: {<guidance field>: text}}`. Separate setting (Arabic/off), not the interface language. Rendered as its own block with `lang`/`dir`. `meaning` is not localizable: it is required content. | `tools/proposed_lc_extensions.ts`, `demo/app/src/proposed-screens/localize.tsx` |
| Groups (ENG-02/03) | `group: {id, title?, mode: set\|sequence}` on 2–6 consecutive screens. `set` = language cards on one page, each reported as viewed; `sequence` = answer screens one at a time in a frame with "n of N"; the child title is left out. Not in checkpoints. | `Groups.tsx`, `PreviewCoursePlayer.tsx` (PREVIEW marks) |
| Matching (ENG-04) | `matching` screen: stable item ids, one-to-one `pairs`, tap to pair and to undo; taking an already-paired item undoes its pair (no double pairing). Check grades the mapping; right pairs lock; first-try correct only if the first check was all right. | `MatchingView.tsx` |
| Role card (ENG-08) | `role: {facts: [{label, value}]}` on `speaking` and `guided_exchange`; sticks under the header. | `RoleCard.tsx` |
| Recall cue | `cue: {text, lang?}` on `speaking` and `text_input`, shown large. | `AnswerScreenPlus.tsx` |
| Visual grammar (ENG-07, part) | `language_card` `target.highlight` / `example.highlight`; `phrase_set` `lead_first`; notice examples with labels and highlights. | `TeachingPlus.tsx`, `NoticePlus.tsx` |

Field definitions: `00-project/authoring/SCREEN_TYPES.md` and `demo/app/src/proposed-screens/README.md`. Runtime tests: `demo/app/scripts/pilot_checks.mjs`.

**Pilots:** A1-C01-L01 (18 screens) and A1-C02-L01 (31 screens). All 45 v1.2 ids are kept. New ids: C02 `S29A`, `S26A` (matching), C01 `S14` (writing conventions) and `S15` (recap). Old→new mapping and every edit are in `00-project/imports/2026-11-28-chatgpt-engine-improvement-v1/` (`apply_to_pilots.py`, `refine_pilots_owner_review.py`).

## ENG-00 baseline: what the app has today (verified 28 Nov)

| Area | File | Finding |
|---|---|---|
| Source validator | `server/src/modules/course-content/lcContent.validate.ts` | Strict `lc-lesson/0.2`; rejects every proposed field and type above. Screen ids allow one letter (`S07A`). |
| Converter | `server/src/scripts/content/convert.lib.ts` | `language_card` → `teach_item/single` (~55); `phrase_set` → `teach_item/set`, entries `p1…` (~56); `speaking` → `guided_response/speak` (~81). Nothing proposed is carried. |
| V2 content schema | `packages/learning/src/content/index.ts:111` | A step already has `group: {id, title?}`. **Reuse it** and add `mode`. |
| Set entries | `packages/learning/src/registry/schemas.ts:103` | `teach_item/set` entries are `{id, target, audio?}`: no meaning, example, highlight or image per entry. |
| Pairs | `packages/learning/src/evaluation/evaluate.ts:92, 239` | **Bug.** Grading checks count and set membership only, so a submission that repeats one right pair and leaves another out is graded correct. Validation (~94) checks ids exist, not one-to-one. |
| Web player | `web/src/views/learn/LessonRunner.tsx` → `components/learning/players/LessonPlayer.tsx` / `StagedLessonPlayer.tsx`; `components/learning/AnswerInputs.tsx` (`PairMatcherInput` ~311) | V2 path. Still imports `RichText` and `LessonImage` from the old `components/course-player/ui.tsx`. |
| Session stats | `web/src/components/learning/players/useSessionStats.ts:48` | **Bug.** `record` counts first tries without de-duplicating by `attempt_id`; only `reward` (~54) de-duplicates. A replayed outcome is counted twice in accuracy. |
| Mobile | `mobile/src/features/course/CoursePlayer.tsx`, `useLessonData.ts` | Old authored-screen path. `mobile/src/lib/i18n.ts:13` hardcodes the UI locale to `en`. |
| Persistence | `server/src/modules/learning/content/models.ts`, `content/importer.ts`, `attempts.service.ts`, `progress.models.ts` | Stable keys, revisions and attempt snapshots exist. Not exercised here. |
| Old player | `web/src/components/course-player/ui.tsx:114` | `Feedback` passes message text to `textDirection()`, which expects a language code (always `ltr`). Only the old player uses it. Low priority. |

Not done here (needs the app running): deployed build, import into an isolated V2 database, `npm run content:convert -- --check`, real devices. The source validator and the 80 answer cases were run with the app's own code (validator + `classifyAnswer`) and pass.

## Work for the app, in order

Small PRs, each with contract tests; old lessons and media lessons unaffected.

**P0: correctness**

1. **Matching evaluation** (`evaluate.ts`, plus its validation): before grading, reject a submission unless it has exactly one pair per left item, unique left ids, unique right ids, and only known ids. Then grade the relationships. Tests: duplicate pair, missing pair, unknown id, extra pair → rejected (not "incorrect" and never "correct"); right mapping → correct; one swapped pair → incorrect.
2. **Accuracy de-duplication** (`useSessionStats.ts`): `record` ignores an `attempt_id` it has seen (like `reward`). Tests: the same outcome delivered twice counts once; no scored first tries → "unavailable", not 0% or 100%.

**P0: contract and evidence**

3. **Source contract** (`lcContent.validate.ts`, `lcContent.types.ts`): accept `group`, `localizations`, `matching`, `role`, `cue`, `highlight`, `lead_first` with the rules in `tools/proposed_lc_extensions.ts` (including "support off can't hide a required cue" and "a role card can't contain an expected answer").
4. **Converter** (`convert.lib.ts`): carry `group` (+ `mode`) to the V2 step; `localizations` onto the item; `role`, `cue`, `highlight`, `lead_first` into item content; `matching` → a new item activity on the `pairs` method. Test: both pilots convert with all 49 step keys and nothing dropped.
5. **Evidence per child** (`attempts.service.ts`, `progress.models.ts`): a group never creates an attempt, reward or XP of its own. Each child keeps its attempt records, first-attempt outcome, modality (speech/typing), support used (frame, hints, support text on/off), progress and reward. Matching: one attempt per Check; the first is the first-attempt evidence; later checks are retries that may keep right pairs locked but never overwrite the first result. Resume at the first incomplete required child.
6. **Support text** (`builders/item.ts`): resolve `localizations` on the server for the learner's support language and send separate blocks with `lang`. Fallback: requested language → English guidance → omit. Never localize target text, options, cues or answers. Web: render the blocks (`Presentation.tsx`, `Stimulus.tsx`). Mobile: separate work (locale hardcoded).

**P1: presentation**

7. **Groups** in `LessonPlayer.tsx` (and `StagedLessonPlayer.tsx` if it plays these lessons): a pure adapter over session steps; `set` → one page, each child marked viewed through presentation completion; `sequence` → shared frame, one child active, child title hidden.
8. **Matching UI**: extend `PairMatcherInput` (tap to pair, undo, taking a paired item undoes it, per-pair result after grading) or port `MatchingView.tsx`.
9. **Role card, cue, highlights, lead phrase**: port `RoleCard.tsx` (sticky, every role-play), the cue block, `Marked` highlighting and `PhraseSetPlus`.
10. **Migration** (ENG-06): ids are kept; order and groups are presentation-only. New ids (C02 `S29A`, `S26A`; C01 `S14`, `S15`) are optional for learners who already finished the lesson; don't carry old completion as evidence for them.

## Still deferred

- **ENG-05 assets:** flags and portraits (`image_ref`). Artwork is deferred; compact set rows leave images out instead of showing empty frames.
- **ENG-09 extended listening** (one dialogue, several questions, transcript hidden until all are answered) and **ENG-10 strict spelling checks:** new evaluation rules; plan with the V2 writing/evidence path (`server/src/scripts/content/scoredWritingCriteria.ts`).

## Open decisions for the owner

- Whether `matching` becomes its own V2 activity or an authored context of `recognize`.
- How progress treats the new screens for learners who already completed these lessons.
- Whether the preview later moves onto the V2 engine.
