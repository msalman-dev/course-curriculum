# Learner-Facing Lesson Experience & Screen Architecture v1

## Status

**Working Draft — Learner Experience Layer**

This document defines what the learner actually sees and experiences inside lessons.

It sits between the pedagogical design system and the product UI.

Use it with:

- `a1_canonical_syllabus_v1_locked.md`
- `lesson_architecture_v1.md`
- `activity_type_system_v1.md`
- `ai_conversation_specification_v1.md`
- `checkpoint_implementation_specification_v1.md`
- `a1_pilot_selection_and_lesson_design_v1.md`

The distinction is:

> **Curriculum architecture defines what should be learned.**

> **Activity architecture defines what the learner does.**

> **Learner-facing screen architecture defines how the learning journey is presented.**

---

# 1. Core Principle

A lesson must not feel like:

> quiz → quiz → quiz → quiz

It should feel like:

> **understand the goal → meet the language → see/hear it in context → notice how it works → practise → use it → receive feedback → see progress**

The learner should feel taught, not merely tested.

---

# 2. Teaching Screens and Practice Screens Are Different

The product needs two broad classes of lesson screens.

## A. Teaching / Presentation Screens

These primarily:
- explain
- model
- contextualize
- demonstrate
- prepare

The learner may tap, listen, reveal, or explore, but the main purpose is **input and understanding**.

## B. Practice / Performance Screens

These primarily require the learner to:
- choose
- recall
- build
- listen
- read
- speak
- write
- interact
- perform

The activity types defined in `activity_type_system_v1.md` mostly belong here.

A good lesson mixes both.

---

# 3. Learner-Facing Screen Families

The following screen families are the reusable presentation layer.

---

# LF-01 — Lesson Opening

## Purpose

Orient the learner quickly.

## Learner Sees

- lesson title
- one-line goal
- optional hero visual
- optional estimated effort
- Continue / Start button

## Example

**Saying Hello**

> Learn to greet someone and say your name.

## Rules

Keep it short.

Do not show:
- grammar terminology
- internal objectives
- activity counts
- curriculum metadata

---

# LF-02 — Situation Setup

## Purpose

Introduce the real-life context.

## Learner Sees

- image / short animation / scene
- one short situation line
- optional audio

## Example

> You meet someone new before class.

Then the learner hears a very short exchange.

## Rules

The situation should make the language useful.

Do not explain everything before the learner experiences it.

---

# LF-03 — Vocabulary Presentation Card

## Purpose

Teach a word or small lexical chunk.

## Learner Sees

- word / phrase
- audio button
- image where useful
- short meaning or translation depending product strategy
- one short original example

## Example

**Hi**

🔊 Hi.

> A friendly way to say hello.

> Hi. I'm Maya.

## Rules

Use primarily for:
- CORE vocabulary
- useful chunks

Do not present large lists on one screen.

---

# LF-04 — Phrase / Chunk Teaching Card

## Purpose

Teach a useful expression as a communicative unit.

## Learner Sees

- phrase
- what it helps them do
- audio
- 1–2 examples

## Example

**What's your name?**

> Use this to ask someone's name.

🔊 What's your name?

## Rules

Prefer communicative explanations.

Avoid:
> interrogative pronoun + copula contraction

Prefer:
> Use this to ask someone's name.

---

# LF-05 — Dialogue / Conversation Player

## Purpose

Show language working naturally in context.

## Learner Sees

- speaker names / avatars
- short dialogue
- audio or video
- line-by-line replay
- optional translation/reveal if product supports it

## Example

**Maya:** Hi. I'm Maya. What's your name?  
**Leo:** I'm Leo.  
**Maya:** Nice to meet you.  
**Leo:** Nice to meet you too.

## Interaction Options

- play full dialogue
- tap individual line
- slow/replay when supported
- highlight current line

## Rules

Dialogues should be short enough for the level.

Do not immediately attach five comprehension questions.

One or two purposeful checks are enough.

---

# LF-06 — Language Notice Card

## Purpose

Help the learner notice a pattern.

## Learner Sees

- 2–4 examples
- highlighted language
- one short noticing question or observation

## Example

> I **am** Maya.  
> **I'm** Maya.

Then:

> **I'm** is a short way to say **I am**.

## Rules

Keep explanations short.

At A1, one teaching point per card is usually enough.

---

# LF-07 — Grammar Help Card

## Purpose

Give a compact explanation after contextual exposure.

## Learner Sees

- simple rule
- one or two examples
- optionally a contrast

## Example

**Ask a name**

> Use **What's your name?**

> What's your name?  
> I'm Lina.

## Rules

Grammar help should answer:

> What does this help me say?

not:

> What is the technical grammar label?

---

# LF-08 — Pronunciation Teaching Card

## Purpose

Prepare the learner to hear or say a useful sound/stress pattern.

## Learner Sees

- phrase
- audio
- visual stress cue
- brief tip

## Example

> What's your **NAME**? ↗

Tip:

> Stress **name**. Your voice rises a little at the end.

## Rules

Only explain what matters for intelligibility.

Do not overload A1 learners with phonetic notation.

---

# LF-09 — Listening Preparation Card

## Purpose

Tell the learner what to listen for.

## Learner Sees

- context
- one clear listening goal

## Example

> Listen for the person's name.

Then proceed to the listening activity.

## Rules

Do not reveal the answer in the preparation.

---

# LF-10 — Reading Preparation Card

## Purpose

Create a reason to read.

## Learner Sees

- text type
- one clear reading goal

## Example

> Read the message. What time will they meet?

## Rules

Reading should have a practical purpose.

---

# LF-11 — Interaction Strategy Card

## Purpose

Teach social or functional behavior.

## Learner Sees

- situation
- useful phrase
- when to use it

## Example

**You didn't understand?**

> Say: **Can you repeat that?**

## Rules

Use for:
- clarification
- politeness
- confirmation
- reactions
- follow-up questions
- closing

---

# LF-12 — Example → Your Turn Bridge

## Purpose

Move from explanation into practice without an abrupt jump.

## Learner Sees

Example:

> Hi. I'm Nora.

Then:

> **Your turn:** say hello and give your name.

## Rules

Especially useful at A1.

This bridge makes production feel supported rather than sudden.

---

# LF-13 — Practice Screen

## Purpose

Run one pedagogical activity.

This is where the activity types from `activity_type_system_v1.md` appear.

Examples:
- match
- choose
- reorder
- fill gap
- listen and select
- type what you hear
- speak
- roleplay

## Important

The learner should see:
- a clear prompt
- only the support needed
- immediate or delayed feedback appropriate to the task

The learner should **not** see:
- AT-13
- support level S3
- activity IDs
- weighting
- scoring metadata

Those remain internal.

---

# LF-14 — Feedback Card

## Purpose

Turn an activity result into learning.

## Learner Sees

Depending on activity:

### Correct

> Nice! **What's your name?** is the right question here.

### Incorrect

> Almost. Use **What's your name?** when you want to ask someone's name.

### Speaking

> Your name was clear.  
> Try **I'm** as one short sound.

## Rules

Keep feedback:
- short
- specific
- actionable

Do not over-explain after every item.

---

# LF-15 — Retry Screen

## Purpose

Give immediate improvement opportunity.

## Learner Sees

- one focused tip
- Try again

## Example

> Say **I'm Lina** as one smooth phrase.

**Try again**

## Rules

Use when retry has real learning value.

Do not make the learner repeat every successful item.

---

# LF-16 — Quick Recap Card

## Purpose

Consolidate the most important language before final use.

## Learner Sees

A compact set of 2–5 items.

Example:

**Before you speak**

- Hi.
- I'm...
- What's your name?
- Nice to meet you.

## Rules

Do not turn recap into another full lesson.

---

# LF-17 — Speaking Setup

## Purpose

Prepare the learner for meaningful spoken production.

## Learner Sees

- situation
- goal
- optional phrase bank
- optional keywords
- microphone / Start

## Example

**Meet Maya**

> Say hello, give your name, and ask Maya's name.

Useful phrases:
- Hi.
- I'm...
- What's your name?

## Rules

Support should match the lesson stage.

Later lessons should show less.

---

# LF-18 — AI Conversation Setup

## Purpose

Make roleplay expectations clear before live interaction.

## Learner Sees

**Situation**  
You meet Maya before class.

**You are**  
A new student.

**Maya is**  
Another student.

**Your goal**  
Say hello, exchange names, and finish the conversation.

Optional:
> Useful language

Then:
**Start conversation**

## Rules

Do not reveal the full future dialogue.

The learner must still make choices.

---

# LF-19 — Live Conversation Screen

## Purpose

Run the AI roleplay.

## Learner Sees

- partner avatar/name
- conversation
- voice/text input
- replay
- optional help

## Optional Help

- Hear that again
- What can I say?
- Show keywords

## Rules

No grammar lectures during normal conversation flow.

Corrections are delayed unless meaning breaks down.

---

# LF-20 — Conversation Feedback Screen

## Purpose

Close the roleplay with focused feedback.

## Learner Sees

### Goal

> You completed the first meeting.

### What worked

> You gave your name clearly.

### One thing to improve

> Try **Nice to meet you** after an introduction.

### Action

- Try that part again
- Continue

## Rules

At A1:
- one main correction is usually enough

---

# LF-21 — Writing Setup

## Purpose

Prepare authentic written production.

## Learner Sees

- text type
- situation
- purpose
- key information to include

## Example

> Maya asks if you can meet at 7.  
> Write a short reply.

Include:
- yes/no
- time if needed
- friendly closing

## Rules

Do not impose an arbitrary sentence count unless the task genuinely needs it.

---

# LF-22 — Model Writing Card

## Purpose

Show format, not something to copy verbatim.

## Learner Sees

A short example with highlighted structure.

Example:

> Hi Sam,  
> Yes, 7 is good. See you there!

Notice:
- greeting
- answer
- closing

## Rules

Use original examples.

Avoid teaching one memorized model as the only acceptable answer.

---

# LF-23 — Lesson Progress Transition

## Purpose

Signal meaningful progress between sections.

## Learner Sees

Examples:

> Great — you can say hello.

> Now learn how to ask the other person's name.

or:

> You've learned the phrases. Now use them in a conversation.

## Rules

Use sparingly.

Transitions should reflect learning progress, not merely screen count.

---

# LF-24 — Lesson Completion

## Purpose

End with a clear capability statement.

## Learner Sees

✅ **Now you can greet someone and say your name.**

Optional recap:
- Hello / Hi
- I'm...
- My name is...

Optional:
- XP / streak / progress bar

Then:
**Continue**

## Rules

Completion should refer to ability, not content coverage.

Prefer:
> Now you can ask someone's name.

Avoid:
> You completed Present Simple 1.

---

# LF-25 — Chapter Completion

## Purpose

Show chapter-level achievement after checkpoint.

## Learner Sees

Example:

🎉 **You can meet someone new in English.**

You can:
- greet someone
- exchange names
- respond to an introduction
- close the conversation

Optional:
- mastery state
- next chapter preview

---

# 4. Default Learner-Facing Lesson Rhythm

A normal teaching lesson may look like:

> **Open → Situation → Teach → Model → Notice → Practice → Use → Feedback → Recap → Complete**

But this is flexible.

Example:

1. LF-01 Lesson Opening
2. LF-02 Situation Setup
3. LF-05 Dialogue
4. LF-03 / LF-04 Language Teaching
5. LF-06 Notice
6. LF-13 Practice
7. LF-08 Pronunciation
8. LF-12 Example → Your Turn
9. LF-17 Speaking Setup
10. LF-13 Speaking Activity
11. LF-14 Feedback
12. LF-24 Lesson Completion

Not every lesson needs every screen family.

---

# 5. Presentation-to-Practice Balance

There is no fixed ratio.

As a starting guideline:

## Early A1

Often more explicit presentation/support.

Possible balance:

> roughly 40–55% presentation / guided input  
> roughly 45–60% practice / production

## Mid A1

Input becomes more compact.

> roughly 30–45% presentation  
> roughly 55–70% practice / use

## Late A1

More retrieval and interaction.

> roughly 20–35% presentation  
> roughly 65–80% practice / use

These are **design heuristics**, not quotas.

A lesson should not add explanation merely to satisfy a ratio.

---

# 6. Screen Density

A learner-facing “screen” should usually contain one primary cognitive job.

Good:
- learn one phrase
- understand one dialogue
- notice one pattern
- answer one question
- record one response

Avoid:
- vocabulary list + grammar table + dialogue + quiz on one screen

Mobile-first lessons especially benefit from small, focused steps.

---

# 7. Teaching Before Testing Rule

Before a learner is asked to produce new language, they normally need enough of:

- meaning
- model
- sound
- context
- form

Exceptions:
- diagnostic warm-up
- retrieval of previously learned material

Do not introduce new language through an unexplained “wrong answer” experience.

---

# 8. Explanation Depth

## A1

Explanations should usually be:
- 1–3 short sentences
- concrete
- example-driven
- low terminology

Example:

> **I'm** is a short way to say **I am**.

Good.

Not:

> The contracted first-person singular form of the copular verb is...

---

# 9. Dialogue Experience

Dialogues should be treated as teaching content, not only quiz stimuli.

A dialogue screen may allow:

- play all
- tap a speaker line
- replay
- slow playback if supported
- highlight target phrase
- optional translation/reveal
- continue when ready

Then a later practice screen checks understanding or use.

This is important.

The learner should sometimes simply **experience and explore language before being tested**.

---

# 10. Vocabulary Experience

Do not show:

> word 1  
> quiz  
> word 2  
> quiz  
> word 3  
> quiz

by default.

Better patterns include:

### Pattern A — Small Set

Teach 2–4 related items, then practise.

### Pattern B — Context First

Hear/read dialogue → reveal useful vocabulary → practise.

### Pattern C — Visual Exploration

Explore labelled scene → later retrieval.

Vocabulary presentation should lead into use.

---

# 11. Grammar Experience

Grammar should not necessarily appear on a screen called “Grammar.”

Learner-facing labels may be:

- **Ask someone's name**
- **Talk about one thing**
- **Say where something is**
- **Talk about your day**

The technical grammar mapping remains internal.

---

# 12. Pronunciation Experience

Pronunciation can appear as:

### Quick pronunciation moment

30–90 seconds inside a lesson.

### Dedicated pronunciation section

Only when the chapter needs it.

### Integrated speaking feedback

During repeat/speak activities.

The learner should understand:

> why this pronunciation matters for communication.

---

# 13. Practice Clusters

Practice screens should often appear in small clusters.

Example:

### Cluster: Name Question

1. natural response choice
2. dialogue gap
3. hear/repeat question
4. ask aloud

This creates progression.

Avoid ten unrelated single-screen exercises.

---

# 14. Micro-Loops

Useful micro-loop:

> **Teach → Check → Use**

Example:

Teach:
> What's your name?

Check:
> Which question asks for a name?

Use:
> Ask Maya her name.

For more complex language:

> **Context → Teach → Notice → Controlled practice → Guided production**

---

# 15. Learner-Facing Support

Support should be visible only when useful.

Possible support elements:

- image
- translation
- phrase bank
- sentence frame
- keywords
- audio replay
- slow audio
- hint button
- example

Support should gradually disappear.

The learner should notice increasing independence.

---

# 16. Help Design

Optional help should be available without forcing it.

Possible learner actions:

- Hear again
- See a hint
- Show useful words
- See an example
- Slow audio

For AI:
- What can I say?
- Repeat that
- Show keywords

Using help should not shame the learner.

---

# 17. Feedback Placement

Not every correct tap needs a large feedback screen.

Use:

## Inline feedback

For:
- matching
- simple MCQ
- sorting

## Dedicated feedback card

For:
- meaningful grammar distinction
- speaking
- writing
- AI conversation
- checkpoint

This prevents lesson pacing from becoming:

> question → full-page feedback → question → full-page feedback

---

# 18. Recap Design

A lesson recap should answer:

> What can I now use?

Possible format:

### Today

- Hi.
- I'm...
- What's your name?

### You can now

> greet someone and ask their name.

Do not recap every distractor or explanation.

---

# 19. Progress Representation

Progress should reflect meaningful learning stages where possible.

Examples:

- Meet the language
- Practise
- Speak
- Done

or a simple progress bar.

Do not expose:
- activity type IDs
- assessment weights
- internal skill-state labels

---

# 20. Learner-Facing Chapter Experience

A chapter page may show:

## Chapter title

**Meeting Someone New**

## Can-do

> Meet someone, exchange names, and finish a short conversation.

## Lessons

1. Saying Hello
2. Asking Someone's Name
3. Meeting a New Person
4. Checkpoint

## Progress

- lesson completion
- chapter mastery/checkpoint state

The learner sees communicative progress.

---

# 21. Checkpoint Learner Experience

The checkpoint should feel different from practice.

## Opening

**Ready to try it?**

> Meet someone new and use what you've learned.

Optional:
> You'll listen, answer a few quick questions, then have a short conversation.

## During

Less teaching.

Still provide:
- clear task instructions
- replay where allowed
- familiar UI

## End

Show:
- can-do result
- one or two strengths
- one next focus
- targeted retry if needed

---

# 22. Avoiding the Exercise Conveyor Belt

A lesson should not contain long sequences like:

> MCQ → gap fill → reorder → match → MCQ → speaking

with no teaching transitions.

Instead group screens into meaningful phases.

Example:

## Meet the Language
presentation + dialogue

## Notice
short explanation

## Practise
2–3 related activities

## Speak
production

## Finish
feedback + recap

This creates psychological structure.

---

# 23. Learner-Facing Phase Labels

Optional phase labels:

- Meet the language
- Listen
- Notice
- Practise
- Speak
- Write
- Try it
- Conversation
- Checkpoint

Use simple labels.

Do not show every phase if it makes the lesson feel formal or fragmented.

---

# 24. Lesson Type Variation

Different lessons should have visibly different rhythms.

## Vocabulary / First Exposure

> scene → vocabulary → audio → quick retrieval → short use

## Grammar / Language Development

> context → examples → notice → explanation → controlled practice → use

## Listening

> situation → listen → gist → listen for detail → act/respond → language takeaway

## Reading

> purpose → read → locate/act → notice language → respond

## Speaking Practice

> recap → model → pronunciation → guided speak → personalized speak → retry

## Writing

> read model/source → notice purpose/format → guided writing → independent writing → feedback/revise

## AI Conversation

> scenario → goal → useful language → live interaction → feedback → retry

## Checkpoint

> brief setup → evidence tasks → can-do performance → result

---

# 25. Minimum Presentation Requirement

Before the first productive use of **new language**, a lesson should normally include at least one of:

- LF-03 Vocabulary Presentation
- LF-04 Phrase Teaching
- LF-05 Dialogue
- LF-06 Language Notice
- LF-07 Grammar Help
- LF-08 Pronunciation Teaching

This prevents unexplained testing.

---

# 26. Maximum Explanation Rule

If a lesson contains more explanation screens than meaningful learner-use screens, review it.

A1 should still be active.

Teaching screens prepare action.

They are not the destination.

---

# 27. Product Content Layer Model

Recommended internal distinction:

```yaml
lesson_screen:
  screen_id:
  screen_family:
  pedagogical_role:
  learner_visible_title:
  learner_visible_text:
  media:
  activity_reference:
  interaction:
  support:
  feedback:
  analytics:
```

Where:

```yaml
screen_family:
  presentation
  dialogue
  explanation
  pronunciation
  practice
  speaking
  writing
  ai_conversation
  feedback
  recap
  completion
```

---

# 28. Activity Embedding Model

A learner-facing screen may wrap an internal activity.

Example:

```yaml
screen:
  family: practice
  heading: "Choose the best reply"
  intro: null

activity:
  type: AT-13
  learning_purpose: natural_response
  ui_mechanic: multiple_choice
```

The learner sees:

> Choose the best reply.

They never see:

> AT-13 — Natural Response Choice.

---

# 29. Example: Refactoring Chapter 1 Lesson 1

The original pilot specification lists internal activities.

The learner-facing version should instead appear approximately like this:

---

## Screen 1 — Lesson Opening

**Saying Hello**

> Learn to greet someone and say your name.

[Start]

---

## Screen 2 — Situation

Visual:
two people meet.

Audio:
> Hi. I'm Salma.  
> Hello. I'm Noah.

Prompt:
> They're meeting for the first time.

[Continue]

No quiz yet.

---

## Screen 3 — Meet “Hello”

**Hello**

🔊 Hello.

> A greeting when you meet someone.

Example:
> Hello. I'm Hana.

[Continue]

---

## Screen 4 — Meet “Hi”

**Hi**

🔊 Hi.

> A common friendly greeting.

Example:
> Hi. I'm Adam.

[Continue]

---

## Screen 5 — Quick Check

🔊 Hi.

> What do you hear?

- Hi.
- Goodbye.

This internally uses AT-16.

---

## Screen 6 — Say Your Name

**I'm Rami.**

🔊 I'm Rami.

**My name is Rami.**

🔊 My name is Rami.

Note:

> **I'm** is a short way to say **I am**.

---

## Screen 7 — Listen and Repeat

🔊 Hi. I'm Mira.

> Repeat the sentence.

[Record]

Feedback:
> Clear! Your greeting and name were easy to understand.

---

## Screen 8 — Build It

Name card:
**Omar**

> Say hello and give the name.

Prompt support:
> Hi. I'm ___.

[Speak]

---

## Screen 9 — Your Turn

🔊 Hi!

> Say hello and say your name.

> You can use your real name or any name.

[Speak]

---

## Screen 10 — Lesson Complete

✅ **Now you can greet someone and say your name.**

You learned:
- Hello.
- Hi.
- I'm...
- My name is...

> Next: ask someone their name.

[Continue]

---

This is the intended learner experience.

The internal activity specification still exists behind these screens.

---

# 30. Example: Refactoring a Grammar-Rich Lesson

Suppose later the learner studies:

> `there is / there are`

The learner should not see:

1. gap fill
2. gap fill
3. reorder
4. speaking

A better experience:

## Situation

A short room description.

> There's a bed next to the window.  
> There are two chairs.

## Notice

Highlight:
- There's a...
- There are...

## Simple Explanation

> Use **There's a...** for one thing.  
> Use **There are...** for more than one.

## Practice

- choose
- reorder
- complete

## Use

> Look at the room and describe two things.

## Personalize

> Describe your room or an imaginary room.

---

# 31. Example: Refactoring a Listening Lesson

## Screen 1

**Finding the right bus**

> Listen and find the bus to the museum.

## Screen 2

Map / bus-stop visual.

## Screen 3

Audio first listen.

No transcript.

Question:
> Which bus?

## Screen 4

Second listen.

> What stop do you need?

## Screen 5

Language takeaway:

> Does this go to...?

## Screen 6

Pronunciation/repeat.

## Screen 7

Roleplay:

> Ask the driver.

Listening becomes a communication journey.

---

# 32. Example: Refactoring a Writing Lesson

## Opening

**Replying to a plan**

> Learn to answer a short message clearly.

## Read

> Hi Mia. Are you free at 7? Let's meet at the café.

## Understand

> What time?

## Notice

Show two possible replies.

## Mini Language Focus

- Yes, that's good.
- Sorry, I can't.
- How about 8?
- See you there.

## Guided Reply

Complete one short response.

## Independent Reply

Write your own.

## Feedback

Purpose first, grammar second.

## Completion

> Now you can reply to a simple plan.

---

# 33. Mobile UX Principles

For mobile-first lessons:

- one main action per screen
- tap targets large enough
- audio control consistent
- Continue button position consistent
- avoid long paragraphs
- allow scrolling only when content truly requires it
- keep dialogue lines readable
- keep speaking prompt visible during recording when appropriate
- preserve progress after interruption

---

# 34. Desktop / Web Principles

On wider screens:

- do not stretch text across the full width
- maintain focused content column
- dialogue may use two-column or chat-style layout
- visual + text may sit side by side
- avoid showing too many future activities at once
- maintain lesson pacing through progressive disclosure

---

# 35. Visual Consistency

Learners should learn the meaning of recurring visual patterns.

Examples:

- audio button always means listen/replay
- microphone always means speak
- lightbulb/help icon means hint
- highlighted phrase means target language
- feedback states remain consistent

Consistency lowers cognitive load.

---

# 36. Accessibility

Learner-facing screens should support:

- captions/transcript after listening attempt where appropriate
- keyboard navigation
- screen reader labels
- non-color-only feedback
- large touch targets
- readable contrast
- replay
- voice fallback where technology fails
- text alternative when pronunciation is not the skill being assessed

Accessibility support should not automatically count as cheating or reduced mastery.

---

# 37. Translation Strategy Hook

The screen architecture should support multiple product strategies:

- English-only
- optional translation
- translation on tap
- bilingual instructions
- beginner L1 scaffolding

This should be a product configuration.

Target English content should remain stable.

Translation should support comprehension, not replace English exposure.

---

# 38. Personalization Hook

Presentation screens may personalize:

> Hi, Ahmed.

or:

> Your friend is Sara.

But the lesson must remain functional without personal data.

Always allow fictional information where appropriate.

---

# 39. Learner-Facing Content Quality Checklist

Before approving a lesson, verify:

- [ ] Does the learner understand what they are learning?
- [ ] Is new language presented before it is tested?
- [ ] Does the learner experience language in context?
- [ ] Are explanations short and clear?
- [ ] Is there enough listening/audio where pronunciation matters?
- [ ] Are practice screens grouped into a meaningful sequence?
- [ ] Does the learner get to use the language?
- [ ] Does support decrease?
- [ ] Is feedback focused?
- [ ] Are internal curriculum labels hidden?
- [ ] Does the lesson feel like learning rather than a quiz?
- [ ] Does completion state what the learner can now do?
- [ ] Is the visible language original?
- [ ] Is the amount of text appropriate for the level?
- [ ] Is the lesson coherent on mobile?

---

# 40. Anti-Patterns

## Activity-Only Lesson

> exercise → exercise → exercise

No teaching or context.

---

## Explanation-Only Lesson

Long cards with very little learner action.

---

## Flashcard Tunnel

Every new word gets a card and immediate quiz.

---

## Quiz Before Teaching

New language first appears as a wrong-answer trap.

---

## Hidden Purpose

Learner does tasks without knowing what ability they are building.

---

## Grammar Lecture

Technical explanation dominates the communicative objective.

---

## Fake Dialogue

Conversation exists only as text to mine for grammar.

---

## Feedback Spam

Every tap causes a full-page explanation.

---

## Endless Continue Screens

Presentation is split so finely that the learner taps Continue more than they learn.

---

# 41. Architecture Decision

**Learner-Facing Lesson Experience & Screen Architecture v1: APPROVE AS PILOT PRESENTATION LAYER**

The product should not expose the internal activity architecture directly.

The learner should experience:

> **Teach → Model → Notice → Practise → Use → Feedback → Progress**

while the system internally tracks:

> lesson function → activity type → support level → skill → target language → assessment evidence

Both layers are necessary.

---

# 42. Immediate Next Step

Before creating another pilot chapter:

> **Refactor Pilot Chapter 1 into a learner-facing screen-by-screen version.**

Create a new artifact:

`a1_pilot_ch1_learner_experience_v1.md`

It should show exactly what the learner sees for:

1. Saying Hello
2. Asking Someone's Name
3. Meeting a New Person
4. Chapter Checkpoint

For each visible screen, include:

```yaml
screen_number:
screen_family:
learner_title:
learner_text:
media:
learner_action:
feedback:
internal_activity_reference:
```

The existing chapter file should remain the **pedagogical/internal specification**.

The new file will become the **learner-visible experience specification**.

After that, run the Pilot Chapter 1 Review against both layers together.
