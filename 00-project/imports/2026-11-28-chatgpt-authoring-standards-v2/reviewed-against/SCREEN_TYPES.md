# Screen types for LanguaCinema lessons

Generated 2026-11-28 by `tools/build_screen_types_doc.py` (field lists from the app validator and `tools/proposed_lc_extensions.ts`; examples are real screens from the current lessons). Don't edit by hand.

**App** types are in the app's `lc-lesson/0.2` validator. **Proposed** types and fields are additions the preview renders; the owner will add them to the app later. A new type can be proposed when a lesson needs it (see `prompts/review_lesson.md`).

**Status (28 Nov 2026):** the proposed contracts used by the reference lessons (A1-C01-L01 and A1-C02-L01, v1.0 in `00-project/reference-lessons/`) are final for the preview: groups, matching, `localizations`, `cue`, `role`, `highlight`, `lead_first`, notice labels, `recap` and `target_language.supporting`. The standalone preview is the content-development environment; the main-app work is a deferred backlog (`00-project/plans/ENGINE_IMPROVEMENTS_FOR_APP.md`).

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

A group never merges answers: every screen keeps its id and is recorded on its own.

### Arabic and English: three kinds of content

- **Target language:** English targets, audio, answers and patterns. Never translated.
- **Required content:** anything needed to answer, in base fields: Arabic meanings on language cards, recall cues (`cue`), Arabic options, matching items. Always shown.
- **Optional support (proposed):** `"localizations": {"ar": {"prompt": "استمع واختر."}}` for guidance fields only (title, subtitle, context, situation, goal, prompt, secondary_text, note, explanation, intro). Shown under the English as its own right-to-left line when the learner's support language is Arabic; hidden when it is off. **Support text off must never hide what an answer needs:** the checker requires every Arabic option or matching item to be taught earlier in required content, and `meaning` can't be support text.

Don't join languages in one string ("English · Arabic"); the checker flags it.

**Audio:** every spoken line is `{text, audio: {text, speaker}}`. The speaker is a character id from the chapter cast, or `narrator`, and the audio text should read the shown text.

**Images:** `{id: "<screen id lowercase>-<slug>", aspect: "3:2"|"1:1", brief: "… No text in the image.", characters: [...]}`. Images are deferred; the brief is for later artwork.

**Answer patterns** (`accepted`, `near_misses.pattern`): `(a|b)` for alternatives, `[optional words]`, and slots `{name} {place} {language} {age} {phone} {email}`. Case and punctuation are ignored. The matcher does **not** expand I've, haven't, hasn't or didn't, so write `(I've|I have)`. `[,]` is not allowed, because punctuation is ignored anyway.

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
| `ai_conversation` | App | Plays the scenario named by scenario_id (scripted; not a live AI). | yes |
| `checkpoint_intro` | App | The cover of a checkpoint lesson. | no |
| `reply_choice` | Proposed | Reply to a character in conversation; the character reacts to your reply. | yes |
| `open_response` | Proposed | Personal speaking or writing; never graded. | yes (first submission) |
| `word_forms` | Proposed | Groups of related forms (e.g. base → past → participle), each with an example. | no |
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

**In the player:** Chat bubbles, one side per speaker. Play all, or tap a line.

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
| `image` | no |  |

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
| `phrases` | yes, 1–8 | `{text, audio}`. |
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
| `examples` | yes, 1–4 | `{text, audio, highlight?, label? (proposed)}`. |
| `check` | no | As for comparison. Don't make the answer visible in the examples; an audio stimulus works well. |
| `image` | no |  |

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
| `stimulus` | no | `{audio}` (listening) or `{text}`. |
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
| `cue` | no (proposed) | `{text, lang?}`: what to recall, shown large on its own, e.g. `{"text": "البرازيل", "lang": "ar"}` with the prompt "Say it in English." Required content. Must not itself be an accepted answer. |
| `role` | no (proposed) | `{facts: [{label, value}]}` (1–4), e.g. Name: Leo. See guided_exchange. |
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
| `role` | no (proposed) | `{facts: [{label, value}]}` (1–4 short facts), e.g. `[{"label": "Country", "value": "Japan"}]`. A role card that stays on screen at every learner turn. Facts only: the checker rejects a card that contains an expected answer. |
| `phrase_bank` | no | Screen-wide phrase chips. |
| `turns` | yes | Character turn `{speaker, text, audio}` or learner turn `{learner: {move, required, accepted, near_misses, feedback_no_match, branches?, phrases? (proposed)}}`. |
| `feedback_success` | no | Name the skills shown. |
| `text_fallback` | no |  |
| `allow_retry` | no |  |

**In the player:** Hint after a miss; "Skip this line" after 2 misses.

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

Plays the scenario named by scenario_id (scripted; not a live AI).

| Field | Required | Notes |
|---|---|---|
| `scenario_id` | yes | The scenario: situation, learner_role, goal, characters, turns, success criteria, rubric. |

**In the player:** Assessed in checkpoints: support used per required turn feeds the can-do score.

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

**In the player:** Shows "Saved · not graded", spotted language, tips, the self-check and an optional example.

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

Example (`A1-C02-L01-S29A`):

```json
{
 "id": "A1-C02-L01-S29A",
 "type": "matching",
 "activity_type": null,
 "support_level": "S1",
 "scored": false,
 "critical": false,
 "cta": "Continue",
 "title": "Match the countries",
 "prompt": "Match each country to its Arabic name. Tap a word to hear it.",
 "localizations": {
  "ar": {
   "prompt": "طابِق كل بلد مع اسمه بالعربية. اضغط على الكلمة لتسمعها."
  }
 },
 "left": [
  {
   "id": "egypt",
   "text": "Egypt",
   "audio": {
    "text": "Egypt",
    "speaker": "narrator"
   }
  },
  {
   "id": "brazil",
   "text": "Brazil",
   "audio": {
    "text": "Brazil",
    "speaker": "narrator"
   }
  },
  {
   "id": "japan",
   "text": "Japan",
   "audio": {
    "text": "Japan",
    "speaker": "narrator"
   }
  }
 ],
 "right": [
  {
   "id": "egypt-ar",
   "text": "مصر",
   "lang": "ar"
  },
  {
   "id": "brazil-ar",
   "text": "البرازيل",
   "lang": "ar"
  },
  {
   "id": "japan-ar",
   "text": "اليابان",
   "lang": "ar"
  }
 ],
 "pairs": [
  [
   "egypt",
   "egypt-ar"
  ],
  [
   "brazil",
   "brazil-ar"
  ],
  [
   "japan",
   "japan-ar"
  ]
 ],
 "feedback_success": "All right: Egypt = مصر, Brazil = البرازيل, Japan = اليابان.",
 "feedback_retry": "Some pairs aren’t right yet. Tap a word to hear it, then try those again.",
 "authoring_note": "Engine spec v1 (ENG-04): recognition after the set is presented, before cued recall. Adds recognition; replaces nothing. Valid in Arabic support mode only (the right side is the Arabic meaning)."
}
```
