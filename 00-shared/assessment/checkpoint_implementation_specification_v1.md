# Checkpoint Implementation Specification v1

## Status

**Working Draft — Chapter Assessment Contract**

This document defines how chapter checkpoints should be designed, scored, passed, retried, and reported.

It should be used with:

- `a1_canonical_syllabus_v1_locked.md`
- `lesson_architecture_v1.md`
- `activity_type_system_v1.md`
- `ai_conversation_specification_v1.md`

The canonical syllabus defines the chapter checkpoint criterion.

This specification defines:

> **How the product gathers valid evidence that the learner can actually do it.**

---

# 1. Core Principle

A checkpoint is not primarily a quiz about the chapter.

It is:

> **Evidence that the learner can complete the chapter's communicative outcome using the language and skills developed in the chapter.**

Therefore:

- vocabulary matters
- grammar matters
- comprehension matters
- pronunciation may matter
- writing may matter
- speaking may matter

but these are assessed **in service of the can-do goal**.

A learner should not pass a chapter merely by recognizing vocabulary if they cannot complete the central communicative task.

---

# 2. The Can-Do Gate

Every normal chapter checkpoint must contain one **Can-Do Performance**.

This is the central assessment event.

Examples:

- meet someone and exchange names
- give and confirm personal details
- order at a café
- follow simple directions
- buy an item
- make an arrangement
- complete hotel check-in
- write an appropriate message reply
- explain a simple problem and ask for help

## Mandatory Rule

> **The Can-Do Performance must be successfully completed for the chapter to pass.**

A high score on vocabulary or grammar cannot compensate for complete failure of the communicative task.

---

# 3. Checkpoint vs Normal Lesson Practice

## Normal Lesson

Purpose:
- learn
- experiment
- receive support
- retry frequently
- notice mistakes
- build confidence

Support may include:
- models
- phrase banks
- hints
- guided scaffolding

## Checkpoint

Purpose:
- demonstrate current ability
- retrieve core language
- process relevant input
- complete the communicative task

Support is reduced.

The checkpoint should not teach substantial new material.

---

# 4. What a Checkpoint Should Measure

A checkpoint may draw evidence from five dimensions.

## A. Task Completion

Can the learner achieve the real communicative goal?

This is the most important dimension.

---

## B. Comprehension

Can the learner understand the listening or reading information required to complete the task?

Examples:
- room number
- price
- time
- direction
- service follow-up
- short message

---

## C. Language Control

Can the learner use enough of the required:
- vocabulary
- chunks
- grammar

to communicate the intended meaning?

Perfect grammar is not required at A1.

---

## D. Interaction / Production

Where relevant, can the learner:
- respond
- initiate
- ask
- confirm
- clarify
- react
- close
- produce a short connected response

---

## E. Intelligibility / Written Clarity

For speaking:
> Is the learner understandable enough to complete the task?

For writing:
> Is the message clear enough to serve its practical purpose?

Native-like pronunciation and perfect spelling are not required.

---

# 5. Checkpoint Composition

A normal checkpoint should usually contain four parts.

## Part 1 — Core Retrieval

Purpose:
- verify access to important chapter vocabulary/chunks

Possible activity types:
- AT-06 Contextual Word Choice
- AT-07 Gap Completion
- AT-13 Natural Response Choice
- AT-37 Mixed Retrieval Burst

Keep this short.

---

## Part 2 — Language in Context

Purpose:
- verify control of one or two chapter language patterns

Possible activity types:
- AT-08 Arrange the Words
- AT-09 Build from Keywords
- AT-10 Transform the Sentence
- AT-14 Dialogue Gap

Do not turn this into an isolated grammar exam.

---

## Part 3 — Comprehension

Purpose:
- verify listening/reading needed for the can-do task

Possible activity types:
- AT-18 Listen and Capture Detail
- AT-20 Follow and Act
- AT-21 Read and Locate
- AT-23 Read and Act
- AT-24 Sequence Information / Events

Only assess comprehension that matters to the chapter outcome.

---

## Part 4 — Can-Do Performance

Purpose:
- demonstrate the canonical chapter outcome

Primary activity:
- **AT-39 Can-Do Performance**

This may use:
- live AI roleplay
- short spoken production
- practical writing
- listen/read + act + respond
- mini integrated task

This component carries the greatest assessment importance.

---

# 6. Flexible Composition

The four-part structure is a default, not a rigid template.

Examples:

## Speaking-Dominant Chapter

May use:
1. small retrieval check
2. short listening
3. Can-Do roleplay

No separate writing component required.

## Writing-Dominant Chapter

May use:
1. read a short message
2. select/notice useful language
3. write the reply
4. optional targeted language check

No forced speaking task required.

## Time / Schedule Chapter

May use:
1. number/time recognition
2. read schedule
3. listen for one change
4. communicate/confirm the final time

The checkpoint should mirror the chapter's skill priorities.

---

# 7. Recommended Assessment Weighting

When the product requires a numerical score, use the following **default starting model**:

| Component | Default weight |
|---|---:|
| Can-Do Performance | **50%** |
| Comprehension | 20% |
| Language Control | 20% |
| Core Retrieval | 10% |

This may be adjusted by chapter.

### Example: Writing Simple Messages

| Component | Weight |
|---|---:|
| Can-Do Writing Performance | 60% |
| Reading Comprehension | 20% |
| Language Control | 15% |
| Retrieval | 5% |

### Example: Talking About Time and Dates

| Component | Weight |
|---|---:|
| Integrated Can-Do Performance | 40% |
| Listening | 25% |
| Reading | 20% |
| Language Control / Retrieval | 15% |

The **Can-Do Performance should remain the largest single component**.

---

# 8. A1 Pass Logic

Recommended pass logic:

```text
PASS =
  Can-Do Performance is FUNCTIONAL or better
  AND
  overall_score >= 70% if a numeric score is used
  AND
  no required comprehension component is completely failed
```

This improves on a simple:

> “70% or communicative success”

rule.

Both matter.

### Why

A learner should not pass because:
- vocabulary points compensate for failure to communicate

and should not pass because:
- one lucky roleplay hides complete inability to understand essential information

---

# 9. Can-Do Performance Scale

Use a four-level internal rubric.

## 0 — Not Demonstrated

The learner cannot complete the core task even with reasonable checkpoint support.

Examples:
- cannot communicate the order
- cannot state the problem
- cannot produce an understandable reply

Result:
- checkpoint not passed

---

## 1 — Supported / Partial

The learner completes only part of the goal or requires answer-level support.

Examples:
- needs a full sentence model
- misses a required interaction step
- cannot continue without substantial prompting

Result:
- retry recommended
- not yet a full pass

---

## 2 — Functional

The learner completes the communicative task with understandable A1 language.

Minor errors are acceptable.

This is the normal A1 pass target.

---

## 3 — Independent

The learner completes the task clearly with little/no linguistic support and manages the interaction naturally for A1.

This is strong mastery, not required for ordinary chapter progression.

---

# 10. Overall Mastery States

Recommended learner-facing/internal states:

## MASTERED

- Can-Do Performance = 3
- strong supporting evidence
- little/no answer-level support

## PASSED

- Can-Do Performance >= 2
- meets pass logic
- chapter goal demonstrated

## PASSED WITH SUPPORT

- communicative goal completed
- support usage was higher than expected
- still functional enough to continue
- chapter should be scheduled for recycling

Use only if product philosophy wants a non-blocking pathway.

## RETRY RECOMMENDED

- partial success
- one or two specific weaknesses
- targeted practice can likely fix the issue quickly

## NOT YET

- core communicative goal not demonstrated

Avoid learner-facing language such as:
> Fail.

Use:
> **Not yet — practise this part and try again.**

---

# 11. Checkpoint Support Policy

A checkpoint should reduce scaffolding, but A1 is still a supported level.

## Allowed Support

- clear situation/context
- task instructions
- visual context
- replay of listening where appropriate
- clarification of the task
- previously established UI affordances

## Support That Changes Mastery Evidence

If used:
- keyword hint
- phrase starter
- sentence frame
- AI simplification after breakdown

record this as support usage.

## Answer-Level Support

Examples:
- full model sentence
- exact answer reveal

If required during the central Can-Do Performance:
- performance cannot score above **1 — Supported / Partial** on that attempt

A retry can restore a passing result.

---

# 12. Listening Replay Policy

Do not confuse memory with listening ability.

For normal A1 checkpoint listening:

- allow one automatic listen
- allow at least one replay where practical
- do not show transcript before the response
- transcript may be shown after scoring/attempt if used for feedback

For tasks specifically assessing immediate number/spelling recognition, replay policy may be stricter if explicitly designed that way.

---

# 13. Checkpoint New-Language Rule

Checkpoint content must use:

1. chapter target language
2. recycled prerequisite language
3. transparent familiar A1 language

The learner must not fail because of:
- new vocabulary
- untaught grammar
- unfamiliar task mechanics
- an unexpected cultural assumption

A checkpoint may use a **new scenario detail**, but not a new language system.

---

# 14. Task-Familiarity Rule

The checkpoint should be novel enough to test transfer, but familiar enough to be fair.

Bad:
> exact copy of lesson roleplay

Also bad:
> completely different context requiring new language

Good:
> same communicative function, changed details

Example:

Practice:
> order coffee + cake

Checkpoint:
> order tea + sandwich

The learner transfers the skill rather than memorizing the script.

---

# 15. Vocabulary Assessment

Do not set a universal rule such as:

> “Use 6 target words.”

The number should depend on the task.

Evaluate vocabulary through:

- appropriate selection
- successful use
- comprehension
- chunks/collocations

### Better criterion

> Uses enough core chapter vocabulary/chunks to complete the task clearly.

A learner ordering at a café does not need to force six food words into the interaction.

---

# 16. Grammar Assessment

Do not require perfect target grammar.

At A1:

## Strong evidence

Target grammar helps communicate meaning successfully.

## Acceptable

Minor errors that do not block meaning.

## Problematic

Repeated target errors make the intended meaning unclear or prevent the task from functioning.

### Example

Target:
> `there is / there are`

Learner:
> “There are two chair.”

Meaning is clear.

The plural-noun error should reduce accuracy slightly, but should not erase successful control of `there are`.

---

# 17. Speaking Assessment

For speaking-based checkpoints evaluate:

1. task completion
2. understandable meaning
3. target functions
4. target language
5. intelligibility
6. independence

Do not impose one universal speaking duration.

Appropriate output depends on task.

Examples:

- introduction: a few short turns
- café: complete transaction
- routine: several connected sentences
- yesterday: 30–60 seconds may be appropriate
- short conversation: several turns

---

# 18. Pronunciation Assessment

Only score pronunciation when it is:

- relevant to intelligibility
- a chapter target
- necessary for task success

Examples:
- names/spelling
- 13 vs 30
- `can / can't`
- room number
- question/polite intonation when relevant

Do not fail a learner for accent.

---

# 19. Writing Assessment

Writing should be assessed according to text purpose.

## Form

Evaluate:
- correct information
- understandable spelling/form

## Message

Evaluate:
- appropriate response
- required information included
- understandable language
- basic conventions

## Short Connected Text

Evaluate:
- meaning
- sequence/organization
- chapter target language
- basic punctuation

Do not require 4–6 sentences when the authentic task is a one-line confirmation.

---

# 20. Reading Assessment

Reading checkpoint tasks should primarily test:

- explicit information
- practical meaning
- action based on text

Examples:
- choose correct menu item
- find train time
- understand booking information
- identify message plan

Avoid heavy inference at A1.

---

# 21. Interaction Assessment

For interactive chapters, checkpoint evidence should include relevant parts of the interaction cycle.

## Transaction

> initiate → request → respond → complete → close

## Social

> respond/initiate → react → ask/return question → continue → close

## Repair

> signal problem → request clarification → confirm → continue

## Problem

> state problem → answer clarification → request help → understand response

Do not award full can-do mastery for producing only one memorized phrase.

---

# 22. AI-Assessed Roleplays

When the checkpoint uses AI Conversation:

- use the behavior rules in `ai_conversation_specification_v1.md`
- reduce support compared with practice
- keep scenario facts consistent
- do not correct non-blocking errors mid-conversation
- score from the full interaction
- preserve evidence of support usage

The AI should assess what happened, not what it expected the learner to say.

---

# 23. Human-Interpretable Evidence

For every scored dimension, retain evidence.

Examples:

```yaml
task_completion:
  score: 2
  evidence:
    - learner ordered a drink
    - learner answered size question
    - learner closed with thanks
```

```yaml
target_language:
  score: 2
  evidence:
    - used "Can I have..."
    - omitted article once
```

This makes feedback and later curriculum QA auditable.

---

# 24. Checkpoint Error Priority

When generating feedback, prioritize:

1. failure of communicative goal
2. misunderstanding of required input
3. target function
4. target grammar/chunk
5. target vocabulary
6. target pronunciation
7. repeated high-frequency error
8. minor naturalness issue

Do not list every mistake.

---

# 25. Feedback Format

Recommended checkpoint feedback:

## Result

> **Passed — you completed the café order.**

or:

> **Not yet — you ordered successfully, but the size question caused a breakdown.**

## What You Can Do

> You can ask for food and drinks politely.

## What Worked

1–2 specific strengths.

## Next Focus

One high-value improvement.

## Retry Recommendation

Explain exactly what will be retried.

Keep A1 feedback concise.

---

# 26. Retry Philosophy

Checkpoint retry should be instructional, not punitive.

A retry should:

- target the failed dimension
- use changed surface details
- preserve the same can-do
- reduce memorization
- allow immediate improvement

---

# 27. Retry Types

## Targeted Micro-Retry

Use when:
- one listening detail failed
- one pronunciation contrast caused breakdown
- one missing interaction step

Example:
> Repeat the room-number exchange.

---

## Can-Do Retry

Use when:
- central communicative performance scored 0–1

Change:
- item
- time
- name
- route
- product
- room number

Keep:
- same function and difficulty

---

## Full Checkpoint Retry

Use when:
- multiple major components failed
- evidence is insufficient
- learner wants full reassessment

Do not always force a full restart for one weakness.

---

# 28. Retry Scoring

Recommended rule:

- latest successful evidence replaces the failed evidence for mastery state
- retain attempt history for analytics
- do not permanently average early failure into the learner's mastery score

Learning after feedback is still learning.

The goal is demonstrated competence, not punishment for first attempts.

---

# 29. Practice Recommendation After Failure

If checkpoint evidence shows a specific weakness, route the learner to a short practice set.

Examples:

## Weak listening for numbers

Route to:
- AT-17 Listen and Discriminate
- AT-18 Listen and Capture Detail

## Weak interaction response

Route to:
- AT-13 Natural Response Choice
- AT-14 Dialogue Gap
- AT-30 Guided Roleplay

## Weak target grammar

Route to:
- AT-11 Pattern Notice
- AT-07 Gap Completion
- AT-09 Build from Keywords

Then retry the relevant checkpoint component.

---

# 30. Checkpoint Item Count

Do not set one fixed item count for every chapter.

Use enough evidence to support a valid judgment without turning the checkpoint into a long exam.

Working principle:

> **Few high-quality evidence points are better than many repetitive quiz items.**

A typical A1 checkpoint might contain:

- 2–4 retrieval/language items
- 1–3 comprehension tasks/items
- 1 central Can-Do Performance

But chapter design may vary.

---

# 31. Checkpoint Difficulty

Checkpoint difficulty should come from:

- reduced support
- new surface details
- realistic language choice
- integration of taught language

Not from:

- obscure vocabulary
- trick distractors
- faster-than-level audio
- hidden instructions
- unfamiliar UI
- arbitrary memory load

---

# 32. Early vs Late A1 Checkpoints

## A1-Early

Characteristics:
- shorter
- more contextual support
- simple roleplay or information exchange
- limited production
- highly predictable

## A1-Core

Characteristics:
- more independent responses
- practical transaction
- one listening/reading action
- some learner choice

## A1-Late

Characteristics:
- reduced language support
- several turns or short connected production
- possible clarification
- integration of recycled language
- one controlled variation

Late A1 must still remain A1.

---

# 33. Chapter Checkpoint Archetypes

## Type A — Social Interaction

Examples:
- Meeting Someone New
- Keeping a Short Conversation Going

Evidence:
- short roleplay
- reaction/follow-up
- appropriate close

---

## Type B — Information Accuracy

Examples:
- Sharing Your Details
- Talking About Time and Dates

Evidence:
- listen/read detail
- communicate detail
- confirm/correct

Accuracy of key information matters strongly.

---

## Type C — Transaction

Examples:
- Ordering at a Café
- Getting Around Town
- Shopping
- Check-In

Evidence:
- practical input
- roleplay
- task completion

---

## Type D — Personal Production

Examples:
- Family
- Routine
- Home
- Free Time
- Yesterday

Evidence:
- short connected spoken/written production
- one follow-up or comprehension element

---

## Type E — Functional Problem / Repair

Examples:
- Getting Help in English
- Saying What's Wrong
- When Something Goes Wrong

Evidence:
- state need/problem
- understand clarification
- request help/repair

---

## Type F — Writing-Dominant

Example:
- Writing Simple Messages

Evidence:
- read source message
- produce appropriate reply

---

## Type G — Integrated Mission

Example:
- Your A1 Mission

Evidence:
- several linked practical tasks
- mixed skills
- independent language selection

---

# 34. Example — Ordering at a Café

Canonical can-do:

> Order simple food and drinks politely, respond to basic service questions, and close the transaction.

## Suggested Checkpoint

### Retrieval — 10%

2 short items:
- recognize one café chunk
- choose one natural response

### Listening — 20%

Hear:
> Small or large?

Learner selects/responds correctly.

### Language Control — 20%

Build one polite request without a full model.

### Can-Do Performance — 50%

AI roleplay:
- order one drink
- order or decline a snack
- answer one follow-up
- close

## Pass

- Can-Do score >= 2
- overall >= 70%
- follow-up question understood

---

# 35. Example — Sharing Your Details

Canonical can-do:

> Give, understand, spell, repeat, correct, and confirm basic personal/contact information.

## Suggested Checkpoint

### Listening

Capture:
- one name
- one number

### Reading/Writing

Complete:
- simple contact field

### Can-Do Performance

Exchange fictional details:
- name
- age or phone
- email/name spelling
- one confirmation or correction

## Critical Feature

Mishearing one key detail should trigger:
- repeat
- correction
- confirmation

The checkpoint tests communication accuracy, not only memorized vocabulary.

---

# 36. Example — Talking About Your Day

Canonical can-do:

> Describe the main parts of a normal day in a simple logical sequence.

## Suggested Checkpoint

### Retrieval

Choose/build 2 routine chunks.

### Listening or Reading

Sequence a short routine.

### Can-Do Performance

Speak about own or fictional routine using several actions in logical order.

Do not require exact clock times unless deliberately recycled from Chapter 10 in a later milestone.

---

# 37. Example — Writing Simple Messages

Canonical can-do:

> Read and write short practical everyday messages and a very simple profile.

## Suggested Checkpoint

### Reading

Read:
> Hi Sara. Are you free at 7? Let's meet at the café.

Identify:
- time
- place
- purpose

### Can-Do Writing Performance

Write an appropriate reply that:
- accepts or declines
- gives/changes one detail
- closes naturally

### Scoring Priority

1. message purpose
2. required information
3. understandable language
4. target chapter conventions
5. minor spelling/punctuation

---

# 38. Example — When Something Goes Wrong

Canonical can-do:

> Explain a very simple practical problem, answer a clarification question, and ask for basic help.

## Suggested Checkpoint

Scenario:
> You cannot find your bag.

AI asks:
> What colour is it?

Learner must:
- state problem
- give identifying detail
- answer clarification
- ask for help

Do not expand into:
- complaint policy
- compensation
- detailed explanation
- negotiation

---

# 39. Final A1 Mission Architecture

Chapter 28 is not a normal chapter checkpoint.

It is an **integrated level mission**.

It should contain several short scenes rather than one long conversation.

Possible structure:

## Scene 1 — Personal Information

Meet/check in and communicate one detail.

## Scene 2 — Practical Reading or Listening

Use:
- menu
- schedule
- sign
- ticket
- booking information

## Scene 3 — Transaction

Order/buy/get transport information.

## Scene 4 — Social / Arrangement

React, ask a question, or make a simple plan.

## Scene 5 — Problem / Repair

Handle one misunderstanding or simple problem.

## Scene 6 — Micro-Writing

Write a short reply/confirmation if appropriate.

No major new language.

---

# 40. Final Mission Pass Logic

For an integrated level mission, do not require perfection in every scene.

Recommended rule:

```text
A1 LEVEL MISSION PASS =
  overall mission score >= 70%
  AND
  no more than one scene is below Functional
  AND
  learner demonstrates successful interaction in at least one social/transaction scene
  AND
  learner demonstrates communication repair or problem handling
  AND
  essential listening/reading information is understood well enough to act
```

If one scene is weak:
- route to targeted remediation
- retry that scene

Do not automatically force the entire final mission to restart.

---

# 41. Critical Information Rule

Some details carry higher communicative importance.

Examples:
- room number
- time
- price
- destination
- name spelling
- yes/no acceptance
- problem item

If misunderstanding the detail would make the real task fail, score it as **critical information**.

A learner may have good grammar but still need a retry if they repeatedly misunderstand the critical information.

---

# 42. Assessment Evidence Model

Recommended checkpoint result object:

```yaml
checkpoint_result:
  checkpoint_id:
  learner_attempt_id:

  components:
    retrieval:
      score:
      weight:
      evidence: []

    language_control:
      score:
      weight:
      evidence: []

    comprehension:
      score:
      weight:
      evidence: []

    can_do:
      score_0_to_3:
      weight:
      evidence: []

  critical_information:
    required: []
    successful: []
    missed: []

  support_usage:
    replay_count:
    hints:
    frames:
    models:

  overall_score:
  mastery_state:

  strengths: []
  priority_improvement:
  recommended_practice: []
  retry_type:
```

---

# 43. Checkpoint Blueprint Data Model

Each chapter should eventually have:

```yaml
checkpoint:
  chapter_id:
  can_do_criterion:
  archetype:

  assessed_functions: []
  assessed_grammar: []
  assessed_vocabulary_chunks: []
  assessed_pronunciation: []
  assessed_skills: []

  required_comprehension:
  critical_information: []

  components:
    - id:
      purpose:
      activity_type:
      response_mode:
      weight:
      support_level:
      item_count:

  can_do_performance:
    situation:
    learner_goal:
    required_steps: []
    acceptable_variation: []
    forbidden_new_language: []

  pass_logic:
    minimum_can_do_score:
    minimum_overall_score:
    critical_component_rules:

  feedback:
    max_priority_corrections:
    retry_policy:
```

---

# 44. Analytics to Retain

Useful internal signals:

- first-attempt pass
- pass after targeted retry
- support used
- listening replay count
- target-language errors
- critical-information misses
- task completion
- independence score
- pronunciation target issues
- time-to-complete if product wants it

Do not equate speed with proficiency at A1.

---

# 45. Mastery and Recycling

Checkpoint success should feed future recycling.

Example:

If learner passes café roleplay but struggles with:
> prices/numbers

The chapter can still pass if the canonical task was achieved and the issue did not block communication, but:

> number clarity should be scheduled for later recycling.

Checkpoint data is not only for gating.

It should improve future practice.

---

# 46. Checkpoint Accessibility

Assessment should not accidentally measure unrelated abilities.

Examples:

- allow replay for hearing support consistent with learning goals
- keep instructions simple
- do not use unnecessarily tiny visual details
- avoid timed pressure unless speed itself is a target
- allow text-mode alternatives when voice technology fails, while marking pronunciation evidence unavailable rather than failed

Technical failure must not be scored as language failure.

---

# 47. Integrity of AI Scoring

AI-generated scoring should be constrained by:

- explicit rubric
- observable evidence
- chapter target
- support usage
- accepted variation

The AI should not invent a score from general impression.

If evidence is insufficient:

> mark the dimension as **insufficient evidence**

rather than guessing.

---

# 48. Learner-Facing Score Display

Avoid overprecision.

Do not imply that:

> 83% means precisely 13% more English ability than 70%.

Possible learner-facing display:

- Passed
- Mastered
- Try this part again

plus:
- component indicators
- specific strengths
- next focus

A percentage may still be shown for motivation/product needs, but it should not replace the can-do judgment.

---

# 49. Checkpoint Anti-Patterns

## The Vocabulary Pass

Learner gets all word questions right but cannot complete the task.

Not acceptable.

---

## The Grammar Trap

Learner communicates successfully but loses the chapter because of harmless form errors.

Not acceptable at A1.

---

## The Universal 4–6 Sentences Rule

Every checkpoint demands a paragraph.

Not authentic.

---

## The Universal 70% Quiz

Every chapter uses the same item mix regardless of can-do.

Not communicative assessment.

---

## The Surprise Roleplay

Checkpoint introduces a task format not practised previously.

Unfair.

---

## The New-Language Checkpoint

Untaught vocabulary or grammar determines success.

Invalid.

---

## The Accent Test

Pronunciation score measures native likeness rather than intelligibility.

Invalid.

---

## The Full-Restart Punishment

One missed detail forces the learner to repeat a long checkpoint unnecessarily.

Poor learning design.

---

# 50. A1 Checkpoint Quality Checklist

Before approving a checkpoint, verify:

- [ ] Does it directly assess the canonical chapter can-do?
- [ ] Is there one central Can-Do Performance?
- [ ] Is communicative performance a mandatory pass gate?
- [ ] Are supporting items brief and purposeful?
- [ ] Does the component weighting match chapter skill priorities?
- [ ] Is all language taught, recycled, or transparent?
- [ ] Are task mechanics already familiar?
- [ ] Is new surface detail used instead of copied practice content?
- [ ] Are critical information items identified?
- [ ] Is A1 support reduced but still fair?
- [ ] Is listening replay policy appropriate?
- [ ] Are valid alternative responses accepted?
- [ ] Is pronunciation judged for intelligibility only?
- [ ] Is writing judged by communicative purpose?
- [ ] Are grammar errors weighted according to communicative impact?
- [ ] Is AI scoring evidence-based?
- [ ] Is feedback concise and actionable?
- [ ] Is targeted retry available?
- [ ] Does retry use changed details?
- [ ] Is technical failure separated from language performance?
- [ ] Does checkpoint data feed recycling?

---

# 51. System Verdict

**Checkpoint Implementation Specification v1: APPROVE AS PILOT ASSESSMENT FRAMEWORK**

The central assessment rule is:

> **Can-do performance is the gate; component scores provide supporting evidence.**

For A1, the normal passing standard is:

- functional completion of the communicative task
- sufficient comprehension to make the interaction work
- understandable level-appropriate language
- approximately 70% overall only when the product needs a numerical threshold

The number does not override the communicative judgment.

---

# 52. Next Phase

With the following design layer now defined:

1. Locked A1 Canonical Syllabus
2. Lesson Architecture v1
3. Activity Type System v1
4. AI Conversation Specification v1
5. Checkpoint Implementation Specification v1

the next step is **Pilot Selection and Pilot Lesson Design**.

Before generating the whole course, select a small representative set that tests different parts of the system.

Recommended pilot coverage:

1. **Early social** — Meeting Someone New
2. **Accuracy/details** — Sharing Your Details
3. **Transactional** — Ordering at a Café
4. **Grammar/location** — Describing Your Home or Finding Your Way Around Town
5. **Writing-dominant** — Writing Simple Messages
6. **Late interaction/problem** — Keeping a Short Conversation Going or When Something Goes Wrong

The pilots should test the architecture before the activity and assessment systems are permanently frozen.
