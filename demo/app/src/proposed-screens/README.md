# Proposed screen types

The preview renders additions to `lc-lesson/0.2` that the LanguaCinema app does not have yet: new screen types (`reply_choice`, `open_response`, `word_forms`), new optional fields (`dialogue.listen_first`, `reorder.audio`, `learner.phrases`, `open_response.look_for`), player behaviour changes for existing screens (below), plus `recap`. The canonical definition the checkers use is `tools/proposed_lc_extensions.ts` in the curriculum repo. The validator already accepts `recap`, but the player doesn't render it. Each addition follows the app's lesson UI rules: one thing per screen, exactly one way forward, and "Not yet" never auto-advances.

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
