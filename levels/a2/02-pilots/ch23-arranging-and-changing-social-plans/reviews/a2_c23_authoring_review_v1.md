# A2 Chapter 23 — Authoring Review v1

**Curriculum source:** English A2 curriculum proposal v3, treated as LOCKED by the project; exact Chapter 23 chapter record and six lesson outlines.  
**Engine reference:** Uploaded Chapter 22 authoring package; `lc-chapter/0.2` and `lc-lesson/0.2` field shapes.  
**Status:** AUTHORING DRAFT — local structure checks passed. No LanguaCinema live validator or browser play-through was executed.

## Syllabus fidelity

- **KEEP:** A2-C23; approved title **Arranging and Changing Social Plans**, objective **Invite someone, suggest alternatives, and settle a plan after a small change or refusal.**.
- **KEEP:** six lessons in their approved order, titles and Can-Do objectives.
- **KEEP:** staged language: invitation (`Would you like to`, `let's`) → reasoned acceptance/decline → `how about` + -ing / `instead` → confirming people, time and place → integration → transfer assessment.
- **KEEP:** prerequisites named by syllabus: A1-C22 simple plans; A2-C20 future arrangements; A2-C22 messages.
- **KEEP:** original scenario brief: Maya and Mia organise a low-cost birthday meal, Mia is unavailable at the first time, and they settle a new plan. Leo's availability is included for final confirmation.
- **KEEP:** no added chapter, no altered grammar sequence, no new core language in lessons 5 and 6.

## Package and coverage

- 1 chapter JSON and 6 full lesson JSON files.
- **70 screens**, by lesson: **[13, 13, 13, 13, 9, 9]**.
- Activity screen types: {'lesson_opening': 5, 'dialogue': 4, 'choice': 16, 'language_card': 8, 'comparison': 4, 'notice': 5, 'reorder': 6, 'pronunciation': 4, 'speaking': 5, 'text_input': 7, 'ai_setup': 2, 'ai_conversation': 2, 'checkpoint_intro': 1, 'situation': 1}.
- Core entries by lesson: [5, 5, 5, 5, 0, 0].
- Four original listening/dialogue inputs, a message-reading thread, 4 pronunciation activities, 5 guided speaking screens, 7 short writing/text-input screens, 6 word-order exercises and two scripted conversation scenarios.
- Each scored and open response provides multiple author-approved answers, contextual wrong-answer feedback and selected near-miss repairs. Natural variants outside the authored examples still need a real matcher.

## Communicative outcome and progression

1. **L1 — Inviting Someone Naturally:** learner makes a warm invitation with a real event and time, via audio, short response, film invitation and message composition.
2. **L2 — Saying Yes or No Politely:** learner accepts clearly or gives a genuine, polite refusal with a reason; notices friendly intonation.
3. **L3 — Suggesting Another Time:** learner checks calendars and builds `How about meeting ...?`; replaces an unavailable time rather than starting over.
4. **L4 — Checking We Have a Plan:** learner reads original and revised chat messages and confirms **who / when / where** without using old details.
5. **L5 — Replanning an Event:** scripted 4-turn board-game negotiation with unexpected time and place constraints, no new core language.
6. **L6 — Making a Plan That Works:** photo-walk transfer (different event and speakers), handles a refusal and revised day/time/gate. Four scored standalone screens and four required conversation moves.

## Checkpoint compliance

- **Critical item:** `A2-C23-L06-S03`; intended skill: listening for the real reason a friend cannot attend. The specific reason is helping a sister move, not missing interest.
- **Five scored components:** 4 scored screens + 1 required four-move conversation scenario (`A2-C23-AI-02`).
- **Score allocation:** retrieval 10% (two short responses), listening 20%, language control 20%, **Can-Do via conversation 50%**.
- **Pass policy:** conversation rubric ≥2, other scored items ≥70%, critical item correct.
- **Targeted retry:** critical reason, initial invitation, alternative time, final confirmation and each required conversation move have separate retry targets.
- **Transfer differentiation:** integration uses board games on Friday with Saturday at four at covered park tables after a room-closure problem; checkpoint uses a photo walk, sister-moving conflict, Sunday at four and a changed gate. Overlap of identical full accepted conversation models: **0**.

## Local checks

- **311** offline assertions passed; **0** failed.
- Checks covered schema-field compatibility with Chapter 22, IDs, chapter-lesson relationships, exact approved names/objectives, score weights, correct options, reorder tokens, voice scripts, 4 required turns, near-miss structure, no new core content in integration/assessment, transfer separation, critical reference, and targeted retries.
- Check results and caveats are saved as `reviews/a2_c23_local_validation_v1.json`.

## Remaining QA caveats (not certified)

1. **Listening validity:** The `situation` object contains an audio-tagged transcript, as the available Chapter 22 schema does. If the live renderer displays the spoken text before the critical answer, the scored item becomes a reading task. Hide/defer transcript until after the response or adjust the live component before claiming a genuine listening pass.
2. **Matcher coverage:** The listed accepted forms are not a complete semantic matcher. Test other natural expressions (`Are you free ...?`, `Could we ...?`, `10 am` / `ten`, contractions, alternate word orders), ensure near misses do not pass, and give credit for meaning-preserving responses.
3. **Pronunciation:** Recorded audio, playback, stress display and speech recognition were not available; these are audio-text design specifications and non-scored repeat tasks, not measured pronunciation proficiency.
4. **Character assets:** Reused reference image paths and speaker IDs from Chapter 22 are external to this ZIP. Check their presence and case sensitivity in the destination repository.
5. **Engine:** No live JSON-schema validation, import dry-run, UI rendering, audio playback, wrong-answer path, scripted conversation matcher, retry execution or browser playthrough was performed.
6. **Scripted scenario versus free chat:** `ai_setup` / `ai_conversation` use authored turns with accepted-answer evidence. This does **not** certify live generative AI conversation quality.

## Required release gates

Run the repository's content schema validator, importer dry-run and matcher tests. Then manually test the complete chapter (including acceptance variants, old-time near misses, critical audio visibility, inability to bypass Can-Do mastery, and specific retries), and confirm all images and voices resolve. Treat this ZIP as ready for **repository QA**, not production-certified.

**Editorial verdict:** **KEEP + IMPROVE** — scope, sequence, A2 suitability, skill mix and transfer task are sound for an authoring draft. Main outstanding risk is live matcher behavior and listening transcript gating, not the curriculum itself.
