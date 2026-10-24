# B1 Pilot Report v1 — Chapter C01

**Date:** 23 October 2026
**Scope:** B1-C01 Getting to Know Someone Better, mapped from the pilot pack v0.1 (seven Markdown scripts in `ch01-…/source/`) onto the live `lc-lesson/0.2` / `lc-chapter/0.2` engine, then imported and played.

## 1. Generated content

| Lesson | File | Screens | Notes |
|---|---|---:|---|
| L01 Asking Questions That Start Real Conversations | `b1_ch1_lesson_01.json` | 14 | |
| L02 Showing Interest and Asking More | `b1_ch1_lesson_02.json` | 14 | two pronunciation models → two screens |
| L03 Talking About Your Life These Days | `b1_ch1_lesson_03.json` | 13 | |
| L04 Speaking Practice: Keeping a Conversation Going | `b1_ch1_lesson_04.json` | 13 | ends with an unscored reflection choice |
| L05 AI Conversation: Meeting Someone New | `b1_ch1_lesson_05.json` | 7 | scenario `B1-C01-AI-01` (practice) |
| L06 Writing a Friendly Follow-Up Message | `b1_ch1_lesson_06.json` | 15 | |
| L07 Checkpoint: Make a New Connection | `b1_ch1_lesson_07_checkpoint.json` | 7 | scenario `B1-C01-AI-02` (checkpoint) |
| **Total** | + `b1_ch1_chapter.json` | **83** | |

Script completion stages (L01 S15, L02 S14, …) became each lesson's `completion` object rather than screens. Every screen carries an `authoring_note` naming its source stage (e.g. `Source: B1-C01-L02 S12 (model 2)`), so numbering differences are traceable.

## 2. Engine changes needed for B1

1. **Ids:** the validator only accepted `A\d-C..` ids. Chapter, lesson, screen, scenario and image ids now accept any CEFR band (`[ABC]\d`); `contentLanguage.ts` (server, web and mobile copies, kept identical) got the same widening for prefixed ids. A test covers B1/C1 acceptance and D1 rejection.
2. **Voices:** the B1 cast got fixed TTS voices in `lessonAudio.ts`: nora (en-AU-Natasha), eli (en-IE-Connor), sam (en-CA-Liam), jordan (en-CA-Clara), tariq (en-US-Andrew), priya (en-ZA-Leah), jules (en-NZ-Mitchell), amina (en-US-Ava). Maya reuses her A1 voice and reference sheet. Amina was first given en-US-Emma, which consistently refuses one of her lines ("No audio was received"); Ava voices all of them.

## 3. Mapping decisions (where the script asked for something the engine doesn't do)

- **Live AI → scripted scenario (L05, L07).** The pilot has no LLM provider. Each rubric move is a required learner turn with broad accepted patterns. Jordan's "urban sketching" complication is a required *clarify* turn, and pretending to know it is a near miss that points to asking. Off-script and privacy rules are kept in `off_script` / `forbidden_topics`.
- **Open answers are enumerated.** The matcher is whole-answer with no wildcard, so "any relevant question" is a generous alternation list (hobbies, time phrases, reasons, reactions, question frames). A matcher sweep of 89 natural answers taken from the scripts' acceptable models, plus variants and wrong answers, classifies all 89 as intended. A valid but unforeseen answer falls to the support ladder (hint → model → skip), so it can't trap the learner.
- **Free writing (L06 S12, 55–80 words)** → two sentence-level `text_input` steps (accurate references; connection + question + close), then the model message as an unscored notice. L01 S14, L03 S13 and L06 S11 are single `text_input` screens with multi-sentence patterns.
- **Tap / drag / match interactions** → dialogue highlights + choice (L04 S02), notice + check (L02 S08, L03 S04, L06 S04), `reorder` in `turns` mode (L02 S04, L06 S07).
- **Distractor tiles** (L01 S07, L03 S08, L07 S04) dropped: `reorder` requires every tile to be used.
- **Multi-line listening item (L01 S09)** is shown as a transcript, because a choice stimulus is a single audio line. The source's Ava/Sam lines are voiced by Nora/Eli.
- **Multi-turn speaking (L01 S12, L03 S12, L04 S09/S11)** → `guided_exchange`. Amina's optional "I only started this morning" challenge is built in as a required adapt turn. Partner replies the scripts didn't write (Priya's origin story, Jules's route, Amina's toy car) were authored to fit.
- **Source fix:** L04 S02 Sam said "Only once. I usually come here…", which contradicts itself. It now reads "No, I usually come here for the evening art group."

## 4. Checkpoint (L07)

- **Components:** retrieval S02 = 10 · listening S03 = 20 (**critical**) · language in use S04 (reorder) = 10 · context response S05 = 10 · Can-Do conversation = **50**. Exactly the source's 10/20/10/10/50.
- **Pass rule:** the source deliberately left the threshold to "the approved engine". It uses the A1/A2 values: `can_do_min` 2, other items ≥ 70 % (3 of 4), critical S03 must be correct.
- **Not representable:** the source's per-move 0/5/10 partial credit. The engine's Can-Do is 0–3 from the support ladder across the five required turns (first follow-up, second follow-up after new information, empathy reaction, personal detail, closing). The opening "answer and return" turn is `required: false`.
- **Retry:** six triggered retry targets, one per required move plus the critical listening screen, with fresh focus cards from the script's S08 routing. `retry_variation` gives a new partner and context. The S10 learner reflection was dropped, because the checkpoint ends on the results screen.
- **Transfer:** a new partner (Tariq), a new domain (community sports podcasts), a plan that may change and a partner who has to leave. None of the fair, crafts or paper-model material appears.

## 5. Verification

- `npm run content:validate` on the chapter: **0 errors, 0 warnings** (8 files). A2 pilots still validate 0/0.
- Server suite: **192/192 pass**. The English voice-inventory test now includes the B1 cast; there is a new id-band test.
- Import into `languacinema-db`: course `EN-B1` ("English B1"), chapter B1-C01, 7 lessons, 83 screens. **129/129 lines voiced.** `/api/v1/trees` lists "English B1" before the legacy empty "English Mastery (B1)" tree, and mobile prefers trees with an `external_id`, so both apps pick the new course.
- **Play-through** (headless, all-correct plan): all 7 lessons complete with no problems. The checkpoint stores `mastery_state: mastered`, score 100, and the chapter-complete checklist shows.

## 6. Open items

1. **Not approved content.** The syllabus is v0.2 *proposed*, and the pilot scripts are prototypes awaiting editorial review.
2. **Failure paths not played:** a critical miss → retry, and a conversation that needs the model answer. Only the all-correct path was played.
3. **No images.** Briefs are authored; nothing is generated. New characters have no reference sheets (`reference_image: null`).
4. **A2 overlap audit** against the final A2 inventory is still open (source blocker 1).
5. **Open-answer coverage** should be reviewed against real learner answers after first use.
6. Legacy "English Mastery (B1)" tree still exists (same situation as A2); consider removing it.
