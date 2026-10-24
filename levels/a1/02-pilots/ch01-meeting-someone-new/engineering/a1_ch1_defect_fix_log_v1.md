# A1 Chapter 1 — Defect Fix Log v1

## Status

**APPROVED CONTENT CORRECTION PLAN — APPLY BEFORE JSON AUTHORING**

This document resolves the Chapter 1 defects identified in the engineering review.

It covers:

- S1–S9 scope defects
- Q1–Q8 quality defects
- every INT activity that was dropped or silently changed in LE

The corrected Chapter 1 JSON must follow this log.

---

# 1. Correction Principles

The following rules govern every fix.

1. **Locked Chapter 1 scope wins.**
2. Distractors must be natural English, not nonsense.
3. Untaught language must not be required for comprehension.
4. The smallest complete Chapter 1 learning journey is preferred.
5. Optional/receptive items are not forced into lessons merely to satisfy a list.
6. The recurring cast should remain small.
7. The checkpoint must assess the actual canonical can-do.
8. JSON will become the runtime source of truth after approval.

---

# 2. Scope Defects — S1 to S9

| ID | Decision | Exact correction |
|---|---|---|
| **S1** | **FIX** | Remove all out-of-scope distractors such as `What's your phone number?` and `See you yesterday.` Replace them only with natural Chapter 1 language already met by that point. |
| **S2** | **FIX** | Remove options requiring `age`, `job`, `phone number`, `live`, etc. Comprehension checks will contrast only Chapter 1 meanings/functions. |
| **S3** | **FIX** | Remove learner-facing `his/her` prompts. Use neutral wording such as `What is the person's name?` and `You meet Sam. Ask the person's name.` |
| **S4** | **REMOVE "too"** | Do not teach `too` in Chapter 1. Replace every `Nice to meet you too.` with `Nice to meet you.` |
| **S5** | **FIX ORDER** | L1 greeting cards will not use `I'm...` before it is taught. Early examples become greeting-only. `I'm...` appears only after the name phrase teaching screen. |
| **S6** | **FIX** | Remove `See you` / `See you later` from distractors before Lesson 3. Use only already-met language. |
| **S7** | **TEACH** | Add productive `Goodbye.` in Lesson 3 closing language. Accept `Goodbye`, `See you`, and `See you later` as valid closing language after the closing screen. |
| **S8** | **REDUCE RUNTIME EXPOSURE** | Do not force all draft exposure items into Chapter 1. Keep `classmate` as light receptive context language. Remove `you're`, `first name`, `last name`, and `welcome` from the Chapter 1 learner-experience/runtime exposure lists for the pilot. Do not assess them. The locked syllabus remains unchanged; this is a pilot-content selection decision for optional Explore language. |
| **S9** | **ADD MINIMAL EVIDENCE** | Add one explicit reading check and one minimal typed-name task. Reading remains light. Writing is limited to typing a name in a simple introduction; no sentence-writing expansion. |

---

# 3. Detailed Scope Fixes

## S1 — Out-of-Scope Distractors

### Remove

- `What's your phone number?`
- `See you yesterday.`

### Replacement Principle

At each screen, all options must use language already met at that point.

### Corrected Example — Responding to an Introduction

Stimulus:

> This is my friend, Leo.

Options:

- `Nice to meet you.` — correct
- `What's your name?` — natural English, wrong function here
- `I'm Maya.` — natural English, wrong function here

All three are grammatical and in scope.

---

## S2 — Untaught Meaning in Comprehension Options

### Remove

Examples such as:

- Leo's age
- where Leo lives
- Dina's phone number
- Dina's job

The learner should not have to understand future-chapter vocabulary to answer a Chapter 1 listening question.

### Corrected Comprehension Check

Dialogue:

> Maya: Hi. I'm Maya. What's your name?  
> Leo: I'm Leo.

Prompt:

> What does Maya ask for?

Options:

- Leo's name — correct
- a greeting
- an introduction

If `introduction` is judged too abstract for the learner-facing interface, use a more concrete functional format:

> Which line asks for a name?

Options:

- `What's your name?` — correct
- `Nice to meet you.`
- `I'm Leo.`

**Preferred implementation:** the second format.

It tests the Chapter 1 language directly and avoids meta-vocabulary.

---

## S3 — Premature `his / her`

### Remove

- `What's his name?`
- `Ask Eva her name.`

### Replace

Checkpoint listening:

> **What is the person's name?**

Speaking prompt:

> **You meet Sam. Ask the person's name.**

or, where visual context is enough:

> **Ask the name.**

No productive `his / her` is introduced.

---

## S4 — `Nice to meet you too`

### Decision

**Remove `too` everywhere.**

Reason:

- not needed to achieve the Chapter 1 can-do
- not explicitly taught
- adding a whole teaching screen only to justify `too` adds unnecessary load

### Canonical Chapter 1 exchange

> Maya: Nice to meet you.  
> Leo: Nice to meet you.

The repeated phrase is natural enough for beginner teaching and keeps the scope clean.

---

## S5 — `I'm` Used Before Teaching

### Corrected Lesson 1 Order

1. situation with greetings only
2. teach `Hello`
3. teach `Hi`
4. listening check for greetings
5. teach `I'm...` / `My name is...`
6. notice `I'm`
7. controlled speaking
8. personal use

### Corrected Early Examples

`Hello` card:

> Hello.

Example:
> Hello!

`Hi` card:

> Hi.

Example:
> Hi!

Do not use:

> Hello. I'm Hana.

until the learner has met `I'm`.

---

## S6 — Closing Language Used Too Early

Before Lesson 3, remove:

- `See you.`
- `See you later.`
- `Goodbye.`

from distractors and feedback.

### Example — L2 Natural Response

Prompt:

> What's your name?

Options:

- `I'm Maya.` — correct
- `Hello.` — natural but does not answer
- `Nice to meet you.` — natural but does not answer

All language has already been met.

---

## S7 — `Goodbye`

### Decision

Teach it.

### Lesson Placement

Lesson 3 — closing section.

Teach together as:

> **Goodbye.**  
> **See you.**  
> **See you later.**

Because the proposed `phrase_set` schema allows a maximum of two phrases, use:

1. one `language_card` for `Goodbye.`
2. one `phrase_set` for `See you.` / `See you later.`

### Learner Explanation

For `Goodbye`:

> Use this to finish a conversation.

For `See you / See you later`:

> Friendly ways to finish a conversation.

### Checkpoint Acceptance

Accept:

- Goodbye.
- See you.
- See you later.

No ranking is required.

---

## S8 — Unused Exposure List

### Items Reviewed

- `you're`
- `first name`
- `last name`
- `welcome`
- `classmate`

### Pilot Decision

#### Keep as light receptive context

`classmate`

Use naturally in a situation setup:

> You meet a new classmate.

Do not test the word `classmate`.

#### Remove from Chapter 1 runtime exposure list

- `you're`
- `first name`
- `last name`
- `welcome`

### Reason

They are not necessary for the Chapter 1 can-do.

Forcing them into the pilot would increase language load without improving the communicative journey.

`first name` and `last name` fit naturally in Chapter 3 personal details/forms.

`you're` does not need explicit exposure in Chapter 1.

`welcome` can be encountered later in a context where it has a real communicative role.

### Important

This does **not** rewrite the locked canonical syllabus.

It means optional Explore/receptive items are not automatically required in the runtime pilot.

The LE and JSON must stop claiming these items are explicitly exposed in Chapter 1.

---

## S9 — Reading and Writing Evidence

### Reading

Add one explicit reading-based check in Lesson 2.

Example:

Prompt:

> **Which line asks for a name?**

Options:

- `What's your name?` — correct
- `Nice to meet you.`
- `I'm Leo.`

This provides basic reading evidence using only taught language.

### Writing

Add one minimal typed-name task in Lesson 1 after `I'm...` has been taught.

Learner sees:

> Complete the introduction.

> I'm ______.

Learner types any real or imaginary name.

Accepted:
- any valid non-empty `{name}` slot

Feedback:

> Good. You wrote your name in the introduction.

### Scope

This is **micro-writing only**.

Do not expand Chapter 1 into:
- spelling instruction
- forms
- email/phone
- sentence writing

### Engineering Mapping Note

The current app already has a fill-in-the-blank exercise renderer, but the proposed Chapter 1 screen-schema table does not expose a dedicated typed/fill-blank screen type.

For JSON authoring, engineering should map this screen to the existing fill-in-the-blank capability.

If the schema is not extended before JSON import, add an `authoring_note` identifying that mapping requirement rather than dropping the writing evidence.

---

# 4. Quality Defects — Q1 to Q8

| ID | Decision | Exact correction |
|---|---|---|
| **Q1** | **FIX ALL DISTRACTORS** | Remove every ungrammatical/nonsense option. Wrong answers must be natural English, in scope, and wrong because of meaning/function—not broken grammar. |
| **Q2** | **REMOVE RISING-INTONATION TEACHING** | Do not teach `What's your name?` with a required rise. Focus on `What's` as a smooth chunk and stress on **name**. Intonation remains exposure only. |
| **Q3** | **REMOVE FALSE RANKING** | Do not ask which of `I am Maya` / `I'm Maya` is “more natural”. Teach that `I'm` is the short form; both are valid. |
| **Q4** | **FIX SPEAKER OWNERSHIP** | The introduced character answers the learner. Maya/Alex may introduce; Leo/Mia responds. Every scripted turn carries an explicit speaker. |
| **Q5** | **SHUFFLE REORDER ITEMS** | Checkpoint word-order tiles must be displayed shuffled, while `correct_orders` stores the target order. |
| **Q6** | **REDUCE CAST** | Use a small recurring cast defined in the Character Bible. Stop introducing new names on nearly every screen. Other names appear only when the name itself is the listening/variation target. |
| **Q7** | **ASSESS INTRODUCING** | Keep the locked can-do. Modify the checkpoint Can-Do scenario so the learner must introduce another person. Do not weaken the completion claim. |
| **Q8** | **RESTORE LISTENING CHECK** | Restore a true listening-recognition screen in Lesson 1 after the greeting input. |

---

# 5. Detailed Quality Fixes

## Q1 — Natural Distractors Only

### Remove permanently

- `Hi is name.`
- `What's later?`
- `See my friend.`
- `I'm a coffee.`

### Distractor Standard

Every wrong option must pass both tests:

1. Is it grammatical/natural English?
2. Has the learner already met the language?

Then it can be wrong because:
- it answers a different function
- it does not answer the question
- it belongs to another point in the same conversation

### Example

Prompt:

> What's your name?

Options:

- `I'm Maya.` — correct
- `Hello.` — wrong function
- `Nice to meet you.` — wrong function

---

## Q2 — Question Intonation

### Remove

- rise arrow requirement
- “your voice goes up”
- feedback about failing to rise

### Teach Instead

Phrase:

> What's your **NAME**?

Focus:

- say `What's` smoothly as one chunk
- stress **name**

Optional learner tip:

> Keep **What's your** light. Stress **name**.

No abstract rise/fall terminology in Chapter 1.

---

## Q3 — `I am` vs `I'm`

### Decision

Both are correct.

Learner-facing explanation:

> **I'm** is the short form of **I am**.

Examples:

> I am Maya.  
> I'm Maya.

### Check

Use a meaning check, not a naturalness ranking.

Prompt:

> Which sentences give a name?

If multi-select is not available, use:

> Which sentence gives a name?

Options:
- `I'm Maya.` — correct
- `Hello.` — incorrect
- `Nice to meet you.` — incorrect

The app's tolerant matching should continue accepting:

> I am Maya.

---

## Q4 — Wrong Speaker in Scripted Conversation

### Correct Practice Sequence

Maya:

> Hi! I'm Maya. What's your name?

Learner:
> gives name

Maya:

> Nice to meet you, {learner_name}. This is my friend, Leo.

Learner:
> responds to Leo

**Leo**:

> Nice to meet you.

Maya:

> See you later!

Learner:
> closes

### Correct Checkpoint Principle

If Alex introduces Mia, **Mia** answers.

If the learner introduces another person, **Alex** answers the introduced person/learner appropriately.

No character speaks another character's social response.

---

## Q5 — Word Order

### Target

> What's your name?

### Example Display Order

- `name`
- `What's`
- `?`
- `your`

Do not store/display:

- What's
- your
- name
- ?

in that order.

`correct_orders` stores the correct sequence independently.

---

## Q6 — Recurring Cast

### Decision

Chapter 1 will use a deliberately small cast.

The exact cast/visual/voice definitions will be provided in the next deliverable:

> `a1_ch1_character_bible_v1.md`

### Working Cast Roles

Use no more than four recurring named characters plus narrator.

Recommended functions:

- **Maya** — primary recurring learner/model
- **Leo** — Maya's classmate/friend
- **Alex** — conversation/checkpoint partner
- **Mia** — Alex's friend / introduction target
- **narrator** — instructions/model audio where a character voice is unnecessary

### New Names

Only introduce a non-cast name when the **name itself** is the information being tested or varied.

Example:
- listening for a new name
- full retry variation

Even then, prefer cast reuse where possible.

### Continuity Fix

Do not write:

> You meet Maya for the first time.

after Maya has already appeared as part of the learner's narrative world.

Use:

> Practise a first meeting with Maya.

or use a genuinely new roleplay partner from the cast.

---

## Q7 — Checkpoint Must Assess Introducing Another Person

### Problem

The locked can-do includes:

> introduce another person

but the existing checkpoint only asks the learner to respond when someone else introduces a friend.

### Decision

**Change the checkpoint Can-Do task.**

Keep three required learner moves as agreed in D9, but change what those moves are.

### Amended D9 Required Learner Moves

1. communicate own name
2. introduce another person
3. close the conversation

This keeps the **3 required learner turns** decision while aligning the checkpoint with the canonical can-do.

### Practice vs Assessment

Lesson 3 still practises:
- responding to an introduction

The checkpoint assesses:
- productive introduction

### Example Checkpoint Scenario

Alex:

> Hi! I'm Alex. What's your name?

Learner:
> Hi. I'm Noor.

System/visual prompt introduces learner's friend:
> Your friend: Mia

Learner:
> This is my friend, Mia.

Alex:

> Nice to meet you, Mia.

Mia:

> Nice to meet you.

Alex:

> See you later!

Learner:
> See you.

### Can-Do Required Conditions

- learner gives name
- learner produces an acceptable `This is my friend, {name}` introduction
- learner closes

### Chapter Completion Claim

Can remain:

> You can meet someone new in English.

Checklist:

- Greet someone
- Exchange names
- Introduce another person
- Finish the conversation

Do not claim checkpoint mastery of “respond to an introduction” as a required checkpoint gate unless it is explicitly added as another required move later.

---

## Q8 — Lesson 1 Listening Evidence

### Restore

A true listen-and-recognise screen after the initial situation.

### Recommended Screen

Audio:
> Hi.

Prompt:

> What do you hear?

Options:
- Hi.
- Hello.

or use two separate short items/screens if needed.

A second item can use:
> Hello.

This checks sound-form recognition without future language.

### Another Listening Check Later

After names are taught:

Audio:
> Hi. I'm Maya.

Prompt:

> What name do you hear?

Options can use cast names:
- Maya
- Leo

This also provides name recognition.

Do not overload Lesson 1 with multiple redundant listening quizzes.

---

# 6. INT → LE Divergence Resolution

The engineering review identified eight INT activities that LE silently dropped.

Each must now have an explicit disposition.

| INT activity | Decision | Resolution for JSON |
|---|---|---|
| **L1-A01 — Two People Meet** | **RESTORE / MERGE** | Keep the contextual input as the Lesson 1 situation screen. Do not restore the original generic `What are they doing?` quiz as a separate required screen; the listening evidence will come from L1-A03. |
| **L1-A03 — Listen for the Greeting** | **RESTORE** | Add explicit listening recognition after the greeting presentation. Use 1–2 concise screens/items with only `Hi` / `Hello` and already-taught language. |
| **L1-A06 — Choose a Name and Speak** | **RESTORE, REDUCED** | Add one controlled name-production screen before the personal `Your turn` screen. Use the recurring cast, not new one-off names. |
| **L2-A03 — Notice the Question** | **MERGE, DO NOT DUPLICATE** | Preserve its teaching purpose inside the `What's your name?` phrase/notice sequence. Do not create a redundant standalone grammar screen if the same noticing is already explicit. |
| **L2-A06 — Hear, Chunk, Repeat** | **RESTORE, MODIFIED** | Keep pronunciation/chunk repetition for `What's your name?` and `Nice to meet you.` Remove the dropped `you're` exposure and all rise/fall teaching. |
| **L2-A08 — Mini Exchange** | **RESTORE** | Add a two-step Lesson 2 exit interaction: learner asks the name, partner answers, learner responds with `Nice to meet you.` This becomes Lesson 2's true exit evidence. |
| **L3-A01 — A Friend Joins** | **RESTORE** | Keep the three-person dialogue input and add one small comprehension/functional check using only Chapter 1 language. |
| **L3-A05 — Closing the Conversation** | **RESTORE + EXPAND** | Keep closing-language teaching and add `Goodbye.` to satisfy canonical core vocabulary. |

---

# 7. Corrected Lesson-Level Consequences

## Lesson 1 — Saying Hello

Must include:

1. opening
2. greeting-only context
3. Hello
4. Hi
5. explicit listening recognition
6. `I'm...` / `My name is...`
7. `I'm` notice
8. minimal typed-name evidence
9. controlled guided speaking
10. personal speaking
11. completion

The final JSON may split some of these into more screens because:

> one screen = one learner step.

Do not renumber approved JSON IDs after review; these are content requirements, not final screen numbers yet.

---

## Lesson 2 — Asking Someone's Name

Must include:

1. retrieval
2. dialogue input
3. direct phrase teaching
4. explicit reading check
5. pronunciation/chunk practice without rising-intonation rule
6. natural-response practice
7. `Nice to meet you`
8. dialogue completion
9. spoken question production
10. mini exchange exit evidence
11. completion

---

## Lesson 3 — Meeting a New Person

Must include:

1. three-person introduction dialogue
2. comprehension/functional check
3. `This is my friend...`
4. response to introduction
5. `Goodbye`
6. `See you / See you later`
7. conversation sequencing
8. guided first meeting
9. productive friend introduction
10. scripted branching conversation practice
11. feedback/completion

---

## Lesson 4 — Checkpoint

Must assess:

### Supporting evidence

- greeting/response retrieval
- listening for a name
- question word order

### Can-Do gate

Learner must:

1. give/exchange a name
2. **introduce another person**
3. close

The checkpoint does **not** need to assess every Chapter 1 practice skill as a required Can-Do move.

---

# 8. Corrected Chapter 1 Runtime Language

## Productive Core

- Hello.
- Hi.
- I'm...
- My name is...
- What's your name?
- Nice to meet you.
- This is my friend, ...
- Goodbye.
- See you.
- See you later.

## Light Receptive Context

- classmate

## Removed from Pilot Runtime Exposure

- you're
- first name
- last name
- welcome

## Explicitly Out of Scope

- age
- phone number
- email
- spelling names
- countries
- cities
- languages
- jobs
- where someone lives
- yesterday/past language
- extended `How are you?` small talk

---

# 9. Engineering Dependencies Identified by the Fix Log

Only one content requirement currently needs a schema/runtime mapping decision before Lesson 1 JSON can be finalised:

## Typed Name Screen

Pedagogical requirement:

> learner types a name in `I'm ____.`

The app already has fill-in-the-blank capability.

The proposed new JSON screen-type table did not list it.

### Required Engineering Action

Expose/match the existing fill-in-the-blank renderer to the new chapter JSON schema before import, or provide the exact supported mapping.

This is **not** a request for a new exercise mechanic.

It is a request to expose an already-built capability in the new screen schema.

---

# 10. Fix Status Summary

| Area | Status |
|---|---|
| S1–S7 | **RESOLVED** |
| S8 | **RESOLVED — runtime exposure intentionally reduced** |
| S9 reading | **RESOLVED** |
| S9 writing | **RESOLVED pedagogically; schema mapping required** |
| Q1–Q8 | **RESOLVED** |
| INT/LE dropped activities | **ALL EXPLICITLY RESOLVED** |
| Checkpoint/canonical can-do mismatch | **RESOLVED — checkpoint will assess introducing another person** |
| Character overload | **RESOLUTION DEFINED; Character Bible is next** |

---

# 11. Next Deliverable

Proceed to:

> **A1 Chapter 1 — Character Bible v1**

The Character Bible must define only the Chapter 1 cast needed for:

- illustrations
- TTS voice assignment
- dialogues
- scripted conversations
- checkpoint

After the Character Bible is approved, author:

1. `a1_ch1_lesson_01.json`
2. `a1_ch1_lesson_02.json`
3. `a1_ch1_lesson_03.json`
4. `a1_ch1_lesson_04_checkpoint.json`
5. `a1_ch1_chapter.json`

Then rebuild the human-readable learner experience as:

> `a1_pilot_ch1_learner_experience_v2.md`

from the approved JSON.
