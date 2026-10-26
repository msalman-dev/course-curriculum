# Evidence audit of existing English lessons — raw findings

Date: 27 October 2026. Scope: every `lc-lesson/0.2` file in `levels/{a1,a2,b1,b2}/02-pilots/*/data` (A1 148, A2 149, B1 157, B2 27 lesson files), a qualitative read of 17 sampled lessons, copy-sync checks and a title/coverage spot check. Read-only. This is a static content audit plus the app's own validator. It is not learner testing or a browser play-through, and it does not establish learning quality by itself.

Method notes: the scan script is outside the repo (session scratchpad). "Input/teaching" screen types are lesson_opening, situation, language_card, phrase_set, comparison, dialogue, notice, checkpoint_intro, ai_setup and the demo extensions phrase_explorer and story_step. "Question/answer" types are choice, reorder, text_input, speaking, pronunciation, guided_exchange, ai_conversation, practice_set, production_task and personal_note. Validator: `npx ts-node --transpile-only src/scripts/validateLessonContent.ts <chapter data dir>`, run from `LanguaCinema/server` (the app's real `lcContent.validate.ts`).

## 1. Automated scan

### 1.1 Shape per level

| Level | Lessons | Screens/lesson | Dialogue/situation lines per lesson | Lessons with ≤2 input lines | Input/teaching screens | Question/answer screens | Lessons with no speaking/conversation task |
|---|---|---|---|---|---|---|---|
| A1 | 148 | 7.6 | 2.4 | 69 | 40% | 60% | 3 (A1-C25-L01, L02, L03: message-writing lessons) |
| A2 | 149 | 11.3 | 3.9 | 57 | 43% | 57% | 0 |
| B1 | 157 | 8.0 | 2.2 | 91 | 36% | 64% | 22 |
| B2 | 27 | 6.7 | 1.7 | 19 | 39% | 61% | 10 |

- **B1 lessons with no speaking or conversation task:** B1-C01-L06, C03-L04, C04-L05, C05-L04, C06-L05, C07-L04, C08-L05, C09-L04, C10-L04, C11-L05, C12-L06, C13-L04, C14-L02, C14-L04, C15-L02, C16-L03, C19-L04, C20-L02, C21-L07, C21-L04, C24-L03, C24-L04.
- **B2 lessons with no speaking or conversation task:** B2-C02-L02, C02-L03, C02-L05, C03-L01, C03-L03, C03-L04, C04-L02, C04-L03, C04-L04, C04-L06.
- **Input is very thin at every level.** B1 has *less* scene input per lesson (2.2 lines) than A1 (2.4), and B2 has the least (1.7).
- **Only one `language_card` exists in the whole of B1** (in the R3 sample). Earlier B1 lessons present language almost only as a `comparison` table followed by a gap-fill.

### 1.2 How lessons end

| Level | Most common last screen | Lessons with ≥2 screens after the last speaking/conversation task |
|---|---|---|
| A1 | guided_exchange 67, ai_conversation 25, speaking 19 | 2 (A1-C09-L02, A1-C28-L05) |
| A2 | **choice 89** of 121 lessons | **89** (systematic tail: speaking → text_input → choice) |
| B1 | text_input 87, speaking 41 (mostly ungraded "Keep your work for review") | — |
| B2 | text_input 12, speaking 11 | — |

A1 lessons end on conversation. **Most A2 lessons (89) finish their speaking task and then add a writing item and a choice question**, so the last thing the learner does is a quiz item. Examples: A2-C03-L04, A2-C04-L01–L05, A2-C05-L01–L05, A2-C06-L01–L04, A2-C07-L01–L04, A2-C08-L01/L02/L04, A2-C09-L01–L05, A2-C10-L01/L04, A2-C11-L01, A2-C15-L04, A2-C22-L03 and others.

### 1.3 Concrete defects

**Correction to earlier session notes.** A1-C24-L02-S04 and B1-C04-L07-S03 **do** have `stimulus.audio`: Maya says "I played games yesterday." in the first, and the narrator gives a progress report in the second. An earlier display script stripped `audio` keys, so they looked empty. Neither is a defect.

**Listening language without audio.** These items tell the learner to "hear" or "listen", but the screen has no audio:

| Screen | Problem |
|---|---|
| A1-C03-L03-S08 | "You hear: five zero eight. Write the number." No `stimulus`; the number is printed in words, so it is a transcription task, not dictation. The validator's own comment says a dictation needs a stimulus. |
| A2-C14-L01-S03 | "Listen again. Which platform…?" Choice with no stimulus; the dialogue is on the previous screen and can't be replayed here. |
| A2-C24-L05-S03 | "Listen. Which answer…" No stimulus; the source is the previous `situation`. |
| A2-C12-L04-S06 | "What did Alex say about the entrance last year?" No stimulus; the only source is the preceding `ai_conversation`. Verify that the learner actually hears this. |

**Reading input the real player can't show.** Validation forbids `stimulus.table` and `stimulus.image.src`, and the real ChoiceBlock renders only `text`/`audio`:
- B1-C14-L04-S02 and B2-C04-L01-S02: SVG data-URI images.
- Tables: B1-C16-L02-S02, C16-L03-S02, C18-L01-S03, C19-L04-S02, C20-L03-S02, C22-L01-S03, C24-L01-S02, C25-L02-S02, C25-L05-S02; B2-C02-L02-S02, C03-L01-S02, C04-L04-S02; A1-C13-L03-S02; A2-C25-L05-S03.

The follow-up questions depend on these sources, for example B1-C14-L04-S03 "Who does Maya's final reply address?"

**Metalanguage as answer options.** A1-C28-L01-S02 offers the option "answer + return question"; the learner picks a description of a strategy instead of using language. B1/B2 contain many prompts of the same kind, e.g. B1-C09-L03 "Which statement preserves the notice's scope?" and B2-C03-L02 "What can the draft-covered desk establish?"

**A1 lesson structure.**
- **A1-C09-L02:** after its closing guided exchange (S07), six more screens (S08–S13) introduce a second grammar point (`don't` + verb, `Do you…?` short answers). The lesson then ends on two third-person writing items (S12, S13). This is a revision bolt-on.
- **A1-C28-L05:** three screens follow the last conversation.
- **A1-C28-L01/L03/L04** end on a choice.
- **A1-C25-L01** ends on a notice.

**Missions that teach new language.** A2-C27-L01–L06 each list 4–5 `core` items and reuse the development-lesson template: language_card, comparison, notice, reorder and pronunciation, in the same 12-screen order. The project rule is "no new core language in integration/mission lessons". The items are recycled language, so they are mislabelled, and a mission lesson should not be built from teaching screens.

**Absent-character mentions.** 28 in A1, 21 in A2, 20 in B1, 6 in B2. Most are deliberate invented third parties in prompts, not defects. Spot checks found no question about a character's speech without audio, apart from the cases listed above.

### 1.4 Reviewer/meta language in learner-visible strings

Counts exclude internal keys such as `accepted`, `pattern`, `review_criteria` and `assessment_mode`.

| Phrase | A1 | A2 | B1 | B2 |
|---|---|---|---|---|
| "No automatic analytic grade" | 0 | 0 | 212 | 40 |
| "Self/teacher review" | 0 | 0 | 211 | 39 |
| "Keep your work for review" | 0 | 0 | 195 | 39 |
| "…these patterns are limited" | 0 | 0 | 307 | 34 |
| "That wording fits this focused task." | 0 | 0 | 116 | 23 |
| "Scripted practice completed. Review the support used separately from independent performance." | 0 | 0 | 88–92 | 7 |
| "Fictional" (e.g. "The fictional changes…", "Fictional hall:") | 0 | 0 | 151 | 11 |
| "pattern(s)" anywhere visible | 3 (A1-C10-L01 ×2, A1-C20-L03) | 2 (A2-C05-L02, A2-C21-L02) | 358 | 35 |
| "demo" | 0 | 0 | 1 (B1-C04-L02) | 0 |
| "source proves" | 0 | 0 | 1 (B1-C13-L06) | 1 (B2-C02-L02) |

A1 and A2 are essentially clean. B1/B2 learner text is full of reviewer and system language.

### 1.5 Repeated generic feedback

| Level | Feedback strings | Unique | Most repeated |
|---|---|---|---|
| A1 | 2,727 | 2,155 | "Good — the information and sentence are clear." ×19; "Say: **Thank you.**" ×16 |
| A2 | 3,698 | 3,345 | "Yes — that fits the information." ×18; "Yes — this matches the information." ×15 |
| B1 | 2,160 | **1,419** | "Keep your work for review." ×195; "Compare your response with the criteria and possible response…" ×195; "That wording fits this focused task." ×116; "Scripted practice completed…" ×88 |
| B2 | 270 | 153 | the same B1 strings |

A1 and A2 feedback is specific and authored per item. B1/B2 feedback is largely template boilerplate that teaches nothing.

### 1.6 App validator (real `lcContent.validate.ts`)

| Level | Chapters | Clean (0 errors) | Errors | Warnings |
|---|---|---|---|---|
| A1 | 28 | 18 | 36 | 31 |
| A2 | 27 | 7 | 99 | 184 |
| B1 | 25 | **0** | **2,625** | 2 |
| B2 | 4 | **0** | 446 | 0 |

**A1 failures** (10 chapters, all small):
- **Empty `near_misses` arrays:**
  - A1-C01-L03 (AI turn 3)
  - A1-C03-L06 checkpoint (5 AI turns, plus a disallowed `body` on screens[6])
  - A1-C04-L01 (screens[6])
  - A1-C05-L03 (screens[7] turn 1), A1-C05-L05, A1-C05-L06 checkpoint
  - A1-C07-L02 (screens[7]), A1-C07-L06 checkpoint (4 AI turns)
  - A1-C08-L01/L03/L04
  - plus chapters C09, C16, C25.
- **A1-C03-L07, the new spelling lesson, has 7 structural errors:**
  - missing opening image
  - disallowed `title` on screens[8]
  - invalid focus kind on screens[9]
  - empty `accepted` / `near_misses` and a disallowed `assessment_mode` on screens[11].
- **A1-C06-L02** screens[6]: a comparison with ≠2 items.
- **A1-C07-L03:** `colour_swatches` is not allowed.

**A2 failures:** mostly empty `near_misses` (74). Also: missing completion fields (A2-C26/C27), legacy branch shape (`when`/`response` instead of `if_matches`/`insert_turns`), and two feedback model answers that the screen itself rejects.

**B1/B2 failures:** whole-template schema drift.
- **Empty or disallowed answer fields:**
  - empty `near_misses` (357 screens, 242 turns, 97 AI turns)
  - `accepted: []` on free-response screens (211)
  - disallowed `model_answer` / `review_criteria` / `assessment_mode` (211 each)
- **Missing required fields:**
  - missing `image` on lesson_opening (126)
  - missing notice `examples` (93)
- **Disallowed fields:**
  - disallowed `text_fallback` (142), `note` (98), `stimulus` (79)
  - B2 characters missing `visual_brief`.

**No B1 or B2 lesson can be imported into the app today.**

## 2. Qualitative read

| Lesson | Keep | Fails | Feels like a test? |
|---|---|---|---|
| A1-C01-L02 Asking Someone's Name | Clear progression: hear → notice the question → card → repeat → choose a reply → speak → short exchange. Specific feedback ("That fits later. First, Maya needs to ask…"). | S02 opens with a reply choice before any input. Three of eleven screens are choices about lines just heard. The 4-line dialogue is thin but fine for A1. No personal touch beyond "your name". | Slightly. Three choices in a row near the start. |
| A1-C05-L03 Asking About Someone's Things | Real need (charger); Do you have…? + short answers; listen check; speaking; exchange. | The inserted `notice` (a/your, plural keys) is a dense rule paragraph mid-lesson. Thin 3-line scene. No personal "what do you have with you today?". | No |
| A1-C09-L02 Asking About Someone's Day | S01–S07 are a good, complete lesson. | S08–S13 bolt on a second grammar point after the closing exchange, then end with two third-person writing gap tasks about Maya/Leo. Two lessons in one. | Yes, the tail does. |
| A1-C12-L02 Managing Your Café Order | Practical sequence (menu → that's all → bill), polite intonation, exchange. | Vocabulary choice "the menu / the bill / the table" is recognition only. No reason to care about Mia. | No |
| A1-C16-L03 Talking About Your Studies | What vs where contrast with intonation; exchange. | Imaginary data only ("use imaginary study information"); never asks about the learner's own study, which is A1's most motivating use. | No |
| A1-C20-L02 Asking About the Weather | Open vs yes/no question contrast, rise/fall intonation; clean. | Content is generic. The listening item S05 "Is it rainy?" uses a new speaker (Maya) with no context. | Mildly |
| A1-C26-L02 Asking the Question Back | Strong communicative point (What about you? / And you?), linking work, two-turn exchange. | Recycles only 2–3 prior topics. A good place for a longer, slightly freer chat, but it stays very short. | No |
| A1-C28 Your A1 Mission (L01–L07) | Good transfer idea: real-life steps; checkpoint with listening, reading, writing and conversation; retry targets. | No story thread connects the "mission" steps. L01-S02 asks the learner to choose a strategy label. L01/L03/L04 end on choices. Lessons are short chains of guided exchanges with little new input. | Partly; reads as a test circuit. |
| A2-C02-L03 Him, Her and Them | Lively situation ("Too many names!"), notice with embedded check, linking pronunciation, pronoun-only speaking challenge. The best of the sample. | Two grammar points (object pronouns + hers) in one lesson. | No |
| A2-C08-L02 Explaining Each Step | Purposeful recipe input, cooking verbs taught with meaning + example, sequencing notice, speaking + writing of steps. | 13 screens, three of them vocabulary choices. The lesson ends with a sequence choice (S13) after production. No "explain a dish you cook". | The tail does. |
| A2-C15-L04 Asking About Someone's Holiday | Rich: reaction + follow-up, did + base, intonation of interest, varied practice. | Ends on a choice (S13). **Already teaches `did` + base, "What happened after that?" and "Oh no! What happened next?"**, which overlaps B1-C04-L02's listed new core. | The tail does. |
| A2-C22-L03 Making a Polite Request | Real email purpose; polite vs abrupt contrast; thanks/apology choice; speaking and writing. | Dialogue framed as an email read aloud. Generic "Yes — it is clear and polite." feedback. Ends on a choice. | Somewhat |
| A2-C27 Your A2 Mission (L01–L07) | Linked trip narrative across lessons; final challenge with a scenario. | **Every mission lesson L01–L06 is the same 12–14-screen teaching template** (language_card, comparison, notice, reorder, pronunciation), each with a "core" list. Repetitive, and not a mission. | Yes, repetitive drill. |
| B1-C01-L02 Showing Interest and Asking More | The original B1 C01 pilot is genuinely good: reactions with tone, "Really?" two meanings, repair an assumption, two intonation models. Worth preserving. | Ten of fourteen screens are tasks. No personal story prompt. Not part of the broken template (validator errors are near_misses). | Moderately |
| B1-C09-L03 Explaining the Reason for a Rule | Topic (scope of rules: everyone/no one/someone) is useful at work. | "An invented workshop…". The input is a 4-line briefing. Items are logic checks ("preserves the notice's scope"). Gap-fill "Everyone ___ required" with boilerplate feedback. Ends in ungraded writing with criteria shown to the learner. | Yes |
| B1-C18-L02 Weighing Benefits and Drawbacks | Real B1 discourse target (although/however/because of). | "Two original resident interviews… The fictional changes…" — the label breaks immersion. One-word gap-fills. Situations are fact-card puzzles ("Fridays18:00–19:00"). No opinion of the learner's own. | Yes |
| B2-C03-L02 Explaining Duration and Present Evidence | Target (present perfect continuous vs result) is appropriate. | Abstract epistemic framing ("What can the draft-covered desk establish?"). One-word gap-fills. "Fresh card: now Tuesday 12:00…" puzzle data. No conversation. Reads like a reasoning exam. | Yes, strongly. |

**Overall:**
- **A1** is the healthiest. Each lesson has one point, near-miss feedback that tells the learner how to fix the answer, intonation work and a closing conversation. Its weaknesses are thin input, generic characters, imaginary rather than personal content, and occasional bolt-ons.
- **A2** has richer input and teaching but a systematic quiz tail. Its mission chapter is template-generated.
- **B1 after C01, and B2,** are a different, much weaker product. The format is fact card → table → gap-fill → boilerplate feedback → ungraded writing with reviewer criteria.

## 3. Copy sync

**A1 pilots vs the repo's canonical import bundle** (`levels/a1/00-canonical/a1_canonical_import_bundle_v2/`):
- Same 176 ids on both sides (148 lessons + 28 chapters), but **68 ids differ in content** (canonical-JSON hash).
- The differences run in both directions:
  - Image-id/brief tweaks only, e.g. A1-C10-L01 `screens[4].image.id`, A1-C12-L02.
  - Feedback edits, e.g. A1-C26-L02.
  - The pilot has newer fields the bundle lacks: A1-C28-L07 retry-target `trigger`s exist only in the pilot.
  - The bundle has fields the pilot lacks: A1-C01-L01 `text_fallback` exists only in the bundle.
  - Chapter `reference_image` paths differ (A1-C10…C28 chapters).
- The pipeline doc says A1 imports from the canonical bundle, so it is **not** in sync with the reviewed pilots. A deliberate reconciliation is needed. A blind copy in either direction would lose changes.

**App bundled copy** (`LanguaCinema/server/resources/course-curriculum/levels/`):

| Level | Repo ids | App ids | Identical | Differ | Repo-only |
|---|---|---|---|---|---|
| A1 pilots | 176 | 175 | 128 | 47 | 1 |
| A1 canonical bundle | — | 174 | 52 identical to repo pilots | — | — |
| A2 | 176 | 176 | 54 | 122 | 0 |
| B1 | 182 | 8 | 6 | 2 | 174 |
| B2 | 31 | 0 | — | — | 31 |
| C1 | 0 | 0 | — | — | — |
| German | 6 files | 6 files | — | — | — |

The app runs on an older snapshot. B1 there is only the C01 pilot.

## 4. Coverage and originality spot check (B1-C04)

**Title overlap** against all 2,487 master records (fuzzy ratio ≥0.72):
- None of the seven C04 lesson titles has an exact or near-exact match.
- The chapter title "Talking About Progress and Achievements" is close to Busuu B1 lesson-card **UCR-00729 "Talking about achievements"** (ratio 0.80; unit "Achievements", UCR-00728–00732).
- That Busuu unit covers strong feelings, achievement collocations, reacting to challenges, past continuous/past simple and success/failure idioms, so its content does not overlap C04's present-perfect progression.
- Recommendation: a more distinctive chapter title would remove the surface overlap.

**Where coursebooks place the present perfect** (titles/grammar labels only):
- **Empower A2:** UCR-02229 present perfect for experiences (entertainment); UCR-02230 present perfect or past simple.
- **Busuu A2:** present perfect (UCR-00452); irregular participles / completed actions (UCR-00471, 00473).
- **Empower B1:** present perfect or past simple (UCR-02262); just/already/yet (UCR-02263); for/since (UCR-02298).
- **English File pre-intermediate:** experience + ever/never, PP or past simple (UCR-01708); yet/just/already (UCR-01709); superlative + ever (UCR-01711); for/since (UCR-01729); PP or past simple (UCR-01730).
- **Busuu B1:** experience in job-interview and travel contexts (UCR-00694–00696, 00644); present perfect continuous (UCR-00738).

**Implications for C04:**
- The chapter's scope matches common B1/pre-intermediate placement: experience/ever/never, the finished-time contrast, just/already/yet, for/since, with continuous as exposure only.
- Both A2 sources introduce the present perfect for experience at A2, while this curriculum's A2 keeps it to bounded chunks (A2-C18-L02 "How long have you had it?", A2-C21-L03 "Have you tried…?").
- So B1-C04-L01 is learners' first productive present perfect and needs genuine teaching time, not a recap.
- Conversely, A2-C15-L04 already teaches past-simple follow-ups (did + base, "What happened after that?", "Oh no! What happened next?"). B1-C04-L02 should treat these as **recycled**, not new core.

## Recommended A1/A2 modifications (prioritised)

1. **Make A1/A2 importable.** Fix the 36 A1 and 99 A2 validator errors: add `near_misses` to every answer spec, repair A1-C03-L07, fix A1-C06-L02 / A1-C07-L03 and the A2 legacy branch and completion fields. Then reconcile the 68-id divergence between A1 pilots and the canonical bundle deliberately, field by field, before any re-import.
2. **Remove A2's quiz tail.** In the 89 A2 lessons that end speaking → text_input → choice, move or delete the trailing choice. Fold any needed writing into the productive task, and end on conversation or personal use as A1 does.
3. **Split or trim A1-C09-L02.** Make `don't` + verb / `Do you…?` short answers its own lesson, or move them earlier. Check A1-C28-L05 and A1-C25-L01 endings too.
4. **Rebuild the A2-C27 mission lessons L01–L06** as scenario steps that only recycle language: empty `core`, populated `recycled_language`, little or no language_card/notice/reorder, a stronger story thread. Give A1-C28 a narrative thread as well, and replace the strategy-label option in A1-C28-L01-S02.
5. **Add genuine personal use at A1.** Many A1 lessons use only imaginary profiles (e.g. A1-C16-L03). Add one optional "about you" turn per lesson, keeping invented data as the privacy-safe alternative.
6. **Thicken A1 input slightly.** 69 A1 lessons have ≤2 scene lines. Use 4–6-line scenes with a recurring cast and a small situation the learner cares about. Keep one teaching point per lesson.
7. **Fix the listening-without-audio items:** A1-C03-L03-S08 (add stimulus audio), A2-C14-L01-S03, A2-C24-L05-S03, A2-C12-L04-S06 (add a replayable stimulus or reword "Listen").
8. **Reduce dense rule paragraphs** inserted by revisions (e.g. the A1-C05-L03 notice). Use one rule line plus examples and an embedded check, as in A2-C02-L03-S06.
9. **Vary repeated feedback** in A2 ("Yes — that fits the information." ×18 and variants). Say why the answer fits, as A1's feedback does.
10. **Boundary note for B1 rework:** treat A2-C15-L04 language as recycled in B1-C04-L02, and teach B1-C04-L01's productive present perfect as genuinely new (A2 used only chunks).
