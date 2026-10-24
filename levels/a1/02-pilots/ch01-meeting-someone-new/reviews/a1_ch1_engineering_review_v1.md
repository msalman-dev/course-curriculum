# A1 Chapter 1 — Engineering Review & Content Requests v1

## Status

**Engineering review of the Chapter 1 pilot — input for the content author**

Responses: `a1_ch1_engineering_decision_response_v1.md` (D1–D17 confirmed), `a1_ch1_defect_fix_log_v1.md`, `a1_ch1_character_bible_v1.md`. Where those files amend this review (checkpoint moves, cast), they win.

Reviewed against:

- `a1_canonical_syllabus_v1_locked.md`
- `a1_pilot_selection_and_lesson_design_v1.md`
- `a1_pilot_ch1_meeting_someone_new_v1.md` (INT)
- `a1_pilot_ch1_learner_experience_v1.md` (LE)
- `lesson_architecture_v1.md`, `learner_facing_lesson_experience_screen_architecture_v1.md`
- `activity_type_system_v1.md`, `ai_conversation_specification_v1.md`, `checkpoint_implementation_specification_v1.md`
- the current application codebase

This document has four parts:

1. What the app already has, and what it does not have yet
2. Content defects in Chapter 1 that must be fixed
3. Proposed implementation decisions (confirm or object)
4. What we need you to deliver, and in which exact format

The pedagogy is strong. The main blocker is that nothing is **machine-readable** yet, and INT and LE disagree on which activities exist. The app cannot import Markdown prose, so Chapter 1 must be delivered as structured JSON (Part 4).

---

# Part 1 — What the App Has Today

## 1.1 Already built

| Area | Status |
|---|---|
| Course hierarchy | Level → Course → Chapter → Lesson → ordered screens, with admin authoring, drag reordering, lesson unlock, lesson progress % |
| Text-to-speech | Server TTS (edge-tts). Any English text can become audio. Voice selectable. |
| Exercise types | multiple choice, true/false, fill-in-the-blank, word order / reorder, listen-and-choose. Fields: prompt, options, correct option, accepted answers, one explanation. |
| Grammar/notice cards | "Insight" cards: title + sections (text, structure, example, tip) |
| Lesson player (prototype) | Top progress bar, bottom CTA, card renderer. Cards for: opening, vocabulary reveal, grammar notice, choice, word order (tap, not drag), speaking prompt, listen-and-repeat, dialogue (static), AI roleplay (fake), lesson complete. Runs on mock data only. |
| Browser speech recognition | Works in some study pages; grading is exact text match. |

## 1.2 Not built yet

| Area | Gap |
|---|---|
| Content import | No way to import a chapter/lesson/screens from a file |
| Screen content | Situation, comparison, dialogue player, pronunciation focus, guided exchange, AI setup, feedback and completion screens have no data model |
| Lesson/chapter metadata | No can-do, learner promise, lesson kind (lesson/checkpoint), recap, next preview |
| Answer logging | Only "hard/good" is stored. No per-attempt answer, hint/replay use, or score |
| Answer matching | No tolerant matching (name slots, contractions, variants) |
| Per-option feedback | One explanation per exercise only |
| Dialogue player | No line-by-line playback / highlight |
| AI conversation | No LLM integration, no conversation runtime, no evaluator. **Not planned for the pilot** — scripted conversations instead (D16) |
| Speech | No server speech recognition, no confidence handling, no pronunciation assessment |
| Checkpoint | No scoring engine, pass logic, mastery state, targeted retry, result screen |
| Visual assets | No illustrations, no character designs |

## 1.3 Build order on our side (for context)

1. Content format + importer + lesson player on real data
2. Speaking screens with tolerant answer matching (browser speech recognition + text fallback)
3. Scripted branching conversations for the Lesson 3 roleplay and the checkpoint Can-Do task
4. Checkpoint scoring, result screen, chapter completion

**No live AI (LLM) provider will be integrated for the pilot.** Every "AI conversation" runs as a scripted, branching conversation with pattern-matched learner turns (see D16 and §4.7). Content must be written so it can move to live AI later without rewriting.

---

# Part 2 — Chapter 1 Content Defects

Each item cites INT/LE. "Both" means the defect is in INT and LE, so it is an authoring error, not a transcription error.

## 2.1 Scope violations (locked syllabus wins)

| # | Where | Problem | Required fix |
|---|---|---|---|
| S1 | LE L3-S04, INT L3 | Distractors "What's your phone number?" (Ch3 chunk) and "See you yesterday" (Ch24 word) | Replace with in-scope distractors |
| S2 | LE L2-S04; INT L2-A02 | Options "Leo's age", "Where Leo lives" / "Dina's phone number", "Dina's job" — untaught words the learner must read | Replace with in-scope options |
| S3 | LE L4-S04 "What's his name?", LE L2-S10 "Ask Eva her name" | his/her are Ch6 | Use neutral wording ("What is the person's name?", "Ask the name.") with cast characters only |
| S4 | LE L2-S03, L3-S06, L3-S11, L4-S07; INT L3-A04 + both AI scripts | "Nice to meet you **too**" — "too" is not in Ch1 scope and never taught | Either remove "too" everywhere (reply with "Nice to meet you."), or add it explicitly as a taught chunk with a screen. Pick one; be consistent |
| S5 | LE L1-S03/S04 examples "Hello. I'm Hana." | "I'm" is used before L1-S06 teaches it | Reorder, or keep greeting examples to greeting only |
| S6 | LE L1-S05, L2-S07, L2-S09 | "See you." / "See you later." used as distractors before L3 teaches them | Use only already-met language as distractors |
| S7 | CAN core vocabulary | "goodbye" is core Ch1 vocabulary but never taught | Teach it or document why not |
| S8 | LE §2 / CAN | `you're`, `first name`, `last name`, `welcome`, `classmate` listed as exposure but appear on no LE screen. INT's only `you're` exposure (L2-A06) was dropped | Place each on at least one screen, or remove from the lists |
| S9 | CAN Ch1 skills | Writing ("write or type your name") and reading evidence are absent | Add minimal evidence or state that Ch1 defers it |

## 2.2 Quality defects

| # | Where | Problem | Required fix |
|---|---|---|---|
| Q1 | LE "Hi is name.", Both "What's later?", "See my friend.", INT "I'm a coffee." | Ungrammatical/nonsense distractors | Every option must be correct, natural English that simply doesn't fit the moment |
| Q2 | Both L2 pronunciation; LE L2-S10 tip | Teaches **rising** intonation on "What's your name?". Wh-questions normally fall. The pronunciation progression doc gives question intonation only "Exposure" status in Ch1 and says not to teach abstract rise/fall | Focus on stress on **name** and "What's" as one sound. Remove rise instructions and rise-based feedback |
| Q3 | LE L1-S07 | "Which sounds more natural?" ranks "I am Maya." as worse — contradicts LE's own C-05 rule; INT accepts `I am [name]` | Use INT's check ("Which sentence gives a name?") or a non-ranking check |
| Q4 | Both L3-S11 / L4-S07 AI scripts | Wrong speaker: learner greets Leo/Mia, then Maya/Alex says "Nice to meet you too." | The introduced friend must answer. AI scenario needs two characters (see D7) |
| Q5 | LE L4-S05 | Word chips listed in the correct order | Shuffle (INT already does) |
| Q6 | LE (25 names), INT (8 more) | Name overload breaks illustration continuity and makes speech recognition harder. Maya is "met for the first time" in L3-S08 and L3-S10 after appearing in L2-S03 | Use the recurring cast for all dialogues and roleplays. Allow other names only where a new name is the point (e.g. listening checkpoint, retry variations). Fix the "first time" continuity |
| Q7 | Chapter completion "Introduce / respond ✓"; can-do includes "introduce another person" | Checkpoint only assesses **responding** to an introduction; productive introducing happens only in L3-S09 with scripted names | Either assess introducing in the checkpoint (e.g. learner introduces a friend to Alex), or change the completion claim to "Respond to an introduction" |
| Q8 | LE L1 | INT's L1 listening items (L1-A01, L1-A03) removed; Lesson 1 has almost no listening evidence though CAN requires "identify greetings, names" | Restore at least one listening check |

## 2.3 INT ↔ LE divergence

LE silently dropped these INT activities: L1-A01, L1-A03, L1-A06, L2-A03, L2-A06 (only `you're` exposure), L2-A08 (L2's exit evidence), L3-A01, L3-A05.

For each: **restore** it in the chapter JSON or **drop** it with a one-line reason. From now on the chapter JSON (Part 4) is the single source of truth for item content. LE remains the presentation reference; INT remains the rationale.

---

# Part 3 — Proposed Implementation Decisions

The shared specs contradict each other in places. The app needs one answer for the pilot. **Confirm each decision or propose a change with a reason.** Anything not contested is treated as agreed for the Chapter 1 pilot.

| ID | Topic | Contradiction | Proposed decision |
|---|---|---|---|
| D1 | Support scale | Lesson architecture Levels 1–6 vs activity system S0–S5 vs AI spec High/Medium/Low | Use **S0–S5** everywhere. High = S3, Medium = S4 (keywords), Low = S5 |
| D2 | Hierarchy term | "Activity" vs "screen" vs "item" used inconsistently | One **screen** = one learner step. A screen may reference an `activity_type` (AT-xx). Multi-item activities become consecutive screens |
| D3 | Checkpoint pass rule | SEL: Can-Do ≥ 2 only. INT: + overall ≥ 70% + critical item. No 0–3 → % conversion defined | **Pass = Can-Do ≥ 2 AND non-Can-Do items ≥ 70% AND all critical items correct.** Weights are reported, not used for the gate. **Mastered** = pass + Can-Do 3 + no answer-level support |
| D4 | Support during checkpoint | AI spec: hints lower the score to 1. CP: only answer-level support caps | Replays, instructions, "hear again": free. Keywords/frames: logged, no cap. Full model / answer reveal during Can-Do: caps Can-Do at 1 |
| D5 | Result states | AI outcome enum vs CP mastery states vs learner display | Pilot uses `mastered`, `passed`, `not_yet`. No "passed with support" |
| D6 | Choice item retry | Undefined | Lessons: retry until correct; first-attempt correctness is logged. Checkpoint: single attempt, brief feedback after |
| D7 | Replay | "Checkpoint policy" undefined | Lessons: unlimited replay + slow audio. Checkpoint listening: auto-play once + 1 replay, transcript after answer. AI turn replay allowed everywhere |
| D8 | AI characters | Scenario model allows one AI role; scripts need two | A scenario lists 1–2 AI characters; each AI turn has a `speaker` |
| D9 | AI turn count | INT "6 contributions / ~3 exchanges" vs SEL "4–6 meaningful turns" | Ch1: 3 required learner turns, 6–8 total turns max. Practice: give name → respond to introduction → close. Checkpoint (amended by fix log Q7): give name → introduce another person → close |
| D10 | Support ladder | Four different ladders across AI spec + INT | One ladder: 1 repeat → 2 simpler rephrase → 3 keyword → 4 sentence frame → 5 model. Each step logged |
| D11 | Corrections | "1–2", "2–3", "one" | A1 lessons and Ch1 checkpoint: **one** improvement point max |
| D12 | Retry types | AI: micro/branch/scenario/independent vs CP: micro/can-do/full | Pilot uses `micro` (one turn/item), `part` (restart from a turn), `full` (changed names/details). Latest successful evidence replaces the failed one |
| D13 | Pronunciation evidence | Voice failure vs pronunciation-critical items | Speech failure is never a language error. If voice fails, text input is offered and pronunciation evidence = unavailable (no pronunciation criterion in Ch1 checkpoint gate) |
| D14 | English variety | Mixed | British spelling in learner text ("Practise") |
| D15 | Audio | Recorded vs TTS undecided | Pilot uses TTS with one fixed voice per character + one narrator voice; slow variant generated automatically |
| D16 | Live AI | AI spec assumes an LLM partner and evaluator | **No LLM in the pilot.** AI conversations are scripted branching conversations: fixed character lines, learner turns matched against `accepted`/`near_misses`, branches for the likely deviations, support ladder on no match. The Can-Do score is computed by rules (which required turns matched + highest support step used). Feedback is chosen from authored strings, not generated |
| D17 | Checkpoint result and progression | Not specified | `not_yet` does **not** lock Chapter 2. The learner sees the targeted retry as the primary action and "Continue anyway" as secondary. The chapter shows "Checkpoint not passed yet" until passed |

---

# Part 4 — What We Need From You

## 4.1 Deliverables

Deliver in this order, **one per response** so output isn't truncated:

1. **Decision response** — confirm/object to D1–D17.
2. **Fix log** — a table: defect ID (S1–S9, Q1–Q8, dropped INT activities) → change made.
3. **Character bible** — the recurring cast (id, name, short visual description, voice description). Keep it to what Chapter 1 needs.
4. **`a1_ch1_lesson_01.json`** — Lesson 1
5. **`a1_ch1_lesson_02.json`** — Lesson 2
6. **`a1_ch1_lesson_03.json`** — Lesson 3 (includes AI scenario)
7. **`a1_ch1_lesson_04_checkpoint.json`** — Checkpoint (includes AI scenario + scoring)
8. **`a1_ch1_chapter.json`** — chapter metadata, cast, and chapter completion screen

Then update LE to `a1_pilot_ch1_learner_experience_v2.md` so it matches the JSON.

## 4.2 Hard rules for the JSON

- Valid JSON. No comments, no trailing commas, no Markdown inside strings except `**bold**` for emphasis.
- Every learner-visible string is final learner text. No placeholders like "TBD" or "e.g.".
- Every option on every choice screen has its own `feedback`.
- Every speaking, pronunciation, text-input screen and every scripted learner turn has `accepted` patterns, at least one `near_miss`, and a `feedback_no_match` (shown when nothing matches — must model the answer, e.g. "Try: **Hi. I'm Maya.**").
- `accepted` must cover every reasonable correct answer the screen allows: both greetings, both name forms (`I'm` / `My name is`), and the learner's own name wherever a name is free.
- Every spoken line has an `audio` object (text + speaker). We generate the audio files.
- Every illustration has an `image` object with a brief. No text inside illustrations.
- Only language allowed by the locked syllabus for Ch1. Ch1 has no earlier chapters, so there is no recycled language to draw on.
- IDs are stable. Don't renumber screens after review; add new IDs instead.

## 4.3 ID conventions

```text
chapter:   A1-C01
lesson:    A1-C01-L01 … A1-C01-L04
screen:    A1-C01-L01-S01 …
scenario:  A1-C01-AI-01 (practice), A1-C01-AI-02 (checkpoint)
character: lowercase first name, e.g. "maya"
image:     a1-c01-l01-s01-hero   (file: visuals/lesson-01/a1-c01-l01-s01-hero.png)
```

## 4.4 Shared objects

```json
"audio": { "text": "Hi. I'm Maya.", "speaker": "maya" }
```

`speaker` is a character id or `"narrator"`.

```json
"image": { "id": "a1-c01-l01-s02-first-meeting", "aspect": "3:2", "brief": "Maya and Leo meet outside a classroom, both smiling, Leo waving. No text in the image.", "characters": ["maya", "leo"] }
```

Image rules:

- `aspect` by screen type: `lesson_opening` and `situation` = `"3:2"` (1536×1024); `language_card`, `phrase_set`, `notice` = `"1:1"` (1024×1024); character avatars = `"1:1"`.
- The image file is `visuals/lesson-NN/<image.id>.png` (e.g. `visuals/lesson-01/a1-c01-l01-s02-first-meeting.png`). Character avatars: `visuals/characters/a1-c01-char-<character id>.png`.
- Every brief ends with "No text in the image."

```json
"option": { "text": "Hi!", "correct": true, "feedback": "Nice. **Hi** is a natural reply." }
```

### Answer patterns (for speaking, typing, AI turns)

```text
(Hi|Hello)        one of the alternatives
[please]          optional part
{name}            any personal name (speech recognition is tolerant here)
```

Matching always ignores case, punctuation and extra spaces, and treats `I'm` = `I am` and `What's` = `What is`, unless the screen sets `"contraction_sensitive": true`.

```json
"accepted": ["(Hi|Hello). (I'm|My name is) {name}.", "I'm {name}."],
"near_misses": [
  { "pattern": "(Hi|Hello).", "feedback": "Add your name: **Hi. I'm Noor.**" },
  { "pattern": "This my friend {name}.", "feedback": "Good meaning. Add **is**: **This is my friend, Max.**" }
]
```

## 4.5 Lesson file

```json
{
  "schema_version": "lc-lesson/0.2",
  "id": "A1-C01-L01",
  "chapter_id": "A1-C01",
  "position": 1,
  "kind": "lesson",
  "title": "Saying Hello",
  "learner_promise": "Learn to greet someone and say your name.",
  "micro_objective": "internal one-line objective",
  "estimated_minutes": 6,
  "support_range": ["S0", "S2"],
  "target_language": {
    "core": ["Hello.", "Hi.", "I'm...", "My name is..."],
    "exposure": []
  },
  "recycled_language": [],
  "completion": {
    "title": "Nice work!",
    "ability": "You can greet someone and say your name.",
    "recap": ["Hello / Hi", "I'm...", "My name is..."],
    "next_preview": "Next: ask someone their name.",
    "cta": "Continue to Lesson 2"
  },
  "screens": []
}
```

`kind` is `"lesson"` or `"checkpoint"`. The completion screen is generated from `completion`; do not also add it to `screens`.

## 4.6 Screen types

Every screen has these common fields:

```json
{
  "id": "A1-C01-L01-S05",
  "type": "comparison",
  "activity_type": "AT-13",
  "support_level": "S1",
  "scored": false,
  "critical": false,
  "cta": "Continue"
}
```

`activity_type` and `support_level` are `null` for pure teaching screens. `scored` and `critical` matter only in the checkpoint.

Type-specific fields:

| `type` | LE component | Fields |
|---|---|---|
| `lesson_opening` | C-01 | `eyebrow`, `title`, `subtitle`, `image`, `features[]` (optional, max 3) |
| `situation` | C-03 | `eyebrow`, `title`, `context`, `image`, `lines[]` (`{speaker, text, audio}`), optional |
| `language_card` | C-04 | `label`, `target` (`{text, audio}`), `meaning`, `example` (`{text, audio}`), `note`, `image` |
| `phrase_set` | C-04 stacked | `title`, `phrases[]` (`{text, audio}`, max 2), `note` |
| `comparison` | C-05 | `title`, `items[]` (`{text, audio, label}`, exactly 2; optional `label` names the side, e.g. `"Maya"`), `note`, `check` (optional embedded choice: `{prompt, stimulus, options[]}`) |
| `dialogue` | C-06 | `title`, `instruction`, `lines[]` (`{speaker, text, audio, highlight[]}`) |
| `notice` | C-07 | `title`, `explanation`, `examples[]` (`{text, audio, highlight[]}`), `check` (optional) |
| `pronunciation` | C-08 | `title`, `instruction`, `model` (`{text, audio}`), `focus` (`{kind, marked_text}` — see §4.10 for the kinds; `number_contrast` for pairs like thirty/thirteen — use `**NAME**` for stress), `tip`, `record` (bool), `accepted[]`, `feedback_clear`, `near_misses[]`, `feedback_no_match` |
| `choice` | C-09 | `prompt`, `stimulus` (optional `{text}` or `{audio}`), `context_lines[]` (optional, for dialogue gaps; use `"___"` for the gap), `options[]` (2–4), `transcript_after` (bool), `max_replays` (null = unlimited) |
| `reorder` | C-10 | `prompt`, `mode` (`"words"` \| `"turns"`), `items[]` (in **shuffled** display order), `correct_orders[][]`, `feedback_correct`, `feedback_incorrect`, `stage_labels[]` (optional) |
| `speaking` | C-11 | `title`, `situation`, `partner` (optional `{audio}`), `prompt`, `support` (`{kind: "frame" \| "keywords" \| "none", text}`), `secondary_text`, `accepted[]`, `near_misses[]`, `feedback_success`, `feedback_no_match`, `allow_retry` (bool), `text_fallback` (bool) |
| `text_input` | typed answer (AT-07, AT-32) | `title`, `prompt`, `support` (`{kind, text}`), `secondary_text`, `accepted[]`, `near_misses[]`, `feedback_success`, `feedback_no_match`, `allow_retry` (bool). Never shows a microphone |
| `guided_exchange` | C-11 multi-turn (L3-S08) | `title` (optional), `situation`, `goal`, `phrase_bank[]`, `turns[]` — scripted turns, same shape as scenario turns (§4.7); optional `feedback_success` (shown when the exchange is complete), `text_fallback`, `allow_retry` |
| `recap` | LF-16 | `title`, `items[]` |
| `ai_setup` | C-12 | `title`, `scenario_id`, `useful_language[]` (may be empty for checkpoint) |
| `ai_conversation` | C-13 + C-14 | `scenario_id` (feedback screen is generated from the scenario) |
| `checkpoint_intro` | LF-01 variant | `title`, `subtitle`, `body` |
If a screen you need doesn't fit any type, **don't invent a type**. Use the closest type and add `"authoring_note": "..."` explaining what's missing; we'll extend the schema.

## 4.7 AI scenario

Put AI scenarios in the lesson file under `"ai_scenarios": []`.

**Pilot runtime is scripted (D16).** The app does not generate language. It:

1. plays character turns in order; `text` is the **actual** line spoken (final text with `audio`; `audio` may be `null` only when the text contains `{learner_name}`),
2. matches each learner turn against `accepted`, then `near_misses`,
3. follows `branches` when a learner turn matches a branch pattern (e.g. the learner asks "What's your name?" back),
4. on no match, runs the support ladder (D10) and logs each step,
5. fills `{learner_name}` from the `{name}` slot matched earlier,
6. scores Can-Do with `can_do_rubric`, which must be written as **checkable conditions** (required turns matched, highest support step used), not prose judgements,
7. picks feedback from `feedback_examples` by condition.

So every learner turn needs `accepted`, `near_misses`, and `branches` for the 1–3 most likely deviations. `off_script` rules must map to a branch or to the support ladder. Keep `move`, `role`, `forbidden_topics` and `allowed_language` too; they are unused now but needed when a live AI partner is added later.

```json
{
  "id": "A1-C01-AI-01",
  "mode": "practice",
  "band": "A1-Early",
  "title": "Try a real conversation",
  "situation": "You meet Maya for the first time. Maya is with her friend Leo.",
  "learner_role": "A new person.",
  "goal": "Say your name, respond when Maya introduces Leo, and finish the conversation.",
  "characters": [
    { "id": "maya", "role": "Another learner. Friendly, speaks slowly, short sentences." },
    { "id": "leo", "role": "Maya's friend. Speaks only when introduced and at the end." }
  ],
  "support_level": "S3",
  "allowed_language": ["Hi.", "Hello.", "I'm...", "My name is...", "What's your name?", "Nice to meet you.", "This is my friend, ...", "See you.", "See you later."],
  "forbidden_topics": ["countries", "age", "jobs", "phone numbers", "spelling", "how are you"],
  "turns": [
    { "speaker": "maya", "move": "greet, give name, ask learner's name", "text": "Hi! I'm Maya. What's your name?", "audio": { "text": "Hi! I'm Maya. What's your name?", "speaker": "maya" } },
    { "learner": {
        "move": "give name", "required": true,
        "accepted": ["[(Hi|Hello).] (I'm|My name is) {name}."],
        "near_misses": [ { "pattern": "{name}.", "feedback": "Say it with **I'm**: **I'm Noor.**" } ],
        "feedback_no_match": "Tell Maya your name: **I'm Noor.**",
        "branches": [ { "if_matches": "[(Hi|Hello).] (I'm|My name is) {name}. What's your name?", "insert_turns": [ { "speaker": "maya", "text": "I'm Maya.", "audio": { "text": "I'm Maya.", "speaker": "maya" } } ] } ]
    } },
    { "speaker": "maya", "move": "react with learner's name, introduce Leo", "text": "Nice to meet you, {learner_name}. This is my friend, Leo.", "audio": null },
    { "learner": { "move": "respond to introduction", "required": true, "accepted": ["Nice to meet you[, Leo]."], "near_misses": [ { "pattern": "(Hi|Hello)[, Leo].", "feedback": "Good. Add **Nice to meet you.**" } ], "feedback_no_match": "Say: **Nice to meet you.**" } },
    { "speaker": "leo", "move": "return greeting", "text": "Nice to meet you.", "audio": { "text": "Nice to meet you.", "speaker": "leo" } },
    { "speaker": "maya", "move": "close", "text": "See you later!", "audio": { "text": "See you later!", "speaker": "maya" } },
    { "learner": { "move": "close", "required": true, "accepted": ["(Goodbye|See you|See you later)."], "near_misses": [ { "pattern": "(Hi|Hello).", "feedback": "That starts a conversation. To finish, say **See you.**" } ], "feedback_no_match": "Say: **See you later.**" } }
  ],
  "off_script": [
    { "when": "learner asks the AI's name again", "response": "answer briefly and continue" },
    { "when": "learner is silent or says something unrelated", "response": "follow support ladder D10" },
    { "when": "learner says 'I am fine' or other out-of-scope language", "response": "accept briefly, continue the goal; no correction" }
  ],
  "success_criteria": ["learner gave a name", "learner responded to the introduction", "learner closed the conversation"],
  "not_required": ["a greeting before the name"],
  "can_do_rubric": {
    "3": "all required turns matched with no support beyond replay",
    "2": "all required turns matched; highest support step used ≤ 3 (keyword)",
    "1": "all required turns matched only after a frame or model (step 4–5)",
    "0": "one or more required turns never matched"
  },
  "feedback_examples": {
    "strength": ["You gave your name clearly."],
    "improvement": [
      { "when": "no response to introduction", "text": "After an introduction, use **Nice to meet you.**" }
    ]
  },
  "retry_variation": { "characters": { "maya": "sara", "leo": "ben" } }
}
```

`{learner_name}` in AI examples is filled at runtime. `can_do_rubric` is required for checkpoint scenarios and optional for practice.

## 4.8 Checkpoint additions

The checkpoint lesson file adds:

```json
"scoring": {
  "components": [
    { "id": "retrieval", "screens": ["A1-C01-L04-S02", "A1-C01-L04-S03"], "weight": 10 },
    { "id": "listening", "screens": ["A1-C01-L04-S04"], "weight": 20 },
    { "id": "language_control", "screens": ["A1-C01-L04-S05"], "weight": 20 },
    { "id": "can_do", "scenario_id": "A1-C01-AI-02", "weight": 50 }
  ],
  "pass": { "can_do_min": 2, "other_items_min_percent": 70, "critical_screens": ["A1-C01-L04-S04"] }
},
"results": {
  "mastered": { "title": "…", "body": "…" },
  "passed":   { "title": "You can meet someone new in English", "can_do_list": ["…"], "cta": "Continue", "secondary_cta": "Review Chapter 1" },
  "not_yet":  { "title": "Almost there", "retry_targets": [
    { "when": "can_do below 2 because the learner did not introduce Mia", "focus_card": "This is my friend, Mia.", "retry": "part", "cta": "Try that part again" },
    { "when": "critical listening item wrong", "retry": "micro", "cta": "Try that part again" }
  ] }
}
```

Weights above follow INT; the exact screen ids are yours.

## 4.9 Example screens (format reference only)

```json
{
  "id": "A1-C01-L01-S05",
  "type": "comparison",
  "activity_type": "AT-13",
  "support_level": "S1",
  "scored": false,
  "critical": false,
  "cta": "Continue",
  "title": "Both are common",
  "items": [
    { "text": "Hello", "audio": { "text": "Hello.", "speaker": "narrator" } },
    { "text": "Hi", "audio": { "text": "Hi.", "speaker": "narrator" } }
  ],
  "note": "You can use both when you meet someone.",
  "check": {
    "prompt": "Someone smiles and says “Hi!”",
    "stimulus": { "audio": { "text": "Hi!", "speaker": "leo" } },
    "options": [
      { "text": "Hi!", "correct": true, "feedback": "Nice. **Hi** is a natural reply." },
      { "text": "Hello!", "correct": true, "feedback": "Yes. **Hello** works too." },
      { "text": "…in-scope, natural, wrong-for-this-moment option…", "correct": false, "feedback": "Try a greeting here: **Hi!**" }
    ]
  }
}
```

```json
{
  "id": "A1-C01-L01-S09",
  "type": "speaking",
  "activity_type": "AT-28",
  "support_level": "S2",
  "scored": false,
  "critical": false,
  "cta": "Continue",
  "title": "Your turn",
  "situation": null,
  "partner": { "audio": { "text": "Hi!", "speaker": "maya" } },
  "prompt": "Say hello and say your name.",
  "support": { "kind": "frame", "text": "Hi. I'm ___." },
  "secondary_text": "You can use your real name or any name.",
  "accepted": ["(Hi|Hello). (I'm|My name is) {name}."],
  "near_misses": [
    { "pattern": "(Hi|Hello).", "feedback": "Add your name: **Hi. I'm Noor.**" },
    { "pattern": "(I'm|My name is) {name}.", "feedback": "Nice. Start with a greeting: **Hi. I'm Noor.**" }
  ],
  "feedback_success": "Great. You greeted someone and said your name.",
  "feedback_no_match": "Try: **Hi. I'm Maya.** Use your own name.",
  "allow_retry": true,
  "text_fallback": true
}
```

## 4.10 Schema 0.2 changes (after Lesson 1 review)

- New `text_input` screen type for typed answers. Do not use `speaking` with an authoring note for typing.
- `situation.lines[]` items are `{speaker, text, audio}`.
- `feedback_no_match` is required on `speaking`, `pronunciation`, `text_input`, and scripted learner turns.
- `image.aspect` is required; image files are named by `image.id` (§4.4).
- `schema_version` is `"lc-lesson/0.2"`.
- Scripted turns (scenarios and `guided_exchange`) have one shape: character turn `{speaker, text, audio, move?}`; learner turn `{learner: {move?, required, accepted, near_misses, feedback_no_match, branches?}}`.
- The chapter completion screen lives in the chapter file (§4.11), not in a lesson's `screens`.
- AI scenarios may have `feedback_success`: the message shown when the learner completes the conversation. It should name everything the learner achieved (e.g. "Great! You gave your name, met Leo, and finished the conversation.").
- A learner name captured by `{name}` is shown with its first letter capitalised when it contains no capitals ("mahmoud" → "Mahmoud"); names typed with capitals are kept as typed.
- `{place}` is an answer slot for a city, country or other place: 1–4 words, optionally after "the" (`I'm from {place}.` accepts "I'm from Egypt.", "I'm from Rio de Janeiro.", "I'm from the UK."). There is no list of allowed places; only common non-place words ("here", "fine", "you"…) are refused. Model answers in feedback can use any real place (e.g. **I'm from Egypt.**).
- `{learner_place}` works like `{learner_name}` in scripted character turns: it needs an earlier learner turn that captures `{place}`, and the line's `audio` must be `null`. An all-lower-case place is shown with capitals ("rio de janeiro" → "Rio de Janeiro", "the uk" → "the UK"); places typed with capitals are kept as typed.
- `{language}` is an answer slot for a language: 1–4 words, and "and"/"or" may join languages (`I speak {language}.` accepts "I speak Arabic.", "I speak Brazilian Portuguese.", "I speak Arabic and English."). There is no list of allowed languages; common non-language words ("you", "a little"…) are refused. Model answers in feedback can use any real language (e.g. **I speak Arabic.**).
- `{learner_language}` works like `{learner_name}` / `{learner_place}` in scripted character turns: it needs an earlier learner turn that captures `{language}`, and the line's `audio` must be `null`. An all-lower-case language is shown with capitals ("arabic and english" → "Arabic and English").
- `{age}`, `{phone}` and `{email}` are answer slots for personal details (`I'm {age}.`, `I'm {age} years old.`, `My number is {phone}.`, `My email is {email}.`):
  - `{age}`: digits 1–120 ("25") or spoken words ("twenty five", "thirty-one").
  - `{phone}`: 6–15 digits grouped any way ("0100 123 4567", "+20 100 123 4567", "0100-123-4567"), or spoken digit by digit with "zero" or "oh" for 0 ("oh eight two, three one six"). Number-building words ("double", "eighty", "hundred") are not read. A typed number is captured as written; a spoken one as digits in threes ("082 316 750"), and a `{learner_phone}` read-back is voiced digit by digit. No country format is assumed and the number needn't be real.
  - `{email}`: "maya@example.com", also accepted spoken as "maya at example dot com"; it is captured and said back in normal email form.
  - `{learner_age}`, `{learner_phone}` and `{learner_email}` work like `{learner_name}`: an earlier learner turn must capture the slot, and the line's `audio` must be `null`. These three are said back exactly as the learner gave them.
- `target_language.core` may be empty for a checkpoint, or for a lesson that only practises earlier language — such a lesson must then list what it practises in `recycled_language`.
- Each `results.not_yet.retry_targets[]` entry needs a `trigger` the app can check: `{"learner_move": "<move of a required learner turn>"}` or `{"critical_screen": "<critical screen id>"}`. The `when` text stays for humans.
- Teaching new vocabulary: pick the method per word, not per lesson. Concrete, obvious words can arrive inside a context scene (a dialogue where a character shows them, with `highlight` on the word); words that benefit from explicit teaching get their own `language_card` with a clear image, the word, audio and a short meaning. Don't put a whole word list on one card, and don't give every word its own card either. Break the vocabulary flow with recognition and use — a listening check, a meaning question, a short production — so the learner is doing something rather than swiping through definitions. A1-C05-L01 is the reference shape: scene (bag, phone, wallet, keys) → listening check → card (charger) → use question → card (headphones) → listening check → this/these → contextual choice → pronunciation (only where it carries meaning, e.g. plural -s) → speaking singular → speaking plural.
- `pronunciation.focus.kind` is descriptive only — the player renders `marked_text` — but it must be one of: stress, word_stress, sentence_stress, weak_forms, chunking; intonation, rising_intonation, polite_request_intonation; contraction, linking, connected_speech, plural_s, ed_endings; contrast, number_contrast, phone_number_grouping, email_symbols.
- In `marked_text`, a single underscore between two words is a link mark showing them run together ("There_is a kitchen.", "Did_you watch a film?"). Use it only on `linking` / `connected_speech` screens; `**bold**` stays the mark for stress.
- An answer slot (`{name}`, `{place}`, `{language}`, `{age}`, `{phone}`, `{email}`) belongs only in `accepted`, `near_misses[].pattern` and `branches[].if_matches`, where it is matched. Everywhere the learner reads the text — hints, `feedback_no_match`, `phrase_bank`, `completion.recap`, `useful_language`, `allowed_language`, `focus_card` — it is printed literally, so write either an example value with a note ("Say: **It's under Sami.** Use your own name.") or a frame ("It's under...", "I'm from... What about you?").
- A hint must never model an answer the screen would reject. Where a screen accepts only the whole reply, the bold model shows the whole reply ("Good answer. Say the whole reply: **I listen to music. What about you?**"), not just the missing piece.
- `ai_scenarios[].characters` holds 1–4 partners. Two is the norm; the Chapter 28 mission uses four because it runs through four encounters in one conversation. The setup screen lists them as "Leo, Alex, Maya and Mia".
- Two options on a `choice` screen may not read identically. Options that differ only in case or punctuation raise a warning, which a screen that teaches exactly that difference ("Hi Maya. I'm at work." vs "hi maya im at work") can accept.
- A retry target that names something other than a learner move or a critical screen — an "other items below the threshold" case, or a specific non-critical screen — gets no `trigger`. The app then offers the whole checkpoint again, which is the intended fallback.
- `phrase_set.phrases` holds 1–8 items. It is usually a pair ("Hello" / "Hi"), but a set such as the numbers 0–5 is a legitimate use; each phrase renders as its own card with normal and slow audio.
- `text_input` may carry a `stimulus` (`{audio}` or `{text}`) for a dictation-style answer such as "type the number you hear". The audio plays once on arrival and the learner can replay it; no transcript is shown, so the answer is not given away.
- `support` with `kind: "none"` takes `text: null`, never `text: ""` — the validator rejects an empty string.
- A hyphenated answer ("zero-seven-four", "thirty-seven") is a single word to the matcher, so an alternation can't sit inside it: `(zero|oh)-seven-four` never matches. Spell the whole words out instead: `(zero-seven-four|oh-seven-four)`.
- Checking a detail is taught in A1-C03-L03 (S10A–S10C): **Is that...?** / **Yes, that's right.** / **No, it's...**. A confirmation turn should accept "Yes, that's right.", "That's right.", "Yes, it is." and "Yes."; a correction turn "No, it's {phone}." with near misses for a bare "Yes"/"No" and for the right number without "No". A correction with a free slot accepts any number, so it can't catch a learner who repeats the wrong number back; use fixed values (as L03 does) wherever that matters.
- The player shows `choice` options (and embedded `check` options) in a random order each time the item appears, so authored order doesn't matter. Write each option's `feedback` so it makes sense wherever the option lands.
- A checkpoint conversation must not replay the chapter's practice conversation. Keep the learner moves (the retry triggers key off them) but change the partner, the setting, the values (names, numbers, items, days), the order of the questions where the function allows, and the character wording; re-voice the listening items with a different speaker and different content. A fixed functional chunk ("Can you help me?", "Thank you.") may stay when there is no natural A1 alternative. Where it adds evidence, include one correction move: the character gets a detail wrong ("Two nights?", "Are there two bedrooms?") and the learner corrects it with taught language ("No, three nights.", "No, there aren't.").
- The matcher expands "I'm", "don't", "can't" and similar, but not "where's", "there's" or "what's" — list both forms in `accepted` ("(Where's|Where is) the bank?", "(There's|There is) a problem."). Punctuation is ignored, so a near miss that differs from an accepted answer only in punctuation ("Really." vs "Really?") can never show.
- A written-answer screen (`text_input`) cannot assess capitals or full stops: the matcher ignores both, so "hi mia im free see you tomorrow" is accepted wherever "Hi Mia. I'm free. See you tomorrow." is. Test punctuation with a `choice` between correctly and incorrectly punctuated versions instead.
- Screen ids are `A1-C03-L03-S07`; a screen inserted later may add one capital letter (`A1-C03-L03-S02A`) instead of renumbering the screens after it.
- Checkpoint runtime (how scoring works, so content can match it):
  - Scored `choice` / `reorder` screens take **one attempt**, then show the answer. Their wrong-answer feedback must state the answer, never "try again" / "listen again".
  - In the scored conversation, the first miss shows only "Not quite. Try again."; the second shows the authored hint; the third allows skipping. Can-Do = 3 if every required turn was first try; 2 if a turn needed a retry or a hint without the answer; 1 if a hint showed the model answer; 0 if a required turn was skipped.
  - Pass = Can-Do ≥ `can_do_min` AND ≥ `other_items_min_percent` of the other scored items correct AND every critical screen correct. Mastered = pass with Can-Do 3.
  - Result states are decided by the **latest evidence** (D12): a targeted retry replaces the evidence it covers. A learner can reach `mastered` after a retry when the latest evidence passes, Can-Do = 3 and the successful Can-Do evidence used no answer-level support. First-attempt perfection is not required; earlier failed attempts stay in history only.
  - "Not yet" offers the retry target for a missed critical screen first, otherwise for the weakest required turn; with no matching target, the whole checkpoint is retried. "Continue anyway" is always available (D17).
  - A critical listening item should test something the learner has not just seen on an earlier screen.
- Engineering runs every delivered file through an automated validator (structure, cast, answer patterns, checkpoint scoring, British spelling). Unknown fields are errors, so don't add fields that aren't in this schema; use `authoring_note` instead. Validator errors will come back as a list with JSON paths (e.g. `screens[7].feedback_no_match: feedback_no_match is required`).

## 4.11 Chapter file

`a1_ch1_chapter.json`:

```json
{
  "schema_version": "lc-chapter/0.2",
  "id": "A1-C01",
  "level": "A1",
  "position": 1,
  "title": "Meeting Someone New",
  "can_do": "canonical can-do from the locked syllabus",
  "learner_goal": "learner-facing chapter goal",
  "lessons": ["A1-C01-L01", "A1-C01-L02", "A1-C01-L03", "A1-C01-L04"],
  "characters": [
    { "id": "maya", "name": "Maya", "visual_brief": "…", "voice_brief": "…", "reference_image": "../visuals/character-references/maya/a1-c01-char-maya-sheet.png" }
  ],
  "completion": { "title": "Chapter complete", "ability": "…", "checklist": ["…"], "next_preview": "…", "cta": "Continue", "secondary_cta": "…" }
}
```

`characters` is the cast: every `speaker` and image `characters` entry must be one of these ids or `narrator`. `lessons` order defines lesson `position`. `reference_image` is relative to the chapter file.

---

# Part 5 — Out of Scope for This Round

- Other pilot chapters (Ch3, Ch12, Ch14, Ch25, Ch27)
- Fixing every contradiction in the shared specs — only those listed in Part 3 block the Chapter 1 build. Keep a list of others for a later shared-spec revision.
- L1 translations of learner text (the format will support them later)
- Final illustrations (briefs only)
