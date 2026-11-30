# Engine improvements to port to the app (deferred backlog)

**Status: deferred (owner decision, 28 Nov 2026).** Main-app integration waits for a later milestone (after the chapter, Unit 1, or all of A1). Until then the standalone preview is the content-development and review environment, and the main application, its databases and its import pipeline are not modified. An integration start on 28 Nov was stopped before any change: no app files, branches or databases were changed.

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
| Visual grammar (ENG-07, part) | `language_card` `target.highlight` / `example.highlight`; `phrase_set` `lead_first`; notice examples with labels and highlights; punctuation-only highlights shown in a tinted box. | `TeachingPlus.tsx`, `NoticePlus.tsx` |
| Recap | `recap` screen (title + up to 6 items) before the lesson end. | `RecapView.tsx` |
| Supporting language | Lesson-level `target_language.supporting`: alternatives presented for recognition (authoring metadata). | `tools/proposed_lc_extensions.ts` |

Field definitions: `00-project/authoring/SCREEN_TYPES.md` and `demo/app/src/proposed-screens/README.md`. Runtime tests: `demo/app/scripts/pilot_checks.mjs`.

**Reference lessons v1.0** (`00-project/reference-lessons/v1.0/`, with hashes and answer tests; check with `tools/check_reference_lessons.sh`): A1-C01-L01 (18 screens) and A1-C02-L01 (31 screens). All 45 v1.2 ids are kept. New ids: C02 `S29A`, `S26A` (matching), C01 `S14` (writing conventions) and `S15` (recap). Old→new mapping and every edit are in `00-project/imports/2026-11-28-chatgpt-engine-improvement-v1/` (`apply_to_pilots.py`, `refine_pilots_owner_review.py`).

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

Also seen on 28 Nov: `packages/learning` tests pass (48/48) on `09ee16f`; the server type check needs `npm run build:learning` first. Not done (needs the app running): deployed build, import into an isolated V2 database, `npm run content:convert -- --check`, real devices. The source validator and the 80 answer cases were run with the app's own code (validator + `classifyAnswer`) and pass.

## When integration resumes: work for the app, in order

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
9. **Role card, cue, highlights, lead phrase**: port `RoleCard.tsx` (sticky, every role-play), the cue block, `Marked` highlighting, the punctuation box in notices and `PhraseSetPlus`.
9a. **Recap:** the app validator accepts `recap`, but `convert.lib.ts` has no `recap` case and the app's completion screen doesn't show `completion.recap`. Convert `recap` to a presentation step (or show the recap on the completion screen) so A1-C01-L01-S15 plays the same in the app. Accept `target_language.supporting` in the validator (authoring metadata, never served, like `core` and `exposure`).
9b. **Small contract gaps found while adopting the authoring standards v2 (28 Nov):**
   - **Image ids on inserted screens:** the source validator's image id pattern allows only `sNN`, so a screen with a letter (`S07A`) can't carry an image. Accept `sNN[a-z]?` in the image id.
   - **Contractions:** the matcher table (`packages/learning/src/shared/answerPattern.ts`) expands only I'm, you're, what's, it's, that's, he's, she's, we're, they're, don't, doesn't, isn't, aren't and can't. Adding I've, I'll, haven't, hasn't, didn't, wasn't, won't, where's and similar is the owner's planned "matcher contraction fix". Also the apostrophe-less *whats* (typed "whats your name" doesn't match today, while *im* and *dont* do; found by the A1-C01-L02 answer tests). Add specific words (e.g. *name's*, *where's*), not a general `'s` rule, which would misread possessives ("Leo's bag"). Lessons list both forms until then.
   - **Success after a skipped line:** in scripted conversations and guided exchanges the old player shows the screen's success message even when the learner skipped a line (`ScriptedConversation.tsx`). Show a neutral end message when any required turn was skipped, and record the skip as evidence (item 5 above). Authors phrase success messages as practice until then.
   - **`role` on `ai_conversation` (owner approved 28 Nov 2026):** the same `{facts}` card as speaking and guided exchanges, pinned at every learner turn. Validator, converter and V2 conversation step. Used by A1-C01-L04-S07.
   - **Scored speaking / text_input / pronunciation take one attempt** in checkpoints (the old player only did this for choice and reorder).
   - **Retries are practice (owner decision 28 Nov 2026):** a "Try that part again" retry must not replace first-attempt assessment evidence (supersedes D12's "latest evidence replaces" for evidence). Keep both records; decide separately whether progression may use the practice result.
   - **`ai_conversation` is scripted role-play, not AI** (owner, 28 Nov 2026): no LLM dependency in this release; learner-facing names Role-play / Conversation practice. Real AI conversation is a future enhancement.
9c. **LX Design Audit v1, Batch A (preview, 29 Nov 2026; approved, part of the accepted Chapter 1).** Specified in `00-project/imports/2026-11-28-chatgpt-lx-design-audit-v1/source/DESIGN_SPEC.md`; preview contract in `demo/app/src/proposed-screens/README.md`. To port after review:
   - **`scene_sequence` (LX-01):** a presentation step with 1–6 scenes (label, required cue, picture, optional name card and facts, 1–6 lines). The player needs a footer "step" mode ("Next scene" / Back), a "visited every scene" gate that is **not** an answer or evidence, no autoplay, and audio stopped on scene change. Used by A1-C01-L05-S02 and L06-S02 (both were `situation`).
   - **`pattern_explorer` (LX-02):** fact cards choosing fully authored model sentences (own audio and meaning), marks tied to facts (shape and a legend in words, not colour alone), contrast rows; "tried every model" gate, never evidence. Used by A1-C01-L03-S13 and L06-S08 (both were `notice`).
   - **Pictures (LX-04):** the app's `LessonImage` is a placeholder. The preview maps image ids to files (`demo/assets/images/manifest.json`); the app needs an asset store keyed by image id, so artwork is replaced without touching lessons. A missing picture must fall back to text (labels, cues and facts stay); thumbnails in grouped cards (56–80 px); `cue.image` is decorative.
   - **Fields:** `cue.image`, `language_card.facts` (`{label, value, mark?}`), `role` on `ai_setup` (short setup), `ai_scenarios[].localizations` (`goal`, `situation`), `instruction` as a localizable field, nested `localizations.ar.label` in scenes, models, contrast rows and facts.
   - **Rendering:** dialogues with three or more speakers in one column with avatar and name on every line; notice labels in Arabic script shown as meanings; `\n` in typed-answer prompts as a line break.
   - **Cast:** A1-C01 now lists `nora` (speaker of the L06-S08 model "My name's Nora, not Mia."); the app already has her voice.
9d. **A1-C02 Batch A (preview, 29 Nov 2026; accepted after the 9f refinements).** `pattern_explorer` extended rather than a new profile type: models with authored `lines` (several speakers), card `name`, `speaker`/`addressee` perspective, plain `highlight`, fact `meaning` (required gloss), screen `image`. Also `notice.image`, native-emoji placeholder assets, multi-line cues and text stimuli. Matcher gaps to close later: a strict short-answer guard (today *Yes, I'm.* = *Yes, I am.* and *Yes, you're.* = *Yes, you are.* because I'm/you're are expanded), and the `{place}` slot accepts any word. Chapter manifests: A1-C02 lists the 13 Architecture v1.1 lessons (the old L04/L05 positions were corrected in 9f).
9e. **Owner review of LX Batch A and LX Batch B (preview, 29 Nov 2026; approved; Chapter 1 accepted).**
   - **Missing pictures** collapse, with their status shown to reviewers only.
   - **Per-model contrast rows** (`models[].contrast`), with an optional Arabic `meaning`.
   - **Speaker reveal (LX-03):** `speaker_reveal` on guided exchanges and scenarios. Display labels only, until the introduction line; header, setup and accessible names included. The app's conversation steps need the same rule.
   - **Narrator `dividers`.**
   - **Setup help:** useful language behind "What can I say?" on setup screens.
   - **Language cards and phrase sets:** per-card labels in sets; `label` localizable; `phrase_set` phrase `meaning`.
   - **Checkpoint result** (CHECKPOINT_DECISIONS.md):
     - wording "Checkpoint passed" / "passed with support" / "Not yet — practise and try a new checkpoint." (never "mastered");
     - a component breakdown, with unscored reading and writing apart;
     - a practice list even after a pass;
     - a fresh full attempt with a new attempt identity and the earlier results kept. The preview keeps them only for the session; the app must store attempts durably.
   - **Not changed:** scoring and pass predicates.
9f. **Owner review of A1-C02 Batch A (preview, 29 Nov 2026; accepted).**
   - **`pattern_explorer` layouts:** `profile` (with `lines[].fact`), `visitor_card`, and `perspective` (with `participants`).
   - **`notice`:** `layout: "pairs"`; `facts` with `fact_style: "door"`.
   - **Learner-turn `instruction`:** the current turn only, with optional support text; not a hint, and not counted as support in scored conversations.
   - **Short-answer guard (production requirement):**
     - **Where:** in the app's answer checking, before contraction expansion.
     - **What to reject:** a bare contracted affirmative short answer ("Yes, I'm.", "Yes, you're.", also when another sentence follows).
     - **What to keep:** full sentences.
     - **Reference:** `tools/short_answer_guard.ts`, with the tests in `answer_tests_A1-C02.json` (`guard_reject` / `guard_pass`).
     - **Speech:** a transcript can't tell a spoken "I am" from "I'm"; decide how speech input is treated.
   - **Chapter manifest:** the A1-C02 legacy L04 and L05 now have positions 7 and 13.
9g. **Deferred matcher and assessment limitations (owner, 29 Nov 2026).** These stay open until the app work, and the preview doesn't solve them:
   - **Open place slot:** `{place}` accepts any word (A1-C02-L02-S40 accepts "I'm from Japanese."). It needs a place list or a place-selection step.
   - **Assessment from transcripts:** typed and spoken answers are judged from text alone. Pronunciation isn't checked, and a transcript can't tell a spoken "I am" from "I'm", so the short-answer rule can't be applied fairly to speech without a decision on how speech input is treated.
   - **Production matcher changes:**
     - the short-answer guard before contraction expansion (9f);
     - more contractions beyond the 14 expanded today (name's, I've, …);
     - both to be ported with their tests (`guard_reject` / `guard_pass` in `answer_tests_A1-C02.json`).
9h. **A1-C02 Batch B (preview, 29 Nov 2026; the contracts are approved by the owner, 29 Nov 2026).**
   - **Group perspective in `pattern_explorer`:** 2–4 participants, `groups` (members, shared facts only), list `addressee`, `referent`; a compact scene (owner review, 30 Nov 2026: small avatars, group outlines, the speaker ringed, arrows to the listeners, the referent with a dashed ring; no visible role badges or relation strip; an avatar segmented control); screen-reader sentence "X speaks to Y about Z"; the checker's membership and person-agreement rules. Used by L08-S08/S19, L04-S04, L09-S19.
   - **Role card:** `role.title` ("Practice card" / بطاقة تدريبية), `role` on `text_input`.
   - **Future UX refinements (owner, 29 Nov 2026; not now, no broad renderer redesign):**
     - ~~a more compact perspective layout~~ done in the preview (owner review, 30 Nov 2026);
     - clearer multi-person fact cards: the facts of each person or group visibly together, so a learner can compare people at a glance. This is a reusable improvement for the upcoming information-gap lessons (L10–L12); L04 is the current example.
   - **Short-answer guard:** "Yes, we're." joins the production guard requirement (9f); he/she/they cases already rejected by the reference guard.
   - **Cast:** A1-C02 now lists `nora` and `eli` (both have app voices in `lessonAudio.ts`).
   - **Audio QA:** the stress and this/these perception items (L07-S21–S24, L09-S15/S16) need human-checked recordings before learners; the browser voice is unverified.
9i. **A1-C02 Batch C: Information Board (preview, approved by the owner 30 Nov 2026).** A scripted information gap on `guided_exchange`:
   - **Data:** `information_board {mode, cards[{id, title, fields[{id, label, meaning, value|null}]}]}`; character-turn `reveal [{card, field, value}]`; learner-turn `active_card`. The checker rules are in `tools/proposed_lc_extensions.ts` (`checkInformationBoard`).
   - **Behaviour to port:**
     - a fact becomes known only when its authored reply displays;
     - wrong or wrong-intent answers reveal nothing;
     - after a skip the reply plays and the fact is "shown with help" (assisted); the turn report keeps "skipped";
     - the current group is marked in text and `aria-current`;
     - the sticky board is compact on phones;
     - a polite announcement says each new fact;
     - a fresh attempt starts from the unknown fields.
   - **For the app:**
     - keep hidden values out of the client until revealed (the preview has them in the page: practice, not secure assessment);
     - record matched vs assisted vs skipped per turn and the input modality;
     - decide whether board completion is stored apart from language evidence (it must not count as answer evidence).
   - **Tests:** `demo/app/scripts/c02c_checks.mjs`; guard integration for he/she/they (9f).
   - **Future (not now):** open-order questions, a listening-based fill-in, compact multi-person fact cards (9h).
9j. **Shared Audio Comprehension (preview, approved 30 Nov 2026):** a `listening` group, i.e. one authored conversation (`group.source`) with 2–5 linked `choice` questions and the transcript in a following `dialogue`.
   - **Port:** sequential multi-voice playback with replay and slow; no transcript or quotes before the dialogue; per-question first-attempt records; replays count no accuracy; stop on navigation; missing audio offers the words and is never a first-try success.
   - **Status:** the stripped copy for the app's validator drops `group`, so such lessons need this port before going live. Contract: `00-project/plans/SHARED_AUDIO_COMPREHENSION_PROPOSAL.md`.
9k. **Completion feedback that matches the lesson's purpose (owner, 1 Dec 2026; future, not now).**
   - **The problem:** the completion screen shows one global accuracy percentage from the graded items. In a writing-focused lesson (e.g. A1-C02-L13) that number comes only from incidental choice exercises. The main task, ungraded writing recorded as "submitted", is left out, so the figure can misrepresent the learner's writing.
   - **Direction:** completion feedback reflects the lesson's educational purpose and the evidence actually assessed. For example:
     - a writing lesson reports the writing task done, plus the self-review;
     - a skills lesson separates comprehension items from practice;
     - no single accuracy figure when the graded items aren't the lesson's main evidence.
   - **Design needed:** which evidence types each lesson kind reports, wording that never implies a grade for ungraded work, and how this interacts with streak and XP. Not implemented in the preview or the app.
10. **Migration** (ENG-06): ids are kept; order and groups are presentation-only. New ids (C02 `S29A`, `S26A`; C01 `S14`, `S15`) are optional for learners who already finished the lesson; don't carry old completion as evidence for them.

## Future: exercise localization for other support languages (not a blocker)

The current model suits the first audience (Arabic speakers): Arabic meaning cues, recall cues and Arabic options are **required content** in the base fields, and only guidance is optional (`localizations`). For other support languages later:

- Required support-language content needs its own per-language values: language-card meanings, recall `cue`s, meaning-choice options and matching right items, keyed by stable ids (options and items already have ids or positions to key on).
- A lesson is offered in a support language only when **all** its required content exists in that language; there is no fallback for required content (a missing cue would make the exercise unanswerable). Optional guidance falls back to English.
- The checker's rule "support text off can't hide an answer's cue" generalises to "every required cue exists in each offered support language".
- Answers, patterns, target text and audio never change with the support language.

## Future: generalised Topics / Topic Explorer (TODO later; owner, 29 Nov 2026)

**Not built now.** No lesson JSON carries topic fields, and the course must stay fully usable without it. The full note is `topics/TOPICS_DEFERRED_BACKLOG.md`; the design-only data are `topics/TOPIC_SEED.csv` and `topics/TOPIC_LINKS_DESIGN.json` (`topics/README.md`).

**The principle:**
- Essential communicative vocabulary belongs in the structured course.
- Broader topic vocabulary belongs in an optional Topic Explorer.
- The first topic, "Countries & Nationalities", takes the 8 words moved out of A1-C02: Mexico, Spain, Turkey, Mexican, Spanish, Turkish, British, American.

**What to investigate when integration resumes:**
- **One shared Topic capability**, generalised from the games' existing topic model, for vocabulary, lessons, games and other learning experiences. Today the app has a Mongoose `GameTopic` with a `slug`, a `kind` (words or grammar) and items with `key`, `text`, `emoji`, `meaning`, `translations` and an optional `word_id`, in `server/src/modules/games/game-topic.model.ts` and `gameTopics.seed.ts` (branch `feat/seed-data`, commit `09ee16f`, read only).
  - Prefer one topic entity over a second taxonomy.
  - Links between topics and words, lessons and games are many-to-many, with stable keys, localisation, ordered groups, an image and description, and optional level tags.
  - Don't duplicate learning records for a word that sits in several topics.
- **How learners reach it:**
  - an **Explore Topics** page: browse and search, word groups, audio, pictures, meanings, examples, optional save and practice;
  - **related-topic recommendations after a lesson**, never forced. The learner can continue immediately, and progress is kept.
- **Personalised Vocabulary Explorer (owner, 29 Nov 2026; required when the feature is built):**
  - browse and search topic vocabulary;
  - select individual words or related word groups;
  - save the selected vocabulary to a personal collection;
  - practise only the selected vocabulary, through flashcards, recall, matching, listening and compatible games;
  - track optional-vocabulary progress separately from course progress.
- **Optional by construction:**
  - topic practice is tracked apart from course completion and checkpoint outcomes;
  - topic exploration never affects completion or checkpoint eligibility;
  - an optional item is never a prerequisite for a required lesson;
  - "required" is a relationship between a curriculum and a word, not a property of the word or topic.
- **Content:** start from the 11 country–nationality pairs in `TOPIC_SEED.csv`, then a complete reviewed bank as a separate content task. It must handle aliases and articles (the UK / the United Kingdom), variants, a stated nationality versus an origin, and localisation.
- **Compatibility and design work:**
  - existing games, saved words, progress, ids and admin editing must keep working;
  - APIs, accessibility, caching and offline use, and tests are designed only after inspecting the app.
  - No AI service is needed.

## Still deferred

- **ENG-05 assets:** flags and portraits (`image_ref`). Artwork is deferred; compact set rows leave images out instead of showing empty frames.
- **ENG-09 extended listening** (one dialogue, several questions, transcript hidden until all are answered) and **ENG-10 strict spelling checks:** new evaluation rules; plan with the V2 writing/evidence path (`server/src/scripts/content/scoredWritingCriteria.ts`).

## Open decisions for the owner

- Whether `matching` becomes its own V2 activity or an authored context of `recognize`.
- How progress treats the new screens for learners who already completed these lessons.
- Whether the preview later moves onto the V2 engine.
