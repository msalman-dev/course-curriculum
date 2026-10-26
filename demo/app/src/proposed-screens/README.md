# Proposed screen types

The preview renders three additions to `lc-lesson/0.2` that the LanguaCinema app does not have yet, plus `recap`. The validator already accepts `recap`, but the player doesn't render it. Each addition follows the app's lesson UI rules: one thing per screen, exactly one way forward, and "Not yet" never auto-advances.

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
| `checklist` | string[] (0–5) | A self-check the learner can tick. The app doesn't record it. |
| `model` | `{ text, audio }` | Shown under "Compare with an example". |
| `feedback_done` | string | Encouragement shown after every submission. |

**Behaviour**
- The first submission unlocks Continue; the screen never blocks.
- After submitting, the learner sees in order: what they wrote, any tips, `feedback_done`, the checklist and the example button.
- "Edit my answer" reopens the text box.

**Validator sketch:**

```ts
open_response: {
  title: text.required(), prompt: text.required(), situation: nullableText,
  support: Joi.object({ kind: Joi.string().valid('frame', 'keywords').required(), text: text.required() }).allow(null),
  allow_speech: Joi.boolean().required(),
  watch_for: Joi.array().items(Joi.object({ pattern: text.required(), feedback: text.required() })).required(),
  checklist: Joi.array().items(text).max(5).required(),
  model: textWithAudio.required(),
  feedback_done: text.required(),
},
```

Semantics: every `pattern` must compile with `new RegExp(pattern, 'iu')`.

## `dialogue.listen_first`: listen before reading

An optional boolean on the existing `dialogue` screen. The words stay hidden behind placeholder bars until the learner has played the whole conversation once, or taps "Show the words". From then on, the app's normal `DialogueView` is shown. Single lines can still be played while the words are hidden. The screen never blocks.

**Validator:** add `listen_first: Joi.boolean()` to `SCREEN_FIELDS.dialogue`.

## `recap`

`{ title, items[1–6] }`, rendered as a short card list. The validator already accepts it. The app only needs a `RecapView` and a `case 'recap'`. Note that the German profile currently bans it.
