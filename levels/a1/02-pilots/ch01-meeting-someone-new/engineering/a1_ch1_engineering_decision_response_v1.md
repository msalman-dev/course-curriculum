# A1 Chapter 1 — Engineering Decision Response v1

## Status

**APPROVED FOR CHAPTER 1 PILOT IMPLEMENTATION**

This document responds to engineering decisions **D1–D17** from the Chapter 1 engineering review.

Important scope rule:

> Decisions marked **CONFIRM — PILOT SCOPE** are approved for the Chapter 1 pilot implementation but are not automatically permanent A1–C1 platform rules. They should be re-evaluated after the pilot where appropriate.

---

## Decision Summary

| ID | Decision | Response |
|---|---|---|
| D1 | Use S0–S5 support scale everywhere | **CONFIRM** |
| D2 | One screen = one learner step | **CONFIRM** |
| D3 | Checkpoint pass = Can-Do ≥ 2 + non-Can-Do ≥ 70% + critical items correct | **CONFIRM — PILOT SCOPE** |
| D4 | Replays/instructions free; keywords/frames logged; full model caps Can-Do at 1 | **CONFIRM** |
| D5 | Result states = mastered / passed / not_yet | **CONFIRM** |
| D6 | Lesson choices retry until correct; checkpoint single attempt | **CONFIRM** |
| D7 | Replay policy | **CONFIRM** |
| D8 | Scenario may contain 1–2 AI/scripted characters with explicit speaker per turn | **CONFIRM** |
| D9 | Ch1 conversation = 3 required learner turns, 6–8 total turns max | **CONFIRM** |
| D10 | One five-step support ladder | **CONFIRM** |
| D11 | One improvement point maximum | **CONFIRM** |
| D12 | Retry types = micro / part / full | **CONFIRM** |
| D13 | Speech-recognition failure is never a language error | **CONFIRM** |
| D14 | British spelling in learner-facing text | **CONFIRM** |
| D15 | Pilot audio = TTS, fixed voice per character + narrator | **CONFIRM — PILOT SCOPE** |
| D16 | No LLM for pilot; scripted branching conversation runtime | **CONFIRM — PILOT SCOPE** |
| D17 | not_yet does not lock Chapter 2 | **CONFIRM — PILOT SCOPE** |

---

# D1 — Support Scale

## Engineering Proposal

Use **S0–S5** everywhere.

Mapping:

- High support = S3
- Medium support = S4
- Low support = S5

## Response

**CONFIRM**

The activity-system S0–S5 scale should become the implementation vocabulary for support.

Canonical meanings:

| Level | Meaning |
|---|---|
| S0 | recognition only |
| S1 | full model |
| S2 | sentence frame |
| S3 | keywords / phrase bank |
| S4 | visual / situation prompt |
| S5 | independent interaction |

Do not maintain a second numbered support scale in runtime data.

The lesson architecture may describe support pedagogically in prose, but structured content should use `S0`–`S5`.

---

# D2 — Hierarchy Term

## Engineering Proposal

One **screen** = one learner step.

A screen may reference one `activity_type`.

Multi-item activities become consecutive screens.

## Response

**CONFIRM**

For implementation:

> **Lesson → ordered screens**

Each screen is the atomic learner-visible step.

`activity_type` describes the pedagogical action behind that screen.

The word **activity** remains useful in curriculum/pedagogy documents, but JSON/runtime ordering should be screen-based.

Rule:

> Do not place several cognitively different learner actions inside one runtime screen merely because they belonged to one pedagogical activity in the authoring document.

---

# D3 — Checkpoint Pass Rule

## Engineering Proposal

Pass when:

1. Can-Do score ≥ 2
2. non-Can-Do checkpoint items ≥ 70%
3. all critical items are correct

Mastered when:

- checkpoint passes
- Can-Do = 3
- no answer-level support

## Response

**CONFIRM — PILOT SCOPE**

Approve this for **Chapter 1**.

For Chapter 1 specifically:

- the Can-Do conversation is mandatory
- the listening-for-name item is genuinely critical
- supporting items are small enough that `70%` remains interpretable

Do **not** yet promote:

> `all critical items correct`

into a universal A1–C1 checkpoint rule.

Later checkpoints may have multiple critical information points and may require a more flexible rule such as successful critical-task completion rather than literal 100% correctness across every flagged item.

For Chapter 1 JSON:

```text
PASS =
  can_do >= 2
  AND non_can_do_percent >= 70
  AND all Chapter 1 critical screens correct
```

This is approved.

---

# D4 — Support During Checkpoint

## Engineering Proposal

- replay: free
- instructions: free
- “hear again”: free
- keyword support: logged, no score cap
- sentence frame: logged, no score cap
- full model / answer reveal during Can-Do: caps Can-Do at 1

## Response

**CONFIRM**

This correctly separates:

> accessibility / comprehension support

from:

> answer-level support.

One addition for implementation clarity:

If a frame effectively contains the full answer except for a trivial slot, engineering/content QA should classify it as **answer-level support**, not as a normal frame.

Example:

Acceptable frame:

> I'm ___.

Answer-level for a target phrase if the learner has not produced it independently:

> Nice to meet you.

The content author should define the support step explicitly.

---

# D5 — Result States

## Engineering Proposal

Use:

- `mastered`
- `passed`
- `not_yet`

Remove `passed_with_support` from the pilot.

## Response

**CONFIRM**

This is simpler and clearer.

Support use remains available internally for:
- analytics
- recycling
- feedback

but does not need a separate learner-facing state.

Recommended learner language:

- `mastered` → **Mastered**
- `passed` → **Passed**
- `not_yet` → **Almost there** / **Not yet**

Avoid learner-facing `failed`.

---

# D6 — Choice Item Retry

## Engineering Proposal

### Lessons

Retry until correct.

Log first-attempt correctness.

### Checkpoint

Single scored attempt.

Brief feedback after response.

## Response

**CONFIRM**

For lesson practice, the learning goal is correction and retrieval—not protecting a test score.

Store at minimum:

```text
first_attempt_correct
attempt_count
final_correct
```

For checkpoints:
- do not allow repeated guessing before scoring
- targeted retry can happen after the checkpoint result

---

# D7 — Replay

## Engineering Proposal

### Lesson

- unlimited replay
- slow audio available

### Checkpoint listening

- auto-play once
- one replay
- transcript after answer

### Conversation

- AI/scripted character-turn replay allowed

## Response

**CONFIRM**

This is appropriate for A1.

Important:

Replay count may be logged for analytics but should **not** automatically reduce the Chapter 1 score.

The checkpoint is assessing language comprehension, not one-listen memory.

---

# D8 — Conversation Characters

## Engineering Proposal

A scenario may list **1–2 AI/scripted characters**.

Every character turn has an explicit `speaker`.

## Response

**CONFIRM**

This is necessary to fix the current speaker inconsistency.

For Chapter 1:

Practice scenario:
- Maya
- Leo

Checkpoint:
- Alex
- Mia

Each introduced person must speak their own response.

Example:

```text
Maya: This is my friend, Leo.
Learner: Nice to meet you.
Leo: Nice to meet you.
```

Maya must not answer on Leo's behalf.

---

# D9 — Conversation Turn Count

## Engineering Proposal

For Chapter 1:

- 3 required learner turns
- 6–8 total turns maximum

## Response

**CONFIRM**

The required learner moves should be:

1. communicate own name
2. respond to an introduction
3. close the conversation

A greeting before giving the name is useful but not mandatory for Can-Do success.

Do not lengthen the Chapter 1 conversation merely to meet a generic turn target.

---

# D10 — Support Ladder

## Engineering Proposal

Use one ladder:

1. repeat
2. simpler rephrase
3. keyword
4. sentence frame
5. model

Every support step is logged.

## Response

**CONFIRM**

This becomes the canonical Chapter 1 pilot support ladder.

For scripted conversations:

```text
no match
→ repeat
→ simpler prompt
→ keyword
→ frame
→ model
```

Do not skip immediately from a failed learner turn to the full answer.

---

# D11 — Corrections

## Engineering Proposal

A1 lesson/conversation/checkpoint feedback shows a maximum of **one improvement point**.

## Response

**CONFIRM**

For Chapter 1, one correction is enough.

Feedback priority:

1. failed communicative move
2. meaning-blocking issue
3. Chapter 1 target phrase
4. pronunciation affecting intelligibility
5. minor naturalness

Do not list multiple low-value errors after a three-turn beginner conversation.

---

# D12 — Retry Types

## Engineering Proposal

Use:

- `micro`
- `part`
- `full`

Latest successful evidence replaces failed evidence for mastery.

Attempt history remains available.

## Response

**CONFIRM**

Definitions:

### micro

Retry one item or learner turn.

### part

Restart from a specific point in an interaction.

### full

Restart the complete Can-Do scenario using changed surface details.

The latest successful evidence should determine current mastery, while all attempts remain stored for analytics.

---

# D13 — Speech Recognition Failure

## Engineering Proposal

Speech/technology failure is never scored as learner language failure.

Offer text fallback.

Pronunciation evidence becomes unavailable when voice cannot be assessed.

## Response

**CONFIRM**

This is essential.

For Chapter 1:

- pronunciation is instructional
- it is **not** a checkpoint pass gate

Therefore if voice recognition fails:

```text
language evidence → may continue through text fallback
pronunciation evidence → unavailable
technical failure → logged separately
```

Never label a learner's unfamiliar personal name as incorrect merely because browser speech recognition fails to recognise it.

---

# D14 — English Variety

## Engineering Proposal

Use British spelling in learner-facing UI/content.

Example:

> Practise

## Response

**CONFIRM**

Use British spelling consistently in authored learner text.

Examples:

- practise — verb
- practice — noun
- colour
- centre

Do not rewrite globally recognised target phrases purely to force British lexical choices where no difference matters.

---

# D15 — Audio

## Engineering Proposal

Pilot uses:
- server TTS
- one fixed voice per recurring character
- one narrator voice
- automatic slow variant

## Response

**CONFIRM — PILOT SCOPE**

This is suitable for the pilot.

The Character Bible must assign each recurring character a stable voice identity/description so voice assignment does not drift between lessons.

Requirements:

- same character → same TTS voice
- narrator → stable narrator voice
- normal playback is primary
- slow playback is optional learner support

Do not write learner content that depends on expressive acting the selected TTS cannot reliably produce.

Recorded/native voice can be reconsidered after pilot validation.

---

# D16 — Live AI

## Engineering Proposal

No LLM integration for the pilot.

Conversation runtime is:

- scripted
- branching
- pattern matched
- authored feedback
- deterministic Can-Do scoring

Content should remain future-compatible with live AI.

## Response

**CONFIRM — PILOT SCOPE**

This is the correct implementation choice.

The content architecture should preserve:

```text
situation
learner_role
characters
goal
target functions
allowed language
forbidden topics
moves
accepted patterns
near misses
branches
support ladder
success criteria
feedback
```

Those fields will remain useful if a live AI runtime replaces the scripted engine later.

### Learner-Facing Naming

Do **not** tell the learner this is “AI” during the pilot if no live AI model is involved.

Prefer learner-facing labels such as:

- **Try a conversation**
- **Conversation practice**
- **Meet Maya**

Internal schema names such as `ai_scenarios` may remain for forward compatibility.

---

# D17 — Checkpoint Result and Progression

## Engineering Proposal

`not_yet` does not lock Chapter 2.

Primary action:
> targeted retry

Secondary action:
> Continue anyway

Chapter 1 remains visibly:
> Checkpoint not passed yet

until passed.

## Response

**CONFIRM — PILOT SCOPE**

This is a good balance between:
- mastery signalling
- learner autonomy
- preventing unnecessary progression blocks

Recommended UI:

### Primary

> Try that part again

### Secondary

> Continue anyway

If the learner continues:
- Chapter 2 unlocks
- Chapter 1 retains `not_yet`
- weak Chapter 1 language should be prioritised for later recycling

Do not falsely display Chapter 1 as completed/mastered until the checkpoint passes.

---

# Additional Implementation Clarifications

These are not new D-items. They clarify the confirmed decisions.

## A. JSON Becomes Runtime Content Source of Truth

Once the Chapter 1 JSON files are approved:

> **JSON is authoritative for learner-visible item content and runtime behaviour.**

The Markdown files retain different roles:

### Locked Syllabus

Authoritative curriculum scope.

### INT Markdown

Pedagogical rationale.

### LE Markdown

Human-readable presentation/UI design reference.

### JSON

Exact runtime content.

If learner-visible wording differs between LE and approved JSON:

> JSON wins and LE must be updated to match.

---

## B. Stable IDs

Confirm the engineering ID convention:

```text
A1-C01
A1-C01-L01
A1-C01-L01-S01
A1-C01-AI-01
```

Once JSON is reviewed:

> Do not renumber existing screen IDs.

If a new screen must be inserted later, add a new stable ID and control display sequence through ordering/position rather than renumbering reviewed IDs.

---

## C. Scripted Conversation Is Still a Real Language Task

Although the runtime is deterministic, the learner should still need to:

- choose what to say
- speak/type their own name
- respond appropriately
- use a supported branch
- recover with hints where necessary

Do not reduce the scripted conversation to pressing predetermined answer buttons.

---

# Final Decision

**D1–D17 are approved for the Chapter 1 pilot.**

Three categories apply:

### Confirmed as strong general direction

D1, D2, D4–D14

### Confirmed specifically for the current pilot and subject to review after implementation

D3, D15, D16, D17

The next required deliverable is:

> **A1 Chapter 1 — Defect Fix Log v1**

covering:

- S1–S9
- Q1–Q8
- every INT activity dropped from LE

Each row should state exactly what will change before JSON authoring.
