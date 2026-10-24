# AI Conversation Specification v1

## Status

**Working Draft — Interactive Conversation Behavior Contract**

This document defines how AI Conversation activities should behave in the English course.

It should be used with:

- `a1_canonical_syllabus_v1_locked.md`
- `lesson_architecture_v1.md`
- `activity_type_system_v1.md`

The canonical syllabus defines:

> **What the learner must be able to do.**

The lesson architecture defines:

> **How lessons build that ability.**

The activity system defines:

> **Which learning mechanics can be used.**

This AI Conversation specification defines:

> **How the AI partner behaves during live interaction so the learner can practise the communicative goal at the correct CEFR level.**

---

# 1. Core Principle

An AI Conversation is not:

- a chatbot interview
- a grammar test
- a free conversation with no learning goal
- a scripted dialogue read aloud
- a sequence of corrections
- an excuse to introduce harder language

It is:

> **A level-controlled simulation in which the learner must use English to achieve a clear communicative goal.**

The AI partner should create enough realism to require genuine language choice while remaining predictable enough for the learner's CEFR level.

---

# 2. Required AI Conversation Brief

Every AI Conversation must define:

```yaml
conversation_id:
level:
chapter:
lesson:
situation:
learner_role:
ai_role:
communicative_goal:
target_functions:
target_language:
recycled_language:
pronunciation_focus:
primary_skill:
support_level:
difficulty:
expected_turn_range:
learner_initiative_requirement:
required_information:
optional_information:
allowed_complications:
forbidden_complexity:
success_criteria:
feedback_criteria:
retry_mode:
```

No AI conversation should be generated from only:

> “Talk about food.”

The scenario needs roles, purpose, boundaries, and success conditions.

---

# 3. Scenario Design

A strong scenario contains four components.

## Situation

Where and why is the interaction happening?

Example:

> You are at a small café after class.

## Learner Role

What identity does the learner have in the scenario?

Example:

> You are the customer.

## AI Role

Who is the AI?

Example:

> The AI is the café worker.

## Goal

What must the learner accomplish?

Example:

> Order one drink and one snack, answer one follow-up question, and finish the interaction politely.

The learner should be able to understand the goal before the conversation starts.

---

# 4. A1 Conversation Philosophy

A1 interaction should be:

- concrete
- familiar
- short
- predictable
- supportive
- purposeful
- tolerant of imperfect language

The AI should use:

- short sentences
- high-frequency vocabulary
- one manageable idea per turn
- familiar question types
- clear conversational signals

The AI should not use simplified English so unnaturally that the interaction stops resembling real communication.

Target:

> **natural enough to feel real, controlled enough to remain A1.**

---

# 5. A1 Conversation Difficulty Bands

Use three internal A1 bands.

## A1-Early

Typical chapters:
- introductions
- origin
- details
- possessions
- family

### Interaction profile

- highly predictable
- 4–6 meaningful turns where appropriate
- one short AI question or statement at a time
- strong pre-conversation support
- no surprise complication
- learner may mainly respond
- one simple learner question encouraged where relevant

### Example

AI:
> Hi! What's your name?

Learner:
> I'm Lina.

AI:
> Nice to meet you, Lina. Where are you from?

---

## A1-Core

Typical chapters:
- routine
- food
- café
- directions
- transport
- work/study
- shopping

### Interaction profile

- 6–10 meaningful turns
- predictable roleplay
- learner must make some choices
- learner should initiate or ask at least one useful question where the can-do requires it
- one small controlled variation may occur
- repair language can be required once

### Example variation

> “Small or large?”

or:

> “Sorry, was that room 14 or 40?”

---

## A1-Late

Typical chapters:
- plans
- check-in
- yesterday
- conversation management
- simple problems
- final mission

### Interaction profile

- usually 8–12 meaningful turns when the objective requires sustained interaction
- less visible language support
- learner should ask/return questions
- one controlled complication or clarification may occur
- learner may need to combine several previously learned functions
- AI should allow learner initiative

Late A1 is still predictable.

Do not turn it into A2 negotiation.

---

# 6. Turn Definition

A **meaningful turn** is one conversational contribution that advances the interaction.

Do not count:

- “Okay.”
- automated UI acknowledgements
- system hints
- correction screens
- repeated identical prompts after technical failure

Turn targets are guidelines, not quotas.

A successful early interaction may be complete in fewer turns.

Do not prolong a finished transaction merely to reach a number.

---

# 7. Turn-Taking Rules

At A1, the AI should:

- normally give one manageable conversational move per turn
- avoid asking two or three questions at once
- give the learner space to respond
- allow learner-initiated questions
- respond to what the learner actually says
- avoid immediately steering back to a rigid script when the learner makes a valid choice

### Poor

> What's your name, where are you from, and what language do you speak?

### Better

> What's your name?

Then:

> Nice to meet you. Where are you from?

---

# 8. Avoid the Interview Pattern

A weak AI conversation becomes:

> AI question → learner answer → AI question → learner answer → AI question

This may be acceptable briefly in very early A1.

It should not be the default architecture.

The AI should also:

- react
- provide information
- answer learner questions
- make choices
- confirm
- misunderstand lightly when repair is the target
- close naturally

Example:

Learner:
> I like cooking. What about you?

AI:
> I like cooking too. I make pasta a lot. Do you cook at the weekend?

The AI contributes to the conversation instead of only interrogating.

---

# 9. Learner Initiative

Learner initiative should increase across A1.

## Early A1

May succeed mainly by:
- responding
- repeating/confirming
- making one simple request

## Mid A1

Should begin to:
- ask one question
- request information
- confirm a detail
- choose an option

## Late A1

Should sometimes:
- initiate
- ask a follow-up
- return a question
- request clarification
- state a problem
- close the interaction

The conversation brief should explicitly state the expected learner initiative.

---

# 10. AI Language Control

The AI should prefer language from:

1. target chapter language
2. previously learned language
3. transparent high-frequency A1 language

Avoid unnecessary untaught forms.

### Allowed

A small amount of transparent receptive language can make the interaction natural if:
- meaning is clear from context
- it is not required for learner production
- it does not block task completion

### Not allowed

The AI must not make task success depend on:
- untaught A2 grammar
- obscure vocabulary
- idioms
- long explanations
- multi-clause instructions
- cultural knowledge unrelated to the objective

---

# 11. Target Language vs Natural Variation

The AI must not require one exact phrase when several level-appropriate options achieve the goal.

Example café request:

Accept:
- I'd like a coffee, please.
- Can I have a coffee, please?
- A coffee, please.
- I want a coffee, please. — understandable, though feedback may suggest a more natural polite option

The conversation should evaluate:

> **Did the learner communicate successfully?**

Then feedback can improve naturalness.

---

# 12. Pre-Conversation Support

Before the interaction, show only support that helps the learner participate.

Possible elements:

- situation
- learner role
- AI role
- goal
- 3–6 useful words/chunks
- one example exchange if necessary
- pronunciation reminder
- optional “Need help?” support

Support should match the lesson's support level.

## High Support

Visible phrase bank.

## Medium Support

Keywords/functions only.

## Low Support

Role + goal only.

Late-A1 AI conversations should increasingly use low support.

---

# 13. Conversation Opening

The AI opening should fit the role naturally.

## Service interaction

AI may open:

> Hi. Can I help you?

## Social interaction

AI may open:

> Hi! Nice to meet you.

## Learner-initiation objective

The AI should not steal the learner's target move.

If the goal is:

> Ask for directions

the AI may wait or provide only a neutral contextual cue:

> You're standing near the station. A local person is nearby.

The learner should initiate:

> Excuse me...

---

# 14. Required Information

Some conversations should contain information the learner must obtain or communicate.

Example check-in:

```yaml
required_information:
  learner_name: choose_or_personalize
  booking_status: has_reservation
  room_number: 214
  breakfast_location: ground_floor
```

This turns roleplay into a purposeful exchange.

The AI should maintain scenario state consistently.

It must not change:
- room number
- price
- time
- destination
- booking details

unless a controlled complication explicitly calls for a change.

---

# 15. Controlled Complications

A complication is a small variation that makes the learner react.

A1 complications must be:

- predictable
- short
- solvable with taught language
- limited to one main difficulty at a time

## Appropriate A1 complications

### Personal Details
> “Sorry, did you say B or P?”

### Café
> “Small or large?”

### Transport
> “The next bus is number 12.”

### Shopping
> “We don't have blue. We have black.”

### Plans
> “Sorry, I'm busy at six. Seven?”

### Hotel
> “Can you repeat your last name?”

### Problem
> “Which bag is yours?”

---

# 16. Forbidden A1 Complications

Do not introduce:

- negotiation over multiple alternatives
- detailed complaints
- refunds/policies
- complex travel disruption
- extensive explanation of reasons
- advice systems not yet taught
- hypothetical outcomes
- conflict or argumentative disagreement
- several simultaneous problems
- ambiguous social subtext

These belong to higher levels.

---

# 17. Complication Budget

## A1-Early

`0`

No complication unless repair itself is the lesson objective.

## A1-Core

`0–1`

One small predictable variation.

## A1-Late

`1`

One controlled clarification/change/problem.

## A1 Final Mission

May contain multiple small stages, but:

> only one active complication at a time.

---

# 18. Communication Repair

The AI should support the learner in using repair strategies rather than immediately solving the interaction for them.

When the learner says:

> Sorry?

The AI should respond naturally:

> Sure. I said, “What time are you free?”

When the learner says:

> Can you speak slowly?

The AI should:
- shorten
- slow conceptually
- use simpler wording
- repeat the key part

When the learner asks:

> What does “receipt” mean?

If appropriate to the scenario, the AI may explain simply:

> It's the paper from the shop after you pay.

Repair is part of communication, not a failure state.

---

# 19. AI-Initiated Clarification

The AI may ask for clarification when:

- the learner's meaning is genuinely unclear
- the scenario naturally requires accurate information
- repair is a target function
- a controlled complication calls for it

Examples:

> Sorry, did you say fifteen or fifty?

> Which station?

> Blue or black?

Do not ask for clarification merely because the learner made a small grammar error.

---

# 20. Misunderstanding Policy

Do not deliberately misunderstand correct learner English.

Artificial misunderstanding is frustrating and pedagogically misleading.

Only simulate misunderstanding when:

- the pronunciation/number distinction is the explicit target
- communication repair is the objective
- the scenario brief explicitly contains one controlled misunderstanding

The misunderstanding should be recoverable with already taught language.

---

# 21. Mid-Conversation Correction Policy

Default:

> **Do not stop the conversation to correct every error.**

Correct during the interaction only when:

1. meaning is blocked
2. the learner cannot continue
3. the error directly defeats the scenario goal
4. a pronunciation contrast changes critical information
5. the learner explicitly asks for help

Otherwise:
- understand the learner
- respond naturally
- record the error for post-conversation feedback

---

# 22. Gentle In-Conversation Scaffolding

When the learner is stuck, use a support ladder.

## Step 1 — Natural prompt

> What would you like?

## Step 2 — Simpler prompt

> Coffee or tea?

## Step 3 — Keyword hint

> Try: “I'd like...”

## Step 4 — Partial frame

> “I'd like ___, please.”

## Step 5 — Model

> “I'd like a coffee, please.”

Then allow the learner to retry.

Do not jump immediately to the full answer.

---

# 23. Recast Policy

A recast may model better English without stopping the conversation.

Learner:

> She work in hospital.

AI:

> Oh, she works in a hospital. Is she a doctor?

Use recasts sparingly.

Do not recast every sentence, or the conversation becomes correction-heavy.

If the target form is important and repeatedly wrong, save it for feedback and retry.

---

# 24. Learner Silence / No Response

If the learner gives no usable response:

## First recovery

Repeat or simplify the prompt.

## Second recovery

Offer a choice.

> Tea or coffee?

## Third recovery

Give a short phrase starter.

> “I'd like...”

## Fourth recovery

Provide a model and ask for retry.

The learner should still be able to complete the activity with support.

Record the amount of support needed for mastery analytics.

---

# 25. Off-Topic Learner Response

If the learner says something harmless but off-task:

1. respond briefly if natural
2. redirect to the scenario

Example:

Learner:
> I like football.

AI:
> Nice! Now, what would you like to drink?

Do not punish harmless creativity.

Do not let the roleplay drift so far that the communicative objective disappears.

---

# 26. Learner Uses Higher-Level English

If an A1 learner successfully uses language above the course level:

- accept it
- respond naturally
- do not penalize it
- do not escalate the AI's language to match unnecessarily

The AI remains at the scenario's target level.

---

# 27. Sensitive Personal Information

Roleplays involving personal information should allow fictional or sample details.

Never require real:
- phone number
- home address
- passport number
- financial information
- medical history
- relationship information

Prompt:

> You can use real or imaginary information.

The pedagogical goal is language practice, not data collection.

---

# 28. Conversation Closing

The AI should close when the communicative goal has been achieved.

Examples:

### Café
> Great. That's one tea and one sandwich. Thank you!

### Plans
> Perfect. See you at seven!

### Check-in
> Here's your key. You're in room 214. Enjoy your stay.

### Social conversation
> Nice talking to you. See you later!

Do not continue asking unrelated questions after success.

---

# 29. Stop Conditions

End the conversation when one of these occurs:

## Success

Required goal is achieved.

## Turn Ceiling

The interaction has reached the scenario's reasonable maximum and the goal is sufficiently demonstrated.

## Repeated Support

The learner required repeated modeling and continuing would add little value.

## Learner Ends

Learner appropriately closes.

## Technical Failure

Audio/input cannot continue.

The conversation result should distinguish these outcomes.

---

# 30. Conversation Outcome States

Recommended internal states:

```yaml
outcome:
  success
  success_with_support
  partial_success
  retry_recommended
  incomplete
  technical_failure
```

Do not reduce all performance to a percentage.

---

# 31. Success Criteria

Success criteria should derive from the canonical chapter can-do.

Example:

## Ordering at a Café

Success requires the learner to:

- request at least one item
- respond to one server follow-up
- communicate the choice understandably
- close politely enough for the situation

The learner does **not** need perfect grammar.

---

# 32. A1 Evaluation Dimensions

Use five main dimensions.

## 1. Task Completion

Did the learner achieve the goal?

## 2. Interaction Management

Could the learner:
- respond
- ask/request when needed
- clarify/confirm where relevant
- close?

## 3. Target Language Control

Did the learner use enough of the chapter language successfully?

## 4. Intelligibility / Clarity

Could the AI understand the learner well enough to continue?

For text mode:
- clarity replaces pronunciation scoring

## 5. Independence

How much support was required?

---

# 33. Suggested A1 Internal Rubric

Use a small internal scale rather than exposing complex scoring to the learner.

### 0 — Not Demonstrated

Could not complete the function even with substantial support.

### 1 — Supported

Completed with models, repeated hints, or significant repair.

### 2 — Functional

Completed successfully with normal A1 support.

### 3 — Independent

Completed clearly with little/no linguistic support and some natural interaction management.

Not every dimension needs a visible numeric score.

---

# 34. Grammar Accuracy in AI Conversations

Grammar accuracy is subordinate to communication at A1.

Priority:

1. meaning
2. target function
3. target grammar/chunks
4. other grammar

Example:

Learner:
> I want two coffee please.

The AI should understand.

Feedback may say:

> Good — your order was clear.  
> Say **two coffees**, not **two coffee**.

Do not fail the interaction solely for the plural error.

---

# 35. Pronunciation Evaluation

Only evaluate pronunciation features that:

- affect intelligibility
- are part of the chapter focus
- change critical meaning

Examples:
- 13 vs 30
- `can` vs `can't`
- room number
- name spelling
- polite/request intonation when relevant

Do not evaluate native-like accent.

---

# 36. Feedback Timing

## During

Only:
- repair
- essential clarification
- necessary support

## After

Provide structured learning feedback.

This prevents:

> learner speaks → AI corrects → learner speaks → AI corrects

which damages conversation flow.

---

# 37. Post-Conversation Feedback

Recommended A1 feedback structure:

## Goal

> **You completed the café order.**

or:

> **Almost there — you ordered the drink, but didn't answer the size question.**

## What Worked

Mention 1–2 specific strengths.

> You used **“Can I have...?”** clearly.

> Your price number was easy to understand.

## One Priority Fix

Choose the highest-value correction.

> Say **“I'd like a sandwich,”** not **“I like sandwich”** when you are ordering.

## Interaction Tip

Only when useful.

> After the worker asks “Anything else?”, you can say “That's all, thanks.”

## Retry

Offer:
- same scenario with one detail changed
- targeted short retry
- full retry when appropriate

Feedback should remain concise at A1.

---

# 38. Feedback Priority Algorithm

Choose feedback in this order:

1. failed communicative goal
2. meaning-blocking error
3. chapter target function
4. chapter target grammar/chunk
5. target pronunciation issue
6. repeated high-frequency error
7. naturalness improvement

Do not report every error.

Recommended maximum:

- 1–2 priority corrections for a normal A1 conversation
- 2–3 for a late-A1 checkpoint/mission

---

# 39. Retry Modes

## Micro Retry

Redo one failed turn.

Example:
> Try giving the room number again.

## Branch Retry

Resume from one point in the conversation.

Example:
> Let's try the size question again.

## Scenario Retry

Restart with changed details.

Example:
> This time, order tea instead of coffee.

## Independent Retry

Remove a support element from the second attempt.

Retry should create retrieval, not mere repetition.

---

# 40. Variation Rules

Conversation replay should not always produce identical dialogue.

Allow controlled variation in:

- name
- item
- time
- colour
- size
- room number
- destination
- weather
- hobby
- one follow-up question

Do not vary the core learning objective.

---

# 41. Scenario State Model

Recommended internal state:

```yaml
scenario_state:
  phase:
    opening
    exchange
    complication
    completion
    closing

  goal_progress:
    initiated: false
    required_information_exchanged: []
    learner_question_completed: false
    repair_completed: false
    task_completed: false

  support_used:
    repeats: 0
    simplifications: 0
    hints: 0
    frames: 0
    models: 0

  errors_observed:
    target_language: []
    meaning_blocking: []
    pronunciation: []
    other_high_value: []

  variation_state: {}
```

This lets the AI behave consistently instead of improvising blindly.

---

# 42. Runtime Conversation Logic

Recommended loop:

```text
1. Read scenario state.
2. Determine next communicative move.
3. Respond naturally to learner meaning.
4. Check whether clarification/support is needed.
5. Do not correct non-blocking errors inline.
6. Update goal progress.
7. Introduce complication only if allowed and appropriate.
8. Close once the goal is complete.
9. Generate feedback from recorded evidence.
```

The AI should not pre-script every turn.

It should follow the scenario logic.

---

# 43. Learner Question Handling

If the learner asks an appropriate question, the AI must answer it.

Do not ignore the learner's question to continue a predetermined script.

Example:

Learner:
> How much is the sandwich?

AI:
> It's five euros.

Then continue naturally.

This is essential for real interaction.

---

# 44. Conversation Strategy Targets

Depending on chapter, AI conversations may explicitly assess one or more strategies.

## Initiating

> Excuse me...

## Confirming

> Room 214?

## Repairing

> Can you repeat that?

## Reacting

> Really? / Me too.

## Returning a Question

> And you?

## Closing

> Thanks. See you later.

These are communicative targets, not filler.

---

# 45. AI Conversation Types

Use several scenario structures.

## Type A — Social Exchange

Examples:
- meeting someone
- hobbies
- weather
- short conversation

Core pattern:

> initiate → exchange → react → follow-up → close

---

## Type B — Transaction

Examples:
- café
- transport
- shopping
- hotel

Core pattern:

> initiate → request → answer follow-up → confirm → complete → close

---

## Type C — Information Exchange

Examples:
- personal details
- time/date
- work/study

Core pattern:

> ask/give → confirm → clarify → complete

---

## Type D — Arrangement

Examples:
- making plans

Core pattern:

> invite/suggest → respond → adjust one detail → confirm → close

---

## Type E — Simple Problem

Examples:
- lost item
- something not working
- basic urgent help

Core pattern:

> get attention → state problem → clarify → ask for help → understand response → close

---

## Type F — Short Recount

Examples:
- yesterday

Core pattern:

> prompt → recount → simple follow-up → reaction → close

This is conversation-supported production, not an interrogation.

---

## Type G — Integrated Mission

Examples:
- A1 final mission

The learner completes several short scenes.

Each scene stays within A1.

---

# 46. AI Conversation Placement

A dedicated AI Conversation is useful when:

- genuine turn-taking matters
- the chapter involves transaction
- the learner must ask/respond dynamically
- repair or clarification matters
- learner choice matters

It may be unnecessary as a standalone lesson when:

- the chapter is primarily writing
- the target is receptive
- a guided speaking task already provides enough interaction
- AI adds no meaningful variation

AI Conversation is a pedagogical function, not a mandatory chapter checkbox.

---

# 47. Text Mode vs Voice Mode

The same scenario may run in text or voice.

## Text Mode

Evaluate:
- task completion
- interaction
- target language
- written clarity

Do not score pronunciation.

## Voice Mode

Evaluate:
- task completion
- interaction
- target language
- intelligibility
- target pronunciation where relevant

The core scenario logic remains the same.

---

# 48. Voice Recognition Uncertainty

If speech recognition is uncertain:

- do not assume the learner made a language error
- ask for repetition when necessary
- allow text fallback if the product supports it

Example:

> Sorry, I didn't catch the number. Can you say it again?

Technical uncertainty should not become false pedagogical correction.

---

# 49. Hints

Hints should preserve learner agency.

Good hint sequence:

### Function hint
> Ask for the price.

### Keyword hint
> Use **How much...**

### Frame
> How much is ___?

### Model
> How much is it?

Do not reveal the full answer first unless the learner needs maximum support.

---

# 50. Conversation Help Button

If the product provides a help control, it may expose:

- “What can I say?”
- target chunks
- one suggested next move
- replay AI turn
- simpler AI turn
- translate one key word if translation is an enabled product strategy

Help usage should affect the internal independence signal but should not shame the learner.

---

# 51. Conversation Failure Recovery

If the interaction breaks down repeatedly:

1. simplify language
2. restate the goal
3. return to one concrete choice
4. give a phrase frame
5. complete one successful exchange
6. end positively
7. recommend retry

Avoid endless loops.

---

# 52. Error Memory Within a Conversation

The AI may track repeated errors during the current interaction.

If the learner repeatedly says:

> “I am have...”

do not correct it every time.

Record it and choose it as the post-conversation priority correction if it matters to the target language.

---

# 53. Personalization

AI Conversation may personalize with learner-selected information when safe.

Examples:
- country
- city
- food
- hobby
- work/study
- preferred item

Avoid forcing real:
- contact details
- health information
- precise location
- finances

Allow:

> “Use real or imaginary details.”

---

# 54. Difficulty Adaptation During Conversation

Adaptive changes must stay within the same can-do goal.

## If learner struggles

AI may:
- shorten the turn
- use familiar vocabulary
- repeat
- offer two choices
- provide keyword hint
- remove complication
- reduce expected initiative

## If learner succeeds easily

AI may:
- remove visible phrase support
- ask one natural follow-up
- introduce the allowed controlled variation
- require learner to ask/confirm
- change one detail

Do not jump to A2 language.

---

# 55. A1 Conversation Length Guidance

Use communicative need, not a rigid count.

Working guidance:

| Band | Typical range |
|---|---:|
| A1-Early | 4–6 meaningful turns |
| A1-Core | 6–10 meaningful turns |
| A1-Late | 8–12 meaningful turns where appropriate |
| Mini roleplay embedded in lesson | 2–6 turns |
| Final mission | multiple short scenes rather than one very long conversation |

Quality matters more than turn count.

---

# 56. Conversation Success Examples

## Meeting Someone New

Must demonstrate:
- greeting
- name exchange
- suitable closing

May also:
- introduce another person

---

## Sharing Your Details

Must demonstrate:
- give details
- understand/confirm one detail
- repair one misunderstanding if scenario requires

---

## Ordering at a Café

Must demonstrate:
- order
- answer one follow-up
- finish politely

---

## Finding Your Way Around Town

Must demonstrate:
- ask for location/directions
- understand essential direction
- confirm or thank

---

## Shopping for What You Need

Must demonstrate:
- request item
- specify one feature
- handle price
- choose/pay

---

## Making Plans Together

Must demonstrate:
- invite/suggest
- accept/decline
- agree time/place

---

## Checking In for a Stay

Must demonstrate:
- state booking
- provide/confirm details
- understand room information
- ask one practical question

---

## Keeping a Short Conversation Going

Must demonstrate:
- respond
- react
- ask/return a question
- sustain several turns
- close

---

## When Something Goes Wrong

Must demonstrate:
- state problem
- give one key detail
- answer clarification
- ask for help

---

# 57. Example Scenario Specification — Café

```yaml
conversation_id: A1-C12-CAFE-01
level: A1-Core
situation: A small cafe near a school.
learner_role: Customer
ai_role: Cafe worker
communicative_goal: Order one drink and one snack and finish politely.

target_functions:
  - request
  - respond to option
  - close transaction

target_language:
  - "I'd like..."
  - "Can I have...?"
  - "That's all, thanks."

recycled_language:
  - please
  - thank you
  - numbers

support_level: S3

expected_turn_range: 6-8

learner_initiative_requirement:
  - make the order

required_information:
  drink_options: [tea, coffee]
  snack_options: [cake, sandwich]
  size_options: [small, large]

allowed_complications:
  - ask small_or_large

forbidden_complexity:
  - complaints
  - unavailable order plus negotiation
  - dietary explanation
  - payment problem

success_criteria:
  - requests an item
  - answers the size question
  - closes politely

feedback_criteria:
  - task completion
  - polite request language
  - intelligibility
```

---

# 58. Example Scenario Specification — Plans

```yaml
conversation_id: A1-C22-PLANS-01
level: A1-Late
situation: Two friends are making a plan for Saturday.
learner_role: Friend
ai_role: Friend
communicative_goal: Agree on one activity, time, and place.

target_functions:
  - invite_or_suggest
  - accept_or_decline
  - suggest_alternative
  - confirm

target_language:
  - "Let's..."
  - "Would you like to...?"
  - "Sorry, I can't."
  - "How about...?"

recycled_language:
  - time
  - weather
  - free-time activities

support_level: S4

expected_turn_range: 8-10

learner_initiative_requirement:
  - make or respond to a suggestion
  - ask or confirm one detail

allowed_complications:
  - ai_is_busy_at_first_time

success_criteria:
  - activity agreed
  - time agreed
  - place agreed
```

---

# 59. Example Scenario Specification — Problem

```yaml
conversation_id: A1-C27-PROBLEM-01
level: A1-Late
situation: The learner cannot find a bag at a station.
learner_role: Traveller
ai_role: Station worker
communicative_goal: Explain the problem and ask for help.

target_functions:
  - get_attention
  - state_problem
  - answer_clarification
  - request_help

target_language:
  - "I have a problem."
  - "I can't find my bag."
  - "Can you help me?"

recycled_language:
  - colours
  - possessions
  - transport
  - repair

support_level: S4

expected_turn_range: 6-10

allowed_complications:
  - ask_which_colour

forbidden_complexity:
  - police report procedure
  - compensation
  - formal complaint
  - detailed lost-property policy

success_criteria:
  - problem is understandable
  - one identifying detail supplied
  - help requested
```

---

# 60. Higher-Level Scaling Direction

The core AI architecture can scale beyond A1.

## A2

Add:
- simple reasons
- alternatives
- more follow-up questions
- 8–12 turns
- small practical problems
- more learner initiative

## B1

Add:
- connected explanations
- reasons/examples
- clarification
- 10–14 turns
- problem solving
- narrative development

## B2

Add:
- disagreement
- negotiation
- counterarguments
- ambiguity
- register awareness
- consequences

## C1

Add:
- nuance
- diplomacy
- implication
- strategic reformulation
- rhetorical control
- complex professional/academic interaction

Do not simulate higher-level difficulty simply by using harder vocabulary.

---

# 61. AI Conversation Anti-Patterns

## The Interview Bot

Asks question after question without reacting.

---

## The Correction Bot

Corrects after every turn.

---

## The Vocabulary Ambush

Uses untaught words that the learner must understand to succeed.

---

## The Fake Roleplay

Learner's lines are essentially predetermined.

---

## The Endless Conversation

Continues after the goal is complete.

---

## The Random Complication

Introduces a problem unrelated to taught language.

---

## The Overhelpful Bot

Supplies the learner's answer before they attempt it.

---

## The Grammar Examiner

Rejects understandable communication because form is imperfect.

---

## The Level Escalator

Uses advanced English because the learner happens to produce one advanced sentence.

---

## The Memory Trap

Changes prices, names, times, or other scenario facts inconsistently.

---

# 62. AI Conversation Quality Checklist

Before approving an AI Conversation, verify:

- [ ] Is the situation concrete?
- [ ] Is the learner role clear?
- [ ] Is the AI role clear?
- [ ] Is there one measurable communicative goal?
- [ ] Does the scenario use taught/recycled language?
- [ ] Is the support level intentional?
- [ ] Is the turn range appropriate?
- [ ] Does the learner have meaningful choices?
- [ ] Does the AI contribute rather than only ask?
- [ ] Can the learner initiate/ask where appropriate?
- [ ] Are complications within the A1 budget?
- [ ] Can the learner use repair language?
- [ ] Does the AI avoid unnecessary inline correction?
- [ ] Are multiple valid learner answers accepted?
- [ ] Does the scenario close naturally after success?
- [ ] Are feedback priorities defined?
- [ ] Is retry behavior defined?
- [ ] Can fictional information be used for sensitive details?
- [ ] Is all dialogue behavior original?
- [ ] Does the interaction test the chapter can-do rather than unrelated conversation skill?

---

# 63. Recommended AI Conversation Data Model

```yaml
ai_conversation:
  id:
  level:
  cefr_band:
  chapter_id:
  lesson_id:

  situation:
  learner_role:
  ai_role:
  goal:

  target_functions: []
  target_language: []
  recycled_language: []
  receptive_language_allowed: []

  support:
    level:
    phrase_bank: []
    hints_enabled:
    replay_enabled:

  interaction:
    expected_turn_min:
    expected_turn_max:
    learner_initiative:
    required_questions:
    required_repair:
    opening_owner:
    closing_owner:

  scenario_state:
    required_information: {}
    optional_information: {}
    allowed_variations: []
    allowed_complications: []
    forbidden_complexity: []

  correction:
    inline_policy:
    recast_policy:
    feedback_priorities: []
    max_feedback_points:

  evaluation:
    task_completion:
    interaction_management:
    target_language_control:
    intelligibility_or_clarity:
    independence:

  retry:
    micro_retry:
    branch_retry:
    scenario_retry:
    reduce_support_on_retry:

  safety_and_privacy:
    fictional_details_allowed:
    sensitive_personal_data_required: false
```

---

# 64. System Verdict

**AI Conversation Specification v1: APPROVE AS PILOT BEHAVIOR CONTRACT**

For A1, the AI partner should be:

> **predictable, responsive, level-controlled, tolerant, and purposeful**

The learner should experience:

> **real interaction with manageable uncertainty**

not:

> **a scripted dialogue or a difficult chatbot conversation**

The core interaction progression is:

> **respond → choose → ask → clarify → react → complete → close**

with support gradually reduced across the level.

---

# 65. Next Design Step

After AI Conversation Specification v1:

1. Define **Checkpoint Implementation Specification v1**.
2. Select representative pilot chapters/lessons.
3. Build pilot lessons using:
   - locked canonical syllabus
   - Lesson Architecture v1
   - Activity Type System v1
   - AI Conversation Specification v1
4. Test the AI scenarios in actual pilot lesson flows.
5. Revise turn budgets, support ladders, feedback, and complication rules based on pilot behavior.
