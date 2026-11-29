# LX Design Audit v1, Batch A: implementation report

29 Nov 2026. Lessons A1-C01-L05, L03 and L06, in the standalone preview only.

**Sources:**
- `source/DESIGN_SPEC.md` §2–3: the controlling design;
- `source/CLAUDE_HANDOFF.md`, `SCREEN_AUDIT.csv`, `ASSET_BRIEFS.csv`;
- the two proposed contracts (`SCENE_SEQUENCE_CONTRACT.json`, `PATTERN_EXPLORER_CONTRACT.json`);
- `DESIGN_DEMO.html`, used as an interaction reference only.

The package is filed unchanged in `source/`, with checksums in `SOURCE_SHA256SUMS`. Batch B (L02, L07, L04) was not started.

**Not touched:**
- the frozen reference lessons (A1-C01-L01, A1-C02-L01): their JSON, fingerprints and 84 tests;
- the main app, its databases, import pipeline and worktrees;
- Chapter 2;
- AI services.

No new lessons were created.

## 1. Baseline check

Every audited lesson matches the file it was audited from: all 149 screens (118 in Chapter 1, 31 in C02-L01), compared with `SOURCE_REGISTER.json`.
- **Identical bytes:** L05, L06 and L07.
- **Identical content, different JSON formatting:** L01, L02, L03, L04 and C02-L01. The audit took these from review packs, which re-format the JSON. They were compared field by field.
- **Reference fingerprints:** `sha256sum -c` passes for both frozen references.

**Backup** (with SHA256SUMS), taken before any change: `00-project/backups/2026-11-28-before-lx-audit-batch-a/`. It holds the three lessons, the chapter file, the answer tests, the three earlier review packs and the earlier preview build.

## 2. What was built (preview only)

| Capability | Where | Contract |
|---|---|---|
| **`scene_sequence`** (LX-01) | `SceneSequenceView.tsx` and the player | `{title, scenes: [{id, label, cue?, image?, badge?, facts?, lines, localizations?}]}` |
| **`pattern_explorer`** (LX-02) | `PatternExplorerView.tsx`, `Facts.tsx` | `{title, intro?, models: [{id, facts, text, meaning?, audio}], contrast?, note?}` |
| **Facts and marks** | `Facts.tsx` | `{label, value, mark?, localizations?}`; on language cards, scenes and models |
| **Pictures** (LX-04) | `PreviewImage.tsx`, the course-ui shim, `demo/assets/images/` and the build | image id → file in `manifest.json`; `cue.image`; set thumbnails; fallbacks; `?images=off` |
| **Three-speaker dialogues** | `DialoguePlus.tsx` | no field: applies when a dialogue has three or more speakers |
| **Short role-play setup** | `AiSetupPlus.tsx` | `role` on `ai_setup`; `ai_scenarios[].localizations` (`goal`, `situation`) |
| **Arabic notice labels as meanings** | `NoticePlus.tsx` | no field |
| **Line breaks in typed-answer prompts**; **`instruction` localizable** | `AnswerScreenPlus.tsx`, `localize.tsx` | `\n`; `localizations.ar.instruction` |

**How the two components behave, as specified:**
- **scene_sequence:**
  - **Navigation:** one scene at a time. The footer says "Next scene" and has a Back button; the last scene shows the screen's CTA. The segments jump only to scenes already visited.
  - **Audio:** never plays by itself and is never required. Changing scene stops it, and lines never overlap.
  - **Completion:** Continue unlocks after every scene has been visited. Visiting is never an answer: the answer record is unchanged.
- **pattern_explorer:**
  - **Choosing a model:** the fact cards are a radio group. The chosen model shows its own sentence, audio and meaning, with marks tied to its facts. Each mark differs in shape as well as colour, and a legend names it in words.
  - **Audio and completion:** switching models stops the audio. Continue unlocks after every model has been tried. Choosing is never an answer.

**Pictures:**
- **Supplied:** morning, afternoon and evening, from the audit.
- **Drawn here** in the same schematic style (`draw_temporary_svgs.py`): the L03 introduction, two friends, the L05 meeting, and the L06 badge table. They use generic figures, with no text in any image.
- **Status:** all are mapped as `temporary`. Replacing one changes the file, not the lesson.

**Fallbacks when a picture is missing:**
- **In new components:** a one-line fallback.
- **Thumbnails and cue pictures:** left out.
- **Existing app screens:** the app's own placeholder frame, unchanged, so the reference lessons look exactly as before.

**Records updated:**
- **Checker:** `tools/proposed_lc_extensions.ts`.
- **Generated docs:** `SCREEN_TYPES.md` (from `tools/build_screen_types_doc.py`), `LESSON_FORMAT.md`, `demo/app/src/proposed-screens/README.md`.
- **Backlog:** `00-project/plans/ENGINE_IMPROVEMENTS_FOR_APP.md` item 9c.
- **Lesson text exports:** `lessonScript.mjs`, which the review packs and the reviewer drawer use.

## 3. Migration (exact)

All screen ids, the scenario id `A1-C01-AI-01` and every accepted answer are unchanged. The full list is in `staging/MIGRATION.json`; the script is `author_lx_batch_a.py`.

### A1-C01-L05

**New order:**

```
S01 S02 S03 S04 S05 S23 S24 S25 S06 S16 S09 S07 S08 S10 S12 S11 S26 S28 S27 S20 S21 S22 S13 S14 S15 S17 S18 S19
```

**Moves:** S26 now comes straight after S11 (it was after S14). S28 and S27 move one place later, after S26.

| Screen | Type | Change |
|---|---|---|
| S02 | situation → **scene_sequence** | Three scenes (Morning صباح, Afternoon بعد الظهر, Evening مساء), each with its own picture and the same six lines and audio. The general context paragraph is removed. Title "One day at the centre" (يوم في المركز). |
| S03–S05 | language_card | Repeated greeting example removed; small same-scene thumbnail. Meanings and audio unchanged. |
| S23–S25 | language_card | Example removed; one shared note, "Hi and Hello work at any time." (يمكنك استخدام Hi وHello في أي وقت.); time thumbnail. Meanings unchanged. |
| S06 | matching | Feedback "Well done!" / "Try the remaining pairs." |
| S09, S07, S08 | speaking | Prompt "Say the greeting." (قل التحية المناسبة.); decorative `cue.image` beside the required Arabic cue. Answers and tests unchanged. |
| S10 | situation | Context "Alex meets Mia." (يقابل أليكس ميا.); picture `a1-c01-l05-s10-meeting` (was `…-how-are-you`). |
| S26 | speaking | Moved; success feedback "Good! You answered Leo." Answers unchanged. |
| S28 | language_card | Note "Thanks. and Thank you. mean the same."; the *Thank you very much* sentence removed. |
| S14 | phrase_set → **notice** | Two-line model: Mia "I'm fine, thanks. And you?", Leo "I'm fine, too." Required meanings as example labels, shown as meanings. |
| S15 | choice | Listening item retargeted to Mia's audio, as in the spec: "Listen. What can Leo say?"; options *I'm fine, too.* (correct), *What's your name?*, *I'm Leo.*; transcript after answering. |

**Lesson metadata:** *Thank you very much.* is removed from `target_language.supporting`. S27 still accepts it.

### A1-C01-L03

| Screen | Type | Change |
|---|---|---|
| S02 | dialogue | Instruction "Watch how Maya introduces Leo." (لاحظ كيف تعرّف مايا أليكس على ليو.), which was a question. Three-person picture. One column with an avatar and name on every line. |
| S04 | language_card | Caption "Maya + Leo" as the note (optional صديقان); temporary two-friends picture for the existing image id. |
| S19 | language_card | Relationship picture added. |
| S13 | notice → **pattern_explorer** | "Change the friend". Friend cards Leo / Mia; models "This is my friend, Leo." (هذا صديقي ليو.) and "This is my friend, Mia." (هذه صديقتي ميا.), both spoken by Maya. Contrast rows: Name only (الاسم فقط) "This is Mia." and Name + relationship (الاسم وعلاقة الصداقة) "This is my friend, Mia." |
| S14 | language_card | Note "Ask about a person." (اسأل عن شخص.) |
| S17 | language_card | Grammar note removed ("Say Welcome to someone who is new here."); the example is kept as an optional model, without its highlight. |
| S11 | ai_setup | Role card Friend: Mia; short setup "Meet Alex. Introduce Mia." (قابل أليكس وعرّفه بميا.), now the scenario's `goal`. |
| S12 | ai_conversation | Role card Friend: Mia. The same two required turns and ending. |

**Order:** unchanged.

### A1-C01-L06

| Screen | Type | Change |
|---|---|---|
| S02 | situation → **scene_sequence** | Two scenes in the same setting, with the same four lines and audio; the long context is removed. 1, "Wrong name" (optional الاسم على البطاقة غير صحيح.): name card *Nora*, fact Right name: Mia, then "Hi, Nora." / "My name's Mia, not Nora." 2, "Right name" (optional تم تصحيح الاسم.): name card *Mia*, then "I'm sorry." / "That's OK." |
| S04 | language_card | Facts Right name: Mia (الاسم الصحيح) and Wrong name: Nora (الاسم الخطأ). *Mia* and *not Nora* marked in both sentences; the rule note removed. |
| S08 | notice → **pattern_explorer** | Cards Mia/Nora and Nora/Mia; models "My name's Mia, not Nora." (Mia) and "My name's Nora, not Mia." (Nora); "Also correct" row *I'm Mia, not Nora.*; one punctuation self-check line. |
| S10 | text_input | Prompt on three lines: "Your name: Mia. / Written name: Maya. / Write a correction." (Arabic as specified). Answers and feedback unchanged. |

**Order:** unchanged.

**Chapter file:** Nora added to `characters`. She speaks the second S08 model, and the app already has her voice. The lesson order is unchanged.

## 4. Implementation decisions for review

These are places where the spec left room, or where a contract could not express it exactly.

1. **L05-S14, notice text.**
   - The notice needs an explanation. I reused the existing note: "After I’m fine, thanks. And you?, you can say I’m fine, too." The title stays "Answer How are you?".
   - The meaning of Mia's line (أنا بخير، شكرًا. وأنت؟) joins the existing S11 and S13 meanings.
   - Speaker names are not printed in a notice; the two voices differ.
2. **L05 sets, examples.** I removed the S23–S25 examples ("Good morning, Mia." …) as redundant. S02 already models a greeting plus a name, and recall accepts the name.
3. **L03-S04 and S19, pictures.**
   - **S04:** `ASSET_BRIEFS.csv` maps the three-person introduction picture to S04, but the spec asks for two characters standing together. I used a two-friends picture for S04 and the introduction picture for S19.
   - **S19:** language cards have no size field, so the S19 picture is full width rather than "small".
4. **L03-S11, useful language.** The phrase help ("Nice to meet you." · "This is my friend, …") is kept. I read "no sample answer" as applying to the role card; say if the phrases should go too.
5. **L03-S11 and S12, goal.** In batch 2 you asked to keep the longer visible goal. This spec replaces it with "Meet Alex. Introduce Mia." plus the Friend: Mia role card. The conversation shows the new goal and the card at both turns.
6. **L03-S13, contrast rows.** They are always visible, under the models, rather than in a separate tab.
7. **L06-S08:**
   - **Intro:** keeps the existing explanation ("Say the **right name** first. Then say **not** and the wrong name.").
   - **Self-check line:** uses DESIGN_DEMO's wording: "Writing: apostrophe in **name's** · comma before **not**."
   - **Meanings:** none, because the spec gives none for these models.
8. **L06-S04 and S08, pictures.** No pictures: the CSV maps the badge picture to them, but the facts carry the meaning as HTML, as the spec allows.
9. **Name card caption.** "Name card" is interface text, not lesson content.
10. **Missing pictures on existing screens** (L05-S10, L03-S02, S04, S19) show the app's placeholder frame, not the compact fallback. That keeps the reference lessons' rendering unchanged; say if all screens should use the compact fallback.
11. **Remembering a screen's state.** Scene and model state is kept for the lesson run and reset on a new run. The player has no way back to an earlier screen, so "restored on return" cannot be observed yet. Back and the segments within a screen are tested.
12. **Effect on L07 (Batch B).** Arabic notice labels are now shown as meanings, so L07-S06's four glosses look different. L07's content is unchanged.

**Learner-facing wording I had to add** (interface text, in `messages/en.json` and `ar.json`):
- "Next scene", "Back", "Play the scene";
- "Scene 1 of 3: Morning" (accessible name);
- "Name card", "Picture coming later";
- "Try each one to continue (1 of 2).".

No lesson language was invented beyond the reuses noted above.

## 5. Validation (final build, 29 Nov 2026)

Details and raw output are in `validation-2026-11-29/` (`VALIDATION.md`).

| Check | Result |
|---|---|
| App validator + proposed-contract checker, whole chapter | 0 errors; 12 known warnings; 163 proposed screens/fields checked |
| Answer tests | **444/444**. No accepted answer changed, so no test was retired or replaced. |
| Checker negative test | 11 of 11 deliberate faults reported |
| New `lx_checks.mjs` | **182/182** |
| `lesson_checks.mjs` (L02, L05, L03, L06, L07) | **48/48** |
| `checkpoint_checks.mjs` (L04) | **19/19** |
| Reference lessons | Match v1.0 (fingerprints OK); 84/84 answer tests; browser checks pass |

**What `lx_checks.mjs` checks:**
- the new interactions;
- audio: navigation stops it, no autoplay, and each button plays its exact text;
- 320 px screens;
- support on and off, required cues, and picture fallbacks;
- accessible names;
- that nothing is recorded as an answer.

**Not tested:** real recordings, speech recognition, a real screen reader, real devices, learners. The pictures are temporary.

## 6. Review material

**Packs:** `review-packs/A1-C01-L05.zip`, `A1-C01-L03.zip`, `A1-C01-L06.zip`. Each has the PDF and screenshots (one per scene or model on the new screens). Its `attached/` folder has:
- this report;
- `MIGRATION.json`;
- the validation folder;
- the before/after sheets;
- the design spec.

**Before/after sheets:** `before-after/<lesson>/<screen>-before-after.png`, 24 in all.
- **Left:** the audited version, from the backed-up packs.
- **Right:** Batch A, every scene or model in order.

**To re-make them:** `node demo/app/scripts/before_after.mjs <old pack> <new pack folder> --screens … --out …`.

## 7. Next

Owner/ChatGPT review of Batch A, especially the decisions in §4. Batch B (L02, L07, L04) has not been started.
