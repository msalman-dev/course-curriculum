# A2 Canonical Syllabus v1

## Current status — reopened by the owner, 25 October 2026

**WORKING REVISION — NOT RE-LOCKED OR RELEASE-VALIDATED.** The owner explicitly authorised modifying English A1/A2, including their chapter/lesson structure and content. Historical locked/approved statements below record the previous baseline and do not freeze this working revision. Chapter and lesson IDs remain stable in revision batch 1; the old version is preserved in the project review-history backup. The filename is retained to preserve existing links. The current revision report is `../../../00-project/revisions/2026-10-25-a1-a2-batch1/revision_report_v1.md`.

Batch 1 corrects specific teaching/evidence gaps. It does not establish that every chapter is optimal, that all answers are editorially approved, or that current live UI/scoring/audio tests passed. Continue the deeper A1/A2 chapter review before relocking.


## Status

**CANONICAL / LOCKED — A2 Canonical Syllabus v1**

Approved by the content owner on 13 October 2026 (curriculum proposal v3, verified against the live repository). This file is the single A2 syllabus source of truth for pilot lesson design and full-course generation. It consolidates English A2 curriculum proposal v3 into the single-file canonical format used by `levels/a1/00-canonical/a1_canonical_syllabus_v1_locked.md`. Do not change the locked content (27 chapter records, 149 lesson outlines) without explicit content-owner approval; lesson counts may still adjust per pilot evidence under the recorded design contract.

Where an earlier A2 working document conflicts with this file, this file contains the corrected decision. Source planning files are preserved verbatim in `../01-curriculum-development/`.

**Scope:** 27 chapters, 149 provisional lesson outlines, covering all 31 original A2 draft chapter themes. Prerequisite baseline: locked English A1 (A1-C01–C28).

## Verification record — 13 October 2026

Checked against the live repository before staging this file:

1. **Source datasets** — `original_a2_full_course_content_dataset.json` verified: 31 chapters / 248 lessons / 310 vocabulary rows, all 31 chapter titles match the audit table. Now copied into `references/datasets/`, alongside `master_language_content_reference_dataset_updated.json`; `cefr_original_content_reference_dataset.json` copied into `references/cefr/`. References are read-only coverage checks; wording is never copied.
2. **Locked A1 baseline** — every A1 chapter reference in this syllabus (A1-C03–C27 plus the A1-C28 mission as entry evidence) matches the locked A1 syllabus and pilot folders. No A1 file is modified by A2 work.
3. **Cast** — Maya, Alex, Leo and Mia are the live English A1 cast; all A2 scenario briefs use only this cast.
4. **Internal consistency** — `en_a2_proposed_curriculum_v3.json` matches the markdown exactly: 27 chapters, 149 lessons, per-chapter counts identical to the chapter map; every chapter carries a `checkpoint_evidence_plan` (planning metadata only, **not** an `lc-lesson/0.2` field).
5. **Checkpoint conventions** — the evidence plan's assumptions match the live engine: checkpoints score ~5 items with component weights, a 50%-weight Can-Do conversation component, one critical screen, `can_do_min`/`other_items_min_percent` pass gates, targeted retry (`mergeRetryTurns`), support ladder outcomes, and `recycled_language` with `(Cnn)` source tags.
6. **Engine fields cited by the design contract** — confirmed real: `lc-lesson/0.2` / `lc-chapter/0.2`, `text_input` answer screens, `accepted`/`near_misses` matcher patterns, support `kind: none` ⇒ `text: null`, image briefs ending `No text in the image.`

## Engine verification addendum — connected writing (C22)

**Finding: the current engine cannot validly grade a free 60–90-word connected email. This is a confirmed constraint, exactly as the v3 feasibility gate anticipated.**

- The only automatic answer evaluation is the deterministic pattern matcher (`answerPattern.ts`): word-based matching of `accepted`/`near_misses` patterns with alternatives, optional parts and six slots ({name}, {place}, {language}, {age}, {phone}, {email}). It returns a binary accepted/near-miss/no-match per screen. There is no rubric scoring, no length/coherence/register measure, no human-review queue, and no LLM evaluation anywhere in `server/src/modules` (AI conversation scenarios are served as scripted data; `can_do_rubric` describes the support-ladder outcome, it is not free-text grading).
- Additionally, `checkpointScoring.ts` derives the Can-Do score (and therefore **mastered**) exclusively from conversation turn reports. A checkpoint without a conversation component yields Can-Do 0 and can never reach `mastered`.

**Binding implementation rule for C22 (and the C27 written stage):**

1. Score the *observable written details* through supported items: short `text_input` screens for the changed details, request line and closing (patterns such as `(The new time is|It starts at) {…}` with natural alternatives), counted in the item components and usable as the critical screen.
2. Keep a short scripted Conversation Practice / checkpoint scenario about the exchange so the Can-Do component and mastery logic remain valid under the current engine.
3. Present the full 60–90-word email as an authentic production task with transparent, non-scored feedback. Do **not** claim rubric grading of organisation, register or coherence, and do not award mastery from fake free-text scoring.
4. If a genuine evaluated-writing path (rubric, human review or LLM) is added to the engine later, revisit this rule before B1; do not pre-build against it.

## Open decisions recorded at staging time

- **Git tracking:** the repo's `.gitignore` currently excludes every `course-curriculum/levels/*` except `levels/de/` — locked A1 is itself untracked. Making A2 (and A1) git-tracked requires a deliberate `.gitignore` change by the owner; not changed here.
- **Lesson totals stay provisional** (149): adjust per pilot evidence, never to satisfy a count.

---

# Part 1 — Chapter map, exit promise and design contract


**Status:** PROPOSED FOR APPROVAL — **NOT LOCKED**  
**Goal:** A2 — *Connect ideas and handle everyday situations with growing independence.*  
**Source basis (in priority order):** original A2 course dataset; the locked English A1 canonical syllabus as prerequisite baseline; Master Language Content Reference Dataset; CEFR Original Content Reference Dataset. Supporting references are coverage checks only. The draft's chapter descriptions and exercises were not copied.

## Decision snapshot

- Original A2 blueprint: **31 chapters, 248 templated lessons, 310 vocabulary-bank rows**.
- This proposal: **27 chapters, 149 provisional lesson outlines**, with a deliberate original Can-Do and checkpoint-transfer target for each.
- All **31 source chapter topics** map into these 27 chapters; source topic coverage is not lost by merging.
- Do **not** treat the proposed sequence as canonical until approved. Lesson JSON/cards/dialogues are not generated at this stage.
- Prefer a small, completed learning outcome to 8 generic lessons per chapter. Each integration/review/checkpoint introduces **no new core language**.

## A2 exit promise

By the end of A2 the learner can:

- take part in **8–12 alternating turns** in a familiar, cooperative exchange with occasional support or clarification, including a simple unexpected change (not a sustained B1-level monologue);
- produce **6–10 connected simple sentences** about people, habits, events, needs, comparisons or plans, with basic reasons and sequencing;
- understand the key actionable details in short everyday conversations, travel/service notices, instructions and announcements;
- **relay** one or two essential details from a clear, short notice, announcement or message to another person in simple English;
- read simple messages, timetables, menus, receipts, adverts and short connected stories for key information and action;
- write a **40–80-word practical message** and, by the end of the level, a **60–90-word connected email** with purpose, details and a request/reply (indicative ranges, not automatic word-count pass/fail);
- describe a past event with an ordered sequence, a problem and outcome; compare choices; explain an intention and a fixed arrangement;
- complete a multi-turn transaction, correct a mistake, request a practical solution and confirm the next step;
- use clear, understandable speech with suitable stress and polite intonation, not native-like pronunciation.

These are design targets, not claims of a formal CEFR test score; the exit checkpoint must gather evidence for them.

## Proposed learning arc

| Arc | Chapters | New A2 competency |
|---|---|---|
| Foundation: people, habits, current actions | 1–4 | Describe relationships and habits in connected sentences, give simple reasons, and distinguish current actions from usual routines. |
| Past stories and life changes | 5–6 | Tell short, ordered past narratives using past-simple questions, irregular verbs and a clear sequence of life events. |
| Food, shopping, comparison | 7–11 | Explain quantities and cooking steps, compare practical choices, and repair restaurant or shopping problems. |
| Places, travel and accommodation | 12–16 | Describe local issues, give alternative routes, respond to travel disruption, and request changes to a booking. |
| Health, work and future goals | 17–20 | Give everyday advice, describe symptoms and responsibilities, negotiate small changes, and distinguish intentions from fixed plans. |
| Communication, socialising and services | 21–26 | Write connected requests, troubleshoot familiar problems, renegotiate social plans, and resolve payment or service mistakes politely. |
| Integration | 27–27 | Complete a connected sequence of everyday tasks with past, present and future details and limited support. |

## Complete A2 chapter map

| # | Chapter | Can-Do | Draft sources | Lessons |
|---:|---|---|---|---:|
| 01 | Describing People and First Impressions | Describe someone’s character, give a first impression, and give a simple reason for it. | 1 | 5 |
| 02 | Talking About Friends and Relationships | Explain who important people are, what you do together, and why you get on well or sometimes disagree. | 2 | 5 |
| 03 | Describing Habits and Changes | Explain how often you do things and describe a small change you want to make to your routine. | 3 | 5 |
| 04 | Saying What's Happening Now | Describe current actions, contrast them with usual habits, and clarify a simple misunderstanding. | 4 | 6 |
| 05 | Talking About Last Weekend | Describe a past weekend in order, ask what happened, and give one or two extra details. | 5 | 6 |
| 06 | Talking About Life Events | Tell a simple story about important changes in your life or someone else’s life. | 27 | 5 |
| 07 | Explaining Food Choices and Quantities | Explain food preferences and quantities so a group can choose a suitable meal. | 6 | 5 |
| 08 | Showing Someone How to Cook | Explain a short recipe with clear steps and respond to simple questions about ingredients and order. | 7 | 5 |
| 09 | Ordering a Meal and Fixing Problems | Order a meal, ask about options, and politely solve a simple restaurant problem. | 8 | 6 |
| 10 | Choosing Clothes and Handling Returns | Compare clothing options, try something on, and return or exchange an unsuitable item. | 9 | 5 |
| 11 | Comparing Places and Things | Compare familiar options and give practical reasons for choosing one. | 25 | 5 |
| 12 | Describing a Neighbourhood and Community | Describe what an area is like, explain a local problem, and suggest one practical improvement. | 10, 30 | 5 |
| 13 | Giving Clear Directions When Plans Change | Explain a route with several steps and help someone when their original destination or route changes. | 11 | 5 |
| 14 | Taking Transport and Handling Delays | Read journey information, follow a route with changes, and respond to a delay or cancellation. | 12 | 6 |
| 15 | Sharing Travel and Holiday Experiences | Tell what happened on a short trip, including a problem and how it ended. | 13 | 6 |
| 16 | Booking a Stay and Reporting a Problem | Compare accommodation details, request a change, and explain a simple problem politely. | 14 | 5 |
| 17 | Improving Your Lifestyle and Giving Advice | Explain an everyday problem and give simple, helpful advice with a reason. | 15, 28 | 6 |
| 18 | Describing Symptoms and Getting Medical Help | Describe how long you have felt unwell, book suitable help, and follow simple advice. | 16 | 5 |
| 19 | Managing Work and Study Responsibilities | Explain tasks, schedules and workplace rules, and negotiate a simple change to a plan. | 17, 18 | 6 |
| 20 | Talking About Future Goals | Explain plans for the next few months, distinguish intentions from fixed arrangements, and describe simple steps. | 26 | 5 |
| 21 | Explaining Device and Internet Problems | Explain what is not working with a device or app and follow simple steps to solve it. | 19 | 6 |
| 22 | Writing Clear Messages and Emails | Write a connected everyday message or email that gives details, makes a request, and confirms arrangements. | 20 | 6 |
| 23 | Arranging and Changing Social Plans | Invite someone, suggest alternatives, and settle a plan after a small change or refusal. | 21 | 6 |
| 24 | Making Polite Requests and Asking Permission | Make and respond to everyday requests, ask permission, and offer an alternative when needed. | 22 | 5 |
| 25 | Talking About Hobbies and Entertainment | Describe interests and media preferences, explain reactions, and make a simple recommendation. | 23, 24 | 6 |
| 26 | Solving Payment and Service Problems | Explain a payment or service mistake, give the relevant details, and ask for a fair solution politely. | 29 | 6 |
| 27 | Your A2 Mission | Complete a connected sequence of everyday tasks with past, present and future details and limited support. | 31 | 7 |

## Checkpoint evidence reference

See `en_a2_checkpoint_evidence_v3.md` for **all 27 chapter-specific transfer scenarios, critical listening/reading items, observable task outcomes, retry focuses and prerequisite tags**. Its JSON equivalent is each chapter’s `checkpoint_evidence_plan` (planning metadata, **not** an `lc-lesson/0.2` schema field). The production engine must still be checked before implementing any scoring or writing evaluation.

## Design contract for production

1. **Target the A2 gain.** An A1 topic returns only when the learner does something genuinely harder: more details, reasons, connected narrative, changed plan, more independent service response.
2. **Function before form.** Titles are learner-facing action titles. Grammar, lexical focus and CEFR notes are internal.
3. **Progression within a chapter.** Context → notice → understand → practise → use. Short input and purposeful tasks; no long vocabulary-card trains or generic grammar lessons.
4. **Learner output.** A2 production increases over the level; initial support → personalised answers → 4–5-turn scripted Conversation Practice → a checkpoint transfer. Writing can replace or accompany speaking where the Can-Do warrants it.
5. **Checkpoint transfer.** Same functional skills, a new partner/context and genuinely new values/details. Do not reward replay of a preceding script. Preserve one critical item, targeted retry and mastery logic from current live A1, after checking current schema.
6. **Recycling.** Repeat new high-value chunks in the next 1–3 chapters, again at least 5 chapters later when practical, and in the final mission. Tag recycled language by source chapter in all production JSON once the runtime contract is confirmed.
7. **Vocabulary.** Target ~5–8 meaningful new *productive words or chunks* per teaching lesson; other input can be glossed as receptive. Integration/checkpoint: zero new core. Include collocations, phrasal verbs and meaningful context.
8. **Pronunciation.** Choose one chapter-relevant intelligibility challenge; make pronunciation listening/useful rather than grammar-table heavy.
9. **Pragmatics.** Keep British English natural where possible. Accept common natural alternatives; don't write matcher rules from invented schema fields. User-visible names, contexts and feedback must stay free of matcher slots.
10. **No locked scoring mutations.** Use the current `lc-lesson/0.2` / `lc-chapter/0.2` engine, all existing engineering fixes, and exact checkpoint scoring rules after Claude inspects live repo. No A1 modifications.

## A1 → A2 boundary: no repeat-only chapters

**A1 entry evidence:** A1-C28, *Your A1 Mission*, is the final integrated A1 checkpoint assumed as the starting evidence for A2; C01 builds on those basic exchanges rather than reteaching them.

| A1 foundation | A2 added learner ability | First targeted A2 chapter |
|---|---|---:|
| Describing people (A1-07) | impressions and reasons, not just appearance | 01 |
| Family facts (A1-06) | relationships, pronoun references, support/disagreement | 02 |
| Daily routine (A1-09) | frequency precision, habit change + reason | 03 |
| Simple present (A1) | describe actions *now*, distinguish now/usually | 04 |
| Yesterday (A1-24) | full irregular past, negatives/questions and short ordered account | 05 |
| Personal information and family (A1-03/06) | life-event timeline, short coherent biographical account | 06 |
| Food preferences (A1-11) | ingredients and quantities for group decisions | 07 |
| Café (A1-12) | menu queries and polite problem resolution | 09 |
| Shopping (A1-19) | try/fit, return or exchange after explaining what happened | 10 |
| Basic descriptions (A1-07/13) | direct comparison with reasons | 11 |
| Home and town (A1-13/14) | neighbourhood change + problem + improvement | 12 |
| Basic directions (A1-14) | multi-step directions and alternate route | 13 |
| Basic transport (A1-15) | disruption, reading announcements, a replacement route | 14 |
| Basic check-in (A1-23) | booking mismatch and a requested fix | 16 |
| Basic feelings/health (A1-08/21) | reasons, useful advice, duration and appointment changes | 17–18 |
| Occupation/study (A1-16) | responsibilities, prohibitions and deadlines | 19 |
| Simple invitations (A1-22) | goals vs arrangements; negotiated rescheduling | 20, 23 |
| Simple messages (A1-25) | connected request/confirmation email | 22 |
| Simple help (A1-04/27) | graded politeness, alternative after refusal, complaint evidence | 24, 26 |
| Hobbies (A1-17) | reasons, reactions and recommendation | 25 |

## Decisions to approve for v1 lock

- **27 chapters** rather than 31, because Community + Neighbourhood, Work + Responsibilities, Hobbies + Media, and Lifestyle Advice + Small Problems combine into larger, coherent communicative outcomes.
- **149 provisional lesson outlines** rather than the source's 248 formulaic lessons. Count should change if the first pilot shows that a chapter needs one more meaningful rehearsal or one less template lesson.
- **Past simple** becomes independent in C05/C06 and recycled in C15/C26. Do not introduce the full present perfect system at A2 on these sources alone: `I've had ... for two days` (C18) and `Have you tried ...?` (C21) are allowed only as explicitly taught chunks; systematic present perfect belongs to later review/B1 unless new canonical evidence changes that boundary.
- **Comparatives** are systematised in C11, and appear receptively as size options in C10; keep `as ... as` limited.
- **Modals/obligation**: `have to` in C14, `should` in C17, `must/mustn't` in C19, `could` first as a polite service-request chunk in C09; the bounded suggestion frame *We could + familiar action* is pre-taught in C12 L3 and recycled in L4 without general modal instruction; requests expand independently in C24.
- **Future**: intention with `going to` and fixed arrangement with present continuous become productive in C20; earlier exposure is bounded by known chunks.
- **A2 vs B1**: postpone extended arguments, nuanced register shifts, reported speech, complex conditionals, passive system, systematic present perfect contrasts and long-form narratives.


---

# Part 2 — All 149 lesson outlines


**Status:** PROPOSED FOR APPROVAL; no lesson JSON, scripted dialogue or card content created. **149 provisional lesson objectives across 27 chapters.**  
**Production hint:** `communicative_development` lessons introduce and practise language; `contextual_input_and_skill_development` lessons build comprehension/output (may introduce bounded new language); `integration_and_scripted_conversation` and `checkpoint` lessons introduce no new core language.

## Chapter 01 — Describing People and First Impressions

**Can-Do:** Describe someone’s character, give a first impression, and give a simple reason for it.  
**Functions:** describe personality; give tentative impressions; support opinions with a reason  
**New language / grammar:** look / seem + adjective (bounded); because / so for one reason  
**Recycled:** A1 appearance and character adjectives; basic be + adjective.  
**Productive lexical candidates:** friendly, shy, confident, patient, creative, polite, honest, generous; first impression  
**Chunks:** seems friendly; looks a little shy; I think ... because ...; at first  
**Pronunciation:** stress in longer personality adjectives and gentle uncertainty.  
**Scenario:** Maya and Alex meet a new member of a volunteer group and revise a first impression after a brief conversation.  
**Hard prerequisites / baseline:** A1-C07 Describing People; A1-C26 short follow-ups.  
**Recycling destinations:** C25 opinions; C27 mission.  
**Checkpoint transfer requirement:** Describe a different person from a short audio and explain one impression; checkpoint not identical to practice.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Describing Someone's Personality | Give two character traits with a real example | personality adjectives + be | Short audio profiles → select evidence → describe a friend |
| 2 | What Do They Seem Like? | Explain an initial impression without certainty | look/seem + adjective; a little | Photo + first-meeting audio → notice contrast → spoken impression |
| 3 | Explaining Your First Impression | Give a brief reason for an opinion | because; so | Compare two classmates' impressions → pair speaking with reason |
| 4 | Getting to Know Someone Better | Revise or support an impression after talking | recycle adjectives, seems, because | Scripted Conversation Practice with changed evidence; write two linked sentences |
| 5 | Describing a New Classmate | Identify someone and give a reasoned impression | chapter recycle | Transfer checkpoint: new person, new clues, speaking and listening |

## Chapter 02 — Talking About Friends and Relationships

**Can-Do:** Explain who important people are, what you do together, and why you get on well or sometimes disagree.  
**Functions:** describe relationships; refer back to people; explain shared activities and disagreements  
**New language / grammar:** object pronouns; mine/yours retrieved from actual A1-C05-L04; hers extends the small practical ownership set; spend time + -ing  
**Recycled:** A1 family, possessive adjectives, simple present, because.  
**Productive lexical candidates:** relative, cousin, neighbour, colleague, close friend, support, trust, argue, share  
**Chunks:** get on well with; spend time with; I can talk to her; we sometimes disagree  
**Pronunciation:** linking in help him / call her and stress for referents.  
**Scenario:** Leo introduces a longtime friend in a message, then talks with Mia about what makes a supportive friendship.  
**Hard prerequisites / baseline:** A1-C06 Family; A1-C17 Free Time.  
**Recycling destinations:** C23 social plans; C25 discussion; C27 mission.  
**Checkpoint transfer requirement:** Describe a new relationship and resolve pronoun references in an unfamiliar mini-story.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | People Who Matter to Me | Explain who a person is and how you know them | family/friend vocabulary; because; mine/yours encountered in meaningful labels (receptive) | Read short personal profiles → record a two-sentence description |
| 2 | What We Do Together | Talk about things you regularly share | spend time with; get on with; frequency; mine/yours bounded productive recycling | Listen to a pair discussing shared routines → personalised response |
| 3 | Talking About Him, Her and Them | Refer to people clearly without repeating names | object pronouns him/her/them; hers in a short ownership contrast; no full pronoun table | Notice references in a chat → choose → short reorder → spoken use |
| 4 | When Friends Disagree | Explain a small disagreement and suggest a positive response | argue, agree, support; but/because | Scripted Conversation Practice with a new friendship scenario |
| 5 | Describing an Important Relationship | Present a clear short account with reasons | chapter recycle | Transfer checkpoint with a different relationship and pronoun reference |

## Chapter 03 — Describing Habits and Changes

**Can-Do:** Explain how often you do things and describe a small change you want to make to your routine.  
**Functions:** describe habits and frequency; identify a problem; explain a manageable change  
**New language / grammar:** frequency adverbs beyond A1; once/twice a week; usually/often placement  
**Recycled:** A1 daily routine; days/time; simple present.  
**Productive lexical candidates:** habit, routine, commute, screen time, exercise, relax, rarely, usually, once, twice; household chores (one or two familiar routine examples)  
**Chunks:** I usually ... but ...; twice a week; I want to ... more often  
**Pronunciation:** sentence stress to contrast usual and new habits.  
**Scenario:** Alex compares his current routine with a planned evening-study routine and asks Maya for help making it realistic.  
**Hard prerequisites / baseline:** A1-C09 Day; A1-C10 Time; A1-C22 Plans.  
**Recycling destinations:** C17 lifestyle advice; C19 work balance; C27 mission.  
**Checkpoint transfer requirement:** Explain a different learner’s routine, give a reason for change, and personalise one realistic adjustment.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Explaining How Often I Do Things | Give accurate frequency and routine detail | usually, rarely, once/twice a week | Short weekly calendar → listening → personalise |
| 2 | A Routine That Isn't Working | Say what happens often and what the problem is | frequency placement; but/because | Read a diary entry including one household chore → notice stress → explain a routine problem |
| 3 | Making a Small Change | Explain how you want to improve your routine | more often, less often, want to | Compare before/after schedules → simple plan writing |
| 4 | Finding a Better Balance | Discuss a new routine and ask for one suggestion | recycle routines/frequency | Scripted Conversation Practice: agree on a change |
| 5 | Explaining My New Routine | Describe habit + change + reason in connected sentences | chapter recycle | Transfer checkpoint with unseen schedule and short spoken plan |

## Chapter 04 — Saying What's Happening Now

**Can-Do:** Describe current actions, contrast them with usual habits, and clarify a simple misunderstanding.  
**Functions:** describe action in progress; ask where someone is/what they are doing; distinguish now vs usually  
**New language / grammar:** present continuous affirmative/negative/questions; contrast with present simple  
**Recycled:** A1 present simple; everyday verbs; location; contractions.  
**Productive lexical candidates:** working, waiting, studying, wearing, meeting, at the moment, right now, busy, available  
**Chunks:** What are you doing?; I'm waiting for ...; I usually ... but today I'm ...  
**Pronunciation:** -ing and weak forms in am/is/are; contractions.  
**Scenario:** A group is coordinating a shared delivery, but everybody is doing something different at the moment.  
**Hard prerequisites / baseline:** A1-C09 Routines; A1-C13 Home; A1-C25 messages.  
**Recycling destinations:** C21 tech problems; C23 changed plans; C27 mission.  
**Checkpoint transfer requirement:** React to a changed live situation; distinguish habit from action-now in fresh contexts.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | What Are You Doing Right Now? | Describe actions in progress | I'm/you're/he's + -ing | Illustrated live scenes → audio choice → speaking |
| 2 | Where Is Everyone? | Ask current-action questions and clarify locations | Are you ...?; What is ... doing? | Voice notes → question build → short responses |
| 3 | Usually and Today | Contrast a routine with what's happening now | present simple vs present continuous | Compare two diaries/photos → notice → reorder |
| 4 | A Change of Plan | Respond when a person cannot do what they usually do | not ... at the moment; because | Listen to short arrangements changing → read messages → reply |
| 5 | Finding Everyone | Handle a short coordination conversation using now/usually | chapter recycle | Scripted Conversation Practice with unexpected location change |
| 6 | Explaining the Mix-up | Identify a new misunderstanding and repair it | chapter recycle | Transfer checkpoint with fresh pictures, listening, conversation |

## Chapter 05 — Talking About Last Weekend

**Can-Do:** Describe a past weekend in order, ask what happened, and give one or two extra details.  
**Functions:** say when something happened; tell main events; ask past questions; react  
**New language / grammar:** past simple regular/irregular; did/didn’t questions; ago; -ed endings  
**Recycled:** A1-C24 simple past introductory past sequences; first/then/finally.  
**Productive lexical candidates:** visited, stayed, met, bought, went, saw, watched, yesterday, last weekend, ago  
**Chunks:** What did you do?; I went ...; I didn't ...; two days ago  
**Pronunciation:** -ed endings /t d ɪd/ and did you linking.  
**Scenario:** Mia hears three different accounts of a weekend away and asks follow-up questions to work out the sequence.  
**Hard prerequisites / baseline:** A1-C24 Yesterday; A1-C26 conversation follow-ups.  
**Recycling destinations:** C06 life events; C15 travel stories; C27 mission.  
**Checkpoint transfer requirement:** Tell a different weekend with true event order; independently ask and answer did-questions.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | What I Did on Saturday | Describe a weekend event with irregular verbs | went/saw/met/bought/stayed | Picture timeline → listen → sequence → personal response |
| 2 | What Happened Next? | Connect events in a short past account | then, after that, finally; past simple | Reading: weekend text → reorder → tell a sequence |
| 3 | Asking About Someone's Weekend | Ask and answer past questions | did/didn't; what/where/who | Dialogue noticing → choice → question practice |
| 4 | Saying What Didn't Happen | Correct an assumption about your weekend | didn't + base verb; ago | Compare messages to audio → choose correction → write reply |
| 5 | Catching Up on Monday | Ask follow-ups and give two extra details | recycle questions/past/story words | Scripted Conversation Practice about a new weekend |
| 6 | Sharing a Weekend Story | Narrate a fresh 3–5 event timeline and handle a question | chapter recycle | Transfer checkpoint with a new calendar, audio, short writing |

## Chapter 06 — Talking About Life Events

**Can-Do:** Tell a simple story about important changes in your life or someone else’s life.  
**Functions:** talk about past milestones; order events; ask for one detail; express a simple reaction  
**New language / grammar:** past simple irregular extension; was/were born as chunk; before/after/when in simple sequence  
**Recycled:** A2-C05 past simple; A1 family, places, time.  
**Productive lexical candidates:** born, grew up, moved, started school, got a job, married, changed, memory, important  
**Chunks:** I was born in ...; I moved to ...; before that; after that; when I was ...  
**Pronunciation:** stress and pacing in multi-event past narratives.  
**Scenario:** Maya records a short family-history interview and decides which three events to put on a timeline.  
**Hard prerequisites / baseline:** A2-C05 weekend storytelling; A1-C06 family; A1-C03 details.  
**Recycling destinations:** C15 holiday experiences; C25 conversations; C27 mission.  
**Checkpoint transfer requirement:** Tell events from a completely different timeline and ask a natural follow-up; do not require rare biographical verbs.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Important Moments | Describe two significant events in the past | moved, started, changed, was born | Short timeline → audio → speak |
| 2 | Before That and After That | Sequence life changes clearly | before/after/when + simple clauses | Read an interview → reorder events → story practice |
| 3 | Asking About Someone's Past | Ask simple questions about past experiences | Where did ...?; When did ...? | Interview audio → build follow-ups → pair response |
| 4 | A Story Worth Sharing | Select the most important details and connect them | past simple + time phrases + reaction | Scripted Conversation Practice interviewing a person with a different history |
| 5 | Sharing a Life Story | Give a connected, short past account and answer two questions | chapter recycle | Transfer checkpoint based on a new life timeline |

## Chapter 07 — Explaining Food Choices and Quantities

**Can-Do:** Explain food preferences and quantities so a group can choose a suitable meal.  
**Functions:** ask about ingredients; explain dietary preferences; quantify food; agree on a meal  
**New language / grammar:** count/noncount; some/any; much/many/a lot of; a few/a little (bounded)  
**Recycled:** A1 food/ordering; basic preferences; there is/are.  
**Productive lexical candidates:** fresh, spicy, healthy, vegetarian, snack, ingredient, portion, sugar, salt  
**Chunks:** How much ...?; How many ...?; a little ...; any ...?; too much sugar  
**Pronunciation:** chunking ingredient lists and stressing quantities.  
**Scenario:** Leo and Mia plan a picnic with guests who eat different foods, then check a shopping list for missing ingredients.  
**Hard prerequisites / baseline:** A1-C11 Food; A1-C12 Café; A1-C19 Shopping.  
**Recycling destinations:** C08 cooking; C09 restaurant; C17 wellbeing.  
**Checkpoint transfer requirement:** Make a new lunch plan using a different ingredient list; understand/produce appropriate quantity expressions.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | What Can Everyone Eat? | Explain preferences and food restrictions | vegetarian, spicy, not too ... | Read guest messages → choose foods → speak |
| 2 | What Do We Have? | Say which foods are available | some/any with count/noncount; a lot of as a useful fixed quantity chunk | Kitchen picture → notice → short answers |
| 3 | How Much Do We Need? | Ask for and give useful quantities | much/many for questions; a few/a little as bounded productive examples (not all combinations) | Audio shopping list → distinguish amount/count → practise just two contrasting a few/a little examples → personalised quantities |
| 4 | Planning a Shared Lunch | Negotiate a menu with quantity constraints | recycle chunks and quantifiers | Scripted Conversation Practice with a changed guest request |
| 5 | Choosing Food for a Group | Make and explain a meal choice | chapter recycle | Transfer checkpoint with a new pantry and two dietary needs |

## Chapter 08 — Showing Someone How to Cook

**Can-Do:** Explain a short recipe with clear steps and respond to simple questions about ingredients and order.  
**Functions:** give step-by-step instructions; explain order; answer how long/how much  
**New language / grammar:** imperatives and sequence words; after + -ing receptive / chunk only  
**Recycled:** A2-C07 quantities; A1 food; first/then/finally.  
**Productive lexical candidates:** cut, mix, boil, fry, bake, add, serve, pan, recipe, sauce  
**Chunks:** first, cut ...; then add ...; after that ...; cook for ... minutes  
**Pronunciation:** stress on actions in instructions and pauses between steps.  
**Scenario:** Alex talks Mia through a quick meal over a voice call; they discover one missing ingredient and adapt the steps.  
**Hard prerequisites / baseline:** A2-C07 quantities; A1-C11 Food; A1-C10 Time.  
**Recycling destinations:** C17 advice; C27 mission.  
**Checkpoint transfer requirement:** Give instructions for a different simple dish with changed ingredient amounts and step order.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Getting the Ingredients Ready | Name tools, ingredients and basic preparation actions | cut, mix, pan, add | Illustrated recipe → match actions → say instructions |
| 2 | Explaining Each Step | Sequence cooking actions so someone can follow | first/then/after that/finally | Recipe audio → order picture steps → spoken directions |
| 3 | Checking the Timing | Answer how long and how much while cooking | for five minutes; a little; some | Follow a cooking call → fill steps → speaking |
| 4 | Cooking Together from a Distance | Repair a misunderstanding and adapt a recipe | chunks recycled; simple alternatives | Scripted Conversation Practice with one missing ingredient |
| 5 | Teaching a Simple Recipe | Guide a new learner through a recipe | chapter recycle | Transfer checkpoint from a fresh picture recipe |

## Chapter 09 — Ordering a Meal and Fixing Problems

**Can-Do:** Order a meal, ask about options, and politely solve a simple restaurant problem.  
**Functions:** ask about menu items; make polite requests; explain what's wrong; respond to solution  
**New language / grammar:** would like; could/can for polite requests; too + adjective; enough  
**Recycled:** A1-C12 basic café transaction; A2-C07 food quantities.  
**Productive lexical candidates:** starter, main course, dessert, menu, reservation, bill, recommend, cold, missing  
**Chunks:** Could I have ...?; Is there any ...?; This is too cold; Could you change it?  
**Pronunciation:** polite request intonation and softening stress.  
**Scenario:** A small birthday dinner starts with a confusing order; Maya politely clarifies the meal and asks to replace one wrong dish.  
**Hard prerequisites / baseline:** A2-C07 food; A1-C12 Café; A1-C22 Plans.  
**Recycling destinations:** C16 accommodation complaints; C26 service problems; C27 mission.  
**Checkpoint transfer requirement:** Solve an unexpected menu issue rather than replay a café script; critical detail is what the server can change.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Choosing from a Menu | Ask about food options and ingredients | starter/main/dessert; could I ...? | Menu reading → listening → ask a question |
| 2 | Making a Clear Order | Order for two people with details | I'd like; with/without; anything else | Service dialogue → noticing → short guided response |
| 3 | When Something Isn't Right | Describe a polite, specific restaurant problem | too cold; missing; enough; sorry | Listening problem/solution → speaking fix |
| 4 | A Busy Restaurant | Understand a changed order and a suggested alternative | restaurant vocabulary; would like | Short review/listening → identify what changed |
| 5 | Sorting Out Dinner | Negotiate an order and resolve one wrong item | chapter recycle | Scripted Conversation Practice with one new complication |
| 6 | Managing a Restaurant Problem | Order and request a fair solution in new restaurant | chapter recycle | Transfer checkpoint with new menu, missing item and spoken response |

## Chapter 10 — Choosing Clothes and Handling Returns

**Can-Do:** Compare clothing options, try something on, and return or exchange an unsuitable item.  
**Functions:** describe size/fit; compare simple options; ask for exchange or refund politely  
**New language / grammar:** this/that/these/those; too/not ... enough; comparative introduction receptive  
**Recycled:** A1-C19 shopping for size/colour and prices; A1-C27 problems.  
**Productive lexical candidates:** size, fit, try on, receipt, exchange, return, tight, loose, comfortable, jacket  
**Chunks:** It's too small; Do you have a larger size?; I'd like to exchange this; I bought it yesterday  
**Pronunciation:** contrastive stress THIS one / THAT one and polite requests.  
**Scenario:** Leo needs smart clothes for a meeting; he buys a shirt, later discovers the size is wrong, and returns it with a receipt.  
**Hard prerequisites / baseline:** A1-C19 Shopping; A2-C05 Past; A2-C09 requests.  
**Recycling destinations:** C11 fuller comparison; C26 refunds and payment errors; C27 mission.  
**Checkpoint transfer requirement:** Choose between two unseen items and complete a different exchange/return with proof of purchase.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Trying On Different Sizes | Explain whether an item fits and ask for a new size | fit, too tight/loose, larger size | Photos and changing-room conversation → respond |
| 2 | This One or That One? | Distinguish and choose clothing items clearly | this/that/these/those; contrastive stress | Comparison audio → choose → say preference |
| 3 | A Problem with My Purchase | Explain what happened and request an exchange | bought, receipt, return/exchange | Read a receipt → model request → speaking |
| 4 | At the Returns Desk | Negotiate a practical solution to a clothing problem | recycle polite requests + past | Listen → scripted Conversation Practice with a different item |
| 5 | Choosing and Exchanging an Item | Select the right item and solve a fresh return | chapter recycle | Transfer checkpoint with a new size chart and service exchange |

## Chapter 11 — Comparing Places and Things

**Can-Do:** Compare familiar options and give practical reasons for choosing one.  
**Functions:** compare price, quality, size, speed and convenience; recommend an option  
**New language / grammar:** comparatives -er/more; irregular better/worse; than; as ... as limited; bounded superlative decision chunks (the best, the cheapest; the most convenient receptive if load is high), not general formation  
**Recycled:** A2-C10 comparison exposure; A1 descriptions, prices.  
**Productive lexical candidates:** cheaper, more expensive, better, worse, faster, slower, quieter, similar, different  
**Chunks:** A is cheaper than B; This one is better for ...; not as ... as; the best option; the cheapest option; the most convenient (receptive if needed)  
**Pronunciation:** contrastive stress and intonation when choosing.  
**Scenario:** Mia and Alex choose between two study cafés using prices, noise levels, travel time and available seating.  
**Hard prerequisites / baseline:** A2-C10 clothes; A1-C19 shopping; A1-C13 home.  
**Recycling destinations:** C12 neighborhoods; C16 hotel options; C20 future choices.  
**Checkpoint transfer requirement:** Make an independent choice between two new alternatives on a small fact sheet.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Saying How Things Are Different | Compare two objects on one feature | bigger/smaller, cheaper, more expensive, than | Photo pairs → listen → speaking |
| 2 | Which Option Is Better? | Use irregular and long-form comparisons | better/worse; more/less; the best as a bounded decision chunk | Short review → compare two options → notice which is the best for a stated need |
| 3 | Comparing Places | Compare convenience and atmosphere | quieter, faster, not as ... as; the cheapest as a bounded decision chunk | Read two listings → explain one advantage |
| 4 | Choosing Somewhere to Study | Agree on the better option with a reason | recycle comparison set | Scripted Conversation Practice with changed priorities; use the best/the cheapest only when the evidence warrants it |
| 5 | Making a Better Choice | Compare fresh options and recommend the best choice for a stated need | chapter recycle | Transfer checkpoint with new prices/qualities; accept taught bounded best/cheapest chunks or natural comparatives |

## Chapter 12 — Describing a Neighbourhood and Community

**Can-Do:** Describe what an area is like, explain a local problem, and suggest one practical improvement.  
**Functions:** describe a place in detail; contrast past/present local features; give an opinion and simple suggestion  
**New language / grammar:** there is/are and there was/were; a lot of/not many; too/enough recycled; We could + familiar action as a bounded suggestion frame taught in L3 (no general modal expansion)  
**Recycled:** A1-C13 home; A1-C14 town; A2-C11 comparing.  
**Productive lexical candidates:** neighbourhood, crowded, quiet, noisy, safe, entrance, lift, park, library, traffic  
**Chunks:** There was ...; It's too noisy; We could + familiar action (taught in L3, recycled in L4)  
**Pronunciation:** weak forms of there is/are and stress on problem.  
**Scenario:** Maya moves near a busy street, reads a neighbourhood message board and suggests a small improvement to a local shared space.  
**Hard prerequisites / baseline:** A1-C13 Home; A1-C14 Directions; A2-C11 Comparisons.  
**Recycling destinations:** C13 directions; C20 goals; C27 mission.  
**Checkpoint transfer requirement:** Use unseen place photos and resident messages to describe an area and recommend one change.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Describing My Area | Give a richer description of streets, spaces and facilities | neighbourhood; there is/are; nearby | Map/photo → listening → connected description |
| 2 | What Was Here Before? | Compare an area now and in the past | there was/were; but/now | Two short local notices → compare → write |
| 3 | A Problem in the Street | Explain noise, traffic and crowding, then make one simple improvement suggestion | too noisy; not enough ...; a lot of; We could + familiar action (bounded frame, taught here) | Residents' messages → identify effects → model and controlled practice of one suggestion |
| 4 | Making a Neighbourhood Better | Suggest a small improvement and respond to another idea | recycle the L3 We could + familiar action frame; because | Scripted Conversation Practice with a different community issue |
| 5 | Describing a Place to Live | Describe a new area and propose a practical change | chapter recycle | Transfer checkpoint with a fresh neighbourhood photo/listing |

## Chapter 13 — Giving Clear Directions When Plans Change

**Can-Do:** Explain a route with several steps and help someone when their original destination or route changes.  
**Functions:** give multi-step directions; confirm landmarks; explain a changed route; repair misunderstanding  
**New language / grammar:** sequenced imperatives; expanded place prepositions across from/between/opposite  
**Recycled:** A1-C14 very simple directions; A2-C12 neighbourhood.  
**Productive lexical candidates:** corner, traffic lights, square, entrance, opposite, across from, between, turn, cross  
**Chunks:** go past ...; it's opposite ...; turn after ...; let me check  
**Pronunciation:** chunking long directions; contrastive stress left/right.  
**Scenario:** Alex gives a visitor walking directions, but a road is closed and they agree on a different route using landmarks.  
**Hard prerequisites / baseline:** A1-C14 Directions; A1-C04 Repair; A2-C12 Places.  
**Recycling destinations:** C14 travel disruptions; C27 mission.  
**Checkpoint transfer requirement:** Give an alternate 3-step route on a new map after a blocked street; test listening route accuracy.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Describing Useful Landmarks | Identify places with more precise location language | opposite/across from/between | Map labels → audio location choice → speaking |
| 2 | Giving Clear Steps | Explain a route in order with landmarks | go past, turn after, then cross | Listen and trace → say directions |
| 3 | Checking the Right Way | Ask for confirmation and repair a wrong turn | Is that right?; Do you mean ...? | Short lost-tourist dialogue → speaking |
| 4 | Finding Another Way | Adapt a route when a street is closed | route steps; because; alternative | Scripted Conversation Practice with a new closure |
| 5 | Guiding Someone Across Town | Explain a changed route clearly | chapter recycle | Transfer checkpoint on a different map and blocked passage |

## Chapter 14 — Taking Transport and Handling Delays

**Can-Do:** Read journey information, follow a route with changes, and respond to a delay or cancellation.  
**Functions:** find transport details; describe route; explain a delay; ask what to do next; relay one actionable travel-update detail to a companion  
**New language / grammar:** have to/don’t have to for journey obligations; can/can’t for rules  
**Recycled:** A1-C15 simple transport, A2-C05 past, A2-C13 directions.  
**Productive lexical candidates:** platform, timetable, fare, route, delay, cancelled, single/return ticket, change trains, get off  
**Chunks:** Which platform?; I have to change ...; It's delayed; How can I get there?; The train leaves at ... now; We need to change at ... (model as bounded familiar chunks)  
**Pronunciation:** stress and reductions in station announcements.  
**Scenario:** Leo is travelling for an evening event; a delayed train makes him check a new route and inform a friend of the change.  
**Hard prerequisites / baseline:** A1-C15 Transport; A1-C10 Time; A2-C13 Directions.  
**Recycling destinations:** C15 travel accounts; C16 hotel check-in; C27 mission.  
**Checkpoint transfer requirement:** Interpret a new notice/timetable and independently choose the right replacement journey; relay the new departure or route to a companion without copying the notice word-for-word

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Finding the Right Service | Read a timetable and identify train/bus details | platform, departure, return/single | Board/photo → listening → reading questions |
| 2 | Explaining the Route | Describe transfers and stops accurately | change trains; get on/off; have to | Journey map → reorder → spoken itinerary |
| 3 | When the Service Is Late | Understand delay reasons and new times | delayed, cancelled; because/so | Announcements → critical listening → short message |
| 4 | Changing My Journey | Ask about a practical alternative, confirm it, and relay the new departure or route to a travel partner | can I ...?; have to ...? | Read an updated travel notice → choose an option → tell a companion the new time/route in 1–2 sentences |
| 5 | Finding a New Way There | Manage a delay, platform change and new connection | chapter recycle | Scripted Conversation Practice with alternative journey |
| 6 | Handling a Difficult Journey | Manage a journey change and pass on a useful update | chapter recycle | Transfer checkpoint: unseen timetable/change announcement → speaking and brief message relaying a new departure or route |

## Chapter 15 — Sharing Travel and Holiday Experiences

**Can-Do:** Tell what happened on a short trip, including a problem and how it ended.  
**Functions:** describe experiences; sequence events; ask follow-up questions; explain cause/result  
**New language / grammar:** past simple question expansion; because/so/but; although receptive  
**Recycled:** A2-C05 weekend past; A2-C06 story sequence; A2-C14 transport.  
**Productive lexical candidates:** journey, luggage, passport, flight, arrive, miss, delay, crowded, comfortable  
**Chunks:** At first ...; then ...; I missed ... because ...; in the end  
**Pronunciation:** intonation in follow-up questions and story chunking.  
**Scenario:** Mia returns from a short seaside trip and explains how a late bus unexpectedly changed her day for the better.  
**Hard prerequisites / baseline:** A2-C05 Past; A2-C06 Life Events; A2-C14 Delays.  
**Recycling destinations:** C22 written updates; C27 mission.  
**Checkpoint transfer requirement:** Tell a new trip story with problem/cause/outcome and answer a follow-up, not just list events.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Describing a Trip | Say where you went and how you travelled | went/arrived/stayed; journey/trip | Photo diary → describe route |
| 2 | What Went Wrong? | Explain a travel difficulty and what caused it | missed/delayed; because/so | Audio travel story → identify cause/result |
| 3 | What Happened in the End? | Sequence a resolution and one reaction | at first/then/in the end; but | Read a short blog → put events in order |
| 4 | Asking About Someone's Holiday | Ask useful past questions and react | what happened?; how was ...? | Listening interview → speaking follow-ups |
| 5 | Telling My Holiday Story | Recount a trip and deal with one unexpected question | chapter recycle | Scripted Conversation Practice about an unfamiliar trip |
| 6 | Sharing a Trip with a Friend | Tell a fresh 4-step travel story and make it understandable | chapter recycle | Transfer checkpoint on new timeline, comprehension and speaking |

## Chapter 16 — Booking a Stay and Reporting a Problem

**Can-Do:** Compare accommodation details, request a change, and explain a simple problem politely.  
**Functions:** ask about room features; check booking conditions; describe a problem; request a practical fix  
**New language / grammar:** would like / could; there is/are questions; should in service advice receptive  
**Recycled:** A1-C23 basic check-in; A2-C11 comparisons; A2-C09 polite complaints.  
**Productive lexical candidates:** reception, check in/out, single/double room, key card, towel, clean, noisy, Wi-Fi  
**Chunks:** I'd like a room with ...; There isn't any ...; Could I change ...?  
**Pronunciation:** polite problem intonation and key detail stress.  
**Scenario:** Maya books two nights for a weekend course, but the room is different from the confirmation and she requests a fix.  
**Hard prerequisites / baseline:** A1-C23 Check-in; A2-C09 service problems; A2-C11 Comparison.  
**Recycling destinations:** C26 service problems; C27 mission.  
**Checkpoint transfer requirement:** Read a fresh booking note and solve a different room problem; avoid basic A1 check-in replay.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Choosing the Right Room | Ask about useful accommodation features and compare | single/double, quiet, Wi-Fi, price | Listings → select a suitable room |
| 2 | Confirming the Booking | Check dates, room type and details | I'd like; Is there ...?; confirmation | Email/phone note → confirm details |
| 3 | Explaining a Room Problem | Give specific room issue and a polite request | too noisy; not clean; could you ...? | Complaint audio → response practice |
| 4 | Getting the Room You Need | Negotiate a different practical fix | recycle features/requests | Scripted Conversation Practice in a new hostel setting |
| 5 | Resolving a Booking Problem | Read a different booking and request the right solution | chapter recycle | Transfer checkpoint with unseen room mismatch |

## Chapter 17 — Improving Your Lifestyle and Giving Advice

**Can-Do:** Explain an everyday problem and give simple, helpful advice with a reason.  
**Functions:** describe habits; explain feeling; give advice; react to advice  
**New language / grammar:** should/shouldn’t; need to; why don’t you ...?; maybe  
**Recycled:** A1-C08 feelings; A1-C21 problem; A2-C03 habits; A2-C12 too/enough.  
**Productive lexical candidates:** tired, stress, exercise, healthy, unhealthy, rest, energy, worried, solution  
**Chunks:** You should ... because ...; Why don't you ...?; Maybe try ...  
**Pronunciation:** weak should; supportive intonation rather than orders.  
**Scenario:** Leo feels exhausted before a busy week; Alex helps him make a practical rest-and-study plan rather than a long list of rules.  
**Hard prerequisites / baseline:** A2-C03 Habits; A1-C21 health needs; A2-C12 local problems.  
**Recycling destinations:** C18 doctor; C19 work/study; C27 mission.  
**Checkpoint transfer requirement:** Respond to a new everyday challenge with realistic advice and short reason, not generic memorised tips.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | What's Making You Tired? | Describe habits and one current difficulty | tired, stressed, not enough rest | Read a short routine message → identify problem |
| 2 | Giving Useful Advice | Offer two short suggestions and reasons | should/shouldn't; because | Audio suggestions → notice → speak |
| 3 | Offering a Different Idea | Use a gentle alternative when advice isn't suitable | why don't you ...?; maybe | Paired replies → choice → tone |
| 4 | Making a Healthy Change | Discuss options for a manageable improvement | need to; recycle should | Read a simple plan → feedback |
| 5 | Helping a Friend Feel Better | Ask about a problem and offer personalised advice | chapter recycle | Scripted Conversation Practice with a new constraint |
| 6 | Finding a Practical Solution | Explain a fresh problem and respond with reasoned advice | chapter recycle | Transfer checkpoint with a new daily schedule |

## Chapter 18 — Describing Symptoms and Getting Medical Help

**Can-Do:** Describe how long you have felt unwell, book suitable help, and follow simple advice.  
**Functions:** explain symptoms and duration; make appointment; understand instructions; ask a follow-up  
**New language / grammar:** have got / have; feel + adjective; for/since only as fixed duration chunks  
**Recycled:** A1-C21 basic symptom/help; A2-C17 advice; A1 dates.  
**Productive lexical candidates:** headache, stomachache, cough, fever, pain, symptom, medicine, pharmacy, appointment  
**Chunks:** I've had a headache for two days (chunk, not system); I feel dizzy; Do I need to ...?  
**Pronunciation:** symptom word stress and clarity on days/medicine.  
**Scenario:** Alex calls a clinic after being unwell for two days and checks a medicine instruction and the appointment time.  
**Hard prerequisites / baseline:** A1-C21 What's Wrong; A2-C17 Advice; A1-C10 Time.  
**Recycling destinations:** C22 practical email; C27 mission.  
**Checkpoint transfer requirement:** Explain a different symptom/duration and choose the appropriate next step from a new instruction.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Describing How I Feel | Give more detail than a basic A1 symptom | headache, cough, dizzy, fever | Symptom diagram → listening → speaking |
| 2 | Explaining How Long | State when a problem started or duration as a chunk | since Monday / for two days | Read clinic dialogue → notice → short response |
| 3 | Making an Appointment | Ask for a convenient appointment and clarify the time | available, appointment, when can I ...? | Reception voicemail → phone practice |
| 4 | Understanding Simple Instructions | Check what to do and how often | take ... twice a day; rest; need to | Read short medicine directions → confirm |
| 5 | Getting Help for a Health Problem | Handle a different symptom and appointment | chapter recycle | Transfer checkpoint with unseen symptom card and instructions |

## Chapter 19 — Managing Work and Study Responsibilities

**Can-Do:** Explain tasks, schedules and workplace rules, and negotiate a simple change to a plan.  
**Functions:** describe responsibilities; explain obligation; ask for changed deadline; clarify a rule  
**New language / grammar:** have to / don’t have to; must/mustn’t for rules; future time phrases without productive going to until C20  
**Recycled:** A1-C16 work/study identity; A2-C03 frequency; A2-C14 have to.  
**Productive lexical candidates:** task, deadline, shift, meeting, project, schedule, course, exam, prepare, submit, team  
**Chunks:** I have to finish ...; I don't have to ...; We're not allowed to ...; Could we change ...?; You mustn't ... (= not allowed); You don't have to ... (= not necessary)  
**Pronunciation:** stress on obligation and days; must vs mustn't intelligibility.  
**Scenario:** Mia is organising a community-project presentation while juggling shifts and studying; a deadline is moved and she updates the plan.  
**Hard prerequisites / baseline:** A1-C16 Work; A2-C14 Obligations; A2-C04 now vs usual.  
**Recycling destinations:** C20 goals; C22 messages; C27 mission.  
**Checkpoint transfer requirement:** Explain a different schedule, distinguish required/optional/prohibited tasks, and agree on one change.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Explaining What I Have to Do | Describe two work/study responsibilities | have to/don't have to; deadline | Schedule reading → choose tasks → speaking |
| 2 | Understanding the Rules | Separate required, optional and forbidden actions | mustn't = not allowed vs don't have to = not necessary; must/can for rules | Workplace notices → distinguish prohibited from optional tasks → explain one consequence and check the rule |
| 3 | Asking About a Deadline | Ask for more time or a schedule change | could I ...?; prepare/submit | Read message chain → role response |
| 4 | Planning the Next Week | Explain a manageable study/work plan | have to; future time; want to | Timetable → short connected writing |
| 5 | When the Plan Changes | Negotiate a shift or deadline adjustment | recycle obligation/request language | Scripted Conversation Practice with new constraints |
| 6 | Managing a Busy Week | Complete a new schedule and respond to a changed requirement | chapter recycle | Transfer checkpoint with new work notice |

## Chapter 20 — Talking About Future Goals

**Can-Do:** Explain plans for the next few months, distinguish intentions from fixed arrangements, and describe simple steps.  
**Functions:** express intentions; make short plans; ask others; give steps and reasons  
**New language / grammar:** going to for intentions (productive); prediction from present evidence receptive only; present continuous for fixed arrangements; want/would like to  
**Recycled:** A1-C22 making plans; A2-C04 present continuous; A2-C19 schedules.  
**Productive lexical candidates:** goal, plan, hope, improve, save money, travel, start, continue, next month  
**Chunks:** I'm going to ...; I'm meeting ... on Friday; first I want to ...  
**Pronunciation:** natural but clear going to and time-stress.  
**Scenario:** Maya and Leo plan personal learning goals; one goal needs a different timeline after a work schedule change.  
**Hard prerequisites / baseline:** A1-C22 Plans; A2-C04 present continuous; A2-C19 schedule.  
**Recycling destinations:** C23 arrangements; C27 mission.  
**Checkpoint transfer requirement:** Distinguish one intention from one confirmed arrangement and adapt a step after a time change.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Sharing My Next Goal | Explain one realistic goal and why it matters | I'm going to ...; hope to ... | Goal notes → audio → speaking |
| 2 | Making a Plan in Steps | Describe actions needed for a short-term goal | first/then/after that; going to | Planning checklist → write 3-step intention; recognise one evidence-based prediction without requiring productive mastery |
| 3 | A Plan or an Arrangement? | Distinguish general intention from a fixed appointment | going to vs I'm meeting ... on ... | Calendar and spoken plans → choice/reorder |
| 4 | Making Plans That Work | Adjust a goal to fit a new schedule | future time, obligations recycled | Scripted Conversation Practice with revised date |
| 5 | Talking About My Goals | Present a new three-step plan and confirmed arrangement | chapter recycle | Transfer checkpoint with new calendar change |

## Chapter 21 — Explaining Device and Internet Problems

**Can-Do:** Explain what is not working with a device or app and follow simple steps to solve it.  
**Functions:** describe device use; explain a problem; understand troubleshooting; ask a clarifying question  
**New language / grammar:** present continuous vs simple recycled; imperatives; have/has stopped as fixed chunk only  
**Recycled:** A1-C27 simple problem; A2-C04 action now; A2-C17 advice.  
**Productive lexical candidates:** device, app, screen, password, download, upload, online, notification, battery  
**Chunks:** The screen isn't working; it keeps ...; Have you tried ...? (chunk); can you check ...?  
**Pronunciation:** technology word stress and contrastive stress in troubleshooting.  
**Scenario:** Leo cannot open an event ticket on his phone; Alex helps him check his connection and recover the confirmation message.  
**Hard prerequisites / baseline:** A1-C27 Problem; A2-C04 Now; A2-C17 Advice.  
**Recycling destinations:** C22 email confirmation; C26 services; C27 mission.  
**Checkpoint transfer requirement:** Solve an unrelated connectivity/app failure, follow new steps and report outcome, avoiding an A1 generic help script.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Explaining What Isn't Working | Describe a device or app problem clearly | screen, battery, connection, not working | Support chat → match symptoms → say issue |
| 2 | What Happens When I Try? | Explain a repeat problem and a current action | usually/now; keeps ...ing as chunk | Audio problem demo → notice → spoken details |
| 3 | Trying Simple Fixes | Follow and give short troubleshooting steps | check, restart, download, password | Instruction cards → ordered actions |
| 4 | Checking the Result | Tell someone whether the fix worked and ask what next | It works now; still doesn't ...; can you ...? | Read short support chat → write follow-up |
| 5 | Helping with a Phone Problem | Ask two questions and choose a next step | chapter recycle | Scripted Conversation Practice with changed issue |
| 6 | Sorting Out a Digital Problem | Diagnose a new simple issue and report the fix | chapter recycle | Transfer checkpoint using new error message |

## Chapter 22 — Writing Clear Messages and Emails

**Can-Do:** Write a connected everyday message or email that gives details, makes a request, and confirms arrangements.  
**Functions:** state purpose; organise details; make a polite request; confirm or change; reply; express thanks or apology in a personal message; relay/confirm practical details from an incoming message  
**New language / grammar:** simple email organisation; and/but/so/because; request and apology chunks  
**Recycled:** A1-C25 simple messages; A2-C19 work; A2-C20 planning; A2-C21 tech.  
**Productive lexical candidates:** subject, reply, attachment, send, receive, request, confirm, information, available  
**Chunks:** I'm writing about ...; Could you ...?; Thanks for your help; I'm sorry but; Thanks for ...; I'm sorry about ...; The new time is ...  
**Pronunciation:** spelling usernames, addresses and polite request rhythm.  
**Scenario:** Mia needs to change a community-class booking; she exchanges two emails to confirm a new time and asks about what to bring.  
**Hard prerequisites / baseline:** A1-C25 Messages; A2-C19 work; A2-C20 plans.  
**Recycling destinations:** C23 invitations; C26 payment queries; C27 mission.  
**Checkpoint transfer requirement:** Write an original short functional email about a different situation with a clear purpose, details and closing; require changed detail relay plus an appropriate thanks/apology; long email receives genuine rubric feedback only if supported by the live engine

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Reading Messages for Action | Find what a message asks you to do | subject, request, confirm; date/time | Two short emails → extract action/deadline |
| 2 | Giving All the Important Details | Write a connected message with reason and time | and/but/so/because | Notice good vs incomplete messages → write |
| 3 | Making a Polite Request | Make a polite request and write a short thank-you or apology response | Could you ...?; Thanks for ... | Short model email → revise request wording → write an original thank-you or apology message with a clear reason |
| 4 | Confirming a Change | Confirm a change and relay two essential details from an incoming message | I can ...; Sorry, I can't ...; instead | Read an updated appointment request → write a short reply passing on/confirming the new time and place |
| 5 | Managing an Email Exchange | Reply to a new request, give thanks or apology when appropriate, and confirm key details | chapter recycle | Scripted message exchange with changed date/place; include one appropriate thank-you/apology variant |
| 6 | Writing a Useful Everyday Email | Produce a fresh 60–90 word email with three required points | chapter recycle | Fresh 60–90-word connected email as an authentic writing product; score separately verifiable content/actions only until repo supports valid long-form rubric grading |

## Chapter 23 — Arranging and Changing Social Plans

**Can-Do:** Invite someone, suggest alternatives, and settle a plan after a small change or refusal.  
**Functions:** invite; accept/decline with reason; propose alternative; check final agreement  
**New language / grammar:** would like to; let's; how about + -ing; going to/present continuous recycling  
**Recycled:** A1-C22 simple invitation; A2-C20 future and arrangements.  
**Productive lexical candidates:** invite, accept, decline, event, free, busy, maybe, another time, available  
**Chunks:** Would you like to ...?; How about meeting ...?; That works for me; Could we do ... instead?  
**Pronunciation:** warm invitation intonation; polite decline vs abrupt no.  
**Scenario:** Maya and Mia organise a low-cost birthday meal; one friend cannot make the time and they negotiate a new plan.  
**Hard prerequisites / baseline:** A1-C22 Plans; A2-C20 Future; A2-C22 messages.  
**Recycling destinations:** C24 borrowing and permission; C25 social opinions; C27 mission.  
**Checkpoint transfer requirement:** Arrange an unfamiliar plan with an unexpected conflict and confirm the revised time/place.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Inviting Someone Naturally | Invite a friend with context and a clear suggestion | Would you like to ...?; let's | Invitation audio → respond |
| 2 | Saying Yes or No Politely | Accept or decline and give a real reason | I'd love to, but ...; maybe another time | Match replies to contexts → speak |
| 3 | Suggesting Another Time | Offer useful alternatives without starting again | how about + -ing; instead | Diary clash → choice/reorder |
| 4 | Checking We Have a Plan | Confirm who/when/where after a change | so, we're meeting ...; at ... | Messages → missing detail → write |
| 5 | Replanning an Event | Negotiate a change and close with a clear agreement | chapter recycle | Scripted Conversation Practice with unexpected unavailability |
| 6 | Making a Plan That Works | Arrange a new event and handle a revised time | chapter recycle | Transfer checkpoint with fresh calendar and speaking |

## Chapter 24 — Making Polite Requests and Asking Permission

**Can-Do:** Make and respond to everyday requests, ask permission, and offer an alternative when needed.  
**Functions:** request help; ask permission; agree/refuse politely; propose alternative  
**New language / grammar:** can/could/may (may receptive); can I/could I; borrow/lend with object pronouns  
**Recycled:** A1-C04 help requests; A1-C18 can; A2-C23 arrangements.  
**Productive lexical candidates:** borrow, lend, favour, charger, permission, allowed, possible, sure, sorry  
**Chunks:** Could I borrow ...?; Could you lend me ...?; Is it OK if ...?; I'm sorry, I need it  
**Pronunciation:** polite intonation and stress on request details.  
**Scenario:** Alex needs an item for a group project and must ask a classmate, then a staff member, using different levels of politeness.  
**Hard prerequisites / baseline:** A1-C04 Help; A1-C18 Ability; A2-C19 responsibility.  
**Recycling destinations:** C26 service requests; C27 mission.  
**Checkpoint transfer requirement:** Choose and perform an appropriate request with a new person/context and respond to a polite refusal.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Asking for a Small Favour | Make a clear informal request | can/could you ...?; a favour | Mini-dialogues → choose natural request |
| 2 | Borrowing or Lending? | Ask for and offer objects clearly | borrow/lend; object pronouns | Illustrated exchanges → speaking |
| 3 | Asking Permission | Ask if an action is allowed in context | Can I ...?; Could I ...?; is it OK ...? | Read simple notices → request |
| 4 | When the Answer Is No | Refuse kindly and suggest something else | Sorry, I can't; you can ... instead | Scripted Conversation Practice with changed permission constraint |
| 5 | Making a Request That Works | Ask, clarify and respond in a new setting | chapter recycle | Transfer checkpoint with peer and formal service request |

## Chapter 25 — Talking About Hobbies and Entertainment

**Can-Do:** Describe interests and media preferences, explain reactions, and make a simple recommendation.  
**Functions:** explain preferences; ask follow-ups; describe reaction; recommend a film/activity  
**New language / grammar:** like/love/enjoy/hate + -ing; -ed/-ing feelings (bored/boring); because  
**Recycled:** A1-C17 Free Time; A1-C26 conversation; A2-C01 opinions.  
**Productive lexical candidates:** photography, gardening, painting, club, film, series, song, concert, boring, exciting  
**Chunks:** I enjoy ...ing; I was bored; it was boring; I'd recommend ... because ...  
**Pronunciation:** -ing rhythm and contrast of bored/boring; opinion intonation.  
**Scenario:** Mia joins a local arts club and helps Leo choose a weekend screening by explaining what makes a film enjoyable.  
**Hard prerequisites / baseline:** A1-C17 Hobbies; A2-C01 Character impressions; A2-C23 social plans.  
**Recycling destinations:** C27 mission; B1 reviews/extended opinions.  
**Checkpoint transfer requirement:** Recommend one unfamiliar show/activity with a personal reason and interpret a different viewer's reaction.

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Talking About What I Enjoy | Give more detail about hobbies and why you do them | enjoy/like/love + -ing | Club poster → questions → speak |
| 2 | Choosing Something to Watch | Describe film/music preferences more precisely | film, series, concert, genre (receptive) | Media descriptions → choose an option |
| 3 | Explaining How It Made Me Feel | Distinguish reaction and cause | bored/boring; excited/exciting | Opinion audio → classify → respond |
| 4 | Reacting to a Different Opinion | Agree/disagree gently and ask why | I think ...; but; because | Short dialogue → speaking and listening |
| 5 | Recommending an Activity | Give a recommendation matched to someone's interests | recycle preferences and opinion language | Scripted Conversation Practice with new tastes |
| 6 | Helping a Friend Choose | Compare two unfamiliar activities and justify one choice | chapter recycle | Transfer checkpoint with unseen listings |

## Chapter 26 — Solving Payment and Service Problems

**Can-Do:** Explain a payment or service mistake, give the relevant details, and ask for a fair solution politely.  
**Functions:** describe problem; check transaction; apologise or correct; request a refund/replacement; confirm next step  
**New language / grammar:** How much?; past simple for explanation; have to/need to; polite could  
**Recycled:** A1-C19 purchase; A1-C27 problems; A2-C10 returns; A2-C24 requests.  
**Productive lexical candidates:** cash, card, receipt, refund, account, ATM, service, customer, charge, payment  
**Chunks:** I paid by card; I was charged twice; Could you check?; I'd like a refund  
**Pronunciation:** prices and numbers under pressure; calm stress on error detail.  
**Scenario:** Alex notices a double charge for a small purchase, checks the receipt and asks customer service to correct it.  
**Hard prerequisites / baseline:** A2-C10 Returns; A2-C24 Requests; A2-C22 Email; A1-C19 Shopping.  
**Recycling destinations:** C27 mission; B1 complaints/rights.  
**Checkpoint transfer requirement:** Resolve a different payment problem using a new receipt and one verification question; no new banking jargon; include a simple payment-method detail; do not require new specialised banking terms

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Checking What I Paid | Choose a familiar payment method, recognise ATM/account information, and check a receipt | cash/card, ATM/account (simple recognition and choices); charge, total, receipt | Short cash/card/ATM or account prompt → make a routine payment choice → check a receipt for the key detail |
| 2 | Explaining the Mistake | State what happened and why it is wrong | paid, charged, wrong amount, yesterday | Audio service conversation → short explanation |
| 3 | Requesting a Fair Solution | Ask for a refund or correction politely | Could you check ...?; I'd like ... | Notice polite tone → speaking |
| 4 | Confirming the Next Step | Check when/how the correction will happen | when will ...? as chunk; need to | Read a short refund message → write response |
| 5 | Talking to Customer Service | Explain a new mistake and answer clarification | chapter recycle | Scripted Conversation Practice, alternate response branch |
| 6 | Sorting Out a Payment | Solve unseen charge/receipt problem and confirm the outcome | chapter recycle | Transfer checkpoint with new figures and message |

## Chapter 27 — Your A2 Mission

**Can-Do:** Complete a connected sequence of everyday tasks with past, present and future details and limited support.  
**Functions:** combine description, storytelling, arrangements, negotiation, service repair, messaging and follow-up; relay important details from short incoming notices or messages  
**New language / grammar:** no new grammar; integrated A2 systems  
**Recycled:** all A2 prerequisites and A1 survival language.  
**Productive lexical candidates:** NO NEW CORE VOCABULARY; recycled high-value chunks across level  
**Chunks:** no new chunks; recycle taught language  
**Pronunciation:** connected speech, polite intonation, stress for correction.  
**Scenario:** One original connected story: planning a weekend course → journey change → accommodation choice → social event → service issue → follow-up email → short account of the trip.  
**Hard prerequisites / baseline:** A2-C01–C26 and relevant A1 foundations.  
**Recycling destinations:** A2 completion; B1 entry readiness.  
**Checkpoint transfer requirement:** Multi-stage transfer mission with new situation details, not a replay of any chapter script. No new language or characters required; include one unseen practical notice or message with information that must be passed to another person

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | Getting Ready for the Trip | Explain plans, obligations and preferences | future goals, responsibilities, comparison | Integrated reading and spoken planning |
| 2 | Finding Another Route | React to an unexpected journey disruption and relay the changed route/time | transport, directions, repair | Fresh station announcement/map → identify the new time or route → explain it to a companion |
| 3 | Checking the Booking | Solve one accommodation mismatch politely | booking and requests | Read booking, scripted exchange |
| 4 | Meeting New People | Sustain a friendly exchange and make a changed plan | impressions, hobbies, social arrangements | Conversation Practice with follow-up |
| 5 | Sorting Out a Problem | Explain one purchase or device issue and request help | service + technology + advice | Audio problem plus written follow-up |
| 6 | Telling Someone How It Went | Give a connected account and send a clear message | past stories, emails | Short voice account + 60–90 word message |
| 7 | Your A2 Final Challenge | Complete a new multistage A2 mission, including relaying information from a notice or message | integrated recycled language only | Final checkpoint across new reading/listening details, spoken repair and a short message that relays one actionable update |


---

# Part 3 — Progression and coverage audit


**Status:** REVIEW DOCUMENT — proposed curriculum, not an approved replacement for the original A2 reference dataset. All chapter titles, scenarios and outcomes are newly authored.

## Source coverage: 31 draft chapters → 27 communicative chapters

| Original draft # | Original draft chapter | Decision | Proposed new chapter | Rationale |
|---:|---|---|---|---|
| 1 | Personalities and First Impressions | **KEEP + IMPROVE** | 01 Describing People and First Impressions | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 2 | Friends and Family Stories | **KEEP + IMPROVE** | 02 Talking About Friends and Relationships | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 3 | Daily Habits and Lifestyle | **KEEP + IMPROVE** | 03 Describing Habits and Changes | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 4 | Right Now and Around Me | **KEEP + IMPROVE** | 04 Saying What's Happening Now | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 5 | Past Weekends | **KEEP + IMPROVE** | 05 Talking About Last Weekend | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 6 | Food Choices | **KEEP + IMPROVE** | 07 Explaining Food Choices and Quantities | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 7 | Cooking and Recipes | **KEEP + IMPROVE** | 08 Showing Someone How to Cook | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 8 | Eating Out | **KEEP + IMPROVE** | 09 Ordering a Meal and Fixing Problems | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 9 | Shopping for Clothes | **KEEP + IMPROVE** | 10 Choosing Clothes and Handling Returns | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 10 | Home and Neighbourhood | **MERGE** | 12 Describing a Neighbourhood and Community | Home-and-neighbourhood descriptions join community-life problems (draft 30) so learners can describe an area and propose a practical improvement in one outcome. |
| 11 | Around Town | **KEEP + IMPROVE** | 13 Giving Clear Directions When Plans Change | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 12 | Public Transport | **KEEP + IMPROVE** | 14 Taking Transport and Handling Delays | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 13 | Travel Experiences | **KEEP + IMPROVE** | 15 Sharing Travel and Holiday Experiences | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 14 | Hotels and Places to Stay | **KEEP + IMPROVE** | 16 Booking a Stay and Reporting a Problem | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 15 | Health and Lifestyle | **MERGE** | 17 Improving Your Lifestyle and Giving Advice | Lifestyle choices supply realistic problems for the advice-and-solution exchanges from draft 28, producing one explain-and-recommend competency. |
| 16 | At the Doctor’s | **KEEP + IMPROVE** | 18 Describing Symptoms and Getting Medical Help | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 17 | Work and Study Plans | **MERGE** | 19 Managing Work and Study Responsibilities | Study and work plans combine with the duties and rules of draft 18 so learners can discuss responsibilities and negotiate one change. |
| 18 | Jobs and Responsibilities | **MERGE** | 19 Managing Work and Study Responsibilities | Jobs and responsibilities provide concrete tasks, deadlines and workplace rules for the study/work plans of draft 17, avoiding a second generic work chapter. |
| 19 | Technology in Daily Life | **KEEP + IMPROVE** | 21 Explaining Device and Internet Problems | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 20 | Messages and Emails | **KEEP + IMPROVE** | 22 Writing Clear Messages and Emails | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 21 | Invitations and Social Plans | **KEEP + IMPROVE** | 23 Arranging and Changing Social Plans | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 22 | Requests and Permission | **KEEP + IMPROVE** | 24 Making Polite Requests and Asking Permission | Content retained and expanded beyond A1; no generic eight-lesson template. |
| 23 | Hobbies and Interests | **MERGE** | 25 Talking About Hobbies and Entertainment | Hobbies give the personal interests that media and entertainment choices (draft 24) extend into reasons, reactions and recommendations. |
| 24 | Entertainment and Media | **MERGE** | 25 Talking About Hobbies and Entertainment | Entertainment and media are settings for the same preference-and-recommendation conversation as draft 23, rather than a separate like/dislike chapter. |
| 25 | Comparing Places and Things | **MOVE + IMPROVE** | 11 Comparing Places and Things | Moved ahead of neighbourhood and accommodation decisions so learners can compare options and justify a choice before C12 and C16 require that skill. |
| 26 | Future Plans and Goals | **MOVE + IMPROVE** | 20 Talking About Future Goals | Placed after work/study responsibilities so intentions and fixed arrangements build on schedules, then feed the changed-plan negotiations in C23. |
| 27 | Life Events | **MOVE + IMPROVE** | 06 Talking About Life Events | Moved directly after C05 so newly developed irregular past and event sequencing transfer immediately from weekends to short life stories. |
| 28 | Small Problems and Advice | **MERGE** | 17 Improving Your Lifestyle and Giving Advice | Simple everyday problems supply the situations for lifestyle advice from draft 15; both lead to a reasoned, manageable recommendation. |
| 29 | Money and Everyday Services | **MOVE + IMPROVE** | 26 Solving Payment and Service Problems | Placed late in C26 to combine earlier returns, service complaints and polite requests when learners seek a correction or refund. |
| 30 | Community and City Life | **MERGE** | 12 Describing a Neighbourhood and Community | Community and city-life concerns add the issue-and-improvement stage to neighbourhood descriptions from draft 10, avoiding duplicate place descriptions. |
| 31 | A2 Final Mission | **KEEP + IMPROVE** | 27 Your A2 Mission | Content retained and expanded beyond A1; no generic eight-lesson template. |

All **31/31** original chapter themes mapped exactly once. This is topic coverage, not a claim that every source vocabulary row should be active. The 310 vocabulary-bank items remain a selection pool; each productive lesson should activate only what its Can-Do needs.

## Grammar progression: Introduced → Practised → Recycled → Expanded

| A2 chapter | New or expanded language | Key later recycling |
|---:|---|---|
| 01 | look / seem + adjective (bounded); because / so for one reason | C25 opinions; C27 mission |
| 02 | object pronouns; mine/yours retrieved from actual A1-C05-L04; hers extends the small practical ownership set; spend time + -ing | C23 social plans; C25 discussion; C27 mission |
| 03 | frequency adverbs beyond A1; once/twice a week; usually/often placement | C17 lifestyle advice; C19 work balance; C27 mission |
| 04 | present continuous affirmative/negative/questions; contrast with present simple | C21 tech problems; C23 changed plans; C27 mission |
| 05 | past simple regular/irregular; did/didn’t questions; ago; -ed endings | C06 life events; C15 travel stories; C27 mission |
| 06 | past simple irregular extension; was/were born as chunk; before/after/when in simple sequence | C15 holiday experiences; C25 conversations; C27 mission |
| 07 | count/noncount; some/any; much/many/a lot of; a few/a little (bounded) | C08 cooking; C09 restaurant; C17 wellbeing |
| 08 | imperatives and sequence words; after + -ing receptive / chunk only | C17 advice; C27 mission |
| 09 | would like; could/can for polite requests; too + adjective; enough | C16 accommodation complaints; C26 service problems; C27 mission |
| 10 | this/that/these/those; too/not ... enough; comparative introduction receptive | C11 fuller comparison; C26 refunds and payment errors; C27 mission |
| 11 | comparatives -er/more; irregular better/worse; than; as ... as limited | C12 neighborhoods; C16 hotel options; C20 future choices |
| 12 | there is/are and there was/were; a lot of/not many; too/enough recycled; bounded *We could + familiar action* suggestion frame taught in C12 L3, recycled in L4 (no general `could` expansion) | C13 directions; C20 goals; C27 mission |
| 13 | sequenced imperatives; expanded place prepositions across from/between/opposite | C14 travel disruptions; C27 mission |
| 14 | have to/don’t have to for journey obligations; can/can’t for rules | C15 travel accounts; C16 hotel check-in; C27 mission |
| 15 | past simple question expansion; because/so/but; although receptive | C22 written updates; C27 mission |
| 16 | would like / could; there is/are questions; should in service advice receptive | C26 service problems; C27 mission |
| 17 | should/shouldn’t; need to; why don’t you ...?; maybe | C18 doctor; C19 work/study; C27 mission |
| 18 | have got / have; feel + adjective; for/since only as fixed duration chunks | C22 practical email; C27 mission |
| 19 | have to / don’t have to; must/mustn’t for rules; future time phrases without productive going to until C20 | C20 goals; C22 messages; C27 mission |
| 20 | going to for intentions/predictions from evidence; present continuous arrangements intro; want/would like to | C23 arrangements; C27 mission |
| 21 | present continuous vs simple recycled; imperatives; have/has stopped as fixed chunk only | C22 email confirmation; C26 services; C27 mission |
| 22 | simple email organisation; and/but/so/because; request and apology chunks | C23 invitations; C26 payment queries; C27 mission |
| 23 | would like to; let's; how about + -ing; going to/present continuous recycling | C24 borrowing and permission; C25 social opinions; C27 mission |
| 24 | can/could/may (may receptive); can I/could I; borrow/lend with object pronouns | C26 service requests; C27 mission |
| 25 | like/love/enjoy/hate + -ing; -ed/-ing feelings (bored/boring); because | C27 mission; B1 reviews/extended opinions |
| 26 | How much?; past simple for explanation; have to/need to; polite could | C27 mission; B1 complaints/rights |

**Mastery interpretation:** a chapter checkpoint demonstrates productive use of its **bounded communicative structure** in that chapter. It does not imply general mastery of all morphological, syntactic or pragmatic variants. Current engine's support ladder determines whether the chapter is passed/mastered; assess the communicative outcome rather than a table of forms.

## Lexical progression and load rules

- **A2 lexical gain:** personality/relationship collocations → precise frequency/ongoing actions → past-event phrases → quantities/food instructions → practical requests and returns → comparisons → directions/disruptions → advice/health → responsibilities/plans → digital and written communication → social negotiation → service errors.
- **Within teaching lessons:** usually 5–8 *active* new words/chunks; phrases count as teaching units, not isolated word lists. Receptive background vocabulary needs gloss or understandable context and should not be indiscriminately tested.
- **Checkpoint and integration:** 0 new productive items. A new *value* (time, person, venue) can appear if it is comprehensible and the language structure was taught.
- **Spacing:** near recycle within 1–3 chapters when relevant; medium/far ≥5 chapters; high-value language returns in C27. Stage-specific recycling destinations are in the chapter records.
- **Pronunciation:** marked once where communicatively needed then recycled. Word stress in C01/C21, pronouns in C02, sentence stress in C03/C11, contractions/weak forms in C04/C05, -ed in C05, chunking C07/C08/C13, service intonation C09/C16/C24, announcements C14, advice C17, -ed/-ing feelings C25.

## Skills development

| Stage | Listening | Reading | Speaking/Conversation Practice | Writing |
|---|---|---|---|---|
| Early (C01–C06) | Key detail in short descriptions, routine audio and 4–6-event stories | Profiles, diaries, personal messages | 3–5 connected sentences, 4–5-turn conversations | 30–60 word short descriptions, timeline snippets |
| Practical (C07–C16) | Ingredients, service questions, directions, announcements and changes | Menus, recipes, receipts, listings, maps, boards | Polite clarification and multi-step practical exchanges | Lists, one-paragraph choices, short changes to plan |
| More independent (C17–C26) | Complications, changes, health/work/service instructions | Work notices, help instructions, emails, payment records | 6–10 connected sentences, 8–12-turn familiar exchanges with one complication | 40–80-word practical replies, 60–90-word connected email |
| Integration (C27) | New multistage tasks | Mixed real-world formats | Select the appropriate function unprompted | A meaningful final message plus short past narrative |

## Prerequisite and cross-chapter audit

- **Direct core dependencies:** C04 depends on A1 routine verbs but **not** on C03; C05 uses A1's short past as foundation; C06 extends C05; C08 extends C07; C09 extends C07 and A1 café; C11 extends C10 clothing comparison exposure; C12 extends C11; C13 extends A1 directions plus C12 locations; C14 extends A1 transport and C13 repair; C15 extends C05/06 past and C14 transport; C16 extends A1 hotel and C09 polite service; C17 extends C03 habits; C18 extends A1 health and C17 advice; C19 extends A1 work and C14 obligation; C20 expands C04 ongoing-action forms and future intentions (but no A2 previous chapter requires productive `going to`); C21 extends A1 practical problems and C04; C22 extends A1 writing and C19–C21; C23 extends A1 invitations and C20 arrangements; C24 extends A1 help and C23 refusals; C25 extends A1 hobbies and C01 reasons; C26 extends C10 returns/C24 polite requests and C22 messages.
- **Numbers / dates / spelling** remain essential A1 foundations. If a student's live A1 checkpoint still has an unresolved numbers or confirmation defect, A2 authoring should avoid relying on the defect rather than changing A1 files during this pass.
- **Original dataset duplicate lessons:** 248 draft rows were formatted as 8 repeated lesson-type categories/chapter. The 149 outlines have original action-based titles and distinct instructional jobs; they are *not* 149 screens/cards.

## CEFR A2/B1 boundary and deliberate choices

| Item | A2 scope | B1 / beyond |
|---|---|---|
| Past | past simple events, did/didn't questions, short sequences and basic cause | longer narratives, past continuous contrast and nuanced storytelling |
| Present perfect | limited **pre-taught chunks** in health/technical-support contexts; do not test general form | systematic formation and present perfect vs past simple contrast |
| Future | going to intentions; present continuous fixed arrangements | extended prediction/possibility; nuanced will and conditional possibilities |
| Linkers | and/but/because/so/then/after/when; although receptive only | argument structure and extended discourse |
| Comparison | simple comparatives, common irregulars, bounded as ... as | abstract evaluation, hedging and nuanced trade-offs |
| Advice | should, need to, why don't you?; personal and everyday only | qualified guidance, negotiation and alternatives with caveats |
| Social situations | polite requests and minor complaints, register appropriate for familiar services | sustained complaints, multi-party negotiation, sensitive disagreement |
| Written production | short coherent messages; 60–90-word practical email | longer structured explanations, argument and sustained correspondence |

## Open decisions and real risks

1. **Chapter count and lesson totals are provisional.** Don't lock 149 simply to satisfy a spreadsheet. Approve the 27 communicative outcomes and sequence first.
2. **C05 vs A1-C24:** verify it does not repeat “I went ... / then ...” exclusively. Its added mastery evidence must include `did/didn't`, irregular variation and an independent follow-up.
3. **C09 vs A1-C12 and C16 vs A1-C23:** checkpoints must introduce a service *complication*, not another basic order/check-in.
4. **C11 comparisons before C12 descriptions:** intentional, because C12 uses comparison to justify a neighbourhood option. C10 size language is recognition/short chunks before systematic C11.
5. **C14 obligation before C19 work responsibilities:** have to is useful first in travel; C19 systematically contrasts required / optional / forbidden.
6. **C18/C21 present perfect fragments:** exactly identified as fixed chunks. Don't slip into an unapproved productive present perfect system.
7. **Writing:** C22 is a writing-led checkpoint and must be graded on the written communicative outcome, not forced into an unrelated spoken conversation. Verify the existing checkpoint schema handles this appropriately before generating JSON.
8. **Final mission:** any brand-new grammar, vocabulary, character or step type must be moved earlier or made comprehensible receptive input; the mission only recombines mastered functions.
9. **Source coverage does not equal mastery coverage:** don't turn the 310 reference vocabulary rows into a target number to force in lessons.
10. **Engine safety:** English A1 data in the live repository includes engineering fixes not in earlier bundles. Never restore A1 JSON from old archives as part of A2 work.

## Fast batch-production plan after approval

1. Import this proposed curriculum into a **new, tracked A2 curriculum development area**, review and lock a canonical version; do not overwrite an existing A2 canonical file without reconciling it.
2. Generate **C01–C02 as first two pilot chapters** (not individual cards for human review); run matcher, validator and normal/critical-fail/targeted-retry checks on each.
3. If both pass, generate **C03–C07**, then **C08–C12**, **C13–C17**, **C18–C22**, **C23–C27** in bounded batches; pause only for fatal validator failures, CEFR scope leaks, unavailable engine features, major checkpoint replay, or hard prerequisite gaps.
4. Archive one report per batch: lesson counts, screen types, active words/chunks, accepted/near-miss pattern distributions, checkpoint transfer overlap, score/critical retry and `recycled_language` metadata checks.
5. Finish all chapter lesson JSON; **then** run a separate card-level UX/language polishing pass. No claim of completion before actual full import and play-testing.



## v3 CEFR outcome evidence and micro-adjustments

- **ADDED within existing lessons:** C14 L4/L6 pass an actionable departure/route update to another person; C22 L4/L5 pass on two changed message details; C27 L2/L7 independently relay a new notice/message detail. This is short, practical A2 information-relaying, not formal interpretation or advanced mediation.
- **Comparison:** C11 L2–L5 introduce/use *the best* and *the cheapest* as bounded decision chunks. *The most convenient* may remain receptive when it would exceed the vocabulary budget. Do not require general superlative formation.
- **Everyday money use:** C26 L1 includes cash/card choice and receptive ATM/account information in addition to receipt checking; no new full banking chapter.
- **Short personal writing:** C22 L3/L5 make short thank-you and apology responses explicit. C22 L4 carries two changed details from an incoming message.
- **Clarity and pacing:** C02 spreads mine/yours/hers across L1–L3; C07 stages some/any and a lot of before bounded a few/a little; C19 L2 contrasts *mustn't* (prohibited) with *don't have to* (not necessary). C20 evidence-based *going to* prediction is **receptive only** (not an A2 production checkpoint requirement).
- **Everyday contextual breadth:** one household-chores example in C03; travel disruption context can include weather. No new teaching lessons.
- **Evidence matrix:** see `en_a2_checkpoint_evidence_v3.md`. Each chapter’s `checkpoint_evidence_plan` is mirrored in structured JSON, only as **curriculum planning metadata**. Current live runtime/schema decides the actual 5-item / critical-item / retry representation.
- **Long-email grading gate (C22):** A 60–90-word connected email remains a course writing **product target** (not a CEFR word-count mandate). Do not claim pattern matching can score organisation, register or coherence. If the current runtime lacks a valid rubric/human/LLM-evaluated writing path, assess supported discrete content evidence separately and deliver the full email as a non-misleading writing task with feedback. Report this blocker at repo review time, before claiming mastered writing.
- **A2 exchange length:** 8–12 means alternating supported familiar turns, not independent B1-level prolonged discussion.

**Lock gates:** author/owner approval; current locked A1 prerequisite verification; actual dataset locations; supported long-writing assessment and checkpoint item types. No need to reopen 27/149.

---

# Part 4 — Checkpoint evidence plan (27 chapters)


**Status:** curriculum authoring plan, **not** ready-made JSON fields for the runtime. Every checkpoint must still observe the repo’s current five-scored-item, one-critical-item, 50% Can-Do weight, support/retry rules. Confirm supported item types before production.

For each chapter below, the critical item is a **proposal**. The final checkpoint should sample comprehension + production, then verify the chapter’s communicative outcome in a different situation. A critical item must test truly actionable information, not a trivia detail.

| Chapter | Fresh transfer situation | Critical comprehension evidence | Observable learner action | Targeted retry focus |
|---|---|---|---|---|
| C01 — Describing People and First Impressions | New volunteer's short voice profile plus an unfamiliar photo | Listening: identify a trait supported by an example, not a guessed appearance | Give two traits, a cautious impression and one reason | Distinguish an observed behaviour from an unsupported guess |
| C02 — Talking About Friends and Relationships | Unfamiliar friend/relative described in two exchanged messages | Reading: resolve who him/her/them/hers refers to | Describe the relationship, shared activity and disagreement with accurate references | Repair a pronoun reference and give one supporting example |
| C03 — Describing Habits and Changes | Different person's weekly routine and new conflict on a timetable | Reading: locate frequency and the specific schedule conflict | Explain current habit, problem, one change and a reason | Choose the correct frequency and realistic change |
| C04 — Saying What's Happening Now | Fresh group-chat coordination where one person's location changes | Listening: discriminate an action happening now from a usual habit | Explain where people are now and correct a mix-up | Switch between usually and right now accurately |
| C05 — Talking About Last Weekend | A new person's weekend voice message with a nonchronological detail | Listening: identify event order and one irregular past verb | Tell the events in order and answer a did-question with a detail | Repair timeline and did/didn't forms |
| C06 — Talking About Life Events | Short unfamiliar life-history timeline and interview snippet | Reading: locate when a key life event happened | Tell three events and explain a simple change with a time link | Repair past tense or sequence of the new events |
| C07 — Explaining Food Choices and Quantities | New pantry photo, guest food notes and limited quantities | Reading: identify restriction and missing ingredient | Choose a feasible meal and explain amounts in context | Distinguish countable from uncountable quantity in a useful question |
| C08 — Showing Someone How to Cook | Different four-step recipe; one ingredient is unavailable | Listening: hear one corrected ingredient quantity | Give clear ordered instructions and adjust one step | Correct a step order or ingredient instruction |
| C09 — Ordering a Meal and Fixing Problems | New restaurant menu and changed order on a recorded service call | Listening: determine what item can actually be replaced | Order appropriately, describe wrong item and request a feasible solution | Repair polite request and specific problem detail |
| C10 — Choosing Clothes and Handling Returns | Different shop with changed size chart and dated receipt | Reading: retrieve correct purchase date or return condition | Compare fit, ask for exchange and refer to receipt | Request suitable size using this/that correctly |
| C11 — Comparing Places and Things | New study-place comparison with price, journey time and noise levels | Reading: identify price/feature that changes the best option | Compare two options and recommend a justified best choice | Correct a comparative or unsupported recommendation |
| C12 — Describing a Neighbourhood and Community | Unseen neighbourhood notice/photo with one new local concern | Reading: identify the current problem in the notice | Describe current and former features and suggest one practical change | Explain effect and propose a feasible bounded 'We could' action |
| C13 — Giving Clear Directions When Plans Change | New street map after a normal road is closed | Listening: locate the new destination or blocked turn | Give a revised multi-step route and check understanding | Correct direction/sequence and respond to misunderstanding |
| C14 — Taking Transport and Handling Delays | Changed train platform/departure on a short station announcement | Listening: identify new time/platform, not the original | Confirm a replacement route and relay a changed detail to a companion | Relay correct new time or route with a clear statement |
| C15 — Sharing Travel and Holiday Experiences | A different short holiday timeline with an unexpected problem | Listening: identify what happened before the solution | Describe the trip in past tense with a problem and an outcome | Correct sequence and past form of action |
| C16 — Booking a Stay and Reporting a Problem | Fresh accommodation listing, reservation email and reception change | Reading: identify booking detail that differs | Explain mismatch, politely request change and confirm result | Identify relevant reservation detail and feasible request |
| C17 — Improving Your Lifestyle and Giving Advice | New lifestyle diary and advice message from an acquaintance | Reading: identify main problem and stated constraint | Explain difficulty, give modest advice and reason | Choose realistic should/need to advice without overclaiming |
| C18 — Describing Symptoms and Getting Medical Help | Unfamiliar short symptom note and clinic response | Listening: capture symptom and timeframe | Report basic symptoms, arrange suitable help and repeat simple advice | Correct timing or symptom detail; keep fixed present-perfect chunks bounded |
| C19 — Managing Work and Study Responsibilities | Different study/work notice with deadlines and prohibited actions | Reading: tell mustn't from don't have to in a rule | Explain required, optional and forbidden tasks and negotiate one change | Distinguish forbidden versus unnecessary action |
| C20 — Talking About Future Goals | Fresh calendar with conflict between planned goal and confirmed appointment | Reading: identify which meeting is already arranged | Describe future intention, an arrangement and one revised step | Correct distinction between intention and fixed arrangement |
| C21 — Explaining Device and Internet Problems | New familiar device failure and short help instructions | Listening: find which step succeeded/failed | Explain problem, follow steps and clarify a failed attempt | Name accurate fault and next troubleshooting step |
| C22 — Writing Clear Messages and Emails | Incoming message changes two appointment details and needs an answer | Reading: identify both changed date/time and location | Reply with purpose, practical details and thanks/apology; pass on two changed details; draft authentic 60–90-word email | Correct missing detail, request purpose and polite closing; email fluency rubric requires engine check |
| C23 — Arranging and Changing Social Plans | Fresh invitation message with another person unavailable at the agreed time | Listening: identify reason the plan changed | Invite, suggest an alternative and confirm time/place | Repair alternative time or acceptance/refusal response |
| C24 — Making Polite Requests and Asking Permission | Different public place/service context with a small refusal | Listening: identify permission condition and refusal reason | Ask politely, respond to refusal and propose an acceptable option | Choose could/can request form appropriate to situation |
| C25 — Talking About Hobbies and Entertainment | Unfamiliar hobby recommendation and conflicting preferences | Reading: identify person's actual preference in a review | Explain own preference, ask a follow-up and recommend with a reason | Repair preference or provide concrete supporting reason |
| C26 — Solving Payment and Service Problems | New receipt and account/ATM notice showing a payment mistake | Reading: identify payment method and incorrect total | Explain charge, request fair correction and confirm next action | Distinguish amount paid from amount charged; give feasible request |
| C27 — Your A2 Mission | New multistage travel/service day with changing notice and message | Listening + reading: identify one fresh actionable update | Plan, handle disruption, communicate details, narrate outcome and relay an update | Retry only the failed information handoff or essential task, not the full memorised mission |

## Prerequisite and recycling tags for checkpoint authoring

| Chapter | Required foundations / dependencies |
|---|---|
| C01 | A1-C07 Describing People; A1-C26 short follow-ups |
| C02 | A1-C06 Family; A1-C17 Free Time |
| C03 | A1-C09 Day; A1-C10 Time; A1-C22 Plans |
| C04 | A1-C09 Routines; A1-C13 Home; A1-C25 messages |
| C05 | A1-C24 Yesterday; A1-C26 conversation follow-ups |
| C06 | A2-C05 weekend storytelling; A1-C06 family; A1-C03 details |
| C07 | A1-C11 Food; A1-C12 Café; A1-C19 Shopping |
| C08 | A2-C07 quantities; A1-C11 Food; A1-C10 Time |
| C09 | A2-C07 food; A1-C12 Café; A1-C22 Plans |
| C10 | A1-C19 Shopping; A2-C05 Past; A2-C09 requests |
| C11 | A2-C10 clothes; A1-C19 shopping; A1-C13 home |
| C12 | A1-C13 Home; A1-C14 Directions; A2-C11 Comparisons |
| C13 | A1-C14 Directions; A1-C04 Repair; A2-C12 Places |
| C14 | A1-C15 Transport; A1-C10 Time; A2-C13 Directions |
| C15 | A2-C05 Past; A2-C06 Life Events; A2-C14 Delays |
| C16 | A1-C23 Check-in; A2-C09 service problems; A2-C11 Comparison |
| C17 | A2-C03 Habits; A1-C21 health needs; A2-C12 local problems |
| C18 | A1-C21 What's Wrong; A2-C17 Advice; A1-C10 Time |
| C19 | A1-C16 Work; A2-C14 Obligations; A2-C04 now vs usual |
| C20 | A1-C22 Plans; A2-C04 present continuous; A2-C19 schedule |
| C21 | A1-C27 Problem; A2-C04 Now; A2-C17 Advice |
| C22 | A1-C25 Messages; A2-C19 work; A2-C20 plans |
| C23 | A1-C22 Plans; A2-C20 Future; A2-C22 messages |
| C24 | A1-C04 Help; A1-C18 Ability; A2-C19 responsibility |
| C25 | A1-C17 Hobbies; A2-C01 Character impressions; A2-C23 social plans |
| C26 | A2-C10 Returns; A2-C24 Requests; A2-C22 Email; A1-C19 Shopping |
| C27 | A2-C01–C26 and relevant A1 foundations |

## Connected writing at C22

C22’s 60–90-word email is an **authentic production target**. The presence of a `text_input` activity or answer-pattern matcher **does not prove the platform can validly score its coherence, register or task completion**. Confirm current repo support (rubric, human review, suitable evaluated writing workflow) before putting arbitrary long writing into mastered/critical scoring. If not available, assess selected observable details in valid supported items while presenting the complete writing task with transparent feedback. Do not misrepresent that as a fully graded email.

## Longitudinal CEFR check

C14, C22 and C27 explicitly evidence relaying practical information; C11 covers bounded best/cheapest; C19 distinguishes required/not necessary/prohibited; C22 includes short thanks/apology. These additions fit within the original chapter counts.

## Revision batch 1 — actual prerequisite and listening updates

A1 mine/yours are taught in A1-C05-L04, so A2 C02 retrieves them and extends to hers rather than claiming first introduction. A1 C24 has bounded did questions/short answers; A2 C05 expands beyond that. A2-C27-L07 now places the station audio stimulus directly on critical S04. Earlier S02 contains only the original journey plan, with no new departure/gate/arrival answers. Live transcript timing, replay and back-navigation remain unverified; do not relabel the changed data as live validated.

## Owner clarification: chapter length

Lesson count is decided separately for each chapter from its distinct communicative outcomes, prerequisite load, required input and practice, productive use, retrieval and transfer evidence. There is no fixed number, default quota, or mandatory one-of-each lesson-type formula. Split or merge when the learning need warrants it, with ID/reference migration recorded if required. The demo must render the actual lesson array length.
