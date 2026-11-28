# LanguaCinema — Learning Engine Improvement Specification

**Version:** 1.0 · design candidate for approval · 28 November 2026  
**Scope:** structured CEFR courses; initial implementation and acceptance on A1-C01-L01 and A1-C02-L01 (pilot v1.2).  
**Repository:** `msalman-dev/movie-speak-arabic`, `feat/learning-engine` (source excerpts inspected through GitHub; blob hashes in Source Register).  
**Status:** specification only. No repository edits, migrations, imports or runtime tests performed.

## 1. Why this change

The approved Unit 1 architecture v1.1 and its 20 lesson contracts remain unchanged. The two imported pilot lessons (16 and 29 screens) provide evidence that basic authored content is renderable and typed tasks can be completed. The country lesson has nine individual language cards and seven isolated lexical-recall screens; 16/29 screens are presentation or isolated recall. We need better rhythm and fewer transitions without sacrificing vocabulary, deliberate retrieval or evidence. Screenshots show empty image placeholders, repeated microcopy and mixed-direction English/Arabic. C02 PDF pages 7, 13 and 15 show listening transcripts hidden before and displayed after an answer; page 19 shows the completed scripted exchange. These are observed visual states, not an acoustic or accessibility test. The displayed completion statistics are test-run observations, not evidence of learner proficiency. The deployment's exact commit and whether it is the legacy or V2 player are not established.

### Goals and non-goals

- Preserve all 48 Unit 1 core lexical targets, 24 competency/design groups and existing lesson IDs. Only the two pilots may be revised in the next content pass.
- Reduce repetitive full-page transitions, not the number of required learning responses. Preserve evidence per item, modality, support, outcome and content revision.
- Reuse V2 shared contracts, evaluation, content pipeline, step identities and server-authoritative completion. Do not create a parallel attempt store or a new independent speech/matching implementation.
- Support English and German target content, Arabic and English support/UI initially, with clean extension for other languages. Keep target audio and answers independent of support language.
- No global redesign, replacement SRS, new live AI, full acoustic assessment, Phaser work, or remaining lesson production in this increment. No broad automatic re-import or changes to existing movie/novel lessons.

## 2. Current architecture and verified gaps

| Layer | Source evidence | Consequence |
|---|---|---|
| Authored | `lcContent.types.ts`, `lcContent.validate.ts` (verified in prior pilot review, not newly fetched in this pass); lc-lesson/0.2 and lc-chapter/0.2 | Strict authoring schema; new fields require explicit validation. |
| Conversion | `server/src/scripts/content/convert.lib.ts`: one screen -> item, phrase_set -> teach_item/set, speaking -> guided_response/speak; text_input requires A9 classification | Do not add fields to JSON and assume they survive conversion. New writing IDs need classification. |
| V2 content | `packages/learning/src/content/index.ts`: lc-lesson/1 step keys, group, roles, evidence; strict schemas | Existing grouping metadata is usable; new data must survive conversion and schema validation. |
| Registry | `registry/activities.ts`, `registry/schemas.ts`: teach_item single/set/pronunciation_model; set entries currently id/target/audio only; recall and recognize have restricted contexts/content kinds; recognize supports pairs | Extend rather than duplicate presentation. Authored matching needs a valid item activity/context, not merely a UI change. |
| Builder | `server/src/modules/learning/builders/item.ts`: dictionary meaning per entry, lang-tagged blocks, shared audio, single-card explanation, set view | Per-entry curated gloss, image, example and localized metadata not currently carried as an authored set. |
| Web | `LessonRunner.tsx` selects LessonPlayer/StagedLessonPlayer; `LessonPlayer.tsx` flattens session.blocks into steps, cursor step/turn; `Presentation.tsx`, `AnswerInputs.tsx` include presentation/pair UI | Use V2 path, not obsolete screen renderer assumptions. Grouped navigation needs an explicit player change. |
| Mobile | `features/course/CoursePlayer.tsx`, `useLessonData.ts`: authored LessonScreen item path, one item per screen; `TeachingScreens`, `AnswerScreen`, `ChoiceBlock`; `lib/i18n.ts` UI locale hardcoded en | Mobile parity is not automatic. Verify active routes and V2 support; implement or gate new content by capability. |
| Persistence | `content/models.ts` stable key, rev, provenance; `content/importer.ts` upsert by key and source hash, conflict rules; `attempts.service.ts` server attempt ID/idempotency and content revision snapshot; `progress.models.ts` and projections keyed learner/lesson/step | Retain stable IDs, use revisions for changed semantics; do not silently treat previous completion as new competency evidence. |
| Results | `useSessionStats.ts` first-try correct/near_miss/incorrect only; seconds = elapsed wall time since begin; reward tally dedupes attempts; `LessonPlayer.tsx` completes through server | Current source already has first-try stats and server reward tally. Do not diagnose screenshot bugs without reproduction on same commit. |
| Localization | web `next-intl` and messages/en,ar; dictionary meanings use learner nativeId; approved localized Note content; mobile UI locale en | Distinguish existing dictionary translation from authored course microcopy; avoid mixing languages in strings. |

### Target pipeline

```
Authored course JSON + localization/asset references
  -> strict authoring validation / brief generation
  -> deterministic converter (preserve keys, group and evidence)
  -> V2 lesson/step/item schemas
  -> import (revision, provenance, dictionary/media linkage)
  -> session builder (resolved locale, capability, instances)
  -> web/mobile activity container (child item cursor)
  -> existing server attempt/evaluation/projection/reward pipeline
  -> learner result and resumable progress
```

**Decision:** prefer additive optional fields for backward-compatible extensions to source 0.2 and V2 1 contracts. If strict older consumers cannot be upgraded in lockstep, use an opt-in authoring version/capability release (engineering decides exact version after contract tests). Do not publish unsupported types to old clients. The examples below are proposed interface sketches, not valid current files. All newly authored keys must pass the existing validators after changes; do not replace or bypass validation.

## 3. P0: structured localization (ENG-01)

Three independent concepts: target language (course language, e.g. en/de), support language (learner-selected explanation/translation language; defaults to native language where configured), UI locale (navigation/system messages). A change to UI locale must not change English audio, accepted responses or target identity. Reuse existing native-language resolution and reviewed dictionary translations wherever appropriate; do not overwrite dictionary entries using arbitrary authored glosses.

### Contract recommendation

Keep existing base English guidance strings for compatibility; add typed, optional **field-scoped translations** on authored items/steps and converted item content. Avoid changing every string to a union throughout the app. Prefer a validated per-object `localizations` map keyed by supported language code with only permitted guidance keys; nested options, entries, examples and turns use their own stable IDs (or scoped localizations). For example (source sketch):

```json
{
  "prompt": "Say hello and give your name.",
  "localizations": {
    "ar": { "prompt": "ألقِ التحية واذكر اسمك." }
  }
}
```

Resolve on server when building learner-facing instance; preserve base target text, audio, IDs, scoring semantics and keys. A resolved guidance block carries text and lang/dir metadata; optional bilingual mode displays base English and support text in separate blocks. Use existing `StimulusBlock.lang` where possible; extend shared typed view shape only for new needs. Do not send accepted/near-miss patterns to translation services. Target-text fields, including English answer options, never become localized by mistake. For meaning-choice distractors use semantic option IDs and locale-specific label text, not localized answer patterns. Keep translations reviewed (reuse Note review pattern or manifest approval; pending translations not published); fallback approved requested language -> base English guidance (or target language for German guidance, explicitly declared) -> omit optional gloss. Required meaning exercises with missing localized labels must be blocked or deliberately authored in an available locale, not silently turn into broken exercises. Never guess locale from script at runtime.

### Rendering and accessibility

Web use `lang`, `dir=rtl/ltr/auto` by content block, logical CSS alignment/padding and bidi isolation for embedded English. Native use explicit writing direction/text alignment per block; check actual platform behavior rather than mirroring entire lesson or English word order. Do not use literal dot separators or arbitrary HTML to patch mixed-direction strings. Localize UI chrome separately via next-intl and mobile message infrastructure; mobile currently hardcoded en, so changing UI locale is separate work from supporting Arabic lesson guidance. Preserve English reorder tile order and punctuation, selection state, screen-reader labels, and audio focus. Test 320/390px widths, large font, keyboard, safe areas, long Arabic, target German umlauts, missing locale, Arabic punctuation and mixed names. No concatenated bilingual fields in new pilots; old content remains readable until migrated.

## 4. P0: grouped presentation and practice (ENG-02, ENG-03)

### Key decision: group is a presentation container, not a new evaluation unit

Do not collapse three existing answer steps into a single composite response. The existing V2 step `group: {id,title}` and per-step attempts are suitable primitives. Extend course authoring to carry group membership to conversion; use existing step group field. Proposed source screen metadata:

```json
{"group": {"id": "countries-a-recall", "title": "Remember the countries"}}
```

The validator must enforce consecutive membership, one contiguous run per group ID within a lesson, one group per step, compatible group layout, no cross-checkpoint or stage boundary, no nested group, and a bounded size (recommend 2–6 required recall steps). Group must be distinct from screen/item key. Preserve authored order; shuffle only answer options or explicitly approved practice item order, with reproducible resume. Group can have optional presentation mode (`set` / `sequence`); use metadata rather than infer by repeated screen titles. A group containing presentation steps never counts as an answer; if grouped all items visible, mark each explicitly viewed/acknowledged through existing presentation completion. Never mark hidden entries as seen. For answer groups, one child step is active at a time, with stable item progress indicator and a single persistent frame; next/continue moves within group, then returns to lesson flow. Displayed overall progress should continue to count required atomic steps (or clearly label group-level progress); no hidden jump on resume.

### Grouped state and persistence

Use V2 session blocks but don't rely on existing staged grouping behavior blindly. `LessonPlayer.tsx` currently flattens blocks and uses a step/turn cursor; make a shared pure grouping adapter that derives container boundaries while retaining ordered child steps, `instance` and per-child outcome. Explicitly distinguish group completion (all required children done) from correctness (a child can be complete with an incorrect single attempt). For practice, wrong response gets targeted feedback and retry per policy; checkpoint single-attempt remains unchanged. Persist through existing server completion records and attempts, not client-only array. On interruption, request fresh session and resume first incomplete required child; do not replay completed attempts; preserve conversation turn handling. On missing required child/asset, offer repair/retry and block group completion (not silent skip). Optional items may be skipped under declared policy. Handle refresh, app backgrounding, duplicate responses, back-navigation, resume, expired instance, content revision conflict, audio cancellation, keyboard and mic permission failure. Each response gets unique client_attempt_id; retry of same response reuses it. Do not create fake aggregate XP. Verify practice mode remains non-mutating and old nongroup lessons unchanged.

### Presentation of small related sets

Reuse `teach_item/set`. Current entries have id/target/audio; extend the authoring `phrase_set` entry shape and converter/shared schema/builder/renderer with optional meaning override, reviewed localized glosses, example with target audio, image/media reference, per-item note or pronunciation cue. Entry key stable; don't derive identity from array index for new entries (legacy p1/p2 remains supported). Default dictionary meaning stays learner-native, explicit contextual sense takes priority only when approved for that locale; avoid duplicated translations and wrong sense. Compact list of 2–4 items (up to 6 if tested); per-item replay/slow audio; example optional, no massive empty image; show one item per row, wrap gracefully. Preserve single language card for nuanced targets. Audio generation/import and dictionary linking must traverse all entries; tests verify no missing target ID or assets.

For the two already imported pilots, **preferred safe migration** is grouping the existing language_card items into a compact container with independent presentation completion instead of replacing IDs with one phrase_set. For newly authored lessons use enriched set entries. If engineering chooses to consolidate existing cards into one set, keep explicit retired-ID mapping and revision-aware evidence rules; do not fake old/new equivalence. The former minimizes migration risk and allows testing the UI before larger schema changes.

Example proposed enriched phrase_set entry:

```json
{"id":"egypt", "text":"Egypt", "audio":{"text":"Egypt","speaker":"narrator"}, "localizations":{"ar":{"meaning":"مصر"}}, "image_ref":"flags/egypt"}
```

For Hello/Hi, two-row presentation; country set A/B each three. Related greetings don't require mandatory repetition of identical notes. Individual practice follows presentation promptly. This feature is not a replacement for lexical recall.

## 5. P0: authored matching (ENG-04)

Existing `pairs` answer method, shared evaluator (evaluate.ts) and web `PairMatcherInput` are a starting point. Current `recognize` registry context is review/game, lexical word/sentence/cue; the strict item-content registry has no authored match-pairs type. Recommend a new authored `matching` screen mapped to an item activity `match_pairs` with closed recognition evidence and existing pair evaluator, rather than overloading lexical `recognize` contexts or choice. Use separate stable IDs for pair sides; no mapping by display text or option positions. Define list of 2–6 pairs, both sides type text/meaning/image/audio via reusable stimulus blocks, unique IDs, one-to-one correct mapping, one mapping for every row, explicit locale and optional per-pair feedback. Text-to-meaning is MVP; image/audio variants only once media resolution works. Source sketch:

```json
{"type":"matching","prompt":"Match the words.",
 "left":[{"id":"l-eg","text":"Egypt"},{"id":"l-jp","text":"Japan"}],
 "right":[{"id":"r-eg","text":"Egypt","localizations":{"ar":{"text":"مصر"}}},{"id":"r-jp","text":"Japan","localizations":{"ar":{"text":"اليابان"}}}],
 "correct_pairs":[["l-eg","r-eg"],["l-jp","r-jp"]]}
```

The example is a schema sketch, not a valid general-locale learning task: the English fallback labels equal the targets, so this particular meaning task is valid only in Arabic support mode; for other locales provide reviewed labels or alternate task, not trivial identical matching. Production key never depends on visible labels. Server must validate submitted IDs and exact cardinality, prevent duplicate sides and duplicate pairs; reject malformed responses before evaluation. Current evaluator compares sets of pairs; explicit cardinality/bijection test is required because set equality alone may hide duplicate submissions. Shuffle sides independently; not both in same order. Keyboard/touch pairing (no drag requirement), focus, undo, feedback, retry, and screen-reader order. Use existing submit and outcome contracts. MVP: one submitted mapping = one recognition attempt; per-pair UI feedback after server grading if supported, **not** six independent scored production events. If immediate per-pair verification desired, design separate server-checked child attempts; never leak correct mapping before response. Recognition evidence only; grouped recall remains separate.

## 6. P0: assets and audio (ENG-05)

Reusable catalog for flags, cast portraits, common objects and scene images. Use existing image brief pipeline for original illustrations; prefer deterministic accurate flag assets with license/provenance, no generated inaccurate flags. A flag is a redundant cue for meaning, never sole knowledge prerequisite. Use stable asset key and media resolver, no raw arbitrary URL supplied by authored content. Proposed optional `image_ref` (mutually exclusive with generated image brief unless explicit fallback); validate namespace and availability, return dimensions, alt/meaningful accessibility label and URL. Avoid a text overlay that reveals an answer before response; image alternative text must not defeat task. Name card: render badge label in UI rather than generated readable lettering. Missing decorative asset: collapse placeholder; missing required exercise stimulus: block/repair. Validate media availability before published status. Current importer invokes course TTS and dictionary audio linkage; verify nested entries, question audio, slow audio, multi-speaker clips, cache identity and playback. Don't use slow playback to claim pronunciation evaluation. Stop previous audio on step/group transition; ensure replay, failures and mic/audio focus work. No actual assets generated by this specification.

## 7. P0: results, evidence and migration (ENG-06)

### Current source versus proposed policy

Web `useSessionStats.ts` counts first-try scored outcomes (correct, near_miss, incorrect), excludes self-rated/unverified; elapsed seconds is wall time since begin; attempt reward dedupe uses attempt_id. `LessonPlayer` settles server completion reward; screenshots show 83% / 18s and 94% / 40s plus XP unresolved in captured state, but exact build/session unknown. Reproduce before changing. Distinguish answer streak from daily learning streak. Keep server-authoritative reward and completion. Test duplicate first-try record callbacks (reward dedupe exists; stats.record itself lacks seen check in inspected source), repeated settle, resume, practice, reload and slow network. Don't assert existing bug without runtime reproduction.

Proposed metric contract: first-try accuracy = number of distinct eligible first-try correct outcomes / distinct eligible first-try evaluated outcomes; near_miss and incorrect are denominator not numerator. Exclude presentation, viewed/skipped/unverified/self-rated; no eligible attempts -> show unavailable, not 0 or 100. For matching, full mapping one denominator unit; group itself none; conversation count each scored/evaluated learner turn per chosen evidence contract, never character turns. Preserve typed/spoken/tiles/pairs/self distinction and support used; STT transcript match not acoustic judgment. Show time as elapsed session duration or explicitly define active foreground study time (prefer latter later, do not silently mix); pause idle/background if active metric chosen; test time boundaries, resume semantics. XP from server, pending/loading state until settlement, real zero displayed, error/retry state; never double-award. Streak = consecutive first-try correct evaluated responses within declared session. Separate actual lesson completion from skills mastery; do not compute CEFR mastery from one accuracy number.

### Migration

Stable content keys and item rev exist, and attempt snapshots store revision/hash. Completion projection keyed learner/lesson/step; this is not sufficient by itself for semantic equivalence across revisions. Preserve existing keys for unchanged objective, answer spec and evidence; group metadata and order changes are presentation-only if semantics unchanged. For changed expected answers/support/assessment, mark new evidence version and explicitly decide whether old completion is eligible; no automatic regrading. Keep historical attempts and earned XP. Recommend preserve previous lesson completion/unlock history and offer revised practice or requalification where required; don't silently revoke progression or mark newly required competencies as met. For in-progress sessions, pin revision or force reload with explanatory message; resume unchanged child IDs, require new/incompatible child steps. If adding new matching steps, assign fresh IDs; previously completed pilot remains completed in history, new practice optional until migration policy approved. Keep explicit mapping of old->new/retired IDs and evidence compatibility. Do not delete old content or edit DB manually. Test reimport unchanged (no change), changed (revision increment), admin edit conflict, rollback to previous authored source, repeated import, previously completed, partially completed and fresh users. Publish new groups only to supported clients, with rollback feature flag; reject unsupported required item rather than silent completion.

## 8. P1: visual grammar, contextual speaking and writing/listening (ENG-07–10)

### Grammar (ENG-07)

Extend `notice/contrast` rather than invent grammar engine. Existing examples carry highlight strings; builder passes highlight; inspect `NoticeBody` render before implementation. Provide short localized explanation and exact highlighted target spans, optional paired labels, audio and one check. Proposed optional typed `layout` (contrast / transformation / annotated sentence) and span metadata keyed by example ID; validate ranges against text or stable segment IDs, preserve plain-text/accessibility output, no HTML injection, support RTL guidance with LTR target. Avoid arbitrary generated SVG per sentence. Teach I'm = I am separately from writing conventions; use a short annotated example before orthography choice, not a long combined paragraph. Test multiple occurrences, punctuation, apostrophe, full/short audio, German characters, text zoom and no colour-only cues.

### Speaking and conversation (ENG-08)

Extend existing guided_response/speak and conversation brief/config with optional cast portrait, scene/role facts and localized task instructions. Keep role facts separate from permanent cast biography and from grading key. Use fixed allowed answers for assigned facts; flexible slots for genuinely personal responses only (not geography/name validation). Existing matcher accepts heuristic name/place values and does not expand name's; explicitly include variants. Keep required moves and branches semantically consistent; never infer country/nationality. Use concise success feedback ("Well done!" or specific completed move) without pretending typed fallback proves speech. Show small input-mode notice; pronunciation tasks still explain limitation. Test missing/extra learner turns, branch inserts, retry, typed fallback, permission failure, personalization, wrong assigned country, both contractions, and fresh partner facts. Optional portrait must not block activity if missing.

### Extended listening (ENG-09)

Reuse dialogue audio and existing choice_question/audio_stimulus. MVP: one audio asset or playlist of ordered speaker clips; linked questions share source ID, no visible transcript before first response or between related questions when it leaks later answers. Existing single-item transcript-after behavior observed in PDF; ensure new multi-question lifecycle reveals only after all required questions or explicit help (mark supported evidence). Use shared audio player, replay controls, failure/retry, skip policy; independent comprehension of a new exchange, not answer checking. Test both voices, ordered playback, replay limits, no hidden-text leakage through accessibility, network error. Do not claim audio quality until listening tests.

### Independent writing and orthography (ENG-10)

Correction to earlier roadmap: V2 converter and registry already map text_input to guided_response/write (A9 classification), and converter supports approved scored-writing criteria. Investigate existing `scoredWritingCriteria.ts`, evidence rules and guided_response/write runtime before new screen. Reuse open/constrained evaluation classes and existing unverified/self-rating behavior. For C02 profile capture meaningful text, sample self-review/human or approved constrained rubric; don't grade arbitrary profiles via fixed string matching. Orthographic production can use a separate literal/format evaluator strategy checking exact target capitals/apostrophes/full stops only when task demands it, distinct from normal semantic matcher. Explicitly define allowed variants (straight/curly apostrophe, whitespace policy); never turn normal speaking into a strict spelling test. Existing `transform/format` and evaluation/literal are candidates, not proof that desired scoring is currently supported. Keep unapproved writing unscored. Required checkpoint writing evidence and scoring policy must be approved before C02 publication. Test open answers, missing content, valid alternative profile, capitalization mismatch vs ordinary communication, offline/retry and feedback without misleading score.

## 9. Pilot v1.3 mapping (design only)

No new lesson JSON is generated in this phase. Retain 16+29 original IDs as children where appropriate. Group identifiers below are proposed, not production IDs. Matching/new orthography screen IDs allocated only after implementation approval. Existing teaching cards retain individual completion evidence. Proposed group mappings in PILOT_GROUP_PLAN.json enumerate all 45 baseline screens exactly once; retain both question retrieval S09 and final S10 rather than silently deleting a distinct response. For C01 move S09 pronunciation before the listening-name task and keep S07A contraction listening; split grammar/written conventions via annotated guidance before S07C. For C02 present first and second country sets in small groups, insert recognition/matching, group recall, use new role context, then final exchange. Keep S25 audio recognition interleaved within second set practice; country word S28 remains distinct. Additional matching adds recognition, not replacement recall. Target fewer top-level transitions, no promise of reduced time. C01 first hello and C02 origin objectives unchanged. Audio, assets, and new fields must be validated against implemented engine before generating pilots v1.3.

## 10. Acceptance and rollout sequence

1. ENG-00 baseline: reproduce imported pilots in a known build, identify web/mobile actual route, compare current V2/legacy, run existing validator/converter/import checks and 80 answer regression cases; record commit, fixture hashes and device/browser. Isolate test DB and asset environment.
2. ENG-01 localization and ENG-05 asset foundation; additive pipeline tests and renderer fallback. ENG-02 set extension and ENG-03 group controller on existing screen steps. ENG-04 matching after registry/evaluator validation. ENG-06 metric/revision tests before deployment. Work can be split into small PRs, each with unit/contract/e2e checks; no global rewrite.
3. P0 gate: both pilots render supported assets and clean directions; all required child responses tracked; first-try/reward/resume semantics verified; old courses/media unaffected; target-language independence; real validator and conversion check pass. Review CONTENT_AUTHORING_GUIDELINES_V2_DRAFT.md, then author v1.3 using implemented schema only.
4. P1 work on grammar and portraits can be integrated during v1.3; extended listening and writing must be available by their owning C01/C02 lessons, not used as excuse to remove outcomes. Checkpoint scoring multiple scenarios and evidence needs further focused testing. P2 adaptive reviews, acoustic evaluation and unscripted conversation remain later.
5. User approves v1.3 after actual player and learner-oriented review. Only then Stage 7B.3 (complete C01) and 7B.4 (complete C02). Stage 8 remains blocked until structured course completion. Unit 2 after final Unit 1 review.

### Release gates

- `npm run content:validate -- <pilot-data-dir>` separately per chapter; intentional partial manifest warnings recorded.
- `npm run content:convert` and `npm run content:convert -- --check` on fixture manifest; confirm converter carries group/localization/assets and A9 classification; review reports/excluded records. Import only to isolated V2 DB; verifyV2, no admin conflict or unexpected updates. Test second import unchanged. Use actual repo test commands confirmed in package scripts, no assumed command name for UI tests.
- Unit tests for Joi/Zod strict contracts, builder, pair evaluation/bijection, grouping/resume, localization fallback and target isolation, stats/rewards/migration. Web and mobile actual routes exercise fresh learner, interrupted, completed, practice and previous revision. Manual audio playback/mic (including isolated words), real image assets, keyboard, RTL and accessibility; record actual results.
- No generated unsupported field, no required pending screen auto-completed, no stale evidence mistaken for mastery, no loss of original required responses. All regression cases from v1.2 run against actual shared matcher. Test ordinary matcher on case/punctuation, special writing only where explicitly required.

## 11. Open decisions and limitations

Proposed source schema versioning, group modes, localization format, matching activity key, asset namespace, metric definition and progress migration policy are engineering design decisions pending owner approval. Source review covered relevant excerpts across repository packages, not a complete dependency graph or deployment audit. Mobile active route and V2 readiness, current image resolver, per-locale authoring/review integration, converter classification and pair duplicate handling need implementation/reproduction. No runtime test, build, actual validator invocation, PR or DB change performed. No estimate of implementation effort or learner time claimed. Original screenshots/PDF and v1.2 files remain unchanged. This is a development specification, not a claim that these features exist in production.
