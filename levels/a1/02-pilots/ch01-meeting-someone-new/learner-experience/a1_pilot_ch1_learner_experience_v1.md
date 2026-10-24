# A1 Pilot Chapter 1 — Learner Experience v1

## Status

**Recreated Learner-Facing Specification — Ready for UI Review**

This file defines the **actual learner-visible experience** for:

> **A1 → Chapter 1 → Meeting Someone New**

It is the learner-facing companion to the internal pedagogical pilot specification.

The internal specification may contain:
- activity IDs
- support levels
- scoring logic
- assessment weights
- authoring notes
- AI runtime rules

The learner does **not** see those items.

The learner sees:
- clear goals
- context
- visual teaching cards
- audio
- short explanations
- practice
- speaking
- conversation
- feedback
- progress
- completion

---

# 1. Chapter Identity

**Level:** A1  
**Chapter:** 1  
**Chapter Title:** Meeting Someone New

## Learner-Facing Chapter Goal

> **Meet someone, exchange names, respond to an introduction, and finish a short conversation.**

## Lessons

1. **Saying Hello**
2. **Asking Someone's Name**
3. **Meeting a New Person**
4. **Checkpoint: Meeting Someone New**

---

# 2. Canonical Language Boundary

The learner-facing Chapter 1 experience may actively teach:

- Hello.
- Hi.
- I'm...
- My name is...
- What's your name?
- Nice to meet you.
- This is my friend.
- See you.
- See you later.

It may lightly expose:

- you're
- welcome
- first name
- last name

Do **not** introduce productive work on:

- countries
- cities
- languages
- ages
- phone numbers
- spelling names
- jobs
- family relationships beyond the fixed chunk `This is my friend.`
- extended small talk

---

# 3. Visual Design Direction

The chapter should feel:

> **clean, friendly, focused, modern, calm, and premium**

The visual experience should not resemble:
- a worksheet
- a dense LMS
- a quiz app
- a children's game
- an endless flashcard stack

The learner should feel guided through a polished interactive lesson.

---

# 4. Visual System

## 4.1 Base Canvas

**Primary target:** mobile-first portrait screen.

Recommended design canvas:

```text
width: 390–430 logical px
min viewport height: 780 px
content max width: 100%
horizontal safe padding: 20–24 px
```

Desktop/web should preserve a focused learning column:

```text
content max width: 620–720 px
centered
```

Do not stretch lesson text across a wide desktop viewport.

---

## 4.2 Background

Default:
- warm near-white / very light cool grey
- subtle blue atmosphere allowed in hero areas
- no high-contrast decorative background behind instructional text

Suggested token:

```text
surface.page: #F8FAFE
surface.card: #FFFFFF
surface.softBlue: #EEF5FF
surface.softMint: #ECFAF7
surface.softPurple: #F4F0FF
surface.softPink: #FFF1F6
```

Exact production colors can be tuned during design-system implementation.

---

## 4.3 Primary Color

Use one strong course-action color for:
- primary CTA
- progress
- audio controls
- active selection
- key emphasis

Suggested direction:

```text
primary.600: vivid accessible blue
primary.100: very light blue
```

Do not use many competing saturated colors.

Secondary colors should identify **function**, not decorate randomly.

---

## 4.4 Functional Accent Roles

Recommended:

- **Blue:** primary action / listen / navigation
- **Teal or mint:** correct / speaking / success support
- **Purple:** pronunciation / speaking-focus moments
- **Pink:** language notice / grammar help
- **Amber:** contextual tip / example
- **Green:** completion / correct success state
- **Red:** reserved for meaningful error states only

---

## 4.5 Typography

Use a highly readable modern sans serif.

Hierarchy:

```text
Display / lesson title:
  30–36 px mobile
  700–800 weight

Screen title:
  26–32 px
  700–800

Card title:
  18–22 px
  650–750

Body:
  16–18 px
  400–500
  comfortable line height

Micro label:
  12–14 px
  600–700
  uppercase only when useful

Target phrase:
  28–40 px depending phrase length
  700–800
```

Avoid:
- tiny captions
- long all-caps headings
- thin grey instructional text

---

## 4.6 Corner Radius

Use generous rounded corners consistently.

Suggested:

```text
small control: 12–16 px
answer option: 14–18 px
teaching card: 20–24 px
hero / image card: 24–28 px
primary CTA: pill or 18–24 px
```

---

## 4.7 Elevation

Cards should use:
- thin subtle border
- very soft shadow
- no heavy floating-material effect

Hierarchy comes mainly from:
- spacing
- type
- surface color
- grouping

---

## 4.8 Spacing

Base spacing grid:

```text
4
8
12
16
20
24
32
40
```

Typical:
- screen horizontal padding: 20–24
- title → subtitle: 8–12
- major sections: 24–32
- card inner padding: 18–24
- option gaps: 10–12
- bottom CTA safe space: 16–24

---

## 4.9 Top Lesson Chrome

Every lesson screen should use a stable top shell.

Visible:
- Back / Close
- progress indicator
- optional small A1 badge

Recommended order:

```text
[Back]   [progress bar / steps]   [A1]
```

Do **not** repeat:
> Chapter 1 • Lesson 1

on every screen if progress already makes context clear.

Use it only on:
- opening screen
- meaningful transition
- checkpoint intro

---

## 4.10 Primary CTA

Use one consistent large bottom action.

Examples:
- Start
- Continue
- Practise
- Speak
- Start conversation
- Try again
- Finish

Primary CTA:
- full or near-full width
- high contrast
- clear disabled state
- reachable on mobile

Do not place two equally prominent primary buttons together.

---

# 5. Visual Asset Rule

Illustrations may show recurring original characters for continuity.

Recommended Chapter 1 recurring characters:
- **Maya**
- **Leo**
- **Salma**
- **Noah**
- **Alex**
- **Mia**

Visual style:
- warm modern editorial illustration
- friendly adults/young adults
- natural body language
- simple environments
- consistent character design across screens

Avoid:
- childish chibi proportions
- overly realistic uncanny imagery
- text embedded inside background scenery
- culturally stereotyped clothing/gestures as comprehension clues

---

# 6. Generated Visual Mockups

The previously generated separate images should be treated as **visual direction references**, not canonical learner text.

Examples currently available include visual concepts for:
- lesson opening
- learning goals
- situation/context
- listen and repeat
- Hello/Hi comparison
- listen and read
- grammar/help card
- pronunciation card

Important:

> If incidental text inside a generated mockup conflicts with this Markdown file, **this file wins**.

For example, generated visuals may contain extra phrases such as `Good morning` or `I'm a student.` Those are **not** part of the Chapter 1 canonical learner content.

---

# 7. Reusable Screen Components Used in Chapter 1

## C-01 Lesson Hero

Contains:
- optional illustration
- lesson title
- one-line can-do
- primary CTA

---

## C-02 Goal List

Contains 2–3 short learner promises.

Example:

> You'll learn:
> - how to say hello
> - how to say your name
> - how to use them together

Keep this optional. Do not repeat the same information on every lesson.

---

## C-03 Situation Card

Contains:
- visual
- one short context line
- optional Play button

Purpose:
> show why the language is useful

---

## C-04 Language Card

Contains:
- target word/phrase
- audio
- simple use/meaning
- optional illustration
- optional example

---

## C-05 Comparison Card

Used when two useful options are both correct.

Example:
- Hello
- Hi

Do not falsely rank one as correct if both are natural.

---

## C-06 Dialogue Player

Contains:
- avatars
- speaker names
- line-by-line dialogue
- play all
- tap line
- optional replay

---

## C-07 Notice / Help Card

Contains:
- one teaching point
- one or two examples
- no technical grammar lecture

---

## C-08 Pronunciation Card

Contains:
- audio
- focused visual cue
- short tip
- record / repeat

---

## C-09 Choice Practice

Contains:
- short prompt
- 2–4 answer options
- selected state
- correct/incorrect state

---

## C-10 Reorder Practice

Contains:
- clear prompt
- draggable word/turn chips
- Check action when needed

---

## C-11 Speaking Card

Contains:
- situation/prompt
- visible support if needed
- microphone
- replay model where appropriate
- post-attempt feedback

---

## C-12 AI Conversation Setup

Contains:
- situation
- learner role
- AI role
- goal
- optional useful phrases
- Start conversation

---

## C-13 Live AI Conversation

Contains:
- partner avatar/name
- conversation stream
- replay
- microphone/text input
- optional Help

No grammar lecture during normal conversation.

---

## C-14 Performance Feedback

Contains:
- goal result
- one strength
- one improvement
- retry or continue

---

## C-15 Lesson Completion

Contains:
- success mark
- ability statement
- 2–4 item recap
- Continue

---

# 8. LESSON 1 — Saying Hello

## Learner Promise

> **Learn to greet someone and say your name.**

## Experience Rhythm

> Open → Context → Meet greetings → Hear them → Say your name → Notice `I'm` → Pronunciation → Guided use → Personal use → Complete

## Recommended Learner-Visible Screens

**10 screens**

This count is deliberate but not globally mandatory.

---

## L1-S01 — Lesson Opening

**Screen family:** LF-01 Lesson Opening  
**Component:** C-01 Lesson Hero

### Learner Sees

Small label:
> Chapter 1 · Lesson 1

Title:
> **Saying Hello**

Subtitle:
> Learn to greet someone and say your name.

Hero illustration:
- two learners meeting
- friendly wave
- no instructional text embedded in the scene

Optional compact feature list:
- Meet useful phrases
- Listen and speak
- Use them yourself

Primary CTA:
> **Start**

### Interaction

Tap Start → L1-S02.

### Visual Notes

- large illustration takes ~35–45% viewport
- title sits above or directly below hero
- CTA anchored near bottom
- no quiz on opening screen

### Internal Reference

Lesson opening / learner orientation.

---

## L1-S02 — Situation: A First Meeting

**Screen family:** LF-02 Situation Setup  
**Component:** C-03 Situation Card

### Learner Sees

Eyebrow:
> Meet the language

Title:
> **A first meeting**

Text:
> You meet someone new before class.

Large scene illustration.

Audio card:
> Salma: Hi. I'm Salma.  
> Noah: Hello. I'm Noah.

Controls:
- Play
- replay after first play

Primary CTA:
> **Continue**

### Important

No comprehension question on this screen.

The learner first **experiences** the language.

### Visual Notes

- dialogue may appear in a bottom sheet over/under scene
- speaker avatar + name
- target phrases subtly emphasized
- audio progress optional

### Internal Reference

Context scene + input.

---

## L1-S03 — Meet “Hello”

**Screen family:** LF-03 Vocabulary Presentation  
**Component:** C-04 Language Card

### Learner Sees

Micro label:
> New greeting

Target:
> **Hello**

Audio button:
> 🔊

Meaning:
> A common greeting when you meet someone.

Example:
> Hello. I'm Hana.

Optional illustration:
- one character waving

Primary CTA:
> **Continue**

### Interaction

Audio can be replayed unlimited times.

### Visual Notes

Target word is the visual anchor.

Do not show phonetic notation in the default A1 UI.

---

## L1-S04 — Meet “Hi”

**Screen family:** LF-03 Vocabulary Presentation  
**Component:** C-04 Language Card

### Learner Sees

Target:
> **Hi**

Meaning:
> A common friendly greeting.

Audio:
> Hi.

Example:
> Hi. I'm Adam.

Small note:
> **Hello** and **Hi** both work here.

Primary CTA:
> **Continue**

---

## L1-S05 — Hello or Hi?

**Screen family:** LF-06 Language Notice / comparison  
**Component:** C-05 Comparison Card

### Learner Sees

Title:
> **Both are common**

Two equal cards:

### Card A
> Hello  
> 🔊

### Card B
> Hi  
> 🔊

Footer note:
> You can use both when you meet someone.

### Optional micro-practice

Prompt:
> Someone smiles and says “Hi!”

Choices:
- Hi!
- See you.

Correct:
> Hi!

### Feedback

Correct:
> Nice. **Hi** is a natural reply.

Incorrect:
> Try a greeting here: **Hi!**

Primary CTA after response:
> **Continue**

### Visual Notes

Do not make `Hello` look “formal correct” and `Hi` look “less correct.”

---

## L1-S06 — Say Your Name

**Screen family:** LF-04 Phrase Teaching  
**Component:** C-04 Language Card + example card

### Learner Sees

Title:
> **Say your name**

Phrase 1:
> **I'm Rami.** 🔊

Phrase 2:
> **My name is Rami.** 🔊

Short note:
> Both tell someone your name.

Primary CTA:
> **Continue**

### Visual Notes

Two phrase cards or stacked audio rows.

Avoid showing three or more variants.

---

## L1-S07 — Notice “I'm”

**Screen family:** LF-06 Language Notice  
**Component:** C-07 Notice Card

### Learner Sees

Title:
> **I'm is short for I am**

Examples:

> I am Maya.  
> **I'm Maya.**

Short explanation:
> **I'm** is a short, natural way to say **I am**.

Optional audio:
- I am Maya.
- I'm Maya.

Mini check:
> Which sounds more natural in a short introduction?

Options:
- I am Maya.
- I'm Maya.

Expected:
> I'm Maya.

### Feedback

> Yes. In everyday introductions, **I'm** is very common.

### Boundary

Do not introduce:
- contraction tables
- `he's`
- `she's`
- `we're`

---

## L1-S08 — Listen and Repeat

**Screen family:** LF-08 Pronunciation Teaching  
**Component:** C-08 Pronunciation Card

### Learner Sees

Title:
> **Listen and repeat**

Instruction:
> Say the sentence out loud.

Model:
> **Hi. I'm Mira.**

Controls:
- Play
- microphone

Short pronunciation tip:
> Say **I'm** as one short sound.

Primary action:
> **Tap to speak**

### After Attempt

If clear:
> **Clear!** Your greeting and name were easy to understand.

If `I'm` is unclear:
> Try **I'm** as one smooth sound: **I'm Mira.**

Actions:
- Try again
- Continue

### Visual Notes

Speaking feedback appears after the learner finishes.

Do not show live red error highlighting while speaking.

---

## L1-S09 — Your Turn

**Screen family:** LF-12 Example → Your Turn + LF-17 Speaking Setup  
**Component:** C-11 Speaking Card

### Learner Sees

Title:
> **Your turn**

Audio partner:
> 🔊 “Hi!”

Prompt:
> Say hello and say your name.

Support:
> Hi. I'm ___.

Secondary text:
> You can use your real name or any name.

Microphone:
> **Speak**

### Accepted Meaning

Examples:
- Hi. I'm Karim.
- Hello. I'm Zoe.
- Hi. My name is Noor.

### Feedback

Success:
> Great. You greeted someone and said your name.

If name omitted:
> Add your name: **Hi. I'm Noor.**

### Retry

One immediate retry offered when useful.

---

## L1-S10 — Lesson Complete

**Screen family:** LF-24 Lesson Completion  
**Component:** C-15 Lesson Completion

### Learner Sees

Success icon.

Title:
> **Nice work!**

Ability:
> You can greet someone and say your name.

Recap card:
- Hello / Hi
- I'm...
- My name is...

Preview:
> Next: ask someone their name.

Primary CTA:
> **Continue to Lesson 2**

Secondary:
> Review this lesson

---

# 9. LESSON 2 — Asking Someone's Name

## Learner Promise

> **Ask someone's name and respond naturally.**

## Experience Rhythm

> Retrieve → dialogue → teach question → notice sound → response choice → dialogue practice → ask aloud → mini exchange → complete

## Recommended Learner-Visible Screens

**11 screens**

---

## L2-S01 — Lesson Opening

Title:
> **Asking Someone's Name**

Subtitle:
> Learn to ask someone's name and respond naturally.

Compact illustration:
- two new people meeting

Primary CTA:
> **Start**

---

## L2-S02 — Quick Warm-Up

**Screen family:** practice / retrieval

Prompt:
> Someone says:

Audio:
> Hello.

Question:
> What can you say?

Options:
- Hi.
- My friend.
- Nice name.

Correct:
> Hi.

### Feedback

> Good. You remember the greeting.

Primary CTA:
> **Continue**

### Purpose

This is retrieval of known language, not teaching new language.

---

## L2-S03 — Listen to a Short Conversation

**Screen family:** LF-05 Dialogue Player  
**Component:** C-06 Dialogue Player

### Learner Sees

Title:
> **A short conversation**

Instruction:
> Listen to Maya and Leo.

Dialogue:

**Maya:** Hi. I'm Maya. What's your name?  
**Leo:** I'm Leo.  
**Maya:** Nice to meet you.  
**Leo:** Nice to meet you too.

Controls:
- Play all
- Play line by line
- Hear again

No full quiz initially.

Primary CTA:
> **Continue**

---

## L2-S04 — What Did Maya Ask?

**Screen family:** LF-13 Practice  
**Component:** C-09 Choice Practice

Prompt:
> What does Maya ask?

Options:
- Leo's name
- Leo's age
- Where Leo lives

Correct:
> Leo's name

### Feedback

> Right. **What's your name?** asks for a name.

Primary CTA:
> **Continue**

---

## L2-S05 — Useful Phrase: What's Your Name?

**Screen family:** LF-04 Phrase Teaching  
**Component:** C-04 Language Card

Target:
> **What's your name?**

Use:
> Ask this when you want to know someone's name.

Audio:
> 🔊 What's your name?

Example:

> A: What's your name?  
> B: I'm Dina.

Primary CTA:
> **Continue**

---

## L2-S06 — Pronunciation Tip

**Screen family:** LF-08 Pronunciation Teaching  
**Component:** C-08 Pronunciation Card

Phrase:
> What's your **NAME**? ↗

Tip:
> Stress **name**. Let your voice rise a little at the end.

Controls:
- Play
- Repeat

### Feedback

Only comment on:
- phrase intelligibility
- question shape where useful

Do not fail the learner for imperfect intonation.

---

## L2-S07 — Choose the Natural Reply

**Screen family:** LF-13 Practice  
**Component:** C-09 Choice Practice

Prompt:
> What's your name?

Options:
- I'm Sara.
- Nice to meet you.
- See you later.

Correct:
> I'm Sara.

Feedback:
> Yes. The question asks for your name.

---

## L2-S08 — Nice to Meet You

**Screen family:** LF-04 Phrase Teaching  
**Component:** C-04 Language Card

Target:
> **Nice to meet you.**

Use:
> Say this when you meet someone for the first time.

Audio:
> 🔊 Nice to meet you.

Mini dialogue:

> A: I'm Leo.  
> B: Nice to meet you.

Primary CTA:
> **Practise**

---

## L2-S09 — Complete the Conversation

**Screen family:** LF-13 Practice  
**Component:** dialogue gap

Dialogue:

> Hi. I'm Hana. ________

Choices:
- What's your name?
- See you later.
- My friend.

Correct:
> What's your name?

Then:

> I'm Liam.

Prompt:
> What can you say next?

Choices:
- Nice to meet you.
- What's your name?
- Hi is name.

Correct:
> Nice to meet you.

Feedback:
> Great. You built the first meeting step by step.

---

## L2-S10 — Ask Me

**Screen family:** LF-17 Speaking Setup  
**Component:** C-11 Speaking Card

Situation:
> You meet Eva.

Prompt:
> Ask Eva her name.

Support:
> ask / name

Microphone:
> **Speak**

Expected:
> What's your name?

Feedback:
> Good question.

Optional tip:
> Try a small rise at the end.

---

## L2-S11 — Lesson Complete

Title:
> **You can ask someone's name**

Recap:
- What's your name?
- I'm...
- Nice to meet you.

Preview:
> Next: introduce a friend and finish the conversation.

Primary CTA:
> **Continue to Lesson 3**

---

# 10. LESSON 3 — Meeting a New Person

## Learner Promise

> **Use greetings, names, introductions, and a closing in one short conversation.**

## Experience Rhythm

> Input → introduction chunk → natural response → closing → conversation order → guided roleplay → introduce friend → AI conversation → feedback → complete

## Recommended Learner-Visible Screens

**12 screens**

---

## L3-S01 — Lesson Opening

Title:
> **Meeting a New Person**

Subtitle:
> Put greetings and introductions together in a short conversation.

Primary CTA:
> **Start**

---

## L3-S02 — A Friend Joins

**Screen family:** LF-05 Dialogue Player  
**Component:** C-06

Dialogue:

**Nora:** Hi, Adam. This is my friend, Lina.  
**Lina:** Hi. I'm Lina.  
**Adam:** Hi, Lina. I'm Adam. Nice to meet you.  
**Lina:** Nice to meet you.

Controls:
- Play
- line by line

Primary CTA:
> **Continue**

---

## L3-S03 — New Phrase: This Is My Friend

**Screen family:** LF-04 Phrase Teaching

Target:
> **This is my friend, Lina.**

Use:
> Use this to introduce a friend.

Audio variants:
- This is my friend, Lina.
- This is my friend, Omar.

### Important

Do not open a grammar explanation for `my`.

The learner learns the phrase as one useful chunk.

---

## L3-S04 — What Can You Say?

**Screen family:** practice

Prompt:
> Someone says:

> This is my friend, Rami.

Options:
- Nice to meet you, Rami.
- What's your phone number?
- See you yesterday.

Correct:
> Nice to meet you, Rami.

Feedback:
> Yes. That's a natural first response.

---

## L3-S05 — Finish the Conversation

**Screen family:** LF-04 Phrase Teaching

Targets:
> **See you.**  
> **See you later.**

Use:
> Friendly ways to finish a short conversation.

Audio:
- both phrases

Primary CTA:
> **Continue**

---

## L3-S06 — Put the Conversation in Order

**Screen family:** LF-13 Practice  
**Component:** C-10 Reorder Practice

Cards:

- Hi. I'm Sara. What's your name?
- I'm Ben.
- Nice to meet you.
- Nice to meet you too.
- See you later!

Learner drags into order.

### Success Feedback

> Nice. That's a complete first meeting.

Visual stage summary:
> greet → names → friendly response → close

Learner-facing labels can be simplified or omitted if they feel too instructional.

---

## L3-S07 — Before You Speak

**Screen family:** LF-16 Quick Recap

Title:
> **Before you speak**

Compact phrase bank:
- Hi.
- I'm...
- What's your name?
- Nice to meet you.
- This is my friend...
- See you.

Primary CTA:
> **Practise**

This is intentionally compact.

---

## L3-S08 — Guided First Meeting

**Screen family:** LF-17 Speaking Setup  
**Component:** C-11

Situation:
> Meet Maya for the first time.

Goal:
> Say hello, exchange names, and finish naturally.

Visible phrase bank:
- Hi.
- I'm...
- What's your name?
- Nice to meet you.
- See you.

Microphone / simulated turns.

### Feedback

After the exchange:
> You completed the conversation.

One correction maximum.

---

## L3-S09 — Introduce Your Friend

**Screen family:** speaking

Character card:
> **Rana**

Prompt:
> Introduce Rana.

Support:
> This is my friend, ___.

Microphone.

Next item:
> **Max**

Prompt:
> Introduce Max.

No full sentence frame.

### Feedback

If:
> This my friend Max.

Show:
> Good meaning. Add **is**:  
> **This is my friend, Max.**

Offer retry.

---

## L3-S10 — AI Conversation Setup

**Screen family:** LF-18 AI Conversation Setup  
**Component:** C-12

Title:
> **Try a real conversation**

Situation:
> You meet Maya for the first time. Maya is with her friend Leo.

You are:
> A new person.

Maya is:
> Another learner.

Goal:
> Say your name, respond when Maya introduces Leo, and finish the conversation.

Optional useful language:
- I'm...
- Nice to meet you.
- See you.

Primary CTA:
> **Start conversation**

### Important

Do not reveal the full future conversation.

---

## L3-S11 — Live AI Conversation

**Screen family:** LF-19 Live Conversation  
**Component:** C-13

AI partner:
> Maya

### Runtime Example

Maya:
> Hi! I'm Maya. What's your name?

Learner responds.

Maya:
> Nice to meet you. This is my friend, Leo.

Learner responds.

Maya:
> Nice to meet you too. See you later!

Learner closes.

### UI

- partner avatar/name
- current turn prominently visible
- previous turns visible but de-emphasized
- microphone
- replay AI turn
- optional Help

Help:
> What can I say?

Possible hint:
- I'm...
- Nice to meet you.
- See you.

### No Inline Grammar Correction

If meaning is clear, continue.

---

## L3-S12 — Conversation Feedback + Lesson Complete

**Screen family:** LF-20 + LF-24  
**Component:** C-14 then C-15

### Goal

> **You completed the first meeting.**

### What Worked

Example:
> You gave your name clearly.

### One Improvement

Example:
> After an introduction, use **Nice to meet you.**

Actions:
- Try that part again
- Finish lesson

After successful completion:

> **Now you can meet someone new in a short conversation.**

Primary CTA:
> **Continue to Checkpoint**

---

# 11. LESSON 4 — Checkpoint: Meeting Someone New

## Learner Promise

> **Show that you can meet someone new in English.**

This lesson should look and feel slightly more assessment-focused:
- less teaching
- less phrase support
- familiar components
- clear feedback
- no surprise mechanics

## Recommended Learner-Visible Screens

**8 screens**

---

## L4-S01 — Checkpoint Opening

**Screen family:** checkpoint intro

Title:
> **Ready to try it?**

Subtitle:
> Meet someone new and use what you've learned.

Learner sees:
> You'll do a few quick checks, then have a short conversation.

Primary CTA:
> **Start Checkpoint**

No scoring percentages shown here.

---

## L4-S02 — Quick Check: Greeting

Prompt:
> Someone says **Hi!**

Options:
- Hello!
- My friend.
- What's later?

Correct:
> Hello!

Feedback:
- brief
- no teaching lecture

---

## L4-S03 — Quick Check: Friendly Response

Prompt:
> Someone says **Nice to meet you.**

Options:
- Nice to meet you.
- What's your name?
- See my friend.

Correct:
> Nice to meet you.

---

## L4-S04 — Listen for the Name

Listening setup:
> Listen for the person's name.

Audio:
> Hello. I'm Daniel.

Question:
> What's his name?

Options:
- Daniel
- David
- Maya

Replay:
- available according to checkpoint policy

Transcript:
- hidden until after response

---

## L4-S05 — Build the Question

Prompt:
> Build the question.

Word chips:
- What's
- your
- name
- ?

Learner reorders.

Correct:
> What's your name?

Feedback:
> Good.

No grammar explanation.

---

## L4-S06 — Conversation Challenge Setup

**Screen family:** AI conversation setup

Title:
> **Meet Alex**

Situation:
> You meet Alex for the first time. Alex is with Mia.

Goal:
- exchange names
- respond when Mia is introduced
- finish the conversation

Visible support:
- goal only

Do not show full phrase bank by default.

Optional Help button may be available but recorded internally.

Primary CTA:
> **Start conversation**

---

## L4-S07 — Can-Do Conversation

**Screen family:** live AI conversation

Alex:
> Hi! I'm Alex. What's your name?

Learner responds.

Alex:
> Nice to meet you. This is my friend, Mia.

Learner responds.

Alex:
> Nice to meet you too. See you later!

Learner responds.

### UI Rules

- familiar from Lesson 3
- no new controls
- no inline correction for minor errors
- allow replay of AI audio if product policy permits
- help available behind secondary action

---

## L4-S08 — Checkpoint Result

**Screen family:** checkpoint result / chapter completion

### Passed Example

Success mark.

Title:
> **You can meet someone new in English**

You can:
- greet someone
- exchange names
- respond to an introduction
- finish the conversation

Specific feedback:
> Your name and closing were clear.

Next focus if relevant:
> Keep practising **What's your name?** as one smooth question.

Primary CTA:
> **Continue**

Secondary:
> Review Chapter 1

---

## Retry State

If can-do is not yet functional:

Title:
> **Almost there**

Text:
> Your name was clear. Practise the response after an introduction.

Focus card:
> Nice to meet you.

Primary CTA:
> **Try that part again**

Do not force the learner to repeat every earlier checkpoint item unless evidence is also weak there.

---

# 12. Chapter Completion Screen

After checkpoint pass:

Success:
> 🎉

Title:
> **Chapter complete**

Main ability:
> You can meet someone new in English.

Progress summary:
- Greet someone ✓
- Exchange names ✓
- Introduce / respond ✓
- Close the conversation ✓

Next:
> Chapter 2 — Where Are You From?

Primary CTA:
> **Continue**

Optional secondary:
> Practise Chapter 1 again

---

# 13. Feedback Visual States

## Correct

Use:
- subtle mint/green background
- check icon
- brief text

Example:
> Nice! **Hi** is a natural reply.

Do not flood the entire screen bright green.

---

## Incorrect — Recoverable

Use:
- neutral or warm soft surface
- no aggressive red screen
- direct tip

Example:
> Try a greeting here: **Hi!**

Then:
> Try again

Red may be reserved for border/icon only when needed.

---

## Speaking Success

Show:
- waveform/record state complete
- simple success indicator
- one positive observation

Example:
> Clear! Your name was easy to understand.

---

## Speaking Improvement

Example:
> Try **I'm** as one smooth sound.

Buttons:
- Try again
- Continue, when retry is optional

---

## AI Conversation Result

Use a dedicated summary card.

Hierarchy:
1. Goal result
2. What worked
3. One improvement
4. Retry/Continue

---

# 14. Audio Interaction Design

Every audio control should behave consistently.

States:
- idle
- playing
- paused
- replay

Minimum actions:
- Play
- Replay

Optional:
- slow playback

Do not use different audio icons for vocabulary, dialogue, and pronunciation unless function genuinely differs.

---

# 15. Microphone Interaction Design

States:

```text
idle
listening
processing
feedback
retry
```

Idle:
> Tap to speak

Listening:
- clear live state
- timer/waveform optional
- Stop action

Processing:
> Checking...

Feedback:
- short result

Do not show false precision such as:
> Pronunciation score: 93.7%

A1 feedback should be understandable and useful.

---

# 16. Progress Behavior

Progress should reflect **meaningful lesson progression**, not raw internal activities.

Suggested top indicator:
- segmented or continuous

The learner should understand:
> I'm moving through the lesson.

Do not expose:
> 7/13 activities

unless product research shows it improves completion.

For Chapter 1:
- Lesson 1 → Lesson 4 chapter map can be shown outside the lesson
- inside a lesson, use simple lesson progress

---

# 17. Motion

Recommended:
- subtle card entrance
- smooth progress animation
- soft success transition
- microphone pulse while recording
- speaking waveform
- dialogue line highlight during playback

Avoid:
- excessive confetti after ordinary correct answers
- bouncing elements during reading
- game-like interruption after every item

Reserve celebratory motion for:
- lesson complete
- checkpoint pass
- chapter complete

---

# 18. Accessibility Requirements

All learner-facing Chapter 1 screens should support:

- readable contrast
- screen-reader labels for icons
- non-color-only correctness states
- captions/transcript available after listening attempt where appropriate
- large touch targets
- replay
- keyboard access on web
- microphone fallback
- text alternative when voice technology fails and pronunciation is not the criterion

Names must be handled carefully by speech recognition.

A recognition error on an unfamiliar name must not automatically become a language error.

---

# 19. Localization / L1 Support Hook

UI instructions may be localized.

Target English remains:

> Hi.  
> Hello.  
> I'm...  
> What's your name?

Possible product configurations:

- English-only
- translated instructions
- translation-on-tap
- bilingual beginner mode

The screen architecture should support all without rewriting the lesson.

---

# 20. Visual Consistency Checklist

For every Chapter 1 screen:

- [ ] same top lesson chrome
- [ ] same CTA placement
- [ ] same audio icon behavior
- [ ] same microphone behavior
- [ ] consistent card radii
- [ ] consistent spacing
- [ ] predictable feedback states
- [ ] illustrations use recurring visual language
- [ ] target phrase is visually dominant
- [ ] no unnecessary text
- [ ] no internal curriculum labels
- [ ] one primary learner action

---

# 21. Content Accuracy Checklist

Before UI handoff:

- [ ] No country/language vocabulary appears.
- [ ] No age/number content appears.
- [ ] No phone/email content appears.
- [ ] No spelling-name task appears.
- [ ] No job vocabulary appears.
- [ ] `This is my friend` remains a chunk.
- [ ] `I'm` explanation stays brief.
- [ ] No forced `I am a student` grammar expansion.
- [ ] `Good morning` is not added to the productive core.
- [ ] AI asks only Chapter 1-relevant questions.
- [ ] Every dialogue and example is original.

---

# 22. Image Generation / Design Batch Plan

For visual precision, do **not** generate all UI cards in one image.

Create separate images in small batches.

Recommended batch size:

> **4 separate screens per request**

This gives enough consistency while reducing:
- text corruption
- layout drift
- component inconsistency
- character inconsistency

## Batch A — Lesson 1 Foundation

1. L1-S01 Lesson Opening
2. L1-S02 Situation
3. L1-S03 Hello Card
4. L1-S04 Hi Card

## Batch B — Lesson 1 Teaching + Speaking

5. L1-S05 Hello/Hi Comparison
6. L1-S06 Say Your Name
7. L1-S07 Notice I'm
8. L1-S08 Listen and Repeat

## Batch C — Lesson 1 Finish + Lesson 2 Start

9. L1-S09 Your Turn
10. L1-S10 Lesson Complete
11. L2-S01 Lesson Opening
12. L2-S03 Dialogue Player

Continue in similar 4-screen batches.

For particularly complex screens:
- live AI conversation
- dialogue player
- checkpoint result

generate **1–2 screens per request** for maximum precision.

---

# 23. Handoff Rule

There are now two Chapter 1 files serving different purposes.

## Internal Pedagogy

`a1_pilot_ch1_meeting_someone_new_v1.md`

Answers:
> What are we teaching and why?

## Learner Experience

`a1_pilot_ch1_learner_experience_v1.md`

Answers:
> What exactly does the learner see and do?

Both are required.

When they conflict on learner-visible presentation:

> **This learner-experience file controls presentation.**

When they conflict on canonical curriculum scope:

> **The locked A1 canonical syllabus controls scope.**

---

# 24. Review Status

This recreated learner experience is ready for:

1. visual/UI review
2. screen-by-screen mockup generation
3. component-system mapping
4. Chapter 1 pilot review

The next recommended action is:

> **Generate the visual UI for L1-S01 through L1-S04 as four separate images, using this file as the canonical content specification.**
