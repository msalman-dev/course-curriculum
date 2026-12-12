# Proposed screen types

The preview renders additions to `lc-lesson/0.2` that the LanguaCinema app does not have yet: new screen types (`reply_choice`, `open_response`, `word_forms`, `matching`), new optional fields (`dialogue.listen_first`, `reorder.audio`, `learner.phrases`, `open_response.look_for`, and `group` and `localizations` on any screen), player behaviour changes for existing screens (below), plus `recap`. The canonical definition the checkers use is `tools/proposed_lc_extensions.ts` in the curriculum repo. The validator already accepts `recap`, but the player doesn't render it. Each addition follows the app's lesson UI rules: one thing per screen, exactly one way forward, and "Not yet" never auto-advances.

To port one into the app:

1. Add its interface to `web/src/types/course.ts` and to the `LessonScreenPayload` union.
2. Add a `case` to `ScreenView` in `CoursePlayer.tsx`; answer screens also go in `needsAnswer`.
3. Add the type to `LC_SCREEN_TYPES` and its Joi fields to `SCREEN_FIELDS` in `server/src/modules/course-content/lcContent.validate.ts`.
4. Move the component from this folder into `web/src/components/course-player/screens/`.

`PreviewCoursePlayer.tsx` shows steps 1 and 2 as a marked diff against the app's `CoursePlayer.tsx`.

## `reply_choice`: what do you say next?

A character says a line. The learner chooses a reply, and the character reacts to whatever they chose.

| Field | Type | Notes |
|---|---|---|
| `title` | string \| null | |
| `context` | string \| null | One line of scene-setting. |
| `turn` | `{ speaker, text, audio }` | Plays once on arrival. |
| `prompt` | string | For example "What do you say next?" |
| `options` | 2–4 × `{ text, correct, feedback, reply? }` | Options are shuffled. `reply` is `{ speaker, text, audio }`, the character's reaction. More than one option may be correct, each with its own continuation. |

**Behaviour**
- The chosen reply appears as the learner's blue bubble, followed by the character's `reply`.
- A reply that doesn't fit shows a natural reaction (confusion, "Sorry?") plus amber coaching `feedback`. It stays marked, and the learner chooses again, as in `ChoiceBlock`.
- The first fitting reply resolves the screen. `firstTryCorrect` is true when no wrong reply was chosen first.
- Typical use: supported conversation practice, before the learner types or speaks freely.

**Validator sketch:**

```ts
reply_choice: {
  title: nullableText, context: nullableText,
  turn: dialogueLine.required(),
  prompt: text.required(),
  options: Joi.array().items(option.keys({ reply: dialogueLine.allow(null) })).min(2).max(4).required(),
},
```

Semantics: run `checkOptions`, check each `reply.speaker` against the cast, and check audio with `checkLineAudio`.

## `open_response`: say or write something of your own

Personal speaking or writing with no single right answer, so nothing is marked wrong.

| Field | Type | Notes |
|---|---|---|
| `title`, `prompt` | string | |
| `situation` | string \| null | |
| `support` | `{ kind: 'frame' \| 'keywords', text }` \| null | `\n` starts a new line in the frame. |
| `allow_speech` | boolean | Adds a mic button that appends what was said to the text. |
| `watch_for` | `{ pattern, feedback }[]` | `pattern` is a case-insensitive regular expression for a common slip. A matching answer shows `feedback` as a tip. |
| `look_for` | `{ pattern, feedback }[]` (optional) | Language spotted: a matching answer lists `feedback` under "Spotted in your answer". It detects phrases only. Write it as "You used **…**", never as a judgement such as "you told it in order". Each pattern should match the model answer. |
| `checklist` | string[] (0–5) | A self-check the learner can tick, with a running count. The app doesn't record it. |
| `model` | `{ text, audio }` | Shown under "Compare with an example". |
| `feedback_done` | string | A neutral next-step note shown under "Saved · not graded". Don't write praise here: nothing was evaluated. |

**Behaviour**
- The first submission unlocks Continue; the screen never blocks.
- After submitting, the learner sees in order: what they wrote, a neutral "Saved · not graded" note with `feedback_done`, "Spotted in your answer" (`look_for` matches), tips (`watch_for` matches), the checklist with a count, and the example button. Submitting never shows the green success state.
- If the mic was used, a note says the recognised words were kept but pronunciation isn't scored.
- "Edit my answer" reopens the text box; resubmitting recomputes the notes.

**Validator sketch:**

```ts
open_response: {
  title: text.required(), prompt: text.required(), situation: nullableText,
  support: Joi.object({ kind: Joi.string().valid('frame', 'keywords').required(), text: text.required() }).allow(null),
  allow_speech: Joi.boolean().required(),
  watch_for: Joi.array().items(Joi.object({ pattern: text.required(), feedback: text.required() })).required(),
  look_for: Joi.array().items(Joi.object({ pattern: text.required(), feedback: text.required() })),
  checklist: Joi.array().items(text).max(5).required(),
  model: textWithAudio.required(),
  feedback_done: text.required(),
},
```

Semantics: every `pattern` must compile with `new RegExp(pattern, 'iu')`.

## `dialogue.listen_first`: listen before reading

An optional boolean on the existing `dialogue` screen. The words stay hidden behind placeholder bars until the learner has played the whole conversation once, or taps "Show the words". From then on, the app's normal `DialogueView` is shown. Single lines can still be played while the words are hidden. The screen never blocks.

**Validator:** add `listen_first: Joi.boolean()` to `SCREEN_FIELDS.dialogue`.

## `word_forms`: related forms, grouped

For teaching form patterns, such as regular and irregular past participles. It's presentation only and never blocks Continue.

| Field | Type | Notes |
|---|---|---|
| `title` | string | |
| `intro` | string \| null | A short explanation, shown above the groups. |
| `columns` | string[] (2–3) | Column names, e.g. `base`, `past`, `past participle`. The last column is the form being taught, and it is highlighted. |
| `groups` | `{ label, rows: { forms[], example: { text, audio } }[] }[]` | 1–3 groups of 1–4 rows. `forms` has one entry per column. The example highlights the taught form and has normal and slow audio. |
| `note` | string \| null | Shown under the groups. |

**Validator sketch:** `word_forms: { title: text.required(), intro: nullableText, columns: Joi.array().items(text).min(2).max(3).required(), groups: Joi.array().items(Joi.object({ label: text.required(), rows: Joi.array().items(Joi.object({ forms: Joi.array().items(text).min(2).max(3).required(), example: textWithAudio.required() })).min(1).max(4).required() })).min(1).max(3).required(), note: nullableText }`. Semantics: each row's `forms` length equals `columns` length.

## New optional fields on existing screens

- **`notice.examples[].label`** (string): a short tag above an example saying what it's for ("When", "Beginning"). Rendered by `NoticePlus`.
- **`reorder.audio`** (`{ text, speaker }`): read the finished sentence aloud after it's solved. Its text should read the first correct order.
- **`guided_exchange` `turns[].learner.phrases`** (`string[]`): phrase help for that turn only, shown as hideable chips in the "Your turn" box. If any turn has them, the screen-wide `phrase_bank` isn't shown.

## Player behaviour changes (no schema change)

These are preview forks of app components, marked `PREVIEW` in their files.

- **`reply_choice` completed state** (`ReplyChoiceView`): when a fitting reply is picked, the prompt and options collapse. Focus moves to the explanation.
- **Fill-in completion** (`AnswerScreenPlus`): for `text_input`/`speaking` with a `support` frame containing `___`, an accepted answer is shown inside the completed frame, highlighted, instead of "You wrote …".
- **Honest assessment mode** (`AnswerScreenPlus`, `ScriptedConversationPlus`): speaking and pronunciation screens say what was checked. Typed answers say pronunciation wasn't checked. Spoken answers say only the recognised words were checked. `onAttempt(via, accepted)` lets the app store the mode. The app should never record pronunciation or speaking mastery from typed input.
- **Reorder completed state** (`ReorderPlus`): the finished sentence replaces the tiles, with `reorder.audio` if present.
- **Guided exchange setup** (`GuidedExchangePlus`): the situation and goal sit in a "Your details" panel that collapses after the first reply.
- **Audio buttons**: the normal and slow (snail) buttons get hover labels ("Play", "Play slowly") from the app's existing strings.
- **Content convention:** don't use `_` link marks or capitals in `focus.marked_text`. The player shows `_` literally; mark stress with `**bold**`.

## `recap`

`{ title, items[1–6] }`, rendered as a short card list. The validator already accepts it. The app only needs a `RecapView` and a `case 'recap'`. Note that the German profile currently bans it.

## From the engine improvement spec v1 (28 Nov 2026)

ChatGPT's *Learning Engine Improvement Specification v1* (`00-project/imports/2026-11-28-chatgpt-engine-improvement-v1/`) asked for these. The preview implements the learner-facing part; everything server-side (attempts, progress, XP, revisions, imports, the V2 registry) is planned in `00-project/plans/ENGINE_IMPROVEMENTS_FOR_APP.md`.

### `matching` (ENG-04)

| Field | Type | Notes |
|---|---|---|
| `title` | string \| null | |
| `prompt` | string | |
| `left`, `right` | 2–6 × `{ id, text, lang?, audio? }` | Same number on each side. Stable ids; pairs never depend on text or position. |
| `pairs` | `[leftId, rightId][]` | One-to-one: every item exactly once (checked explicitly, not only as a set). |
| `feedback_success`, `feedback_retry` | string | |

**Behaviour** (`MatchingView.tsx`): tap an item on each side to pair them (no dragging; keyboard works, `aria-pressed` on items); tap a paired item to undo. Pairs are shown by colour *and* a number. Both columns are shuffled from the screen id (the same order after a reload), and the right column never starts in matching order. **Check** grades the whole mapping as one recognition answer: right pairs lock in, wrong ones come apart with `feedback_retry`. `firstTryCorrect` is true only if the first check was all right.

### `group` on any screen (ENG-02/03)

`{ id, title?, mode: "set" | "sequence" }` on each screen of a consecutive run (2–6). The group is a presentation container, never an answer: every child keeps its id and is reported on its own.

- **set** (`GroupSetView` in `Groups.tsx`): language cards shown on one page as compact rows. Continue reports every card as viewed and moves past the group. A note shared by every card is shown once. Images are left out of compact rows.
- **sequence** (`GroupFrame`): answer screens one at a time inside a shared frame with the group title and "1 of 3" progress.

`PreviewCoursePlayer.tsx` changes are marked PREVIEW (`groupRange`, the set branch in `next()`, the frame around `ScreenView`). The overall progress bar still counts screens. Groups are rejected in checkpoints.

### `localizations` on any screen (ENG-01)

`{ "ar": { "<field>": "…" } }` for guidance fields only (title, subtitle, context, situation, goal, prompt, secondary_text, note, explanation, intro). Not `meaning`: a word's meaning is required content. `localize.tsx` resolves them when the lesson loads, using the learner's **support language** (reviewer panel → *Support text*: Arabic or Off; separate from the interface language). Each localized field renders as the English text plus a separate block with `lang="ar"` and `dir="rtl"`. To make that work in the app's own components, the preview routes `course-player/ui` through `src/shims/course-ui.tsx`, whose `RichText` also accepts a rendered node. In the app the server should resolve this instead (see the plan).

The checker rejects unknown fields, empty texts, and base fields that still join English and Arabic with " · ".

**Noticed in the app while doing this:** `textDirection()` in `web/src/lib/languages.ts` takes a language code, but `Feedback` in `course-player/ui.tsx` passes it the message text, so feedback boxes always get `dir="ltr"`. Recorded in the plan.

## Owner review of the pilots (28 Nov 2026)

Confirmed direction: compact sets, sequence groups, matching, the new order and separate Arabic support lines. Refinements:

**Three kinds of content.** Target language (never translated); required content, i.e. anything needed to answer, including Arabic meanings, recall cues, Arabic options and matching items (base fields, always shown); optional support (`localizations`, hidden when the support text is off). The checker enforces that support text off never hides an answer's cue: every Arabic option or matching item must be taught earlier in required content (whole-word match).

### `role` on `speaking` and `guided_exchange`

`{ facts: [{ label, value }] }`, 1–4 short facts (`Country: Japan`). `RoleCard.tsx` sticks under the lesson header, so it is on screen at every learner turn, also after the scenario panel collapses. Facts only: the checker rejects a card that contains an expected answer. Use it for every role-play.

### `cue` on `speaking` and `text_input`

`{ text, lang? }`: the word or meaning to recall, shown large on its own (`data-cue`). Required content. Pair it with a short prompt ("Say it in English."). Must not be an accepted answer.

### Inside a `sequence` group

The child screen's title is left out (the frame shows the group title and "n of N"). Don't add a typed-fallback hint in `secondary_text`: the "Type instead" control already offers it.

### `language_card` `target.highlight` / `example.highlight`, `phrase_set` `lead_first`

`TeachingPlus.tsx`. `highlight` marks parts (colour + dashed underline), e.g. the replaceable country in "I'm from **Brazil**." `lead_first: true` shows the first phrase large as the one to learn and the rest as "Also correct".

### Tests

`demo/app/scripts/pilot_checks.mjs` checks, in the built preview: support off and on, set and sequence groups, cues, the role card at every learner turn, matching (wrong pairs, undo, no double pairing, completion) and the lesson end.

## Reference lessons v1.0 (28 Nov 2026): final preview contracts

The owner approved A1-C01-L01 and A1-C02-L01 as the reference lessons (`00-project/reference-lessons/v1.0/`). Main-app integration is **deferred**; this preview stays the content-development environment. Last additions:

- **Notice: punctuation highlights.** A highlight made only of punctuation (an apostrophe, a full stop) is shown in a tinted box (`MarkedExample` in `NoticePlus.tsx`); word highlights keep the app's colour. Porting: the app's `NoticeView` would need the same rule.
- **`target_language.supporting`** (lesson level): alternatives the lesson presents explicitly for recognition, apart from `core` (produce) and `exposure` (heard in passing). Authoring metadata only; the app validator would need the key.
- **Arabic cue in a choice:** use the existing `stimulus: {text}` (as in A1-C02-L01-S26), not inline in the English prompt.
- **`recap`:** rendered by the preview (`RecapView`). The app validator accepts it, but the app converter has no `recap` case and the app's completion screen doesn't show `completion.recap`; both are on the backlog.

Run `tools/check_reference_lessons.sh` after any change to these lessons or to the preview.

## Role card on scripted role-plays (`ai_conversation`), approved 28 Nov 2026

`role: {facts: [{label, value}]}` on an `ai_conversation` screen renders the same `RoleCard` as speaking and guided exchanges, above the conversation, sticky under the header at every learner turn (`PreviewCoursePlayer.tsx`, PREVIEW mark). The checker treats it like the other role cards and also rejects a fact that contains any accepted answer of the scenario's learner turns. Tested on 390×844 and 360×640 screens with an eight-turn conversation (`demo/app/scripts/checkpoint_checks.mjs`).

`ai_conversation` is a scripted role-play: no AI service. Learner-facing titles say Role-play or Conversation practice.

**App needs:** accept `role` on `ai_conversation` in `lcContent.validate.ts`; carry it in `convert.lib.ts`; render the card in the V2 player's conversation step.

## Checkpoint behaviour (preview fixes, 28 Nov 2026)

- **Single attempt for scored speaking / text_input / pronunciation** (`AnswerScreenPlus` `singleAttempt`, as ChoiceBlock and ReorderView already had): one submission, feedback without "Try again", locked.
- **A retry after "not yet" is practice** (owner decision): the retried item or conversation part is played again, but the scored answers and the conversation report keep the first attempt. The result screen shows the first-attempt result with a note; the CTA then continues. This supersedes the app's D12 "latest evidence replaces the failed attempt" for assessment evidence.
- `data-checkpoint-evidence` (hidden) on the result screen carries the first-attempt result and the practice outcome, for the tests.

## LX Design Audit v1, Batch A (29 Nov 2026): proposed, pending owner review

Specified in `00-project/imports/2026-11-28-chatgpt-lx-design-audit-v1/source/DESIGN_SPEC.md` §2 (LX-01, LX-02, LX-04). Checker: `tools/proposed_lc_extensions.ts`. Runtime checks: `demo/app/scripts/lx_checks.mjs`.

### `scene_sequence` (LX-01): several short encounters, one at a time

| Field | Type | Notes |
|---|---|---|
| `title` | string | Localizable. |
| `scenes` | 1–6 × `{ id, label, cue?, image?, badge?, facts?, lines, localizations? }` | `id` is local to the screen (`morning`); the screen id is the stable parent. `label` and `cue` (`{text, lang}`, required) are text outside the picture. `badge: {text}` is a name card drawn as UI text. `facts` as below. `lines`: 1–6 × `{speaker, text, audio, highlight?}`. `localizations.ar.label`: optional support text. |

**Behaviour**
- One scene at a time: picture (or a one-line fallback), label and cue, name card and facts, then the lines with avatar, name and audio. "Play the scene" plays the lines in order.
- The footer button says "Next scene" until the last scene, then the screen's CTA; a Back button returns to the previous scene. Segments at the top jump to visited scenes only, never ahead.
- Continue unlocks once every scene has been visited. Visiting is presentation state, not an answer: nothing enters the answer record or the score.
- No autoplay and no compulsory audio. Each scene has its own audio provider, so changing scene stops whatever is playing; lines never overlap.
- The scene state (current scene, furthest scene seen) is kept for the lesson run and reset on a new run.

**Porting:** a `SceneSequenceScreen` interface; a `case` in `ScreenView`; the player's footer needs an optional "step" mode (label, next, back) and a "visited" gate beside `needsAnswer`; the validator entry and the semantic checks of `checkSceneSequence`.

### `pattern_explorer` (LX-02): which part of the sentence changes

| Field | Type | Notes |
|---|---|---|
| `title`, `intro?`, `note?` | string | Localizable. `note` is one self-check line (e.g. punctuation). |
| `models` | 2–4 × `{ id, facts, text, meaning?, audio }` | Each sentence is written in full in the lesson (never generated). Every model has the same fact labels, in order. `meaning` is required content. |
| `contrast` | ≤3 × `{ label, text, audio, localizations? }` | Related sentences side by side, always shown. |

**Behaviour:** the fact cards are a radio group; choosing one shows its sentence with the facts' marks, a legend naming each mark in words, the meaning and its audio. Switching models stops audio. Trying every model unlocks Continue; choosing is never an answer. Marks differ in shape (solid, wavy, dotted underline) as well as colour.

### Facts and marks (`Facts.tsx`): `language_card.facts`, scene and model facts

`{ label, value, mark?, localizations? }`. The value is shown as text. `mark` names the part of the sentence the fact explains (`"not Nora"`); it gets that fact's mark style and a legend entry. On a language card, `facts` replaces `highlight`.

### Pictures (LX-04): `PreviewImage.tsx` and `demo/assets/images/manifest.json`

- The build embeds each mapped file once; lesson JSON keeps only the app's image descriptor. Replacing artwork changes the file or the mapping, never the lesson.
- The course-ui shim's `LessonImage` shows the file when one is mapped and the app's placeholder otherwise, so screens without files (every reference lesson) are unchanged.
- New components use a one-line fallback instead of an empty 3:2 frame. Thumbnails in `set` groups (56–80 px) and `cue.image` pictures are left out when missing; a `cue.image` is decorative (empty alt, hidden from screen readers), because the required cue is the text.
- `?images=off` in the URL switches every picture off, to check the fallbacks.

### Other preview changes in Batch A

- **Dialogues with three or more speakers** (`DialoguePlus.tsx`): one column, avatar and name on every line. Dialogues with one or two speakers keep the app's view. No new field.
- **Role-play setup with a role card** (`AiSetupPlus.tsx`): `role` on `ai_setup`; the setup shows the title, the scenario's `goal`, who you talk to, the role card and the useful language. Scenarios may carry `localizations.ar.goal` / `.situation`.
- **Notice labels in Arabic script** are shown as the example's meaning under it, at reading size (`NoticePlus.tsx`).
- **Line breaks in typed-answer prompts** (`\n`) start a new line (`AnswerScreenPlus.tsx`).
- **`instruction`** is a localizable guidance field.

## A1-C02 Batch A (29 Nov 2026): pattern_explorer extended for profiles and perspective

Specified in `00-project/imports/2026-11-29-chatgpt-a1-c02-batch-a-design-v1/source/COMPONENT_CONTRACTS.json` ("profile_explorer", "pattern_explorer"). Following its "reuse first" rule, there is no new screen type: `pattern_explorer` gained optional fields. Runtime checks: `demo/app/scripts/c02_checks.mjs`.

| Field | Where | Notes |
|---|---|---|
| `image` | screen | Picture above the cards (compact fallback when missing). |
| `name` | model | Card heading, e.g. the visitor (L02-S12, L03-S22). Left out when every card is the same person (L03-S13: the cards are the fact labels). |
| `lines` | model | 1–4 authored lines `{speaker, text, audio}` instead of `text` + `audio`: e.g. "Are you from Egypt?" (Alex) / "Yes, I am." (Maya). Shown with avatar and name; "Play all" plays them in order. |
| `speaker`, `addressee` | model | Perspective (L06-S21, L03-S28): "Maya → Alex" with both avatars and names, an arrow and a screen-reader sentence ("Maya speaks to Alex"). Never inferred from a picture. |
| `highlight` | model | Parts to mark that no fact names ("I'm", "You're"). |
| `meaning` | fact | The label's required Arabic gloss (City / مدينة), shown whatever the support setting. |

**Unchanged rules:** every view must be opened before Continue; choosing is never an answer; switching views stops audio; models are authored, never generated. The "same fact labels on every card" rule now applies only to substitution models (one sentence, no speaker).

**Other preview changes in this batch:**
- **`notice.image`:** shown only when the preview has the picture (the app's notice view shows none).
- **Native emoji assets:** `{"emoji": "🇲🇽"}` in `demo/assets/images/manifest.json`, the temporary flags.
- **A cue with a line break or over 14 characters** (a fact card "Name: Leo / Role: Student") keeps its lines at a smaller size.
- **A `\n` in a choice's text stimulus** starts a new line.
- **Tests:** `tools/validate_with_app.ts` can check which near miss fired (`"feedback"` map in a test entry).

**Not rendered (reported):** a guided-exchange learner turn's `move` is internal; per-turn intent is carried by the goal.

## Owner review of LX Batch A and LX Batch B (29 Nov 2026)

The review approved `scene_sequence` and `pattern_explorer`. Runtime checks for this round: `lx_checks.mjs` and `checkpoint_checks.mjs`.

**Pictures.** A picture without a file now renders nothing, on every screen, including the app's own (owner decision). The reviewer drawer lists each picture as "temporary picture" or "picture missing". This also changes how the frozen reference lessons look: their placeholder frames are gone, and their JSON is unchanged.

**`pattern_explorer` contrast per model.** `models[].contrast` rows are shown with that model only (L03-S13: This is Leo. / This is my friend, Leo.; L06-S08: "Also correct" for each pair). A row's `localizations.ar.meaning` is an optional Arabic meaning.

**Speaker reveal (LX-03)** (`ScriptedConversationPlus`):
- **Where:** `speaker_reveal: [{speaker, before, at}]` on a guided exchange or on an `ai_scenarios` entry.
- **Before the introduction:** each line, its audio button's accessible name, the role-play header ("With New visitor, Alex and Mia") and the setup's "You talk to" use `before`.
- **The reveal:** once the line at `at` displays, the real name is shown. A retry that starts later shows the name from the start; a fresh attempt hides it again.
- **Unchanged:** voices, answers and branches.

**Narrator scene dividers.** A narrator line is a divider with its own audio button, never a character bubble. A scenario's `dividers: [{at, label, localizations?}]` adds a label, such as "Later" / لاحقًا.

**`AiConversationPlus`** (a fork of AiConversationView) plays every role-play through `ScriptedConversationPlus`. That is the same matching, support ladder and turn reports, plus the role card, speaker reveal and dividers.

**`AiSetupPlus`** is used with a role card or a speaker reveal. Its useful language sits behind "What can I say?", closed by default.

**Grouped language cards** (`set`): when the cards have different labels, each card shows its own (L02 "Say it first" / "Reply"). `label` is localizable.

**`phrase_set`:** `phrases[].meaning` shows a required meaning under the phrase (L07-S04).

**Checkpoint results** (`CheckpointResultPlus`, following `CHECKPOINT_DECISIONS.md`):
- **Heading:** "Checkpoint passed" (role-play rubric 3), "Checkpoint passed with support" (rubric 2) or "Not yet — practise and try a new checkpoint."
- **First-try line:** "All assessed tasks correct on the first try." appears only when every scored item and turn was right.
- **Breakdown:** a row per scoring component; unscored reading and writing are listed apart.
- **Practice list:** every wrong scored item, even after a pass.
- **History:** this session's earlier attempts.
- **Fresh attempt:** "Try a new checkpoint" starts one: a new attempt number, everything reset, and the earlier result kept in the history and in `data-checkpoint-evidence`. Nothing is persisted.
- **Unchanged:** the internal states, weights and pass predicates.

## Owner review of A1-C02 Batch A (29 Nov 2026)

**`pattern_explorer.layout`** (default `cards`):
- **`profile`:** compact name selectors, then the selected person's facts. Each fact is followed by the authored lines that express it (`lines[].fact` = the fact's label). Used in L02-S12 and L03-S22.
- **`visitor_card`:** one card with a row per model (Name / Country / Role). Choosing a row reveals that row's question and answer. Used in L03-S13.
- **`perspective`:** `participants` (two, with fixed facts that are the same for every model). The selected model's speaker is marked "Speaking", the other "Listening", and an arrow points to the addressee; a screen-reader sentence says "Maya speaks to Alex". Each full or contracted form is that model's own `contrast` row. Used in L06-S21 and L03-S28.

**`notice`:**
- **`layout: "pairs"`:** examples two by two with an arrow (L02-S24 long → short name; L03-S14 statement → question).
- **`facts` with `fact_style: "door"`:** labelled doors drawn as UI text with accessible names (L03-S27 Room A / Room B).

**Per-turn instruction:** a learner turn's `instruction` (with optional `localizations.ar.instruction`) is shown in the "Your turn" box for that turn only. It is the task, never the answer, and not a hint, so it isn't counted as support. `move` stays internal.

**Short-answer guard** (`tools/short_answer_guard.ts`, used by `AnswerScreenPlus`, `ScriptedConversationPlus` and the test runner):
- **What it does:** a bare contracted affirmative short answer ("Yes, I'm.", "Yes, you're.", "Yes, I'm. And you?") gets "In a short answer, use the full form: Yes, I am." before the matcher can expand it.
- **What it leaves alone:** complete sentences ("Yes, I'm a student.", "No, I'm not.").
- **Speech:** the guard only sees the transcript, so a recogniser that writes "I'm" for a spoken "I am" would be rejected too.
- **The app:** its matcher is unchanged (backlog 9f).

## A1-C02 Batch B (29 Nov 2026, approved by the owner): group perspective and practice cards

**`pattern_explorer` multi-participant perspective** (backward compatible: the two-person form above is unchanged and still used by L06-S21 and L03-S28). It is used when a perspective screen has more than two `participants`, `groups`, a list `addressee` or a `referent`:
- **People:** 2–4 `participants`, each with optional fixed facts (up to 4; a fact `meaning` is required content).
- **Groups:** `groups: [{id, members, facts?}]` draw an outlined box labelled "Group · مجموعة" with the members' names; group facts are only facts every member shares (the checker rejects a contradiction).
- **Roles per model:** one `speaker`, one or more addressees (`addressee` as a list), and an optional `referent` (who the model is about).
- **Compact scene (owner review, 30 Nov 2026; both the two-person and the multi-participant form):** one row of small avatars in a fixed order, group members inside a light dashed outline (group facts under it). The speaker has a solid ring and a mic dot; curved arrows go from the speaker to each listener; the person or group spoken about has a dashed ring and a tag dot; uninvolved people are faded. **No visible Speaking / Listening / About badges and no relation strip:** roles stay in `data-speaking` / `data-listening` / `data-about` and in the screen-reader sentence ("Maya speaks to Alex about Maya and Mia"). Fixed facts: at most one each → under the name; otherwise the people spoken about get every fact (label, required meaning, value) in a two-column block and the others a one-line list of values. Models are chosen with a compact segmented control (speaker avatar → listener avatars; accessible name = the relation sentence). The model's sentence, audio and meaning follow as the main content; the screen note is one short muted line.
- **Unchanged:** authored lines with their own audio (no generated sentences), no autoplay, audio stops on switching, every view opened before Continue, nothing scored. At 320 px the group box spans the width with its members two by two; other people sit below.
- **Checker:** participants unique and in the cast; members unique participants in one group at most; addressees non-empty participants, never the speaker; referent participants; every line by a participant; and, with a referent, the speaker's own lines agree with it (*we* → includes the speaker and someone else; *you* → the listeners; *they* → two or more others; *he/she* → one other; *I* → the speaker).
- Used in L08-S08 (Maya and Mia with Alex), L08-S19 (room check), L04-S04 (Maya speaks to Alex about Leo) and L09-S19 (Leo and Mia, Maya, Alex: *we* / *you* / *they*).

**Role card heading:** `role.title` replaces "Your role" (e.g. "Practice card", with optional `localizations.ar.title` بطاقة تدريبية); `role` may also sit on `text_input`. All Batch B fact cards are headed "Practice card": the facts are assigned for that task, not the characters' biographies.

**Future UX refinements (owner, 29 Nov 2026; recorded, not built):** a more compact perspective layout, and clearer multi-person fact cards (each person's or group's facts visibly together) for the upcoming information-gap lessons. No broad renderer redesign now; see `00-project/plans/ENGINE_IMPROVEMENTS_FOR_APP.md` 9h.

**Short-answer guard:** unchanged code; it already covered *we're*. "Yes, we're." / "Yes we’re" / "Yes, we're. And you?" get "In a short answer, use the full form: Yes, we are."; "Yes, we're students." passes. *They're / he's / she's* bare answers are also rejected (unit cases only; their lessons come later).

## A1-C02 Batch C (30 Nov 2026, approved by the owner): Information Board

`guided_exchange.information_board` (`InformationBoard.tsx`, wired in `GuidedExchangePlus.tsx`), from ChatGPT's component contract (`00-project/imports/2026-11-29-chatgpt-a1-c02-batch-c-design-v1/source/COMPONENT_CONTRACTS.json`). A scripted information gap, not an AI conversation.
- **Cards:** 1–2 cards of 1–4 fields; each label carries its required Arabic meaning, shown whatever the support setting. Unknown fields show "?" (screen readers: "Not known yet").
- **Reveal:** a field becomes known only when the partner reply that carries its `reveal` displays (`ScriptedConversationPlus` `onLine`). A wrong or wrong-intent answer plays no reply, so nothing is revealed and the current card does not move. Values are never rendered (text, attribute or accessible name) before their reply.
- **Assisted:** after "Skip this line" the authored reply still plays; its fact is tagged "shown with help". The turn report keeps "skipped", and the screen is not recorded as right on the first try. Later tasks that need the fact still have it.
- **Current group:** `active_card` on a learner turn (`onTurnStart`): that card is open, outlined and marked "Current" (text, plus `aria-current`); the other is a one-line toggle (`aria-expanded`) that opens without exposing hidden facts.
- **Layout:** the board sticks under the lesson header, so the facts are in view at every learner turn (320×640 included). A polite live region announces each new fact once. Replaying a reply adds nothing.
- **Read-only:** `mode: "read_only"`, every field known: a two-group list to check (L11-S18); the current group still follows the turns.
- **State:** the board is the screen's own state, so a fresh run (or a new attempt) starts from the original unknown fields. A hidden `data-board-evidence` attribute exposes field states and turn outcomes (never values) for the checks.
- **Limits:** the lesson data is in the page, so this is practice, not a secure test; the guided order is fixed (no free-order questions); runtime checks: `demo/app/scripts/c02c_checks.mjs`.

## L12 review (30 Nov 2026, approved by the owner): compact presentation

- **`notice.layout: "conversation"`** (`NoticePlus.tsx`): the characters' examples as chat bubbles (avatar, name, own audio, highlights), the first speaker on the start side; then the explanation; then the narrator's examples, set apart by a rule. The checker needs at least two character examples.
- **`guided_exchange.compact: true`** (`GuidedExchangePlus.tsx`, `ScriptedConversationPlus.tsx`): no Your details / Your goal panel (situation and goal stay for screen readers) and no visible "Your turn".
- **Profile cards** (`InformationBoard.tsx`, no new field): a `read_only` board whose turns name no `active_card` shows all cards open side by side, nothing marked "Current", compact text; a card titled with a cast member's name shows their avatar.
- **Avatars:** `clara`, `marco` and `dalia` have their own colours.
- **Messages in a choice's text card** (`MessagesStimulus.tsx`, no new field): two or more lines, all `Name: sentence.` (ending . ? !), are drawn as messages with avatars, names and bubbles above the question (A1-C02-L12-S22). Fact cards (`Maya: student`) stay cards.

## Writing-only open_response (owner decisions for L13, 30 Nov 2026)

`OpenResponseView.tsx`:
- **Writing only:** `allow_speech: false` means no microphone, a five-line box and the button "Review my writing". Speaking screens keep "Done" and four lines.
- **Exact text:** submitting needs non-space text; the text is kept exactly as typed and shown with spaces and line breaks (`white-space: pre-wrap`).
- **Drafts:** the first submitted draft and the latest revision are kept for the session in `data-writing-evidence` (`{first, latest, revisions}`). There is no permanent storage (app backlog).
- **Record:** the player records the screen once as `"submitted"` (`markSubmitted`): no streak, not counted in accuracy, `null` to the review callback. Revisions add nothing.
- **Wording:** "Not graded · for your own review" replaces "Saved · not graded".
- **Keywords:** `support.kind: "keywords"` is drawn as one chip per line.
- **Arabic:** `localizations.ar.checklist` (one per item) and `localizations.ar.feedback_done`, resolved in `localizeScreen`.
- **Keyboard:** on focus, the box and its button scroll clear of the sticky Continue bar.
- **Checks:** `demo/app/scripts/open_response_checks.mjs`. Example: `#/fixture/writing-response`.


## Form completion (L09)
See SCREEN_TYPES.md. FormCompletionView uses the player's per-session presentation memory and onSubmitted; tools/form_matching.ts is shared with CI (formMatching.ts re-exports it). The optional name_example on language_card is rendered by TeachingPlus. No production app port yet.
