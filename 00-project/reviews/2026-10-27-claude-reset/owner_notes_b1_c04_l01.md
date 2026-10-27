# Owner review notes on B1-C04-L01: what was done (27 Oct 2026)

Source: `notes/languacinema-review-notes-2026-10-27.json` (9 notes, written with ChatGPT). Each request was checked against the lesson, the app contract and the owner's own instructions. Changes:
- **Content:** `levels/b1/02-pilots/ch04-talking-about-progress-and-achievements/` (via `source/author_c04_r4.py`).
- **Preview:** `demo/app/src/proposed-screens/`. Specs are in its `README.md`.

## Implemented

| Note | Change |
|---|---|
| S06 | Split into two steps: short answers only (**have/has**, not did), and **I’ve never…** as its own card (new S07A). The quick check now uses audio only: Maya asks *“Has Tariq ever run five kilometres?”* and the learner applies the rule to **he → has**. The answer is no longer shown on the screen. The explanation is two sentences. |
| S07 | New `word_forms` screen: “Have + past participle”, explanation first, then two regular rows (try, cook) and two irregular rows (see, do) as base → past → participle, with the participle highlighted and an example with audio. Made and been are left for later screens. The normal and slow audio buttons now have hover labels. |
| S08 | The correct reply is now “Yes, I have. I tried it last year.”, and Maya's follow-up is more natural. The completed state collapses the options and prompt, so the screen reads as a finished conversation with one explanation. Wrong replies don't continue the story. |
| S09 | The instruction no longer repeats the sentence. After a correct answer, the frame shows the completed sentence with the word highlighted. Feedback: “cook → cooked. After have, use the past participle. Cook is regular, so add -ed.” Wrong answers get a hint, not the answer; the hint is the -ed rule. |
| S10 | The prompt is a reason to ask, not a grammar instruction. After solving, the finished sentence replaces the tiles and can be played. Feedback is “Have + you + ever + past participle”. A wrong order gets a word-order hint instead of the solution. |
| Lesson | Added S10A, a real listening item: Amina's answer is audio only and the transcript appears after answering. The lesson now goes: scene → listen → teach → quick check → participles → never → reply → complete → build → listen → say → converse → personal task. |
| S11 | New title. Stress is marked with bold only, with no underscores or capitals. The tip is more flexible, without “havya”. Feedback no longer claims to judge sound. A typed answer says pronunciation wasn't checked; a spoken one says only the words were checked. |
| S12 | The setup collapses into “Your details” after the first reply. Phrase help is per turn and can be hidden. More valid answers are accepted (“I have, actually”, “Yes, once”, “Once, yes”, “Never”, “No, not yet”). Tariq's lines read as conversation. If all replies were typed, the screen says speaking wasn't checked. |
| S13 | Shorter task. The checklist covers never done, related tried, goal for week six and the participle. There is no green success state: the screen shows “Saved · not graded”, then **What worked** (new rule-based `look_for`), tips, a self-check count, and the example only on request. Editing recomputes the notes. |

**Applied to similar screens in L02–L06, so the chapter stays consistent:**
- Pronunciation stress marks are bold only.
- Feedback no longer claims to hear tone or clarity.
- Open-response notes are neutral, with what-worked rules.
- The L03 word-order task has hints and audio.
- Completed states for reply choices, fill-ins and word order apply everywhere through the components.

## Not done, and why

- **"Don't introduce unsupported screen types":** this conflicts with the owner's direct instruction to add whatever the demo needs and port it to the app later. The new types and fields are kept but not silent. They are listed in the reviewer panel, specified in `demo/app/src/proposed-screens/README.md`, and checked by `tools/proposed_lc_extensions.ts`.
- **Storing speech vs typed vs skip in progress:** the preview has no progress backend. The components report the mode (`onAttempt`), and the README tells the app never to record speaking mastery from typed input.
- **AI evaluation of open responses:** no evaluator exists, so the screen only notices rule-based patterns and never grades.
- **Arabic translations of lesson content:** the lessons don't contain any. The interface is localised (English/Arabic) and the new interface strings have Arabic versions.
- **"Meaningful checkpoint" at the end of every lesson:** each lesson ends with a personal production task instead. Explicit assessment stays in the chapter checkpoint (L07), as the owner asked.
- **Mic permission/focus handling and auto-scroll:** these come from the app's own components, unchanged.
- **A task summary after the conversation:** the learner turns' move names are internal labels, not learner text. The existing success line does that job.

## Checks

- App validator: 0 errors, 0 warnings for all of B1-C04.
- Proposed parts: 24 checked.
- Answer tests: 192 through the app matcher.
- Preview: build OK; smoke test with no console errors.
- Playthrough: all 78 screens of the chapter played in headless Chrome. Screenshots are in `screenshots/playthrough/`.

None of this is learner evidence.

## Extended to L02–L07 (28 Oct 2026, owner request)

The owner judged L01 right and asked for the same notes to be applied to matching screens and cases in all of Chapter 4.

- **Quick checks that showed their own answer** now play audio and apply the rule to a new situation: L02-S05 (visited last Sunday), L03-S05 (just finished), L04-S05 (since 2020), L04-S06 (I've had it) and L06-S06 (Amina's audio). This also gives each of these lessons a listening item with the text hidden, like L01-S10A.
- **Phrase lists with the explanation underneath** became short teaching screens with the explanation first and at most four examples: L02-S06, L04-S07, L06-S04 (down from seven phrases to four).
- **Hints shown before an attempt** were removed: L02-S10 and L05-S07 (the "finished time" hint is now in the feedback). Success feedback on the L02–L05 completion tasks now restates the rule briefly.
- **Conversations** L02-S12, L03-S11, L04-S11 and L06-S08 have:
  - per-turn phrase help;
  - more natural answers accepted ("Yes, for my family", "Yes, already", "Yes, in week two", "Yes, but I stuck with it");
  - shorter setups.
  - L06 no longer uses an untaught past perfect.
- **Already applied everywhere through the components:**
  - finished-conversation state for reply choices;
  - completed fill-in sentences;
  - finished word-order sentence with audio;
  - honest notes on speaking versus typing;
  - the neutral "Saved · not graded" open response with "what worked";
  - audio button labels;
  - stress marking in bold only.
- **L07 (checkpoint) unchanged:** scored items keep single-attempt rules.

Checks: app validator 0 errors, 0 warnings; 28 proposed parts checked; 200 answer tests; preview built and smoke-tested; all 78 screens played. These are technical checks only.

## L02 notes (28 Oct 2026, `notes/languacinema-review-notes-2026-10-28.json`)

The export repeats the L01 notes; only the 10 notes on L02 were new.

**Implemented**
- **S05:** labels "Life experience" / "A specific past time"; clearer note; the untaught "since" distractor replaced with a wrong-tense one.
- **S06:** each question labelled (When / Details / The result / How it felt) with the new `notice.examples[].label`, linked to Maya's questions in Leo's story. It keeps four questions; "What happened next?" is practised in S08.
- **S07:** the task is now unambiguous ("Find out when he cooked for his dad"), and the feedback links to Leo's "last month".
- **S08:** context says it's dinner for his dad; better feedback that separates "correct English but wrong here" from wrong grammar.
- **S09:** one coherent mini-story (nervous → no rice → everyone asked for more), labelled Beginning / Next / The result.
- **S10:** the error is now "I have made your curry…", which practises irregular *made*. Near misses give hints, not the full answer, and the success feedback states the rule.
- **S11:** natural tip wording; feedback "That's the right question."
- **S12:**
  - "The bread came out too hard" is now unambiguous;
  - "difficult" is accepted;
  - no phrase help on the last turn (less support as the conversation goes on);
  - a natural closing line;
  - feedback that names the skills shown.
- **S13:**
  - Shorter task.
  - The checklist is about communication (the listener knows the experience, when, what happened in order, how it ended).
  - **"What worked" is now "Spotted in your answer"**, and every look_for message in the chapter says only what was detected ("You used **At first**, **Then** or **In the end**."). It no longer claims a coherent story.

**Skipped**
- **S04 three-state reveal:** the player has no "show the answer" button. Lessons retry until correct, and the app already records first-try correctness.
- **S10 "Need a hint?" control:** the up-front hint was removed in the previous round; targeted hints now come with wrong answers.
- **The repeated typed-vs-spoken tracking requests:** already handled.

Checks: app validator 0 errors, 0 warnings; 30 proposed parts checked; 204 answer tests; preview type-check, build, smoke and full 78-screen playthrough pass.
