# Screen types for LanguaCinema lessons

Generated 2026-11-30 by `tools/build_screen_types_doc.py` (field lists from the app validator and `tools/proposed_lc_extensions.ts`; examples are real screens from the current lessons). Don't edit by hand.

**App** types are in the app's `lc-lesson/0.2` validator. **Proposed** types and fields are additions the preview renders; the owner will add them to the app later. A new type can be proposed when a lesson needs it (see `prompts/review_lesson.md`).

**Status (28 Nov 2026):** the proposed contracts used by the reference lessons (A1-C01-L01 and A1-C02-L01, v1.0 in `00-project/reference-lessons/`) are final for the preview: groups, matching, `localizations`, `cue`, `role`, `highlight`, `lead_first`, notice labels, `recap`, `target_language.supporting` and (owner approval 28 Nov 2026) `role` on `ai_conversation`. **LX Design Audit v1, Batch A (preview, pending review):** `scene_sequence`, `pattern_explorer`, `cue.image`, `language_card.facts`, `role` on `ai_setup`, scenario `localizations`, `instruction` as a localizable field, the preview image adapter (`demo/assets/images/manifest.json`) and the three-speaker dialogue view, with runtime checks (`demo/app/scripts/lx_checks.mjs`). **Checkpoint behaviour in the preview:** every scored item takes one attempt (choice, reorder, and since 28 Nov speaking, text_input and pronunciation), without "Try again"; a targeted retry after "not yet" is practice and never replaces the first-attempt result. **Result wording (owner, 29 Nov 2026):** "Checkpoint passed" / "Checkpoint passed with support" / "Not yet — practise and try a new checkpoint." (never "mastered"), "All assessed tasks correct on the first try." only when everything was right, a breakdown per component, unscored reading and writing apart, items to practise even after a pass, and "Try a new checkpoint" (a fresh attempt; earlier results kept for the session). `ai_conversation` is a scripted role-play: no AI service is used, and learner-facing titles say Role-play or Conversation practice. The standalone preview is the content-development environment; the main-app work is a deferred backlog (`00-project/plans/ENGINE_IMPROVEMENTS_FOR_APP.md`, not a list of features you can use). The other proposed types and fields (`reply_choice`, `open_response`, `word_forms`, `dialogue.listen_first`) render in the preview, but no runtime test covers them yet: check one in the preview for your use before relying on it.

This file is the **technical contract**. The educational standard is `standards-v2/CONTENT_AUTHORING_GUIDELINES_V2.md`; the reference lessons show implementation quality, not a screen sequence to copy.

## Fields every screen has

| Field | Notes |
|---|---|
| `id` | `<lesson id>-S01`, `-S02`, …; a screen inserted later gets a letter (`-S07A`) so other ids don't change. |
| `type` | One of the types below. |
| `activity_type` | Activity code `AT-01` … `AT-39` (see `00-shared/activity-system/`), or null. |
| `support_level` | `S0` (none) … `S5` (most), or null. |
| `scored`, `critical` | true only in checkpoint lessons. |
| `cta` | The button text, e.g. "Continue", "Finish lesson". |
| `group` | Proposed, optional. Puts consecutive screens in one container, see below. |
| `localizations` | Proposed, optional. Support-language text for the screen's guidance, see below. |

### Groups (proposed)

`"group": {"id": "countries-a", "title": "Three countries", "mode": "set"}` on each screen of the group. The screens must be consecutive (one run per id), 2–6 of them, with the same mode and title. Not used in checkpoints.

- `set`: language cards shown together on one page as compact rows (word, audio, meaning, example). Every card still counts as viewed. Use it for 2–4 related words.
- `sequence`: answer screens shown one at a time in a shared frame with "1 of 3" progress. Each keeps its own answer and first-try result. Needs a title.
- `listening` (Shared Audio Comprehension; owner approval 30 Nov 2026): 2–5 `choice` questions about **one authored conversation**, in the shared frame. The group's first screen carries `group.source`: 2–12 lines `{speaker, text, audio}` (each audio reads its own line in its speaker's voice; speakers in the cast). The questions have no `stimulus` of their own and `transcript_after` is never true. A compact bar plays the whole conversation in order ("Listen to the conversation", "Listen slowly", status "Playing…" / "Listen again"); it plays by itself only on the first question and only with the learner's autoplay setting; leaving the screen stops it. **The words appear in an ordinary `dialogue` screen after the group** (required: the checker rejects a group without one after it, or with one before it). Nothing in the questions (prompt, options, feedback, Arabic support) may quote a line of 3+ words. Each question keeps its own answer and first-attempt record; replays add nothing. If the audio can't play, the bar says "Audio unavailable" and offers the words; an answer after that is never recorded as right on the first try. Example: the preview fixture `#/fixture/listening-group` (`demo/app/fixtures/proposed-screens.json`). The app needs a port before such lessons go live (backlog).

A group never merges answers: every screen keeps its id and is recorded on its own.

### Arabic and English: three kinds of content

- **Target language:** English targets, audio, answers and patterns. Never translated.
- **Required content:** anything needed to answer, in base fields: Arabic meanings on language cards, recall cues (`cue`), Arabic options, matching items. Always shown.
- **Optional support (proposed):** `"localizations": {"ar": {"prompt": "استمع واختر."}}` for guidance fields only (title, subtitle, context, situation, goal, prompt, secondary_text, note, explanation, intro, instruction, label). Inside scenes, models, contrast rows and facts, `label` can have support text too (`"localizations": {"ar": {"label": "الاسم الصحيح"}}`). Shown under the English as its own right-to-left line when the learner's support language is Arabic; hidden when it is off. **Support text off must never hide what an answer needs:** the checker requires every Arabic option or matching item to be taught earlier in required content, and `meaning` can't be support text.

Don't join languages in one string ("English · Arabic"); the checker flags it.

**Audio:** every spoken line is `{text, audio: {text, speaker}}`. The speaker is a character id from the chapter cast, or `narrator`, and the audio text should read the shown text.

**Images:** `{id: "<screen id lowercase>-<slug>", aspect: "3:2"|"1:1", brief: "… No text in the image.", characters: [...]}`. The app accepts only `sNN` in an image id, so a screen with a letter (`S07A`) can't carry an image: give a new image-bearing screen a fresh numeric id instead. Images are deferred; the brief is for later artwork, and no task may depend on a missing image. **Preview pictures (LX-04):** `demo/assets/images/manifest.json` maps an image id to a temporary file (status `temporary`); replacing artwork changes that file or mapping, never the lesson. Ids without a file render nothing (owner decision 29 Nov 2026): a decorative picture collapses without leaving space, and its status shows only in the reviewer drawer. A required visual stimulus would need an equivalent text fallback; no lesson has one today. Open the preview with `?images=off` to check every fallback. A mapping may be a native emoji instead of a file (`{"emoji": "🇲🇽"}`, the A1-C02 temporary flags); it is still only a placeholder next to the required text.

**Answer patterns** (`accepted`, `near_misses.pattern`): `(a|b)` for alternatives, `[optional words]`, and slots `{name} {place} {language} {age} {phone} {email}`. Case and punctuation are ignored. The matcher expands **only** these contractions (on both sides): I'm/im, you're, what's, it's, that's, he's, she's, we're, they're, don't, doesn't, isn't, aren't, can't/cannot. **Short answers (preview guard, owner decision 29 Nov 2026):** because I'm/you're are expanded, the matcher alone would accept "Yes, I'm." for "Yes, I am."; the preview rejects a bare contracted affirmative short answer before matching (`tools/short_answer_guard.ts`: "Yes, I'm.", "Yes, you're.", "Yes, I'm. And you?"), never a full sentence ("Yes, I'm a student.", "No, I'm not."). Answer tests can check it with `guard_reject` / `guard_pass`. Any other one (name's, where's, I've, I'll, haven't, didn't, wasn't, won't, …) must be listed in both forms: `My (name's|name is) {name}`, `(I've|I have)`. `[,]` is not allowed, because punctuation is ignored anyway.

## Types at a glance

| Type | Group | What it is for | Blocks Continue? |
|---|---|---|---|
| `lesson_opening` | App | The lesson cover: title, promise and up to three "you will…" lines. | no |
| `situation` | App | Sets the scene: who, where, what is happening, with a few spoken lines. | no |
| `dialogue` | App | A conversation to listen to and read: the main input of a lesson. | no (yes with listen_first, until played or revealed) |
| `language_card` | App | Teaches one word, phrase or pattern: big target, audio, meaning, example. | no |
| `phrase_set` | App | A small set of related phrases, each with audio. | no |
| `comparison` | App | Two forms side by side, to notice a difference; optional quick check. | only with check |
| `notice` | App | A short rule with examples (grammar noticing); optional quick check. In the preview a highlight made only of punctuation (`["'"]`, `["."]`) is shown in a tinted box; give each mark its own example and name it in the label. | only with check |
| `pronunciation` | App | Listen and repeat with a stress or sound focus. | yes (if record is true) |
| `choice` | App | Pick one option: comprehension, listening, natural reply. | yes |
| `reorder` | App | Tap tiles to build a sentence (or order turns). | yes |
| `text_input` | App | Type a short answer: complete, fix or transform. | yes |
| `speaking` | App | Say (or type) a reply to a character. | yes |
| `guided_exchange` | App | A short scripted conversation: character lines and learner turns. | yes |
| `recap` | App | A short list of what the lesson covered (allowed by the validator; the preview renders it, the app player doesn't yet). | no |
| `ai_setup` | App | Introduces a scripted conversation scenario (mostly checkpoints). | no |
| `ai_conversation` | App | A scripted role-play (learner-facing name: Role-play or Conversation practice). Plays the scenario named by scenario_id: authored turns, accepted answers and deterministic matching; no AI service. | yes |
| `checkpoint_intro` | App | The cover of a checkpoint lesson. | no |
| `reply_choice` | Proposed | Reply to a character in conversation; the character reacts to your reply. | yes |
| `open_response` | Proposed | Personal speaking or writing; never graded. | yes (first submission) |
| `word_forms` | Proposed | Groups of related forms (e.g. base → past → participle), each with an example. | no |
| `scene_sequence` | Proposed | Contextual presentation of 1–6 short encounters, one at a time on one screen (LX-01): e.g. the same place in the morning, afternoon and evening. Not scored; no answer. | yes, until every scene has been visited |
| `pattern_explorer` | Proposed | Guided substitution and contrast (LX-02): choose a fact card to see its fully authored model sentence; optional contrast rows. Not scored; no answer. | yes, until every model has been tried |
| `matching` | Proposed | Match two lists, e.g. new words to their meanings (recognition, not recall). | yes |

## `lesson_opening` · App

The lesson cover: title, promise and up to three "you will…" lines.

| Field | Required | Notes |
|---|---|---|
| `eyebrow` | no | Small line above the title, e.g. "Chapter 4 · Lesson 1". |
| `title` | yes |  |
| `subtitle` | yes | One sentence: what the learner will be able to do. |
| `image` | yes (may be null) | Image brief (see below). |
| `features` | no | Up to 3 short lines. |

Example (`B1-C04-L01-S01`):

```json
{
 "id": "B1-C04-L01-S01",
 "type": "lesson_opening",
 "activity_type": null,
 "support_level": null,
 "scored": false,
 "critical": false,
 "cta": "Start",
 "eyebrow": "Chapter 4 · Lesson 1 · Week 1",
 "title": "Have You Ever Tried It?",
 "subtitle": "Join the Six-Week Challenge: ask people what they’ve done in their lives, and say what you’ve never done.",
 "image": {
  "id": "b1-c04-l01-s01-hero",
  "aspect": "3:2",
  "brief": "A bright community centre hall with a large hand-drawn poster area, Maya welcoming Leo, Amina and Tariq at a sign-up table, warm evening light. No text in the image.",
  "characters": [
   "maya",
   "leo",
   "amina",
   "tariq"
  ]
 },
 "features": [
  "Ask about life experiences",
  "Answer with Yes, I have / No, I haven’t",
  "Choose your own challenge"
 ]
}
```

## `situation` · App

Sets the scene: who, where, what is happening, with a few spoken lines.

| Field | Required | Notes |
|---|---|---|
| `eyebrow` | no |  |
| `title` | yes |  |
| `context` | yes | One or two sentences of scene-setting. |
| `image` | yes (may be null) |  |
| `lines` | no | Dialogue lines `{speaker, text, audio, highlight?}`. |

**In the player:** Has a "Play conversation" button.

Example (`B1-C04-L01-S02`):

```json
{
 "id": "B1-C04-L01-S02",
 "type": "situation",
 "activity_type": "AT-01",
 "support_level": null,
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "eyebrow": "Week 1 · Sign-up evening",
 "title": "One thing you’ve never done",
 "context": "Maya runs the Six-Week Challenge at the community centre. Everyone picks something new and shows it at the Show & Share evening in week six.",
 "image": {
  "id": "b1-c04-l01-s02-sign-up",
  "aspect": "3:2",
  "brief": "Maya holding a clipboard, Leo laughing nervously beside a sign-up table with a cooking pot sketch on his form. No text in the image.",
  "characters": [
   "maya",
   "leo"
  ]
 },
 "lines": [
  {
   "speaker": "maya",
   "text": "Welcome, everyone! Pick one thing you’ve never done, and learn it in six weeks.",
   "audio": {
    "text": "Welcome, everyone! Pick one thing you’ve never done, and learn it in six weeks.",
    "speaker": "maya"
   }
  },
  {
   "speaker": "leo",
   "text": "Six weeks? I’ve never cooked for a group!",
   "audio": {
    "text": "Six weeks? I’ve never cooked for a group!",
    "speaker": "leo"
   }
  },
  {
   "speaker": "maya",
   "text": "Perfect, Leo. That’s your challenge, then.",
   "audio": {
    "text": "Perfect, Leo. That’s your challenge, then.",
    "speaker": "maya"
   }
  }
 ]
}
```

## `dialogue` · App

A conversation to listen to and read: the main input of a lesson.

| Field | Required | Notes |
|---|---|---|
| `title` | yes |  |
| `instruction` | no | Give a listening purpose, e.g. "Listen first. What went wrong?" |
| `image` | no |  |
| `lines` | yes, at least 2 | `{speaker, text, audio, highlight?}`. `highlight` bolds parts of the line. |
| `listen_first` | no (proposed) | true hides the words until the learner has played the conversation or taps "Show the words". |

**In the player:** Chat bubbles, one side per speaker. Play all, or tap a line. In the preview, a dialogue with three or more speakers is shown in one column with an avatar and the name on every line (no field; the rule is the number of speakers). `instruction` can have support text.

Example (`B1-C04-L01-S03`):

```json
{
 "id": "B1-C04-L01-S03",
 "type": "dialogue",
 "activity_type": "AT-16",
 "support_level": null,
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "title": "Amina and Tariq sign up",
 "instruction": "Listen first. Who has never played music in front of people?",
 "listen_first": true,
 "lines": [
  {
   "speaker": "maya",
   "text": "Amina, have you ever played in front of people?",
   "audio": {
    "text": "Amina, have you ever played in front of people?",
    "speaker": "maya"
   }
  },
  {
   "speaker": "amina",
   "text": "No, I haven’t. I’ve played the guitar at home, but never on a stage.",
   "audio": {
    "text": "No, I haven’t. I’ve played the guitar at home, but never on a stage.",
    "speaker": "amina"
   }
  },
  {
   "speaker": "maya",
   "text": "Well, you can play at Show & Share in week six.",
   "audio": {
    "text": "Well, you can play at Show & Share in week six.",
    "speaker": "maya"
   }
  },
  {
   "speaker": "amina",
   "text": "Oh no… OK. I’ll try!",
   "audio": {
    "text": "Oh no… OK. I’ll try!",
    "speaker": "amina"
   }
  },
  "… more lines …"
 ]
}
```

## `language_card` · App

Teaches one word, phrase or pattern: big target, audio, meaning, example.

| Field | Required | Notes |
|---|---|---|
| `label` | no | Eyebrow, e.g. "New phrase". |
| `target` | yes | `{text, audio, highlight? (proposed)}`. `highlight`: parts to mark, e.g. `["Brazil"]` in "I'm from Brazil." to show what changes. |
| `meaning` | yes | Plain, short. For Arabic-speaking learners usually the Arabic meaning: it is required content, never support text. |
| `example` | no | `{text, audio, highlight? (proposed)}`, ideally from the story. |
| `note` | no |  |
| `image` | no | In a `set` group it shows as a 56–80 px thumbnail when the preview has the picture, and is left out otherwise. |
| `facts` | no (proposed, LX audit) | `[{label, value, mark?}]` (1–3): labelled facts shown above the target, e.g. Right name: Mia, Wrong name: Nora. A fact's `mark` (e.g. `"not Nora"`) is marked in the target and example with its own shape (solid, wavy) and named in a legend, never by colour alone. Labels may carry `localizations.ar.label`. Replaces `highlight` on that card. |

**In the player:** Normal and slow audio buttons.

Example (`B1-C04-L01-S05`):

```json
{
 "id": "B1-C04-L01-S05",
 "type": "language_card",
 "activity_type": "AT-02",
 "support_level": null,
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "label": "Ask about life experience",
 "target": {
  "text": "Have you ever…?",
  "audio": {
   "text": "Have you ever…?",
   "speaker": "narrator"
  }
 },
 "meaning": "Ask if something has happened **at any time in someone’s life**. You don’t say when.",
 "example": {
  "text": "Have you ever run five kilometres?",
  "audio": {
   "text": "Have you ever run five kilometres?",
   "speaker": "maya"
  }
 },
 "note": "**Ever** means “at any time up to now”. The answer is about the person’s life so far."
}
```

## `phrase_set` · App

A small set of related phrases, each with audio.

| Field | Required | Notes |
|---|---|---|
| `title` | yes |  |
| `phrases` | yes, 1–8 | `{text, audio, meaning? (proposed)}`. `meaning`: the phrase's required meaning (Arabic), shown under it. |
| `note` | no | Shown below the phrases. |
| `image` | no |  |
| `lead_first` | no (proposed) | true: the first phrase is the one to learn (shown large); the others are shown smaller as "Also correct". |

Example (`A1-C01-L01-S06`):

```json
{
 "id": "A1-C01-L01-S06",
 "type": "phrase_set",
 "activity_type": null,
 "support_level": null,
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "title": "Say your name",
 "phrases": [
  {
   "text": "I'm Leo.",
   "audio": {
    "text": "I'm Leo.",
    "speaker": "leo"
   }
  },
  {
   "text": "My name is Leo.",
   "audio": {
    "text": "My name is Leo.",
    "speaker": "leo"
   }
  },
  {
   "text": "My name's Leo.",
   "audio": {
    "text": "My name's Leo.",
    "speaker": "leo"
   }
  }
 ],
 "note": "Start with I’m Leo. The other two are also correct.",
 "image": null,
 "lead_first": true,
 "localizations": {
  "ar": {
   "note": "ابدأ بـ I’m Leo. والعبارتان الأخريان صحيحتان أيضًا."
  }
 }
}
```

## `comparison` · App

Two forms side by side, to notice a difference; optional quick check.

| Field | Required | Notes |
|---|---|---|
| `title` | yes |  |
| `items` | yes, exactly 2 | `{text, audio, label?}`. |
| `note` | no | The explanation. |
| `check` | no | Quick check: `{prompt, stimulus (null, or {audio} / {text}), options}`. |

Example (`B1-C04-L02-S05`):

```json
{
 "id": "B1-C04-L02-S05",
 "type": "comparison",
 "activity_type": "AT-11",
 "support_level": "S1",
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "title": "Any time in your life, or that one time?",
 "items": [
  {
   "text": "I’ve cooked for six people.",
   "audio": {
    "text": "I’ve cooked for six people.",
    "speaker": "leo"
   },
   "label": "Life experience"
  },
  {
   "text": "I cooked on Saturday.",
   "audio": {
    "text": "I cooked on Saturday.",
    "speaker": "leo"
   },
   "label": "A specific past time"
  }
 ],
 "note": "Talk about **life experience** without saying when: **I’ve cooked…** Once you say **when** or tell about **one specific time**, use the past: **I cooked…**",
 "check": {
  "prompt": "Leo visited his grandmother last Sunday. Listen to Maya’s question. What does Leo say?",
  "stimulus": {
   "audio": {
    "text": "When did you visit your grandmother?",
    "speaker": "maya"
   }
  },
  "options": [
   {
    "text": "I visited her last Sunday.",
    "correct": true,
    "feedback": "Yes. **Last Sunday** is a finished time, so the past: **visited**."
   },
   {
    "text": "I’ve visited her last Sunday.",
    "correct": false,
    "feedback": "**Last Sunday** is finished, so don’t use **have**: **I visited her.**"
   },
   {
    "text": "I visit her last Sunday.",
    "correct": false,
    "feedback": "**Last Sunday** is in the past, so the verb is past too: **I visited her.**"
   }
  ]
 }
}
```

## `notice` · App

A short rule with examples (grammar noticing); optional quick check. In the preview a highlight made only of punctuation (`["'"]`, `["."]`) is shown in a tinted box; give each mark its own example and name it in the label.

| Field | Required | Notes |
|---|---|---|
| `title` | yes |  |
| `explanation` | yes | One or two sentences. |
| `examples` | yes, 1–4 | `{text, audio, highlight?, label? (proposed)}`. A label in Arabic script is shown as the example's meaning under it (required content, e.g. L05-S14); other labels are a small tag above it. |
| `check` | no | As for comparison. Don't make the answer visible in the examples; an audio stimulus works well. |
| `image` | no | Shown in the preview only when it has the picture (A1-C02); the app's view shows none. |
| `layout` | no (proposed, A1-C02 review) | `pairs`: examples two by two with an arrow (long name → short name; statement → question). `conversation` (owner approval 30 Nov 2026, L12-S21): the examples spoken by characters (audio speaker not `narrator`, at least two) are a short chat exchange with small avatars, names and their own audio; then the explanation; then the narrator's examples, set apart. |
| `facts` | no (proposed, A1-C02 review) | `[{label, meaning?, value}]` shown above the explanation as UI text; with `fact_style: "door"` each is a labelled door (Room A / Room B). |

**In the player:** At most 4 examples (app validator).

Example (`B1-C04-L01-S06`):

```json
{
 "id": "B1-C04-L01-S06",
 "type": "notice",
 "activity_type": "AT-11",
 "support_level": "S1",
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "title": "Short answers: have or has",
 "explanation": "Answer a **have** question with **have**, not **did**. For **he**, **she** or a name, use **has**.",
 "examples": [
  {
   "text": "Yes, I have.",
   "audio": {
    "text": "Yes, I have.",
    "speaker": "tariq"
   },
   "highlight": [
    "have"
   ]
  },
  {
   "text": "No, I haven’t.",
   "audio": {
    "text": "No, I haven’t.",
    "speaker": "amina"
   },
   "highlight": [
    "haven’t"
   ]
  }
 ],
 "check": {
  "prompt": "Listen to Maya’s question. Tariq ran 5K once. What’s the short answer?",
  "stimulus": {
   "audio": {
    "text": "Has Tariq ever run five kilometres?",
    "speaker": "maya"
   }
  },
  "options": [
   {
    "text": "Yes, he has.",
    "correct": true,
    "feedback": "Right. **Has** question, **has** answer."
   },
   {
    "text": "Yes, he did.",
    "correct": false,
    "feedback": "**Did** answers a **did** question. Maya asked with **has**."
   },
   {
    "text": "Yes, he have.",
    "correct": false,
    "feedback": "With **he**, use **has**: he has, she has, Tariq has."
   }
  ]
 }
}
```

## `pronunciation` · App

Listen and repeat with a stress or sound focus.

| Field | Required | Notes |
|---|---|---|
| `title` | yes |  |
| `instruction` | yes |  |
| `model` | yes | `{text, audio}`. |
| `focus` | yes | `{kind, marked_text}`. Mark stress with **bold**, no capitals or underscores. Kinds: stress, word_stress, sentence_stress, weak_forms, chunking, intonation, rising_intonation, polite_request_intonation, contraction, linking, connected_speech, plural_s, ed_endings, contrast, number_contrast, phone_number_grouping, email_symbols. |
| `tip` | yes |  |
| `record` | yes | true = the learner says it (mic or typing). |
| `feedback_clear` | yes | Neutral, e.g. "That's the question." Never claim to have judged sound. |
| `accepted` | yes | Answer patterns that count as right. Syntax below. |
| `near_misses` | yes, at least 1 | `{pattern, feedback}`: a typical mistake and feedback that says why and shows the fix. |
| `feedback_no_match` | yes | Shown for any other answer. If it contains a bold model answer ending in . ! or ?, that model must be accepted. |
| `contraction_sensitive` | no | true only if "I am" and "I'm" must be told apart. |

**In the player:** The app checks words only; it never grades pronunciation.

Example (`B1-C04-L01-S11`):

```json
{
 "id": "B1-C04-L01-S11",
 "type": "pronunciation",
 "activity_type": "AT-26",
 "support_level": "S1",
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "title": "Make your question sound natural",
 "instruction": "Listen first, then ask the question out loud.",
 "model": {
  "text": "Have you ever played on a stage?",
  "audio": {
   "text": "Have you ever played on a stage?",
   "speaker": "maya"
  }
 },
 "focus": {
  "kind": "weak_forms",
  "marked_text": "Have you ever **played** on a **stage**?"
 },
 "tip": "**Have you** is quick and soft, joined together. Give **played** and **stage** a little more weight.",
 "record": true,
 "feedback_clear": "That’s the question.",
 "accepted": [
  "Have you ever played on a stage?"
 ],
 "near_misses": [
  {
   "pattern": "Have you ever play on a stage?",
   "feedback": "Say the past participle: **Have you ever played on a stage?**"
  },
  {
   "pattern": "Did you ever play on a stage?",
   "feedback": "Start with **Have**: **Have you ever played on a stage?**"
  }
 ],
 "feedback_no_match": "Try the whole question: **Have you ever played on a stage?**"
}
```

## `choice` · App

Pick one option: comprehension, listening, natural reply.

| Field | Required | Notes |
|---|---|---|
| `prompt` | yes |  |
| `stimulus` | no | `{audio}` (listening) or `{text}`. In the preview a `\n` in a text stimulus starts a new line (a short card: "Name: Alex\nCity: Ankara"). A text stimulus of two or more lines, all `Name: sentence.` (a one-word capitalised name, the sentence ending with . ? or !), is drawn as **messages** (avatar, name, bubble) above the question, e.g. A1-C02-L12-S22; a fact card such as `Maya: student` stays a card. |
| `context_lines` | no | Extra lines shown above the options. |
| `options` | yes, 2–4 | `{text, correct, feedback}`. Feedback on every option says why. |
| `transcript_after` | no | true shows the audio text after answering. |
| `max_replays` | no | Limit replays (checkpoints). |

**In the player:** Options are shuffled; the learner retries until right (one try if scored).

Example (`B1-C04-L01-S04`):

```json
{
 "id": "B1-C04-L01-S04",
 "type": "choice",
 "activity_type": "AT-16",
 "support_level": "S1",
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "prompt": "Who has never played music in front of people?",
 "options": [
  {
   "text": "Amina",
   "correct": true,
   "feedback": "Yes. Amina says: **No, I haven’t.** She has only played at home."
  },
  {
   "text": "Tariq",
   "correct": false,
   "feedback": "Tariq talks about running, not music. Listen again to Amina."
  },
  {
   "text": "Maya",
   "correct": false,
   "feedback": "Maya asks the questions. Listen to Amina’s answer."
  }
 ],
 "transcript_after": true
}
```

## `reorder` · App

Tap tiles to build a sentence (or order turns).

| Field | Required | Notes |
|---|---|---|
| `prompt` | yes | A reason to say it, not "put the words in order". |
| `mode` | yes | `words` or `turns`. |
| `items` | yes | Shuffled tiles; must not already be in a correct order. |
| `correct_orders` | yes | Every acceptable order. |
| `feedback_correct` | yes | Reinforce the pattern. |
| `feedback_incorrect` | yes | A hint, not the full answer. |
| `audio` | no (proposed) | `{text, speaker}`: the finished sentence, playable once it's solved. |

Example (`B1-C04-L01-S10`):

```json
{
 "id": "B1-C04-L01-S10",
 "type": "reorder",
 "activity_type": "AT-08",
 "support_level": "S2",
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "prompt": "Amina says she only plays the guitar at home. Find out if she’s ever been brave enough to play for people.",
 "mode": "words",
 "items": [
  "played",
  "ever",
  "you",
  "a",
  "Have",
  "stage?",
  "on"
 ],
 "correct_orders": [
  [
   "Have",
   "you",
   "ever",
   "played",
   "on",
   "a",
   "stage?"
  ]
 ],
 "audio": {
  "text": "Have you ever played on a stage?",
  "speaker": "narrator"
 },
 "feedback_correct": "**Have + you + ever + past participle.** Listen to the whole question.",
 "feedback_incorrect": "Start with **Have**. **Ever** goes just before the past participle."
}
```

## `text_input` · App

Type a short answer: complete, fix or transform.

| Field | Required | Notes |
|---|---|---|
| `title` | yes |  |
| `prompt` | yes |  |
| `cue` | no (proposed) | As for speaking. |
| `stimulus` | no | `{audio}` for dictation. |
| `support` | no | `{kind: frame|keywords|none, text}`. A frame with `___` shows filled in after a right answer. |
| `secondary_text` | no | Don't put the hint here; put it in the feedback. |
| `feedback_success` | yes | Restate the rule in one line. |
| `allow_retry` | yes |  |
| `accepted` | yes | Answer patterns that count as right. Syntax below. |
| `near_misses` | yes, at least 1 | `{pattern, feedback}`: a typical mistake and feedback that says why and shows the fix. |
| `feedback_no_match` | yes | Shown for any other answer. If it contains a bold model answer ending in . ! or ?, that model must be accepted. |
| `contraction_sensitive` | no | true only if "I am" and "I'm" must be told apart. |

**In the player:** Continue unlocks after a right answer or 2 attempts.

Example (`B1-C04-L01-S09`):

```json
{
 "id": "B1-C04-L01-S09",
 "type": "text_input",
 "activity_type": "AT-07",
 "support_level": "S2",
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "title": "Leo’s challenge card",
 "prompt": "Leo is filling in his card for the challenge. Complete it with the right form of **cook**.",
 "stimulus": null,
 "support": {
  "kind": "frame",
  "text": "I’ve never ___ for friends."
 },
 "secondary_text": null,
 "feedback_success": "**cook → cooked.** After **have**, use the past participle. Cook is regular, so add **-ed**.",
 "allow_retry": true,
 "accepted": [
  "cooked",
  "(I've|I have|Ive) never cooked for friends."
 ],
 "near_misses": [
  {
   "pattern": "cook",
   "feedback": "After **I’ve never**, use the past participle. Cook is regular: add **-ed**."
  },
  {
   "pattern": "cooking",
   "feedback": "Not the **-ing** form here. After **have**, use the past participle: add **-ed**."
  },
  {
   "pattern": "(cookt|coocked|cokked|cookd)",
   "feedback": "Nearly! Check the spelling: cook + **-ed**."
  }
 ],
 "feedback_no_match": "After **have**, use the past participle: **I’ve never cooked for friends.**"
}
```

## `speaking` · App

Say (or type) a reply to a character.

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Left out on screen inside a `sequence` group (the frame carries the heading). |
| `situation` | no |  |
| `partner` | no | `{audio}`: what the character says first. |
| `prompt` | yes |  |
| `cue` | no (proposed) | `{text, lang?, image?}`: what to recall, shown large on its own (a cue with a line break or over 14 characters, e.g. a fact card "Name: Leo\nRole: Student", is shown smaller, keeping its lines), e.g. `{"text": "البرازيل", "lang": "ar"}` with the prompt "Say it in English." Required content. Must not itself be an accepted answer. `image` (LX audit, LX-04) is an optional small decorative picture beside the text cue (image descriptor; hidden from screen readers; left out when missing). The text cue is always what the learner needs. |
| `role` | no (proposed) | `{facts: [{label, value}], title?}` (1–4), e.g. Name: Leo. See guided_exchange. |
| `support` | no |  |
| `secondary_text` | no |  |
| `feedback_success` | yes |  |
| `allow_retry` | yes |  |
| `text_fallback` | yes | true lets the learner type. |
| `accepted` | yes | Answer patterns that count as right. Syntax below. |
| `near_misses` | yes, at least 1 | `{pattern, feedback}`: a typical mistake and feedback that says why and shows the fix. |
| `feedback_no_match` | yes | Shown for any other answer. If it contains a bold model answer ending in . ! or ?, that model must be accepted. |
| `contraction_sensitive` | no | true only if "I am" and "I'm" must be told apart. |

**In the player:** If they type, the preview says speaking wasn't checked.

Example (`A1-C01-L01-S10`):

```json
{
 "id": "A1-C01-L01-S10",
 "type": "speaking",
 "activity_type": "AT-28",
 "support_level": "S3",
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "title": "Try a new name",
 "situation": "Maya says hello.",
 "partner": {
  "audio": {
   "text": "Hello.",
   "speaker": "maya"
  }
 },
 "prompt": "Say hello to Maya and give your name.",
 "support": {
  "kind": "frame",
  "text": "Hi. I'm ___."
 },
 "secondary_text": null,
 "feedback_success": "Good. You greeted Maya and gave the name Leo.",
 "allow_retry": true,
 "text_fallback": true,
 "accepted": [
  "(Hi|Hello) [Maya]. I'm Leo.",
  "(Hi|Hello) [Maya]. My name is Leo.",
  "(Hi|Hello) [Maya]. My name's Leo."
 ],
 "near_misses": [
  {
   "pattern": "(Hi|Hello) [Maya].",
   "feedback": "Good greeting. Add your name."
  },
  {
   "pattern": "(I am|My name is|My name's) Leo.",
   "feedback": "Good. Add Hi or Hello first."
  },
  {
   "pattern": "(Hi|Hello) [Maya]. I am {name}.",
   "feedback": "Use Leo for this practice."
  }
 ],
 "feedback_no_match": "Say: Hi, Maya. I'm Leo.",
 "role": {
  "facts": [
   {
    "label": "Name",
    "value": "Leo"
   }
  ]
 }
}
```

## `guided_exchange` · App

A short scripted conversation: character lines and learner turns.

| Field | Required | Notes |
|---|---|---|
| `title` | no |  |
| `situation` | yes | The scene. It sits in a panel that collapses once the learner replies. |
| `goal` | yes | Don't spell out the answer here. |
| `role` | no (proposed) | `{facts: [{label, value}]}` (1–4 short facts), e.g. `[{"label": "Country", "value": "Japan"}]`. A role card that stays on screen at every learner turn. Facts only: the checker rejects a card that contains an expected answer. **`title`** (proposed, A1-C02 Batch B): a heading instead of "Your role", e.g. `"Practice card"` with optional `localizations.ar.title` (بطاقة تدريبية), for assigned fictional facts or a card about other people. Nested cards (two visitors) are flattened into labelled rows, e.g. "Nora (she): Teacher", "Nora: country, nationality: Italy, Australian". The same card may also sit on `speaking` and (Batch B) `text_input` screens. |
| `phrase_bank` | no | Screen-wide phrase chips. |
| `turns` | yes | Character turn `{speaker, text, audio}` or learner turn `{learner: {move, required, accepted, near_misses, feedback_no_match, branches?, phrases? (proposed)}}`. |
| `feedback_success` | no | Name the skills shown. |
| `text_fallback` | no |  |
| `allow_retry` | no |  |
| `turns[].learner.instruction` | no (proposed, A1-C02 review) | The task for that turn ("Give your city and ask back."), with optional `localizations.ar.instruction`. Shown in the "Your turn" box for that turn only; never the answer (the checker rejects one that contains an accepted answer), not a hint, not counted as support. Also in scenario turns. `move` stays internal. |
| `speaker_reveal` | no (proposed, LX-03) | `[{speaker, before, at}]`: the partner is shown as `before` (e.g. "New visitor") in every label and accessible name until the line at turn index `at` (their introduction) displays. Nothing before it may contain the name: title, situation, goal, earlier lines or feedback (the checker enforces this). Voices and answers are unchanged. |
| `information_board` | no (proposed, A1-C02 Batch C; approved 30 Nov 2026) | A scripted **information gap**: `{mode, cards}`, `mode` `guided_order` (facts appear) or `read_only` (every fact known, e.g. a list to check). 1–2 `cards` `{id, title, fields}`; 1–4 `fields` `{id, label, meaning, value}` where `meaning` is the label's required Arabic (shown with the support text off) and `value: null` is unknown, shown as "?" (screen readers: "Not known yet"). A **character turn** carries `reveal: [{card, field, value}]`: the field becomes known when that reply displays, and the reply must state the value; it must directly follow the learner turn that asks for it. A **learner turn** may carry `active_card` (the group being asked about: open and marked "Current"; the other card is a one-line toggle). A wrong or wrong-intent answer reveals nothing (no reply plays); after "Skip this line" the reply still plays and its fact is marked "shown with help" (assisted, never a match; the turn report keeps "skipped"). The board sticks under the header at every turn; a fresh run starts from the original unknown fields. Not with `role`, not scored, not in checkpoints. The checker rejects: a hidden fact in the title, situation, goal, card titles, known values or any line, instruction or feedback before its reply (a yes/no check may name its hypothesis in its own instruction), a reveal of a known field, a field revealed twice or never, a reply that doesn't state its value, an unknown `active_card`. Example: A1-C02-L10-S08. The preview's data is in the page, so this is practice, not a secure test. |
| `compact` | no (proposed, owner approval 30 Nov 2026) | `true`: no "Your details / Your goal" panel (`situation` and `goal` stay in the data and for screen readers) and no visible "Your turn" label, so the partner's line and the answer controls are the main content. Use it when the title, the cards and the partner's question already say the task (L12-S24); keep the panel when the situation or goal adds information. **Profile cards:** a `read_only` information board whose turns name no `active_card` shows every card open side by side, none marked current; a card titled with a cast member's name shows their avatar. |

**In the player:** Hint after a miss; "Skip this line" after 2 misses. Narrator lines are shown as a scene divider, not a character bubble.

Example (`B1-C04-L01-S12`):

```json
{
 "id": "B1-C04-L01-S12",
 "type": "guided_exchange",
 "activity_type": "AT-30",
 "support_level": "S2",
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "title": "Getting to know Tariq",
 "situation": "Tariq sits next to you. You’ve baked bread once. You’ve never run five kilometres.",
 "goal": "Answer Tariq, then ask him a question.",
 "phrase_bank": [
  "Yes, I have.",
  "No, I haven’t.",
  "I’ve never…",
  "Have you ever…?"
 ],
 "turns": [
  {
   "speaker": "tariq",
   "text": "So, have you ever baked bread?",
   "audio": {
    "text": "So, have you ever baked bread?",
    "speaker": "tariq"
   }
  },
  {
   "learner": {
    "move": "say you have",
    "required": true,
    "accepted": [
     "Yes (I've|I have|Ive) baked (it|bread) once.",
     "Yes I have[, once].",
     "(I've|I have|Ive) baked (it|bread) once.",
     "I have actually.",
     "Actually I have.",
     "Yes once.",
     "Once yes.",
     "Yes I have actually."
    ],
    "near_misses": [
     {
      "pattern": "Yes I did[, once].",
      "feedback": "Tariq asked with **have**: **Yes, I have.**"
     },
     {
      "pattern": "Yes (I've|I have|Ive) bake (it|bread)[ once].",
      "feedback": "After **I’ve**, say **baked**: **Yes, I’ve baked it once.**"
     }
    ],
    "feedback_no_match": "You’ve baked bread once: **Yes, I have.**",
    "phrases": [
     "Yes, I have.",
     "Yes, once."
    ]
   }
  },
  {
   "speaker": "tariq",
   "text": "Oh nice! What about running? Have you ever run five kilometres?",
   "audio": {
    "text": "Oh nice! What about running? Have you ever run five kilometres?",
    "speaker": "tariq"
   }
  },
  {
   "learner": {
    "move": "say you never have",
    "required": true,
    "accepted": [
     "No I (haven't|have not|havent).",
     "(I've|I have|Ive) never run (five|5) (kilometres|km).",
     "No (I've|I have|Ive) never (run (five|5) (kilometres|km)|done it).",
     "No never.",
     "Never.",
     "No not yet."
    ],
    "near_misses": [
     {
      "pattern": "No I (didn't|did not|didnt).",
      "feedback": "He asked with **have**: **No, I haven’t.**"
     },
     {
      "pattern": "(I've|I have|Ive) never (ran|runned) (five|5) (kilometres|km).",
      "feedback": "After **I’ve never**, the form is **run**: **I’ve never run five kilometres.**"
     },
     {
      "pattern": "No I (haven't|have not|havent) never.",
      "feedback": "Use one negative: **No, I haven’t.**"
     }
    ],
    "feedback_no_match": "You’ve never done it: **No, I haven’t.**",
    "phrases": [
     "No, I haven’t.",
     "I’ve never…"
    ]
   }
  },
  "… more turns …"
 ],
 "feedback_success": "You answered with have and haven’t, and asked a question of your own.",
 "text_fallback": true,
 "allow_retry": true
}
```

## `recap` · App

A short list of what the lesson covered (allowed by the validator; the preview renders it, the app player doesn't yet).

| Field | Required | Notes |
|---|---|---|
| `title` | yes |  |
| `items` | yes, 1–6 |  |

Example (`A1-C01-L01-S15`):

```json
{
 "id": "A1-C01-L01-S15",
 "type": "recap",
 "activity_type": null,
 "support_level": null,
 "scored": false,
 "critical": false,
 "cta": "Finish lesson",
 "title": "Today you learned",
 "items": [
  "Hello. · Hi.",
  "I’m Leo. = I am Leo.",
  "name = اسم"
 ],
 "authoring_note": "Owner review 28 Nov: a short recap the learner sees (the completion screen does not show completion.recap)."
}
```

## `ai_setup` · App

Introduces a scripted conversation scenario (mostly checkpoints).

| Field | Required | Notes |
|---|---|---|
| `title` | yes |  |
| `scenario_id` | yes | Id in the lesson's `ai_scenarios`, e.g. B1-C04-AI-01. |
| `useful_language` | yes (may be empty) |  |
| `role` | no (proposed, LX audit) | `{facts: [{label, value}]}`, the role card of the role-play that follows. With a role card (or a scenario `speaker_reveal`) the setup is short: title, the scenario's `goal`, who you talk to (hidden partners under their "before" label), the card, and the useful language behind "What can I say?", closed by default. |

**In the player:** A scenario may carry (proposed) `localizations.ar.goal` / `.situation`; `speaker_reveal` (as on guided_exchange; the header and setup list the partner under the alias until the introduction); and `dividers: [{at, label, localizations?}]`, which label a narrator line as a scene change (e.g. "Later" / لاحقًا).

Example (`B1-C04-L07-S06`):

```json
{
 "id": "B1-C04-L07-S06",
 "type": "ai_setup",
 "activity_type": null,
 "support_level": "S5",
 "scored": false,
 "critical": false,
 "cta": "Start conversation",
 "title": "Talk to the reporter",
 "scenario_id": "B1-C04-AI-01",
 "useful_language": []
}
```

## `ai_conversation` · App

A scripted role-play (learner-facing name: Role-play or Conversation practice). Plays the scenario named by scenario_id: authored turns, accepted answers and deterministic matching; no AI service.

| Field | Required | Notes |
|---|---|---|
| `scenario_id` | yes | The scenario: situation, learner_role, goal, characters, turns, success criteria, rubric. |
| `role` | no (proposed) | `{facts: [{label, value}]}` (1–4), as on guided_exchange: a role card pinned under the header at every learner turn, e.g. Name: Maya, Friend: Mia. Facts only: the checker rejects a card that contains any accepted answer of the scenario. Approved by the owner 28 Nov 2026. |

**In the player:** Assessed in checkpoints (scored: true): the first miss shows only "Not quite. Try again."; the second shows the authored feedback (a bold model in it counts as "after model"); "Skip this line" after 3 misses, and a skipped required turn scores 0. Support per required turn feeds the can-do score (3 first try · 2 after retry or hint · 1 after model · 0 skipped). In practice: hint on every miss, skip after 2. The scenario `goal` shows above the conversation but is not pinned; use `role` for facts the learner needs at every turn.

Example (`B1-C04-L07-S07`):

```json
{
 "id": "B1-C04-L07-S07",
 "type": "ai_conversation",
 "activity_type": null,
 "support_level": "S5",
 "scored": true,
 "critical": false,
 "cta": "Continue",
 "scenario_id": "B1-C04-AI-01"
}
```

## `checkpoint_intro` · App

The cover of a checkpoint lesson.

| Field | Required | Notes |
|---|---|---|
| `title` | yes |  |
| `subtitle` | no |  |
| `body` | no |  |
| `image` | no |  |

Example (`B1-C04-L07-S01`):

```json
{
 "id": "B1-C04-L07-S01",
 "type": "checkpoint_intro",
 "activity_type": null,
 "support_level": null,
 "scored": false,
 "critical": false,
 "cta": "Start checkpoint",
 "title": "Show & Share evening",
 "subtitle": "Chapter 4 checkpoint",
 "body": "The hall is full. A reporter from the local newsletter is talking to everyone. Answer a few quick questions, then tell her your story.",
 "image": {
  "id": "b1-c04-l07-s01-hall",
  "aspect": "3:2",
  "brief": "A busy community hall at night with string lights, a small stage with a guitar, a table of bread and desserts, Nora holding a notebook and a small recorder. No text in the image.",
  "characters": [
   "nora"
  ]
 }
}
```

## `reply_choice` · Proposed

Reply to a character in conversation; the character reacts to your reply.

| Field | Required | Notes |
|---|---|---|
| `title` | yes (may be null) |  |
| `context` | yes (may be null) | The learner's facts. |
| `turn` | yes | `{speaker, text, audio}`: what the character says. |
| `prompt` | yes |  |
| `options` | yes, 2–4 | `{text, correct, feedback, reply?}`. `reply` is the character's answer. For a wrong option, a natural confused reaction. |

**In the player:** Wrong picks stay marked and the learner tries again; the first right pick collapses the options into a finished conversation.

Example (`B1-C04-L01-S08`):

```json
{
 "id": "B1-C04-L01-S08",
 "type": "reply_choice",
 "activity_type": "AT-13",
 "support_level": "S1",
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "title": "Maya turns to you",
 "context": "Your challenge is baking bread. You tried it once, last year.",
 "turn": {
  "speaker": "maya",
  "text": "So, have you ever baked bread?",
  "audio": {
   "text": "So, have you ever baked bread?",
   "speaker": "maya"
  }
 },
 "prompt": "What do you say?",
 "options": [
  {
   "text": "Yes, I have. I tried it last year.",
   "correct": true,
   "feedback": "**Yes, I have** answers the experience question. **Last year** is a finished time, so the next sentence uses the past: **I tried**.",
   "reply": {
    "speaker": "maya",
    "text": "Oh nice, so you know the basics. Six weeks from now, you’ll be a real baker!",
    "audio": {
     "text": "Oh nice, so you know the basics. Six weeks from now, you’ll be a real baker!",
     "speaker": "maya"
    }
   }
  },
  {
   "text": "Yes, I did. I tried it last year.",
   "correct": false,
   "feedback": "Maya asked with **have**, so start with **Yes, I have.**",
   "reply": {
    "speaker": "maya",
    "text": "Did…? Oh, you mean you have. OK!",
    "audio": {
     "text": "Did…? Oh, you mean you have. OK!",
     "speaker": "maya"
    }
   }
  },
  {
   "text": "No, I’ve never tried it.",
   "correct": false,
   "feedback": "But you **have** tried it, once last year. Start with **Yes, I have.**",
   "reply": {
    "speaker": "maya",
    "text": "Never? I thought you tried it last year!",
    "audio": {
     "text": "Never? I thought you tried it last year!",
     "speaker": "maya"
    }
   }
  }
 ]
}
```

## `open_response` · Proposed

Personal speaking or writing; never graded.

| Field | Required | Notes |
|---|---|---|
| `title` | yes |  |
| `prompt` | yes |  |
| `situation` | yes (may be null) |  |
| `support` | yes (may be null) | `{kind: frame|keywords, text}`; `\n` for new lines. |
| `allow_speech` | yes |  |
| `watch_for` | yes | `{pattern (JS RegExp), feedback}`: tips for common slips. Must not fire on the model. |
| `look_for` | no | `{pattern, feedback}`: "You used **…**". Detection only, never praise; must fire on the model. |
| `checklist` | yes, 0–5 | Self-check about communication goals. |
| `model` | yes | `{text, audio}`, shown only on request. |
| `feedback_done` | yes | Neutral next step; nothing was graded. |

**In the player:** Shows the learner's text exactly as typed, a neutral "Not graded · for your own review" note (never "Saved": nothing is stored), spotted language, tips, the self-check and an optional example. **Writing (owner decisions 30 Nov 2026):** with `allow_speech: false` there is no microphone, a five-line box and the button "Review my writing"; nothing is submitted while the box is empty or only spaces; the text is kept exactly (case, punctuation, spelling, spaces, line breaks); "Edit my answer" puts it back for revision; the first submitted draft and the latest revision are both kept for the session (no permanent storage yet); the screen is recorded once as **"submitted"**, never as right or wrong (revisions add no record, no accuracy). `support.kind: "keywords"` shows one compact chip per line. **Arabic support:** besides `prompt` and `situation`, `localizations.ar.checklist` (one string per checklist item) and `localizations.ar.feedback_done`. Example: the preview fixture `#/fixture/writing-response`.

Example (`B1-C04-L01-S13`):

```json
{
 "id": "B1-C04-L01-S13",
 "type": "open_response",
 "activity_type": "AT-35",
 "support_level": "S3",
 "scored": false,
 "critical": false,
 "cta": "Finish lesson",
 "title": "Your challenge",
 "prompt": "Tell Maya your challenge: something you’ve **never** done, something close to it you **have** tried, and what you’d like to do by week six.",
 "situation": "Real or imagined: cooking, a sport, music, a language, drawing…",
 "support": {
  "kind": "frame",
  "text": "I’ve never…\nI’ve tried…\nBy week six, I’d like to…"
 },
 "allow_speech": true,
 "watch_for": [
  {
   "pattern": "\\b(haven't|have not|didn't|don't)\\s+(\\w+\\s+)?never\\b",
   "feedback": "**Never** already means “not ever”, so you don’t need **not**: **I’ve never tried it.**"
  },
  {
   "pattern": "\\b(have|'ve)\\s+never\\s+(go|do|see|make|be|eat|take|write|run|swim|sing|cook|try|play|bake|draw)\\b(?!\\w)",
   "feedback": "After **I’ve never**, use the past participle: **I’ve never tried…**, **I’ve never been…**, **I’ve never made…**"
  },
  {
   "pattern": "\\bI\\s+(have|'ve)\\s+(went|did|saw|ate|took|wrote|sang|swam|ran)\\b",
   "feedback": "After **I’ve**, use the past participle: **been, done, seen, eaten, taken, written, sung, swum, run**."
  }
 ],
 "look_for": [
  {
   "pattern": "\\b(I've|I’ve|I have)\\s+never\\s+\\w+",
   "feedback": "You used **I’ve never…**"
  },
  {
   "pattern": "\\b(I've|I’ve|I have)\\s+(tried|done|made|played|cooked|baked|been|seen|learned|learnt|taken|sung)\\b",
   "feedback": "You used **I’ve + past participle**."
  },
  {
   "pattern": "\\b(I'd|I’d|I would)\\s+like\\s+to\\b|\\bI\\s+want\\s+to\\b",
   "feedback": "You used **I’d like to** or **I want to**."
  }
 ],
 "checklist": [
  "I said something I’ve never done.",
  "I said something close to it that I have tried.",
  "I said what I’d like to do by week six.",
  "After have, I used the past participle (tried, been, made…)."
 ],
 "model": {
  "text": "I’ve never played the piano. I’ve tried a keyboard app on my phone, and I really liked it. By week six, I’d like to play one song for my family.",
  "audio": {
   "text": "I’ve never played the piano. I’ve tried a keyboard app on my phone, and I really liked it. By week six, I’d like to play one song for my family.",
   "speaker": "amina"
  }
 },
 "feedback_done": "Use the self-check below, or compare with an example. You can edit your answer."
}
```

## `word_forms` · Proposed

Groups of related forms (e.g. base → past → participle), each with an example.

| Field | Required | Notes |
|---|---|---|
| `title` | yes |  |
| `intro` | yes (may be null) | The explanation, shown first. |
| `columns` | yes, 2–3 | The last column is highlighted as the target. |
| `groups` | yes, 1–3 | `{label, rows: [{forms, example: {text, audio}}]}` (1–4 rows). |
| `note` | yes (may be null) |  |

Example (`B1-C04-L01-S07`):

```json
{
 "id": "B1-C04-L01-S07",
 "type": "word_forms",
 "activity_type": "AT-11",
 "support_level": null,
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "title": "Have + past participle",
 "intro": "After **have** or **has**, use the **past participle**. Some verbs just add **-ed**. Others change.",
 "columns": [
  "base",
  "past",
  "past participle"
 ],
 "groups": [
  {
   "label": "Regular: add -ed",
   "rows": [
    {
     "forms": [
      "try",
      "tried",
      "tried"
     ],
     "example": {
      "text": "I’ve tried yoga.",
      "audio": {
       "text": "I’ve tried yoga.",
       "speaker": "leo"
      }
     }
    },
    {
     "forms": [
      "cook",
      "cooked",
      "cooked"
     ],
     "example": {
      "text": "I’ve cooked for my family.",
      "audio": {
       "text": "I’ve cooked for my family.",
       "speaker": "leo"
      }
     }
    }
   ]
  },
  {
   "label": "Irregular: learn them",
   "rows": [
    {
     "forms": [
      "see",
      "saw",
      "seen"
     ],
     "example": {
      "text": "I’ve seen that film.",
      "audio": {
       "text": "I’ve seen that film.",
       "speaker": "tariq"
      }
     }
    },
    {
     "forms": [
      "do",
      "did",
      "done"
     ],
     "example": {
      "text": "I’ve done a 5K race.",
      "audio": {
       "text": "I’ve done a 5K race.",
       "speaker": "tariq"
      }
     }
    }
   ]
  }
 ],
 "note": "You’ll meet more irregular ones as you go: **make → made**, **be → been**."
}
```

## `scene_sequence` · Proposed

Contextual presentation of 1–6 short encounters, one at a time on one screen (LX-01): e.g. the same place in the morning, afternoon and evening. Not scored; no answer.

| Field | Required | Notes |
|---|---|---|
| `title` | yes |  |
| `scenes` | yes, 1–6 | `{id, label, cue?, image?, badge?, facts?, lines, localizations?}`. `id` is local to the screen (`morning`). `label` and `cue` (`{text, lang}`, required content) are text outside the picture. `badge: {text}` is a name card drawn by the player. `facts` as on language_card. `lines`: 1–6 dialogue lines `{speaker, text, audio, highlight?}`. `localizations.ar.label`: optional support text. |

**In the player:** Footer: "Next scene" and Back; the last scene shows the screen's CTA. Segments at the top jump to visited scenes, never ahead. "Play the scene" or a line's button; audio never autoplays and is never required; changing scene stops it. A missing picture shows a one-line fallback (labels and cues stay). Visiting is not an answer: nothing is scored or recorded.

Example (`A1-C01-L05-S02`):

```json
{
 "id": "A1-C01-L05-S02",
 "type": "scene_sequence",
 "activity_type": null,
 "support_level": null,
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "title": "One day at the centre",
 "scenes": [
  {
   "id": "morning",
   "label": "Morning",
   "cue": {
    "text": "صباح",
    "lang": "ar"
   },
   "image": {
    "id": "a1-c01-l05-s02-morning",
    "aspect": "3:2",
    "brief": "Same community centre in the morning; Maya greets Leo. The time of day shows through the light, not a clock. No text in the image.",
    "characters": [
     "maya",
     "leo"
    ]
   },
   "lines": [
    {
     "speaker": "maya",
     "text": "Good morning, Leo.",
     "audio": {
      "text": "Good morning, Leo.",
      "speaker": "maya"
     }
    },
    {
     "speaker": "leo",
     "text": "Good morning, Maya.",
     "audio": {
      "text": "Good morning, Maya.",
      "speaker": "leo"
     }
    }
   ]
  },
  {
   "id": "afternoon",
   "label": "Afternoon",
   "cue": {
    "text": "بعد الظهر",
    "lang": "ar"
   },
   "image": {
    "id": "a1-c01-l05-s02-afternoon",
    "aspect": "3:2",
    "brief": "Same community centre in the afternoon; Alex greets Mia. The time of day shows through the light, not a clock. No text in the image.",
    "characters": [
     "alex",
     "mia"
    ]
   },
   "lines": [
    {
     "speaker": "alex",
     "text": "Good afternoon, Mia.",
     "audio": {
      "text": "Good afternoon, Mia.",
      "speaker": "alex"
     }
    },
    {
     "speaker": "mia",
     "text": "Good afternoon.",
     "audio": {
      "text": "Good afternoon.",
      "speaker": "mia"
     }
    }
   ]
  },
  {
   "id": "evening",
   "label": "Evening",
   "cue": {
    "text": "مساء",
    "lang": "ar"
   },
   "image": {
    "id": "a1-c01-l05-s02-evening",
    "aspect": "3:2",
    "brief": "Same community centre in the evening; Leo greets Alex. The time of day shows through the light, not a clock. No text in the image.",
    "characters": [
     "leo",
     "alex"
    ]
   },
   "lines": [
    {
     "speaker": "leo",
     "text": "Good evening, Alex.",
     "audio": {
      "text": "Good evening, Alex.",
      "speaker": "leo"
     }
    },
    {
     "speaker": "alex",
     "text": "Good evening.",
     "audio": {
      "text": "Good evening.",
      "speaker": "alex"
     }
    }
   ]
  }
 ],
 "localizations": {
  "ar": {
   "title": "يوم في المركز"
  }
 },
 "authoring_note": "LX Design Audit v1 (Batch A, 28 Nov 2026): situation → scene_sequence (three encounters, one at a time; Continue after all three). Same six lines and audio; the general context paragraph removed."
}
```

## `pattern_explorer` · Proposed

Guided substitution and contrast (LX-02): choose a fact card to see its fully authored model sentence; optional contrast rows. Not scored; no answer.

| Field | Required | Notes |
|---|---|---|
| `title` | yes |  |
| `intro` | no | One short line. |
| `image` | no (A1-C02) | A picture above the cards; leave it out when the facts already give the context. |
| `layout` | no (A1-C02 review) | `cards` (default) · `profile` (compact name selectors, then the selected person's facts, each with the `lines` whose `fact` names it) · `visitor_card` (one card, a row per model; choosing a row reveals its lines) · `perspective` (both `participants`, the speaker marked "Speaking" and an arrow to the addressee; with 3–4 people or `groups`, the multi-participant form below). |
| `participants` | perspective only | `[{speaker, facts}]`: the people and their fixed facts, the same for every model (models then need no facts). Two-person form (A1-C02 Batch A): exactly two, each with facts. **Multi-participant form (A1-C02 Batch B, proposed):** 2–4 people, facts optional (up to 4, with required `meaning`s), used when there are more than two people, `groups`, an addressee list or a `referent`. |
| `groups` | perspective only (Batch B) | `[{id, members, facts?}]`: explicit group membership, 2–4 members who are participants, each person in one group at most; `facts` only if every member genuinely shares them (the checker rejects a group fact that a member contradicts). Drawn as an outlined "Group · مجموعة" box around the members. |
| `models` | yes, 2–4 | `{id, name?, facts, text + audio | lines, speaker?, addressee?, highlight?, meaning?}`. **Substitution:** one written sentence (`text` + `audio`); every model has the same fact labels, in order. **Profile (A1-C02):** `lines`, 1–4 authored lines `{speaker, text, audio, fact?}` (e.g. a question and its answer; `fact` names the fact label the line expresses, for the profile layout), and an optional card `name`. **Perspective (A1-C02):** `speaker` and `addressee` (cast ids) show who says the model to whom, with an arrow and both names. **Batch B:** `addressee` may be a list (one or more listeners, never the speaker) and `referent` (a list) names who the model is about; the preview draws a compact scene (owner review, 30 Nov 2026): small avatars, group outlines, the speaker ringed, curved arrows to the listeners, the referent with a dashed ring, no visible role badges; the screen reader hears "Maya speaks to Alex about Maya and Mia". With a referent, the speaker's own lines must agree: *we* includes the speaker, *you* is the listeners, *they* is two or more others, *he/she* one other, *I* the speaker. Facts are `{label, meaning?, value, mark?}`; `meaning` is the label's required Arabic gloss (e.g. City / مدينة). `highlight`: parts to mark that no fact names. Never generate a model by replacing words; every audio reads its own text. |
| `contrast` | no, up to 3 | `{label, text, audio, localizations?}`: related sentences side by side, always shown, e.g. Name only / Name + relationship. A model may carry its own `contrast` rows, shown with that model only (e.g. "Also correct: I'm Mia, not Nora." for the Mia card). A row's `localizations.ar.meaning` is an optional Arabic meaning (support text only). |
| `note` | no | One self-check line, e.g. punctuation. |

**In the player:** Fact cards are a radio group; the chosen model's marks follow its facts (shape and a legend in words). Profile lines show each speaker's avatar and name, with "Play all". Switching models stops audio. Trying every model unlocks Continue; choosing is never an answer and no model appears in later unsupported recall.

Example (`A1-C01-L03-S13`):

```json
{
 "id": "A1-C01-L03-S13",
 "type": "pattern_explorer",
 "activity_type": "AT-11",
 "support_level": "S1",
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "title": "Change the friend",
 "models": [
  {
   "id": "leo",
   "facts": [
    {
     "label": "Friend",
     "value": "Leo",
     "mark": "Leo"
    }
   ],
   "text": "This is my friend, Leo.",
   "meaning": "هذا صديقي ليو.",
   "audio": {
    "text": "This is my friend, Leo.",
    "speaker": "maya"
   },
   "contrast": [
    {
     "label": "Name only",
     "text": "This is Leo.",
     "audio": {
      "text": "This is Leo.",
      "speaker": "maya"
     },
     "localizations": {
      "ar": {
       "label": "الاسم فقط"
      }
     }
    },
    {
     "label": "Name + relationship",
     "text": "This is my friend, Leo.",
     "audio": {
      "text": "This is my friend, Leo.",
      "speaker": "maya"
     },
     "localizations": {
      "ar": {
       "label": "الاسم وعلاقة الصداقة"
      }
     }
    }
   ]
  },
  {
   "id": "mia",
   "facts": [
    {
     "label": "Friend",
     "value": "Mia",
     "mark": "Mia"
    }
   ],
   "text": "This is my friend, Mia.",
   "meaning": "هذه صديقتي ميا.",
   "audio": {
    "text": "This is my friend, Mia.",
    "speaker": "maya"
   },
   "contrast": [
    {
     "label": "Name only",
     "text": "This is Mia.",
     "audio": {
      "text": "This is Mia.",
      "speaker": "maya"
     },
     "localizations": {
      "ar": {
       "label": "الاسم فقط"
      }
     }
    },
    {
     "label": "Name + relationship",
     "text": "This is my friend, Mia.",
     "audio": {
      "text": "This is my friend, Mia.",
      "speaker": "maya"
     },
     "localizations": {
      "ar": {
       "label": "الاسم وعلاقة الصداقة"
      }
     }
    }
   ]
  }
 ],
 "authoring_note": "LX Design Audit v1 (Batch A, 28 Nov 2026): notice → pattern_explorer. Two authored models chosen by Friend cards (explore both to continue) and a name-only / name + relationship contrast. No score. Owner review of LX Batch A (29 Nov 2026): the contrast rows follow the selected friend; each row is written out with its own audio."
}
```

## `matching` · Proposed

Match two lists, e.g. new words to their meanings (recognition, not recall).

| Field | Required | Notes |
|---|---|---|
| `title` | yes (may be null) |  |
| `prompt` | yes |  |
| `left` | yes, 2–6 | `{id, text, lang?, audio?}`. Ids are lowercase (`egypt`). With audio, tapping the item plays it. |
| `right` | yes, same number | `{id, text, lang?}`. `lang: "ar"` for Arabic text. No two right items with the same text, and no item matched to its own text. |
| `pairs` | yes | `[left id, right id]` for every left item; one-to-one. |
| `feedback_success` | yes | Shown when every pair is right. |
| `feedback_retry` | yes | Shown when some pairs are wrong; those come apart to try again. |

**In the player:** Tap one item on each side to pair them (no dragging); tap a paired item to undo. Both columns are shuffled, never in matching order. **Check** grades the whole set as one answer; right pairs lock in. First-try correct only if every pair was right on the first check.

Example (`A1-C01-L05-S06`):

```json
{
 "id": "A1-C01-L05-S06",
 "type": "matching",
 "activity_type": null,
 "support_level": "S1",
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "title": "Match the times",
 "prompt": "Match each word to its Arabic meaning. Tap a word to hear it.",
 "left": [
  {
   "id": "morning",
   "text": "morning",
   "audio": {
    "text": "morning",
    "speaker": "narrator"
   }
  },
  {
   "id": "afternoon",
   "text": "afternoon",
   "audio": {
    "text": "afternoon",
    "speaker": "narrator"
   }
  },
  {
   "id": "evening",
   "text": "evening",
   "audio": {
    "text": "evening",
    "speaker": "narrator"
   }
  }
 ],
 "right": [
  {
   "id": "morning-ar",
   "text": "صباح",
   "lang": "ar"
  },
  {
   "id": "afternoon-ar",
   "text": "بعد الظهر",
   "lang": "ar"
  },
  {
   "id": "evening-ar",
   "text": "مساء",
   "lang": "ar"
  }
 ],
 "pairs": [
  [
   "morning",
   "morning-ar"
  ],
  [
   "afternoon",
   "afternoon-ar"
  ],
  [
   "evening",
   "evening-ar"
  ]
 ],
 "feedback_success": "Well done!",
 "feedback_retry": "Try the remaining pairs.",
 "authoring_note": "Recognition after the two sets; the spoken recall S07–S09 follows. Meanings are taught in S03–S05.",
 "localizations": {
  "ar": {
   "prompt": "طابِق كل كلمة مع معناها بالعربية. اضغط على الكلمة لتسمعها."
  }
 }
}
```

### Guided exchange: audio-only reply (Chapter 3 preview extension, 5 Dec 2026)

Opt-in character turn `audio_only: true` conceals the written line and accessible audio label until the next required learner turn is resolved. It can be replayed normally or slowly; the answer control unlocks after completed playback. Optional `learner.transcribe: true` on that next turn makes the input typing-only. A board `reveal` on the audio-only line is deferred until the learner's response resolves. Wrong replies do not reveal it. Explicit “Show words with help” or ordinary skip reveals the line and marks the turn skipped, with board value assisted and no first-try credit. No speech or listening mastery claim; no checkpoints or scored screens. No phrase bank, answer-containing instructions/hints, or branches on the hidden reply's learner turn. This is a preview capability, not yet ported to the main app. Actual audio, browser regression and accessibility remain required before acceptance.

## `form_completion` — complete and review a fictional form (preview)

Owner-approved L09 v1.1. Common screen fields plus title, prompt, form_title, mode (edit or review). Edit has 1–6 fields with id, label, required meaning, kind (name/age/phone/email/address), answer, optional initial and audio; optional reference (title, labelled rows, collapsible), check_label. Correct fields lock; wrong ones stay editable; assistance is available after two checks or failed playback, and recorded separately. Audio unlocks only its own field after successful playback. No visible transcript before correct/assisted resolution. Review has sources (earlier completed listening form screen IDs), no embedded answers; read session records only. Continue waits until all fields resolve; completion is submitted, not a graded correct answer or streak. Session-only; no persistence or real personal data. A `language_card.name_example` (parts, marked zero-based indices) permits a name illustration without adding an audio example or slow button. Existing screens unaffected. Do not use forms in checkpoints until assessment contract separately approved. Exact form matcher normalizes Arabic/Persian digits, phone spacing/hyphens, email case and surrounding whitespace, and name/address case and punctuation per prototype. CI field cases use screenId#fieldId, accept/none arrays. Browser and real audio review still required.
