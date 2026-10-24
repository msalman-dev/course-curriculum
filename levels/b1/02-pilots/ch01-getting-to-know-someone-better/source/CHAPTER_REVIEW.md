# B1 Chapter 01 — Integrated Pilot Review v0.1

**Date:** 23 October 2026  
**Status:** Seven complete original **content scripts** for editorial review, NOT schema-import-ready lessons.  
**Chapter:** Getting to Know Someone Better.  
**Can-Do:** Sustain a friendly conversation with relevant follow-up questions, genuine reactions, connected personal information and an appropriate closing.  
**Boundary:** Learners enter from A2 with basic introductions, familiar routines, past-simple events, simple comparisons and service interactions. This chapter strengthens conversation skill rather than introducing a productive new tense system.

## Coverage and progression

| Order | Lesson | Screens/stages | Core learner evidence | Input/output balance | Supports and fade |
|---|---|---:|---|---|---|
| L01 | Asking Questions That Start Real Conversations | 15 | One open question + relevant follow-up | dialogue, listening, speech, short writing | detailed phrase support |
| L02 | Showing Interest and Asking More | 14 | Interest reaction + adapted follow-up | dialogue, listening, spoken response | full cue → optional cue |
| L03 | Talking About Your Life These Days | 14 | Three-part personal update + reciprocal question | dialogue, sorting, speech, brief writing | labelled prompts → connected output |
| L04 | Speaking Practice: Keeping a Conversation Going | 12 | Multi-turn exchange + changed assumption + closing | predominantly listening and speaking | full cue → partial → none |
| L05 | AI Conversation: Meeting Someone New | 11 (variable live dialogue) | Two relevant follow-ups, clarification, personal connection, close | interactive speaking with transcript feedback | optional one-at-a-time hints |
| L06 | Writing a Friendly Follow-Up Message | 13 | Independent 55–80 word message with specific accurate references | reading/listening + writing | model → guided → independent |
| L07 | Checkpoint: Make a New Connection | 10 | **Five scored components, 50% conversation Can-Do**, critical listening | novel listening + adaptive conversation | no scripted answer; targeted retries |
| **Total** | **7 lessons** | **89 stages (plus variable roleplay turns)** | | | |

## Language development and recycling

| Feature | Introduced / strengthened | Recycled | Mastery evidence |
|---|---|---|---|
| Open questions about interests | L01 | L02–L06 | L07 S02, S04, S06 |
| Past-simple follow-ups: How did ...? | L01 | L02, L03, L06 | L07 S04 or equivalent spoken question |
| Reacting meaningfully | L02 | L04–L06 | L07 S05, S06 |
| Responding to unexpected information | L02 | L04, L05 | L07 S06 change-of-plan turn |
| Routine vs temporary life update | A2 review, extended in L03 | L04–L06 | L07 personal contribution, when naturally relevant |
| Intelligible sentence stress and interested tone | L01–L03 | L04, L05 | L07 oral evidence where supported |
| Appropriate closing | L04 | L05, L06 | L07 S06 |
| Refer back accurately in writing | L06 | prior listening/reading | L06 independent output; later B1 writing |

## Cumulative functional pathway

```text
A2: exchange basic information
  → L01 ask beyond yes/no
  → L02 acknowledge and adapt
  → L03 give connected context about yourself
  → L04 maintain a balanced dialogue with less support
  → L05 respond to a genuine unplanned conversational turn
  → L06 follow up in writing with accurate references
  → L07 demonstrate the skill in a new scenario
```

## Checkpoint architecture

- **S02:** retrieval choice / relevant open question / **10 points**.
- **S03:** listening for planned versus completed interview / **20 points** / **CRITICAL**.
- **S04:** productive question order / **10 points**.
- **S05:** context-appropriate supportive reaction / **10 points**.
- **S06:** adaptive AI conversation / **50 points** (five meaning-based moves, 0/5/10 each) / **REQUIRED**.
- **Total:** 100 points, exactly 50% directly assessing communicative Can-Do. Pass requires approved application threshold, critical comprehension and sufficient conversation evidence.
- **Transfer protection:** checkpoint uses a new library language-exchange attendee preparing a local sports podcast interview, plus a possible date change. It is not the photographic fair / bike-workshop / craft-project narrative from lessons.
- **Targeted retry:** one failed competency at a time using equivalent new input; no automatic pass granted by remedial example alone.

## Internal audit decisions

| Label | Review area | Decision and reason |
|---|---|---|
| KEEP | Chapter Can-Do | Clear practical outcome; connected speaking is B1, not grammar recall. |
| KEEP + IMPROVE | L01 | Strong opening pilot; match its screen types to runtime and check accent-neutral feedback. |
| KEEP | L02 | Natural reaction plus adaptive follow-up; not merely a list of positive phrases. |
| KEEP | L03 | A2 tense forms support a new B1 *connected-update* outcome. |
| KEEP + IMPROVE | L04 | Full-to-free support fade; validate voice-turn mechanics and error detection. |
| KEEP + IMPROVE | L05 | Explicit dynamic AI policy and branching; validate actual roleplay provider against constraints. |
| KEEP | L06 | Clear audience/purpose, accurate reference and an appropriate writing product. |
| KEEP + IMPROVE | L07 | Strong Can-Do weighting and novelty; align critical gate/retry behaviours with live engine. |
| ADD | App validation | Map Markdown scripts into the actual `lc-lesson/0.2` (or later) schema after verifying allowed screen/activity types. |
| ADD | Approved A2 comparison | Verify duplicate phrases/scenarios against the *final* A2 v3 149-lesson inventory; the older blueprint is not that canonical source. |

## Editorial and product risks (not silently marked complete)

1. **No runtime schema validation:** Markdown labels `S01` etc. are editorial identifiers. The frontend's authoritative IDs, matcher conventions and import format must be mapped separately.
2. **Audio/TTS and pronunciation not tested:** All dialogue and audio content is text ready for recording/synthesis; no speech scoring accuracy claimed.
3. **AI dialogue policy not tested:** Early-B1 short utterances, limited hinting, topic continuity, surprising detail and stop condition require integration tests.
4. **A2 line-by-line duplication check incomplete:** Available prior decision says A2 v3 is 27 chapters/149 lessons, but the full canonical dataset has not been supplied here. Potentially duplicated scenarios require a future inventory audit, not assumptions.
5. **Critical gate specification awaiting confirmation:** No numerical pass threshold invented; check the production rubric and failure/retry states before implementing.
6. **Accessibility:** Text fallback should preserve communicative evidence but not create fictional pronunciation results; transcripts/captions must be available when audio is inaccessible.
7. **B1 grammar boundary:** Early chapters may *hear* transparent present-perfect chunks, but Chapter 4 introduces them systematically for productive use. These chunks are not required answers in Chapter 1.

## Suggested acceptance tests

| Test case | Expected feedback / gating |
|---|---|
| Learner chooses all four closed answers but asks no relevant questions in conversation | Does not demonstrate Can-Do; must practise failed conversation moves even if closed-answer score is high. |
| Learner asks two different follow-ups after hearing specific details and closes naturally | Count each relevant move; no requirement for exact model wording. |
| Learner misunderstands the 'not yet recorded' detail but performs conversation well | Critical listening must still be recovered under approved retry policy. |
| Learner has intelligible speech but a strong accent | No accent penalty; score task fulfilment and communicative clarity. |
| Learner says they don't enjoy the AI partner's hobby | Accept a different genuine connection (curiosity about a new activity, shared community participation). |
| Learner declines to give real personal info | Accept invented or general details; no disclosure pressure. |
| User cannot use a microphone | Allow text mode; preserve evidence type distinction and do not claim pronunciation measurement. |
| Learner gives a relevant but novel question | Accept functionally equivalent answers rather than narrow exact-match strings. |

## Definition of done before 'production ready'

- [x] Seven distinct learner-facing lesson scripts with goals and independent output.
- [x] Original input, prompts, examples, answers, feedback and media briefs.
- [x] Difficulty increases through fading support, not merely harder nouns.
- [x] Checkpoint uses fresh context and five weighted scored components.
- [x] Known prerequisite/recycling targets and grammar boundary documented.
- [ ] Canonical A2 inventory-level overlap audit.
- [ ] Actual product schema conversion and import validation.
- [ ] Audio/visual assets produced and accessibility checked.
- [ ] AI and voice conversation play-test.
- [ ] Critical skill retry/score-gate tested in runtime.
- [ ] Editorial pilot review and approval.
