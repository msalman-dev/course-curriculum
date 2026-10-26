# English Course Dataset Audit (A1–C1)

_Senior curriculum architect / CEFR / applied-linguistics review_
_Date: 2026-06-26 · Reviewed: original_a1…c1_full_course_content_dataset.json (+ master reference)_

---

## Datasets at a glance

| Level | Chapters | Lessons | Vocab/ch | Lesson types present |
|---|---|---|---|---|
| A1 | 37 | 259 | 10 | Core 1/2/3, Speaking, AI Conversation, Developing Fluency, Checkpoint |
| A2 | 31 | 248 | 10 | Core 1/2/3, **Functional English**, Speaking, AI Conversation, Developing Fluency, Checkpoint |
| B1 | 28 | 224 | 10 | Core 1/2/3, Functional English, Speaking, AI Conversation, **Writing Task**, Checkpoint |
| B2 | 24 | 192 | 12 | Core 1/2/3, Functional English, Speaking, AI Conversation, Writing Task, Checkpoint |
| C1 | 16 | 128 | 14 | Core 1/2/3, Functional English, Speaking, AI Conversation, Writing Task, Checkpoint |

Total: **136 chapters / 1,051 lessons.** Every chapter uses a fixed 7–8-lesson template with the topic plugged into otherwise-identical task wording.

---

# Executive Summary

You have built a **genuinely solid curriculum skeleton** — better than most "AI course" starting points — but it is a **skeleton, not a course**, and it has one structural weakness serious enough to block mastery: **two of the four language skills (listening and reading) effectively do not exist as practice in this dataset.**

What's strong is real. The **grammar spine across A1→C1 is excellent** — properly sequenced, CEFR-faithful, and it genuinely escalates (A1: `be`/present simple/`there is`/`can`/`going to` → C1: inversion, nominalisation, fronting, cleft, hedging, ellipsis). The **domain tagging is consistent**, the **AI-conversation lesson is built in at every level** (modern and smart), and the **task scaffolding scales by level** — A1 asks for "5 simple sentences," C1 asks for a "250–350 word text with nuanced stance and stylistic control."

What's weak is equally real. The course is generated from a **rigid template** with topics swapped in. There is **no Listening lesson, no Reading lesson, no dedicated Pronunciation lesson, and no Review/recycling lesson** anywhere except the final chapter of each level. Vocabulary is **10–14 seed words per chapter** — too thin as a target load. And there are **data-integrity bugs**: 111 A1 lessons have an empty `grammar_focus`, and at C1 the *Writing Task* lessons carry a *speaking* prompt copied across all lesson types in the chapter.

**Bottom line:** A strong architectural blueprint and a good input for AI lesson generation — but **not** sufficient, as-is, to make someone "perfect" or reliably C1, because a learner who only ever produces output and never trains comprehension cannot reach C1. Fix skill balance and it becomes a serious product foundation.

---

# Dataset Quality Score

| Dimension | Score | One-line reason |
|---|---|---|
| CEFR alignment | **8/10** | Grammar/function sequencing is expert-level; vocab load light |
| Chapter coverage | **7/10** | Strong A1–B1; C1 thin at 16 chapters; some topic redundancy |
| Lesson coverage | **4/10** | No listening, reading, pronunciation, or review lesson types |
| Skills balance | **4/10** | Heavily output-biased; input skills absent |
| Progression | **8/10** | Smooth, logical, well-laddered across all five levels |
| AI-generation readiness | **7/10** | Clean, consistent schema; generic tasks + missing fields |
| App-readiness | **4/10** | No media/audio, no scoring model, no spaced-repetition, no IDs |
| Learner motivation | **5/10** | `story_scenario` exists but is disconnected and repetitive |
| Mastery potential | **5/10** | Good skeleton; needs input skills + recycling for mastery |

**Composite: ~5.8/10 as a product, ~7.5/10 as a curriculum architecture.**

---

# A1 Review

**Strengths**
- 37 chapters is a healthy A1 span; topic order is textbook-correct (greetings → identity → home → food → town → past simple → final mission).
- Grammar focus is spot-on and recycles into Ch36–37 review/mission.
- `can_do_goal` statements are real CEFR can-do descriptors, not vague labels.

**Weaknesses**
- **111 lessons have an empty `grammar_focus`** — vocab-first lessons inherit no grammar tag, so an AI generator gets no grammar signal for ~43% of A1 lessons.
- **No Functional English lesson type at A1** (only from A2), yet A1 most needs survival functions (ordering, prices, directions).
- **No dedicated writing lesson** — A1 uses "Developing Fluency," not "Writing Task." Writing is just a `learner_output` line.
- Vocab: 10 words/chapter = 370 total. Real A1 target ~500–750.

**Missing topics**: real transactions (money), spelling aloud on the phone, emergency phrases, days/dates recycling, survival listening (announcements, prices, times).

**Recommendations**: Fill empty `grammar_focus`; add a Listening micro-lesson and a Functional-English lesson; raise target vocab to ~500.

---

# A2 Review

**Strengths**
- Best-balanced level: adds **Functional English**, keeps Developing Fluency, clean topic-to-grammar mapping (Past Weekends → past simple; Eating Out → polite requests).
- Strong functional coverage: requests, permission, invitations, advice, emails.

**Weaknesses**
- **Redundancy with A1**: "Daily Habits and Lifestyle" vs A1 "Daily Routines"; "Friends and Family Stories" vs A1 "Family Members." Re-entry is good, but make recycling explicit.
- Still **no listening/reading/pronunciation lessons**.
- Writing genres (email, Ch20) appear once and aren't revisited.

**Missing topics**: storytelling/narration, basic phone English, comparative listening, note-taking.

**Recommendations**: Tag recycled chapters as "spiral review of [A1 chapter X]"; add a recurring email/message genre; introduce a Listening lesson.

---

# B1 Review

**Strengths**
- "Real communication" pivot handled well: present perfect vs past simple, conditionals, relative clauses, reported-speech intro, narrative tenses — the B1 core.
- **Adds Writing Task** as a lesson type — good; B1 is where writing must become discrete.
- Includes Presentations (Ch24), Interviews (Ch25), Reviews (Ch16).

**Weaknesses**
- **Drops "Developing Fluency" entirely from B1 onward** — a mistake; B1 is exactly where spontaneous fluency matters most. Now it's Writing OR Fluency, never both.
- **No extensive-reading lesson** — B1 is where longer texts should begin.
- Reported speech / past perfect introduced very late (Ch22, Ch27) with little recycling before level-end.

**Missing topics**: extensive reading, natural-speed listening, conversation-repair strategies, recurring opinion-essay genre.

**Recommendations**: Make Fluency and Writing both present in the B1+ template (highest-value fix). Add a Reading lesson.

---

# B2 Review

**Strengths**
- Excellent topic maturity: ethics, financial risk, media trust, sustainability, negotiation, debate — genuinely B2-appropriate abstract content.
- Ambitious, correct grammar: conditionals 2/3/mixed, passive + reporting, participle clauses, cleft sentences, modals of deduction.
- Right production genres present: Negotiation (Ch23), Debate/Persuasion (Ch20), Reports/Data (Ch22).

**Weaknesses**
- **24 chapters may be under-built** for the long "B2 wall" where learners spend the most time.
- Tasks remain **generic/templated** — correct in spirit, identical across chapters, no genre exemplars or source texts.
- **No listening** — critical at B2 (fast speech, accents, implication, idiom).

**Missing topics**: authentic/fast-speech listening, idioms & collocations as a strand, register-shifting, academic-style reading.

**Recommendations**: Expand to ~28–30 chapters; add idioms/collocations field and a listening lesson; attach genre exemplars per writing task.

---

# C1 Review

**Strengths**
- Grammar/discourse targets are genuinely C1: inversion, nominalisation, fronting, ellipsis & substitution, hedging, cleft, stance markers. Hardest level to get right — and the targets are right.
- Sophisticated, non-childish topics (rhetoric, diplomacy, media framing, consciousness, AI & human choice).
- Output expectations scale correctly (3–4 min argued speaking; 250–350 word controlled writing).

**Weaknesses**
- **Only 16 chapters / 128 lessons — the thinnest level**, yet C1 demands the widest register/discourse range. Effort curve is inverted.
- **Field-integrity bug**: C1 Writing Task lessons carry a `speaking_prompt` ("Speak for 3–4 minutes…") copied across all lesson types — a generator will produce a speaking task inside a writing lesson.
- **No listening at C1** — the most damaging gap; C1 listening (lectures, debate, implication, sarcasm, fast idiom) is what separates real C1 from "advanced learner English."
- Vocab 14/chapter is far too thin where lexical range is the defining feature.

**Missing topics**: academic/authentic listening, idiom & collocation mastery, nuanced reading (irony, subtext), expanded register/pragmatics.

**Recommendations**: Roughly double C1 to ~24–28 chapters; fix the speaking/writing prompt mismatch; make collocation/idiom first-class here.

---

# Cross-Level Progression Review

| Question | Verdict |
|---|---|
| Does A1 build survival English? | **Yes** — greetings, identity, food, town, basic past. |
| Does A2 build independence? | **Yes** — functions, modals, comparatives, emails, plans. |
| Does B1 build real communication? | **Mostly** — grammar & functions yes; fluency lesson removed hurts it. |
| Does B2 build argumentation/nuance? | **Yes** on content; under-built on volume; no listening. |
| Does C1 build advanced discourse/register? | **Targets yes, volume no** — 16 chapters can't deliver full C1 range. |

**Grammar laddering is the standout achievement** — no broken jumps; each level's review chapter consolidates and the next re-enters and extends. `going to` (A1) → future forms (A2) → conditionals (B1) → mixed conditionals (B2) → future-in-the-past (C1) is a clean ladder.

**Where progression breaks:**
1. **Skill-strand discontinuity in the template**: A1/A2 have `Developing Fluency` but no `Writing Task`; B1/B2/C1 have `Writing Task` but no `Developing Fluency`. So **fluency is never trained above A2, and writing is never trained below B1.** Most consequential flaw.
2. **Inverted effort curve**: chapter count falls (37→31→28→24→16) as conceptual breadth rises. C1/B2 under-resourced.
3. **Listening/reading absent at every level** — no input-skill progression exists to evaluate.

---

# Missing Content Audit

**Lesson types entirely missing (all levels):**
- **Listening** (graded comprehension, natural-speed audio, dictation, note-taking) — *critical*
- **Reading** (intensive + extensive, skimming/scanning, inference) — *critical*
- **Pronunciation** as a lesson (currently a focus field only — no minimal pairs, stress, intonation, connected speech)
- **Review/Recycling** lessons (only final chapters review)
- **Diagnostic / placement** assessment

**Grammar under-recycled:** reported speech, past perfect, passive — introduced late, not spiralled before level-end.

**Vocabulary strands missing as trackable items:** phrasal verbs, collocations, idioms, discourse markers, academic word list, register-marked synonyms.

**Speaking genres** present: opinion, argument, negotiation, presentation. **Missing:** storytelling/narration, spontaneous unscripted talk, conversation repair, small talk, structured debate.

**Writing genres** present: email (once), report, persuasive text. **Missing:** narrative, recurring opinion essay, summary, recurring review, formal letter, proposal, message/chat register.

**Pronunciation progression:** no laddered phonological syllabus (phonemes → word stress → sentence stress → weak forms → connected speech → intonation for stance).

**Assessment:** Checkpoint rubrics exist (grammar/vocab/speaking/writing criteria + pass standard) — but **no analytic band scale, no listening/reading assessment, no mid-level test, no rubric for the AI-conversation lesson.**

---

# Recommended Dataset Fields to Add

**Identity & sequencing**
- `lesson_id` / `chapter_id` (stable keys; numbers break on reordering)
- `prerequisite_lesson_ids`
- `estimated_duration_min`

**Skill & recycling**
- `target_skill` (listening | reading | speaking | writing | grammar | vocab | pronunciation | function)
- `recycles_from` (earlier chapter_ids re-entered) → enables spaced repetition
- `spaced_repetition_tier` / `review_interval`

**Content for AI generation**
- `text_model_specs` (genre, word count, register, reading source type)
- `audio_specs` (speakers, speed, accent, length — for listening/TTS)
- `pronunciation_objective` (specific feature, e.g. "/ɪ/ vs /iː/ minimal pairs")
- `collocations` / `phrasal_verbs` / `idioms` / `discourse_markers` (separate from `vocabulary_set`)
- `cognitive_complexity` (controlled | guided | free)

**Assessment**
- `rubric_criteria` with band descriptors, per skill
- `assessment_type` (formative | checkpoint | level-test)

**Story layer**
- `story_episode_id`, `story_arc_stage`, `recurring_characters`, `episode_synopsis`, `episode_cliffhanger`

**Fixes to existing fields**
- Populate the **111 empty A1 `grammar_focus`** values.
- Decouple `speaking_prompt` from non-speaking lessons (C1 Writing Task bug).
- Add both `writing_task` and `fluency_task` to the template at all levels.

---

# Story Spine Recommendation

**Verdict: yes — but build the spine before generating lessons, and keep it a thin connective layer, not the backbone.**

You already have a `story_scenario` field per chapter, but each scenario is standalone and disposable — no continuity, no recurring characters, no arc. Close that gap:

1. **Cast over plot.** 4–6 recurring characters with arcs carry continuity cheaply.
2. **One arc per level, one episode per chapter.** A1 = arrival/survival; A2 = building a life; B1 = a real problem/relationship/job; B2 = conflict requiring argument/negotiation; C1 = a high-stakes professional/ethical decision. Rising register/stakes keep it from feeling childish.
3. **The story illustrates the function; it is not the lesson.** Practice tasks stay skill-focused.
4. **Avoid childishness at B2/C1** by making the story an adult workplace/civic drama — subtext, ambiguity, unreliable narration are themselves the C1 listening/reading targets.
5. **Fields:** `story_arc_stage`, `recurring_characters`, `episode_synopsis`, `episode_cliffhanger`, plus a top-level **story bible** (characters, relationships, timeline) for consistency across 1,000+ lessons.

**Caution:** keep the can-do/grammar spine as master sequence and fit the story to it, not the reverse.

---

# Priority Fixes

### 🔴 Critical (before any full-lesson generation)
1. **Add Listening and Reading as real lesson types at every level.** Non-negotiable for C1 proficiency.
2. **Fix the template skill-swap:** include both fluency and writing at all levels.
3. **Fix data-integrity bugs:** 111 empty A1 `grammar_focus`; C1 Writing-Task speaking-prompt mismatch.
4. **Add a recycling/spaced-repetition field** (`recycles_from`).

### 🟡 Important (next)
5. Add a Pronunciation lesson + laddered phonology syllabus.
6. Add collocations / phrasal verbs / idioms / discourse markers as managed strands.
7. Expand C1 to ~24–28 chapters; B2 toward ~28–30; rebalance the effort curve.
8. Add band-descriptor rubrics + listening/reading assessment.
9. Raise vocabulary targets (A1 → ~500; scale up); separate seed words from target load.
10. Build the story bible + per-chapter episode fields.

### 🟢 Nice to have
11. `lesson_id`/`prerequisite` keys, durations, cognitive-complexity tags.
12. Genre exemplars attached to writing tasks.
13. Cultural-pragmatics notes per functional lesson.

### ⛔ Avoid
- Don't add more chapters at A1/A2 — deepen, don't widen.
- Don't let the story drive topic order.
- Don't generate full lessons from the current template — fix the schema first or you bake the gaps into 1,000+ lessons.

---

# Final Verdict

**Good enough as a curriculum skeleton?** Yes — as architecture it's strong (~7.5/10). Grammar/function progression is expert-level; level laddering is clean.

**Enough to make full lessons?** Not yet. It can generate output-heavy lessons, but generating now bakes in the missing listening/reading/pronunciation/review strands and the broken fields. Fix the four Critical items first.

**Enough to make someone "perfect"?** No — and nothing reaches "perfect." More importantly, as-is it would not reliably produce C1. A learner who only produces language and never trains comprehension plateaus around strong B1 / weak B2. The missing input skills are the ceiling.

**What must be added for a serious product:**
1. Listening + reading as first-class, level-progressing strands.
2. Pronunciation as a trained skill.
3. A recycling/spaced-repetition engine (`recycles_from`).
4. Collocation/idiom/phrasal-verb/discourse-marker strands.
5. Real assessment (band rubrics + skill tests).
6. Media/audio specs + stable IDs for app delivery.
7. A story bible for the motivation layer.

Do the Critical four → "credible course foundation." Do the Important list → a product that can walk a motivated learner from zero to a real C1.
