# A1 Pilot Selection & Lesson Design v1

## Status

**Working Draft — Pre-Content Pilot Blueprint**

This document selects the first representative A1 pilot chapters and defines their lesson sequences.

It should be used with:

- `a1_canonical_syllabus_v1_locked.md`
- `lesson_architecture_v1.md`
- `activity_type_system_v1.md`
- `ai_conversation_specification_v1.md`
- `checkpoint_implementation_specification_v1.md`

This is **not yet full lesson content**.

It defines:

- which chapters should be piloted
- why each chapter was selected
- what design risk each pilot tests
- how many lessons the chapter currently needs
- each lesson's learner-facing title
- each lesson's micro-objective
- internal learning functions
- skill emphasis
- support progression
- high-value activity types
- AI Conversation placement
- checkpoint structure
- pilot success criteria

The purpose is to test the teaching system before generating the full A1 course.

---

# 1. Pilot Strategy

Do not pilot six easy chapters.

A useful pilot set should expose weaknesses in different parts of the system.

The six selected pilots are:

| Pilot | Chapter | Main system being tested |
|---:|---|---|
| 1 | **Ch1 — Meeting Someone New** | earliest-A1 onboarding, minimal language, social interaction |
| 2 | **Ch3 — Sharing Your Details** | accuracy, spelling, numbers, listening, repair, form completion |
| 3 | **Ch12 — Ordering at a Café** | full transaction, chunks, listening follow-up, politeness, AI roleplay |
| 4 | **Ch14 — Finding Your Way Around Town** | maps, spatial language, imperatives, listening-to-action |
| 5 | **Ch25 — Writing Simple Messages** | reading/writing-dominant architecture without forced AI |
| 6 | **Ch27 — When Something Goes Wrong** | late-A1 integration, clarification, repair, controlled AI complication |

Together these pilots test:

- early vs late A1
- social vs transactional vs problem interaction
- spoken accuracy
- practical listening
- practical reading
- map-based action
- pronunciation
- writing
- AI conversation
- checkpoint gating
- support reduction
- recycling
- pre-exposure/chunk behavior
- integrated prerequisite use

---

# 2. Why These Six, Not Six Random Chapters

## Ch1 — Meeting Someone New

Tests whether the product can teach **very little language well**.

Risk:
- overloading true beginners
- turning the first chapter into flashcards
- asking for production before enough support
- making conversation feel robotic

If Ch1 is weak, the whole course onboarding is weak.

---

## Ch3 — Sharing Your Details

Tests **precision communication**.

The learner must:
- hear accurately
- spell
- distinguish numbers
- enter information
- confirm
- correct

This exposes whether the activity system can handle:
- spelling
- number listening
- teen vs `-ty`
- form fields
- communication repair
- accuracy without becoming a test-prep lesson

---

## Ch12 — Ordering at a Café

Tests the **transaction architecture**.

The learner must:
- read a menu
- make a request
- understand a follow-up
- choose
- close politely

This is the strongest pilot for:
- complete interaction cycles
- functional chunks
- pronunciation
- AI roleplay
- can-do checkpoint design

---

## Ch14 — Finding Your Way Around Town

Tests **language + spatial action**.

The learner must:
- read a map/sign
- understand directions
- give directions
- repair confusion

This exposes whether:
- listening leads to action
- map interactions are useful
- `there is/are` recycles naturally
- imperative grammar remains communicative

---

## Ch25 — Writing Simple Messages

Tests whether the system can support a **writing-dominant chapter** without forcing the usual speaking/AI pattern.

The learner must:
- read a message
- understand purpose/details
- choose a suitable response
- write a clear short reply

This tests:
- non-speaking lesson architecture
- authentic micro-writing
- open-answer feedback
- punctuation/linkers
- checkpoint flexibility

---

## Ch27 — When Something Goes Wrong

Tests **late-A1 independence**.

The learner must:
- state a problem
- answer clarification
- ask for help
- understand a simple next step

This exposes:
- prerequisite recycling
- repair language
- controlled complication
- AI support ladder
- intelligibility
- A1/A2 boundary protection

---

# 3. Pilot Design Rules

The pilots must obey the following rules.

1. No chapter is forced into a fixed lesson count.
2. Every lesson has one communicative micro-objective.
3. Every lesson has a distinct role in the chapter journey.
4. No full lesson exists merely because “vocabulary”, “grammar”, or “AI” needs a slot.
5. Support decreases across the chapter.
6. New language load remains controlled.
7. Activity mechanics are selected by learning purpose.
8. AI appears only where genuine interaction adds value.
9. Checkpoints are built backward from the locked canonical criterion.
10. Full content remains original.

---

# 4. Support-Level Reference

Use the support levels from Activity Type System v1:

| Level | Meaning |
|---|---|
| **S0** | recognition only |
| **S1** | full model |
| **S2** | sentence frame |
| **S3** | keywords / phrase bank |
| **S4** | visual / situation prompt |
| **S5** | independent interaction |

The chapter should normally move toward less support.

---

# 5. Pilot 1 — Chapter 1: Meeting Someone New

## Canonical Can-Do

> Greet someone, exchange names, introduce another person, and end a very short conversation.

## Pilot Design Goal

Test:
- beginner onboarding
- minimal new language
- pronunciation from lesson one
- interaction without cognitive overload
- early AI with very predictable behavior

## Proposed Chapter Length

**4 lessons**

This chapter does not need six or eight lessons.

The communication goal is small and concrete.

---

## Lesson 1 — Saying Hello

### Micro-Objective

Recognize and use a basic greeting and say your name.

### Internal Functions

- Communicative Launch
- Vocabulary / Chunk Build
- Pronunciation
- Supported Speaking

### New Language

Core:
- Hello.
- Hi.
- I'm...
- My name is...

### Pronunciation

- sentence stress in greeting + name
- contraction `I'm`

### Skills

Primary:
- Listening
- Speaking

Supporting:
- Reading

### Support

**S0 → S2**

### High-Value Activities

- AT-01 Context Scene
- AT-02 Vocabulary Reveal Card
- AT-16 Listen and Choose
- AT-26 Listen–Repeat–Compare
- AT-28 Guided Spoken Response

### End Evidence

Learner can hear a greeting and respond:

> Hi. I'm ___.

---

## Lesson 2 — Asking Someone's Name

### Micro-Objective

Ask another person's name and respond naturally.

### Internal Functions

- Language Build
- Pattern Notice
- Interaction

### New Language

- What's your name?
- Nice to meet you.

Recycle:
- Hi.
- I'm...

### Pronunciation

- basic question intonation
- stress in `What's your name?`

### Skills

Primary:
- Listening
- Speaking

### Support

**S1 → S3**

### High-Value Activities

- AT-11 Grammar / Pattern Notice
- AT-13 Natural Response Choice
- AT-14 Dialogue Gap
- AT-27 Shadow / Chunk Repeat
- AT-28 Guided Spoken Response

### End Evidence

Learner can complete:

> Hi. What's your name?  
> I'm ___.  
> Nice to meet you.

---

## Lesson 3 — Meeting a New Person

### Micro-Objective

Complete a very short first-meeting interaction including an introduction or response to one.

### Internal Functions

- Contextual Input
- Functional Interaction
- Speaking Practice
- Embedded AI Conversation

### Language

New chunk:
- This is my friend.

Recycle:
- Hello / Hi
- What's your name?
- I'm...
- Nice to meet you.
- See you.

### Skills

Primary:
- Speaking interaction
- Listening

### Support

**S3 → S4**

### High-Value Activities

- AT-15 Dialogue Reconstruction
- AT-13 Natural Response Choice
- AT-30 Guided Roleplay
- AT-36 Retry with Feedback

### AI Design

**Embedded mini roleplay**, not a standalone AI lesson.

AI difficulty:
- A1-Early
- 4–6 meaningful turns
- no complication

Learner must:
- greet
- exchange name
- respond to introduction or introduce one person
- close

### End Evidence

Learner completes one predictable first-meeting roleplay.

---

## Lesson 4 — Checkpoint: Meeting Someone New

### Canonical Criterion

Meet someone in a short roleplay: greet, exchange names, introduce one person or respond to an introduction, and close appropriately.

### Suggested Composition

Retrieval:
- 1–2 natural-response items

Listening:
- identify name/greeting

Can-Do Performance:
- short AI roleplay

### Support

Checkpoint:
- situation visible
- no full phrase bank
- optional task instruction only

### Pass Gate

Can-Do Performance >= Functional.

---

## Pilot Questions Ch1 Must Answer

- Is the first lesson understandable to a true beginner?
- Can we avoid translation-heavy teaching?
- Is speaking introduced without pressure?
- Is the AI roleplay useful at only 4–6 turns?
- Are question intonation and contraction feedback understandable?
- Can the learner finish the chapter without feeling that they simply memorized a script?

---

# 6. Pilot 2 — Chapter 3: Sharing Your Details

## Canonical Can-Do

> Give, understand, spell, repeat, correct, and confirm basic personal and contact information.

## Pilot Design Goal

Test:
- exact information
- spelling
- phone/email
- numbers 0–100
- age
- listening precision
- forms
- confirmation and repair

## Proposed Chapter Length

**6 lessons**

This chapter has several distinct accuracy subskills and deserves more development than Ch1.

---

## Lesson 1 — Spelling Your Name

### Micro-Objective

Spell a name clearly and understand a short spelled name.

### Internal Functions

- Language Build
- Pronunciation
- Listening Accuracy

### Language

- How do you spell that?
- letters/alphabet
- first name / last name

### Pronunciation

- alphabet letter groups
- confusable letter names

### Skills

Primary:
- Listening
- Speaking

Supporting:
- Reading/Writing

### Support

**S0 → S2**

### Activities

- AT-17 Listen and Discriminate
- AT-18 Listen and Capture Detail
- AT-19 Type What You Hear
- AT-26 Listen–Repeat–Compare
- AT-28 Guided Spoken Response

### End Evidence

Learner can spell a short name and capture another spelled name.

---

## Lesson 2 — Giving Numbers Clearly

### Micro-Objective

Say and understand practical numbers, including age and phone-number sequences.

### Internal Functions

- Vocabulary / Number Build
- Pronunciation
- Listening

### Language

- numbers 0–100
- How old are you?
- I'm ___.

### Pronunciation

- teen vs `-ty`
- number grouping/rhythm

### Skills

Primary:
- Listening
- Speaking

### Support

**S1 → S3**

### Activities

- AT-17 Listen and Discriminate
- AT-18 Listen and Capture Detail
- AT-26 Listen–Repeat–Compare
- AT-28 Guided Spoken Response
- AT-37 Mixed Retrieval Burst

### End Evidence

Learner can communicate an age and one practical number sequence clearly.

---

## Lesson 3 — Sharing Your Phone and Email

### Micro-Objective

Give and record a phone number and email address.

### Internal Functions

- Functional Literacy
- Vocabulary / Chunk Build
- Listening-to-Writing

### Language

- What's your phone number?
- What's your email address?
- at
- dot

### Skills

Primary:
- Listening
- Speaking
- Writing

Supporting:
- Reading

### Support

**S2 → S3**

### Activities

- AT-01 Context Scene
- AT-18 Listen and Capture Detail
- AT-21 Read and Locate
- AT-32 Micro-Writing Completion
- AT-29 Information Gap

### End Evidence

Learner can exchange fictitious contact details accurately.

---

## Lesson 4 — Checking the Details

### Micro-Objective

Confirm, correct, and request repetition when information is unclear.

### Internal Functions

- Communication Strategy
- Interaction
- Repair

### Language

- Is that...?
- Can you repeat that?
- Sorry?
- No, it's...
- Yes, that's right.

### Skills

Primary:
- Listening
- Speaking

### Support

**S2 → S4**

### Activities

- AT-12 Meaning or Use Choice
- AT-13 Natural Response Choice
- AT-14 Dialogue Gap
- AT-29 Information Gap
- AT-36 Retry with Feedback

### End Evidence

Learner repairs one deliberately controlled misunderstanding.

---

## Lesson 5 — Exchanging Your Details

### Micro-Objective

Complete a short personal-information exchange from start to finish.

### Internal Functions

- Speaking Practice
- AI Conversation
- Integrated Skills

### Required Functions

- give name
- spell
- give one number
- give phone/email
- confirm/correct

### Support

**S3 → S4**

### Activities

- AT-37 Mixed Retrieval Burst
- AT-30 Guided Roleplay
- AT-29 Information Gap
- AT-36 Retry with Feedback

### AI Design

A1-Early/Core transition.

Expected:
- 6–8 meaningful turns

Controlled variation:
- one spelling or number clarification

### End Evidence

Learner completes a coherent information exchange with no answer-level support.

---

## Lesson 6 — Checkpoint: Sharing Your Details

### Assessment

Comprehension:
- capture one name/number

Functional literacy:
- complete one form field

Can-Do:
- exchange fictional details
- spell
- confirm or correct one detail

### Critical Information

At least one:
- name spelling
- phone number
- email
- age

must be communicated accurately enough to be understood.

---

## Pilot Questions Ch3 Must Answer

- Does the product distinguish listening failure from typing failure?
- Is teen vs `-ty` feedback usable?
- Can speech-recognition uncertainty be handled fairly?
- Are forms and speaking connected rather than separate?
- Does repair feel natural instead of artificially induced?
- Can accuracy matter without making the lesson punitive?

---

# 7. Pilot 3 — Chapter 12: Ordering at a Café

## Canonical Can-Do

> Order simple food and drinks politely, respond to basic service questions, and close the transaction.

## Pilot Design Goal

This is the **primary transactional pilot**.

Test:
- menu reading
- chunk-based grammar
- listening
- politeness
- complete interaction cycles
- AI roleplay
- transaction checkpoint

## Proposed Chapter Length

**6 lessons**

---

## Lesson 1 — Choosing from the Menu

### Micro-Objective

Read a simple café menu and identify an item you want.

### Internal Functions

- Communicative Launch
- Core Vocabulary
- Functional Reading

### Language

Core:
- coffee
- tea
- water
- sandwich
- cake
- small
- large

Recycle:
- food/drink

### Skills

Primary:
- Reading

Supporting:
- Listening/Speaking

### Support

**S0 → S2**

### Activities

- AT-23 Read and Act
- AT-03 Image ↔ Word Match
- AT-06 Contextual Word Choice
- AT-35 Personalize / My Words

### End Evidence

Learner can use a simple menu to make one choice.

---

## Lesson 2 — Asking for What You Want

### Micro-Objective

Make a polite café request.

### Internal Functions

- Chunk Build
- Meaning / Use Notice
- Controlled Practice
- Pronunciation

### Language

- I'd like...
- Can I have...?
- please

### Boundary

Teach as functional request patterns.

Do not expand into modal grammar analysis.

### Pronunciation

- sentence stress
- polite intonation

### Support

**S1 → S3**

### Activities

- AT-12 Meaning or Use Choice
- AT-07 Gap Completion
- AT-09 Build from Keywords
- AT-26 Listen–Repeat–Compare
- AT-28 Guided Spoken Response

### End Evidence

Learner can request one item politely in two supported ways.

---

## Lesson 3 — Answering the Server

### Micro-Objective

Understand and answer common follow-up questions.

### Internal Functions

- Contextual Listening
- Functional Interaction

### Language

- Small or large?
- Anything else?
- That's all, thanks.
- Here you are.

### Skills

Primary:
- Listening
- Speaking

### Support

**S1 → S3**

### Activities

- AT-16 Listen and Choose
- AT-13 Natural Response Choice
- AT-14 Dialogue Gap
- AT-15 Dialogue Reconstruction

### End Evidence

Learner can answer:
- size question
- anything else question

---

## Lesson 4 — From Hello to Thank You

### Micro-Objective

Understand and build the whole café interaction cycle.

### Internal Functions

- Functional Interaction
- Pronunciation
- Dialogue Processing

### Interaction Cycle

> initiate → request → follow-up → response → complete → close

### Pronunciation

- chunking
- polite request rhythm

### Support

**S2 → S4**

### Activities

- AT-15 Dialogue Reconstruction
- AT-27 Shadow / Chunk Repeat
- AT-14 Dialogue Gap
- AT-30 Guided Roleplay

### End Evidence

Learner can complete the cycle with a phrase bank.

---

## Lesson 5 — Ordering at the Café

### Micro-Objective

Complete a realistic café transaction with reduced support.

### Internal Functions

- Speaking Practice
- AI Conversation
- Retry

### AI Band

**A1-Core**

### Support

Start:
- **S3**

Retry:
- **S4** if successful
- restore support if needed

### AI Requirements

Learner:
- orders drink
- orders or declines snack
- answers one follow-up
- closes

Allowed complication:
- `Small or large?`

No:
- unavailable item negotiation
- complaint
- dietary explanation
- payment failure

### Activities

- AT-30 Guided Roleplay
- AT-36 Retry with Feedback

### End Evidence

Learner completes the transaction without scripted lines.

---

## Lesson 6 — Checkpoint: Ordering at a Café

### Composition

Retrieval:
- natural response

Listening:
- one service follow-up

Language:
- build one polite request

Can-Do:
- AI café transaction

### Weighting

- Can-Do: 50%
- Listening: 20%
- Language Control: 20%
- Retrieval: 10%

### Pass Gate

Learner must:
- make request
- answer follow-up
- close

---

## Pilot Questions Ch12 Must Answer

- Do chunks feel usable without grammar over-explanation?
- Does menu reading genuinely feed the roleplay?
- Does the learner understand what the server says?
- Does AI react rather than interview?
- Can the learner complete a whole transaction rather than produce isolated sentences?
- Is politeness feedback concrete and non-pedantic?

---

# 8. Pilot 4 — Chapter 14: Finding Your Way Around Town

## Canonical Can-Do

> Ask where a place is and follow or give very simple directions.

## Pilot Design Goal

Test:
- maps
- location language
- `there is/are` recycling
- imperative grammar
- listening-to-action
- direction chunking
- repair

## Proposed Chapter Length

**6 lessons**

---

## Lesson 1 — Places Around You

### Micro-Objective

Identify common places and say where a place is relative to another place.

### Internal Functions

- Vocabulary
- Location Recycling
- Functional Reading

### Language

Core:
- bank
- shop
- supermarket
- pharmacy
- hospital
- station
- park
- hotel

Recycle:
- next to
- opposite
- near
- there is/are

### Support

**S0 → S2**

### Activities

- AT-03 Image ↔ Word Match
- AT-22 Read and Match
- AT-23 Read and Act
- AT-37 Mixed Retrieval Burst

### End Evidence

Learner can identify places on a simple map and describe one location.

---

## Lesson 2 — Asking Where a Place Is

### Micro-Objective

Ask whether a place is nearby and ask where it is.

### Language

- Excuse me...
- Where is...?
- Is there a ... near here?

### Internal Functions

- Functional Interaction
- Grammar Expansion
- Politeness

### Support

**S1 → S3**

### Activities

- AT-11 Pattern Notice
- AT-08 Arrange the Words
- AT-13 Natural Response Choice
- AT-28 Guided Spoken Response

### End Evidence

Learner can initiate a direction request.

---

## Lesson 3 — Following Simple Directions

### Micro-Objective

Understand 2–3 simple direction steps and follow them on a map.

### Language

- Go straight.
- Turn left.
- Turn right.
- at the corner

### Skills

Primary:
- Listening

Supporting:
- Reading

### Pronunciation

- strong stress on direction words

### Support

**S0 → S3**

### Activities

- AT-16 Listen and Choose
- AT-20 Follow and Act
- AT-24 Sequence Information
- AT-25 Pronunciation Notice

### End Evidence

Learner reaches the correct place on a map after hearing short directions.

---

## Lesson 4 — Giving Directions Clearly

### Micro-Objective

Give 2–3 simple route steps and repair one misunderstanding.

### Internal Functions

- Grammar / Imperatives
- Pronunciation
- Repair
- Speaking

### Language

- Go straight.
- Turn...
- It's next to...
- Sorry, left?
- Yes, left.

### Support

**S2 → S4**

### Activities

- AT-09 Build from Keywords
- AT-27 Chunk Repeat
- AT-29 Information Gap
- AT-36 Retry with Feedback

### End Evidence

Learner gives a route clearly enough to be followed.

---

## Lesson 5 — Finding the Pharmacy

### Micro-Objective

Ask for directions and complete a short direction exchange.

### Internal Functions

- AI Conversation
- Interaction
- Repair

### AI Band

A1-Core.

### Learner Must

- initiate politely
- ask for place/directions
- understand essential direction
- confirm if needed
- thank/close

### Allowed Complication

AI gives one direction containing:
- left/right clarification

### Support

**S3 → S4**

### Activities

- AT-30 Guided Roleplay
- AT-36 Retry with Feedback

---

## Lesson 6 — Checkpoint: Finding Your Way Around Town

### Can-Do

Ask for a place and correctly follow or give a route containing 2–3 steps.

### Suggested Assessment

- map reading
- listening and act
- short direction roleplay

### Critical Information

- left/right
- destination
- one location relation

---

## Pilot Questions Ch14 Must Answer

- Is the map interaction intuitive?
- Can listening be assessed through action rather than trivia?
- Are left/right errors diagnosed correctly?
- Does pronunciation focus support meaning?
- Does `there is/are` feel recycled rather than retaught from zero?
- Can the AI manage directions without overloading the learner?

---

# 9. Pilot 5 — Chapter 25: Writing Simple Messages

## Canonical Can-Do

> Read and write short practical everyday messages and a very simple profile.

## Pilot Design Goal

Test:
- writing-first architecture
- reading-to-writing
- authentic message length
- open-answer scoring
- punctuation/linkers
- chapter design without mandatory AI

## Proposed Chapter Length

**5 lessons**

No standalone AI Conversation is needed.

---

## Lesson 1 — Reading Everyday Messages

### Micro-Objective

Identify who a short message is for, what it is about, and one key practical detail.

### Internal Functions

- Contextual Reading
- Functional Comprehension

### Text Types

- plan
- arrival message
- apology
- simple question

### Support

**S0 → S2**

### Activities

- AT-21 Read and Locate
- AT-22 Read and Match
- AT-23 Read and Act

### End Evidence

Learner understands the purpose and required action in a short message.

---

## Lesson 2 — Writing a Clear Reply

### Micro-Objective

Write an appropriate short reply that answers the sender's practical need.

### Internal Functions

- Message Structure
- Functional Writing

### Language

- Hi...
- Thanks.
- Yes / No / Sorry...
- See you...

### Support

**S1 → S3**

### Activities

- AT-13 Natural Response Choice
- AT-15 Message Reconstruction
- AT-33 Guided Message / Reply

### End Evidence

Learner writes one short functional reply from prompts.

---

## Lesson 3 — Confirming and Changing Plans

### Micro-Objective

Confirm, decline, apologize, or change one practical detail in a message.

### Language

Recycle:
- Chapter 22 plan language
- time/place
- sorry

New written control:
- and
- but
- then
- capitals
- punctuation

### Support

**S2 → S4**

### Activities

- AT-07 Gap Completion
- AT-33 Guided Message / Reply
- AT-32 Micro-Writing Completion
- AT-36 Retry with Feedback

### End Evidence

Learner can modify one plan detail clearly.

---

## Lesson 4 — Message Challenge

### Micro-Objective

Read a short message and independently write the required reply.

### Internal Functions

- Fluency
- Transfer
- Writing Feedback

### Support

**S4**

### Activities

- AT-21 Read and Locate
- AT-33 Guided Message / Reply with minimal guidance
- AT-36 Retry with Feedback

### Feedback Priorities

1. message purpose
2. required information
3. understandable language
4. target conventions
5. minor spelling/punctuation

### End Evidence

Learner independently handles a practical short-message task.

---

## Lesson 5 — Checkpoint: Writing Simple Messages

### Assessment

Reading:
- understand source message

Can-Do Writing:
- reply appropriately
- include required information
- close naturally

### Weighting Example

- Can-Do Writing: 60%
- Reading: 20%
- Language Control: 15%
- Retrieval: 5%

### No Forced Speaking

Speaking is not needed to pass this chapter.

---

## Pilot Questions Ch25 Must Answer

- Can open writing be evaluated fairly without exact-string matching?
- Can the system accept multiple valid replies?
- Is writing feedback concise enough for A1?
- Does the course avoid forcing 4–6 sentences?
- Does a non-AI chapter still feel rich and interactive?
- Are punctuation and language feedback separated from communicative success?

---

# 10. Pilot 6 — Chapter 27: When Something Goes Wrong

## Canonical Can-Do

> Explain a very simple practical problem, answer a clarification question, and ask for basic help.

## Pilot Design Goal

Test:
- late-A1 integration
- heavy recycling
- simple problem language
- clarification
- support ladder
- AI controlled complication
- A1/A2 boundary

## Proposed Chapter Length

**6 lessons**

---

## Lesson 1 — Saying There's a Problem

### Micro-Objective

State that something is wrong or that you have a problem.

### Internal Functions

- Language Build
- Chunk Build
- Recycle Grammar

### Language

- I have a problem.
- Something is wrong.
- There's a problem with...

Recycle:
- there is/are
- have

### Support

**S1 → S3**

### Activities

- AT-12 Meaning or Use Choice
- AT-07 Gap Completion
- AT-09 Build from Keywords
- AT-28 Guided Spoken Response

### End Evidence

Learner can state a simple problem clearly.

---

## Lesson 2 — Lost, Missing, or Not Working

### Micro-Objective

Explain whether an item is lost, missing, or not working.

### Language

- I can't find...
- It's lost.
- It doesn't work.
- wrong...

Recycle:
- possessions
- shopping/hotel/transport vocabulary
- `can't`
- limited `doesn't`

### Support

**S2 → S3**

### Activities

- AT-03 Image ↔ Phrase Match
- AT-06 Contextual Word Choice
- AT-14 Dialogue Gap
- AT-28 Guided Spoken Response

### End Evidence

Learner can explain one concrete practical problem.

---

## Lesson 3 — Answering Clarification Questions

### Micro-Objective

Understand and answer one simple question that helps identify the problem.

### Examples

- Which bag?
- What colour is it?
- What room?
- Which ticket?
- Where did you see it? — only if controlled and supported; avoid making fuller past questions productive

### Internal Functions

- Listening
- Clarification
- Recycling

### Support

**S1 → S4**

### Activities

- AT-16 Listen and Choose
- AT-18 Listen and Capture Detail
- AT-13 Natural Response Choice
- AT-29 Information Gap

### End Evidence

Learner answers one relevant clarification question.

---

## Lesson 4 — Asking for Help Clearly

### Micro-Objective

Use stress, repair, and help language to make the key problem understandable.

### Language

- Can you help me?
- I need help.
- Sorry?
- Can you repeat that?

### Pronunciation

- key-word stress
- contrastive stress
- repair intonation

### Support

**S2 → S4**

### Activities

- AT-25 Pronunciation Notice
- AT-26 Listen–Repeat–Compare
- AT-27 Chunk Repeat
- AT-30 Guided Roleplay
- AT-36 Retry with Feedback

### End Evidence

Learner can repeat/rephrase the key problem when asked.

---

## Lesson 5 — Getting Help

### Micro-Objective

Complete a simple problem-and-help interaction with one controlled clarification.

### Internal Functions

- AI Conversation
- Speaking Practice
- Repair
- Integration

### AI Band

**A1-Late**

### Learner Must

- get attention
- state problem
- answer one clarification
- ask for help
- understand a basic next step
- close

### Allowed Complication

One only:
- ask identifying colour
- ask room number
- ask which ticket/item

### Forbidden

- formal complaint
- refund
- compensation
- complex travel disruption
- advice/negotiation
- policy explanation

### Support

**S4**

### Activities

- AT-30 Guided Roleplay
- AT-36 Retry with Feedback

### End Evidence

Learner completes the interaction with reduced support.

---

## Lesson 6 — Checkpoint: When Something Goes Wrong

### Assessment

Comprehension:
- one clarification / next step

Can-Do:
- problem roleplay

### Required Evidence

Learner:
- states problem
- provides one key detail
- answers clarification
- requests help

### Pass Boundary

Grammar imperfection is acceptable if meaning remains clear.

The learner must not be required to solve the problem in A2-level detail.

---

## Pilot Questions Ch27 Must Answer

- Does the AI support repair without giving away answers?
- Is one complication enough to feel interactive?
- Can the learner use recycled language from several chapters?
- Are `doesn't`, `can't`, and `there is/are` handled as usable language rather than a grammar review?
- Does the scenario remain A1?
- Can voice-recognition uncertainty be separated from learner language failure?

---

# 11. Pilot Lesson Count Summary

| Chapter | Lessons |
|---|---:|
| Ch1 — Meeting Someone New | **4** |
| Ch3 — Sharing Your Details | **6** |
| Ch12 — Ordering at a Café | **6** |
| Ch14 — Finding Your Way Around Town | **6** |
| Ch25 — Writing Simple Messages | **5** |
| Ch27 — When Something Goes Wrong | **6** |

Total proposed pilot lessons:

> **33 lessons**

This is not a target for future chapters.

It is simply the shortest complete design currently judged appropriate for these six competencies.

---

# 12. Pilot Coverage Matrix

| Design capability | Ch1 | Ch3 | Ch12 | Ch14 | Ch25 | Ch27 |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| True-beginner onboarding | ✓ |  |  |  |  |  |
| Vocabulary/chunk introduction | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Grammar noticing | light | light | chunk | ✓ | light | recycle |
| Practical listening | ✓ | ✓✓ | ✓✓ | ✓✓ |  | ✓ |
| Practical reading | light | ✓ | ✓ | ✓ | ✓✓ | light |
| Pronunciation | ✓ | ✓✓ | ✓ | ✓ | optional | ✓ |
| Information accuracy |  | ✓✓ |  | ✓ | ✓ | ✓ |
| Form completion |  | ✓ |  |  |  |  |
| Map/action interaction |  |  |  | ✓✓ |  |  |
| Transaction |  |  | ✓✓ |  |  |  |
| Writing-dominant design |  | ✓ |  |  | ✓✓ |  |
| Early AI | ✓ | ✓ |  |  |  |  |
| Transactional AI |  |  | ✓✓ | ✓ |  |  |
| Late-A1 AI |  |  |  |  |  | ✓✓ |
| Communication repair | light | ✓✓ | light | ✓ |  | ✓✓ |
| Open-answer feedback | light | light | ✓ | ✓ | ✓✓ | ✓ |
| Controlled complication |  | ✓ | ✓ | ✓ |  | ✓✓ |
| Chapter-specific checkpoint | ✓ | ✓ | ✓ | ✓ | ✓ | ✓ |
| A1/A2 boundary test |  |  | ✓ |  |  | ✓✓ |

`✓✓` = major stress-test.

---

# 13. Recommended Pilot Build Order

Do not necessarily build pilots in chapter-number order.

Recommended product-design order:

## 1. Ch1 — Meeting Someone New

Reason:
- validates beginner onboarding
- establishes base interaction UX

## 2. Ch12 — Ordering at a Café

Reason:
- fastest way to stress-test the complete architecture
- vocabulary + chunks + listening + pronunciation + AI + checkpoint

## 3. Ch3 — Sharing Your Details

Reason:
- tests technical accuracy cases: spelling, numbers, forms, speech recognition

## 4. Ch14 — Finding Your Way Around Town

Reason:
- tests map/action mechanics and functional listening

## 5. Ch25 — Writing Simple Messages

Reason:
- proves the architecture works without mandatory AI/speaking

## 6. Ch27 — When Something Goes Wrong

Reason:
- tests the mature late-A1 system after earlier AI behavior has been refined

---

# 14. Recommended Pilot Review Gates

After each pilot chapter is fully authored, review it before proceeding blindly.

## Gate A — Curriculum Integrity

- Does every lesson support the locked can-do?
- Did any untaught language slip in?
- Are prerequisites used correctly?
- Is A1/A2 boundary preserved?

## Gate B — Learning Journey

- Does each lesson have a distinct purpose?
- Is there unnecessary duplication?
- Does support decrease?
- Does input lead to use?

## Gate C — Activity System

- Are activity types being used for their intended purpose?
- Are we overusing MCQ/gap fill?
- Are open activities accepting valid variation?
- Does activity chaining feel coherent?

## Gate D — AI Behavior

When relevant:
- does AI react naturally?
- does AI avoid the interview pattern?
- is complication level correct?
- is correction timing appropriate?
- is retry useful?

## Gate E — Assessment

- does checkpoint test the chapter can-do?
- is the can-do task truly the gate?
- are supporting items proportional?
- does retry target the actual weakness?

## Gate F — UX / Motivation

- is the chapter too long?
- is any lesson too repetitive?
- does the learner feel progress?
- does the final performance feel earned?

---

# 15. Pilot Metrics to Observe

If product telemetry becomes available, useful signals include:

- lesson completion
- item retry rate
- hint use
- audio replay
- speaking retry
- AI conversation completion
- conversation support usage
- checkpoint first-attempt pass
- checkpoint pass after targeted retry
- abandonment point
- repeated error categories

Interpret cautiously.

High replay on number listening may indicate:
- appropriate challenge

or:
- unclear audio

Telemetry needs curriculum review, not automatic conclusions.

---

# 16. Pilot Revision Rules

The design system is not permanently frozen yet.

Pilots may reveal that we should:

### Merge Activity Types

If two types behave identically in real lessons.

### Split Activity Types

If one type needs meaningfully different scoring/UX.

### Change Support Levels

If transitions are too abrupt.

### Change AI Turn Bands

If interactions feel too short/long.

### Change Checkpoint Weighting

If supporting quiz scores distort can-do evidence.

### Change Lesson Architecture

If a learning function consistently requires separation or combination.

Do **not** change the locked chapter can-do casually because of a UI preference.

---

# 17. What Is Locked vs Still Experimental

## Locked

- A1 chapter count
- chapter order
- chapter titles
- canonical can-do goals
- major grammar/vocabulary/function boundaries
- prerequisite logic

## Pilot-Validated but Still Adjustable

- lesson counts
- lesson titles
- lesson sequencing inside chapters
- activity chains
- support levels
- AI turn ranges
- complication implementation
- checkpoint item mix
- feedback wording
- UI mechanics

This distinction is important.

The syllabus should not drift while we experiment with teaching design.

---

# 18. Full Pilot Lesson Record Schema

When we author full pilot lessons, each lesson should contain:

```yaml
level:
chapter_number:
chapter_title:
lesson_number:
lesson_title:

lesson_micro_objective:
lesson_functions:
primary_skills:
secondary_skills:

new_language:
  grammar:
  vocabulary:
  chunks:
  collocations:

recycled_language:
pre_exposure_chunks:

pronunciation_focus:

support_start:
support_end:

scenario:
input_text_or_dialogue:
input_purpose:

activities:
  - activity_number:
    activity_type_id:
    learning_purpose:
    ui_mechanic:
    prompt:
    items:
    feedback:
    support_level:

speaking_task:
ai_conversation:
writing_task:

lesson_exit_evidence:
feedback_priorities:
originality_check:
```

Not every field needs content in every lesson.

---

# 19. Pilot Chapter Record Schema

Each completed pilot chapter should additionally track:

```yaml
pilot_review:
  canonical_can_do_alignment:
  lesson_count_fit:
  prerequisite_integrity:
  language_load:
  activity_variety:
  support_progression:
  listening_quality:
  reading_quality:
  speaking_quality:
  writing_quality:
  pronunciation_value:
  ai_value:
  checkpoint_validity:
  originality:
  issues_found:
  architecture_changes_recommended:
```

This allows the pilots to improve the system systematically.

---

# 20. Pilot Success Standard

The pilot phase passes when we can answer **yes** to all of the following:

1. Can early A1 learners move from recognition to basic interaction without overload?
2. Can practical listening test action rather than trivia?
3. Can vocabulary and grammar feed a communicative task instead of existing as endpoints?
4. Can AI conversations remain natural and genuinely A1?
5. Can the product handle exact details such as names and numbers fairly?
6. Can writing be assessed by purpose rather than exact wording?
7. Can chapters use different lesson structures without feeling inconsistent?
8. Can checkpoints gate on can-do performance?
9. Can targeted retries teach rather than punish?
10. Can all content remain original while using reference products only for patterns?

If any answer is **no**, revise the teaching system before generating the full course.

---

# 21. Decision

**Pilot Selection: APPROVED**

Selected pilot chapters:

1. **Meeting Someone New**
2. **Sharing Your Details**
3. **Ordering at a Café**
4. **Finding Your Way Around Town**
5. **Writing Simple Messages**
6. **When Something Goes Wrong**

Proposed total:

> **33 pilot lessons**

These six chapters provide enough diversity to test the full A1 teaching architecture without prematurely generating hundreds of lessons.

---

# 22. Next Step

The next step is **Full Pilot Lesson Authoring**.

Do not generate all 33 pilot lessons simultaneously.

Recommended order:

> **Begin with Chapter 1 — Meeting Someone New.**

Author all four lessons completely, including:
- original input
- activity-by-activity sequence
- exercise items
- audio/dialogue text
- speaking prompts
- embedded AI roleplay
- feedback
- checkpoint

Then conduct a **Pilot Chapter Review** before moving to Chapter 12.

This lets the earliest real lesson content expose weaknesses in the architecture before they are repeated across the other pilots.
