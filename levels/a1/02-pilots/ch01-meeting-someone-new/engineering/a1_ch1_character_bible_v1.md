# A1 Chapter 1 — Character Bible v1

## Status

**APPROVED CHARACTER DIRECTION — READY FOR JSON AUTHORING**

This file defines the recurring Chapter 1 cast used for:

- learner-facing illustrations
- dialogue speakers
- TTS voice assignment
- speaking prompts
- scripted conversation practice
- checkpoint conversation

The purpose is consistency.

Do not create a new named character for every screen.

---

# 1. Cast Principles

Chapter 1 uses:

- **4 recurring named characters**
- **1 narrator voice**

The core named cast is:

1. Maya
2. Leo
3. Alex
4. Mia

Use additional names only when a genuinely new name is required as the information being tested, for example:

- a listening-for-name item
- a retry variation

Even then, prefer reusing the core cast whenever possible.

---

# 2. Shared Visual Style

All Chapter 1 characters should belong to one consistent illustration system.

## Style Direction

> Modern editorial learning-app illustration, friendly young adults, clean shapes, warm expressions, subtle depth, polished but not childish.

## Character Proportions

- realistic-to-stylised adult proportions
- not chibi
- not cartoonishly oversized heads
- no hyper-realistic rendering

## Expressions

Default:
- friendly
- attentive
- relaxed

Avoid exaggerated emotions unless the language task requires them.

## Clothing

Use simple contemporary everyday clothing.

Avoid:
- visible brand logos
- text-heavy clothing
- culturally stereotyped costumes
- highly seasonal fashion that makes visual reuse difficult

## Backgrounds

Keep environments simple.

Useful Chapter 1 settings:
- classroom entrance
- course lobby
- learning centre hallway
- simple social common area

Characters must remain visually recognisable even when backgrounds change.

---

# 3. Character ID Rules

Canonical IDs:

```text
maya
leo
alex
mia
narrator
```

These IDs are stable.

Use the IDs in:

- JSON `speaker`
- image `characters`
- scripted conversation `characters`
- analytics where speaker identity matters

Do not rename an ID later because the display name changes.

---

# 4. Maya

## Identity

```yaml
id: maya
display_name: Maya
```

## Chapter Role

Maya is the **primary recurring learner/model character**.

She is used early enough that learners recognise her across multiple screens.

Typical functions:
- models greetings
- asks/answers names
- appears in Lesson 2 dialogue
- appears in Lesson 3 practice conversation

## Personality Direction

- warm
- confident but not dominant
- friendly
- patient
- concise

Maya should feel easy to talk to for a beginner.

## Visual Description

Young adult woman.

Key visual identifiers:
- medium-length dark wavy hair
- warm medium skin tone
- simple teal or blue-green top/jacket
- small neutral accessories only
- open friendly posture

Keep the hairstyle and core clothing colour family stable across Chapter 1.

## Illustration Behaviour

Common poses:
- friendly wave
- relaxed conversation
- small open-hand introduction gesture

Avoid relying on gestures to communicate the answer.

## Voice Description

TTS direction:

> Warm young-adult feminine voice, clear and friendly, moderate pace, neutral international/British-compatible English delivery, no exaggerated acting.

## Speaking Style

At A1:
- short sentences
- clear pauses between turns
- natural contractions
- no unnecessary idioms

## Allowed Example Lines

- Hi. I'm Maya.
- What's your name?
- Nice to meet you.
- This is my friend, Leo.
- See you later.

## Do Not Give Maya

- country/age/job information in Chapter 1
- extended small talk
- phone/email details
- advanced reactions

---

# 5. Leo

## Identity

```yaml
id: leo
display_name: Leo
```

## Chapter Role

Leo is Maya's classmate/friend.

Typical functions:
- models response language
- is introduced by Maya
- responds when the learner reacts to an introduction
- appears in short listening and dialogue examples

## Personality Direction

- relaxed
- approachable
- slightly quieter than Maya
- friendly

## Visual Description

Young adult man.

Key visual identifiers:
- short dark brown hair
- light-to-medium warm skin tone
- simple navy or muted blue top
- clean casual style

Keep his silhouette visibly distinct from Alex.

## Illustration Behaviour

Common poses:
- listening
- smiling
- small greeting gesture
- standing next to Maya during introductions

## Voice Description

TTS direction:

> Friendly young-adult masculine voice, clear, relaxed, moderate pace, neutral international/British-compatible English delivery.

## Speaking Style

Very concise in Chapter 1.

## Allowed Example Lines

- Hi.
- I'm Leo.
- Nice to meet you.
- Goodbye.

## Role Rule

When Maya introduces Leo:

> **Leo must speak Leo's response.**

Maya must not respond on Leo's behalf.

---

# 6. Alex

## Identity

```yaml
id: alex
display_name: Alex
```

## Chapter Role

Alex is the primary **checkpoint/conversation partner**.

Using Alex for the checkpoint separates:
- practice familiarity with Maya
from:
- transfer to a different conversation partner

The language task remains familiar while the surface character changes.

## Personality Direction

- calm
- welcoming
- straightforward
- supportive without overhelping

## Visual Description

Young adult man.

Key visual identifiers:
- short curly dark hair
- medium-to-deep warm skin tone
- muted rust, burgundy, or warm neutral overshirt
- simple light shirt underneath

Distinct from Leo through:
- hairstyle
- clothing colour family
- face shape/silhouette

## Illustration Behaviour

Common poses:
- facing learner
- greeting
- listening to learner
- looking toward Mia during an introduction

## Voice Description

TTS direction:

> Calm young-adult masculine voice, clear articulation, slightly different timbre from Leo, moderate pace, neutral international/British-compatible English delivery.

## Allowed Example Lines

- Hi. I'm Alex.
- What's your name?
- Nice to meet you.
- See you later.

## Checkpoint Rule

Alex must not introduce Mia if the checkpoint is testing the learner's ability to introduce another person.

Instead, the scenario should create a reason for the **learner** to introduce Mia.

---

# 7. Mia

## Identity

```yaml
id: mia
display_name: Mia
```

## Chapter Role

Mia is used primarily as:

- the learner's friend in the checkpoint introduction task
- a supporting character in visual scenarios

Her role helps assess:

> **This is my friend, Mia.**

## Personality Direction

- friendly
- attentive
- minimal speaking role

## Visual Description

Young adult woman.

Key visual identifiers:
- shoulder-length straight or softly curled dark hair
- light-to-medium olive/warm skin tone
- soft purple/lilac clothing accent
- simple casual style

Keep her visually distinct from Maya through:
- hairstyle
- purple colour family
- facial/silhouette details

## Illustration Behaviour

Common poses:
- standing beside learner/avatar position
- smiling while being introduced
- small greeting response

## Voice Description

TTS direction:

> Friendly young-adult feminine voice, slightly softer/lighter than Maya, clear moderate pace, neutral international/British-compatible English delivery.

## Allowed Example Lines

- Hi.
- Nice to meet you.
- Goodbye.

## Checkpoint Rule

If the learner says:

> This is my friend, Mia.

the next social response must belong to the correct character according to the scenario.

---

# 8. Narrator

## Identity

```yaml
id: narrator
display_name: Narrator
```

## Role

Used for:

- isolated target-phrase audio
- pronunciation models when a character voice is unnecessary
- instructions only when spoken instructions are enabled
- comparison cards
- vocabulary/phrase models

## Voice Description

TTS direction:

> Neutral, warm, very clear adult voice, calm teaching tone, moderate pace, consistent across the entire A1 level if possible.

## Narrator Rule

Do not use the narrator when a dialogue line naturally belongs to a named character.

Example:

Good:

```text
Maya: Hi. I'm Maya.
```

Not:

```text
Narrator: Hi. I'm Maya.
```

unless the phrase is being presented as an isolated language model rather than a real character line.

---

# 9. Character Usage by Lesson

## Lesson 1 — Saying Hello

Primary:
- Maya
- Leo

Use them for:
- opening/situation
- greeting listening
- name introduction models
- controlled speaking prompts

Avoid introducing extra named models such as:
- Salma
- Noah
- Hana
- Adam
- Rami
- Mira
- Yusuf
- Ava
- Nina
- Omar

Those names from previous drafts are superseded for runtime content.

---

## Lesson 2 — Asking Someone's Name

Primary:
- Maya
- Leo

Use one consistent dialogue:

> Maya: Hi. I'm Maya. What's your name?  
> Leo: I'm Leo.  
> Maya: Nice to meet you.  
> Leo: Nice to meet you.

Speaking prompts may still ask the learner to interact with:
- Maya
or
- Leo

Do not claim the learner is meeting Maya "for the first time" after Maya has already appeared in the learning journey.

---

## Lesson 3 — Meeting a New Person

Primary:
- Maya
- Leo

Maya may introduce Leo:

> Maya: This is my friend, Leo.

Learner responds.

Then:

> Leo: Nice to meet you.

Closing language can use either character.

Scripted conversation practice:
- Maya
- Leo

---

## Lesson 4 — Checkpoint

Primary:
- Alex
- Mia

Recommended scenario:

Alex is a new person.

Mia is presented as the learner's friend through the visual/task setup.

Flow:

> Alex: Hi. I'm Alex. What's your name?

Learner:
> gives name

Visual/task cue:
> Introduce Mia.

Learner:
> This is my friend, Mia.

Alex:
> Nice to meet you, Mia.

Mia:
> Nice to meet you.

Alex:
> See you later.

Learner:
> closes

This creates transfer:
- same Chapter 1 language
- new conversation partner
- productive introduction assessed

---

# 10. Retry Variations

Avoid creating an entirely new cast for every retry.

## Preferred Retry Strategy

Change:
- interaction wording slightly
- visual arrangement
- greeting choice

Keep:
- stable characters

Example practice retry:
- Maya + Leo remain the characters

Example checkpoint retry:
- Alex + Mia remain the characters

This reduces:
- voice switching
- illustration burden
- speech-recognition variability
- learner cognitive load

## Optional Future Variation

Only after the pilot proves stable may a small secondary cast be added for variation.

Not needed for Chapter 1 v1.

---

# 11. Voice Assignment Contract

Engineering selects the exact TTS voice identifiers.

Content provides the **voice identity requirements**.

Once an exact voice is assigned:

```yaml
character_id:
tts_voice_id:
normal_rate:
slow_rate:
```

store it in runtime/configuration and do not switch the character's voice between screens.

## Rate Direction

Normal:
- natural moderate pace

Slow:
- perceptibly slower but not distorted
- used only when learner requests slow playback

Do not author separate unnatural "slow English" text.

Use the same text with playback/rate variation.

---

# 12. Visual Asset Naming

Suggested character reference assets:

```text
characters/
├── maya/
│   ├── maya-reference-front.png
│   ├── maya-reference-3q.png
│   └── maya-expression-sheet.png
├── leo/
├── alex/
└── mia/
```

Lesson illustrations should reference the same visual identities.

Example:

```text
a1-c01-l03-s02-maya-introduces-leo.png
```

Image metadata:

```yaml
characters:
  - maya
  - leo
```

---

# 13. Character Consistency Checklist

Before approving an illustration:

- [ ] correct character IDs used
- [ ] hairstyle matches reference
- [ ] clothing colour family matches reference
- [ ] approximate age presentation is consistent
- [ ] no character changes ethnicity/appearance between screens
- [ ] no new unexplained named character
- [ ] body language fits the scenario
- [ ] no text embedded inside illustration
- [ ] visual does not give away an assessment answer unnecessarily

Before approving audio:

- [ ] correct speaker ID
- [ ] same TTS voice used for that character
- [ ] pace is A1-appropriate
- [ ] wording exactly matches JSON
- [ ] no character speaks another character's line

---

# 14. Runtime Character Object Recommendation

When Chapter JSON is authored, use a compact shared cast object such as:

```json
{
  "id": "maya",
  "name": "Maya",
  "visual_role": "Primary recurring learner/model character",
  "visual_brief": "Young adult woman with medium-length dark wavy hair, warm medium skin tone, and a teal/blue-green casual top. Friendly, open posture.",
  "voice_brief": "Warm young-adult feminine voice, clear and friendly, moderate pace.",
  "tts_voice_id": null
}
```

The final production JSON must not ship with unresolved required fields.

If `tts_voice_id` is supplied by engineering configuration rather than content JSON, remove that field from the content object instead of storing `null`.

---

# 15. Superseded Draft Names

The following one-off names from earlier Chapter 1 drafts should not be used in the v1 runtime content unless a later explicit content decision restores one:

- Salma
- Noah
- Hana
- Adam
- Rami
- Mira
- Yusuf
- Ava
- Omar
- Nina
- Dina
- Sara
- Ben
- Liam
- Eva
- Nora
- Lina
- Rana
- Max
- Daniel
- David
- Sam

This is not because the names are unsuitable.

It is to preserve:
- visual continuity
- voice continuity
- simpler asset production
- cleaner beginner experience

---

# 16. Approved Chapter 1 Cast

Final Chapter 1 v1 cast:

| ID | Name | Main function |
|---|---|---|
| `maya` | Maya | primary model / practice partner |
| `leo` | Leo | Maya's friend / response model |
| `alex` | Alex | checkpoint partner |
| `mia` | Mia | learner's friend / introduction target |
| `narrator` | Narrator | isolated teaching/model audio |

**Character Bible v1: APPROVED FOR JSON AUTHORING**

---

# 17. Next Step

Author:

> **`a1_ch1_lesson_01.json` — Saying Hello**

using:

1. locked A1 syllabus
2. engineering decision response
3. defect fix log
4. this Character Bible
5. engineering JSON schema requirements

Lesson 1 JSON should be the first machine-readable content artifact.

After it is authored, validate:
- JSON syntax
- screen IDs
- scope
- all choice feedback
- all spoken-line audio objects
- accepted/near-miss patterns for speaking
- image briefs
- British learner-facing spelling
