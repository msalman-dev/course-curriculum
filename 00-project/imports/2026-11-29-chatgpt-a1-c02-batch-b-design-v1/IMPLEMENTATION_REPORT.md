# A1-C02 Batch B: implementation report

29 Nov 2026. Standalone preview only. **Status: SUPERSEDED the same day by Batch B v1.1 (owner's topic-policy refactor):** `00-project/imports/2026-11-29-chatgpt-a1-c02-topic-refactor-v1/IMPLEMENTATION_REPORT.md`. This report and its packs are history; the component work in §2 carries over unchanged.

| Lesson | Position | Title | Screens |
|---|---|---|---|
| A1-C02-L08 | 5 | Talking About Us | 27 |
| A1-C02-L07 | 6 | Talking About Nationalities | 33 |
| A1-C02-L04 | 7 | Talking About Another Person (replaces the legacy lesson) | 23 |
| A1-C02-L09 | 8 | Introducing a Group (with Milestone 2, unscored) | 30 |

**What is in this folder:**
- **Package:** `source/`, ChatGPT's package as received. Its SHA-256 sums were verified on arrival. `BATCH_B_DESIGN.json` is the controlling specification.
- **Scripts:**
  - `author_c02_batch_b.py` translates the design into `lc-lesson/0.2`. It reads the backup taken before this batch, so a rerun gives the same result.
  - `build_c02b_tests.py` builds the answer tests. It only adds entries; existing ones are asserted unchanged.
- **Records in `staging/`:**
  - the imported files;
  - `ADDED.json`: every addition or adaptation beyond a literal translation;
  - `MIGRATION.json`: the legacy L04 check.
- **Evidence:** `TEST_LIMITATIONS.json`, the validation results in `validation-2026-11-29/` and the before/after sheets for L04 in `before-after/`.
- **Backup:** `00-project/backups/2026-11-29-before-c02-batch-b/` (chapter, legacy L04, tests, image manifest, with sums).

**Not touched:**
- the accepted Chapter 1 snapshot and its lessons;
- the accepted Batch A lessons and their test cases (both snapshot checks pass);
- both frozen reference lessons;
- the checkpoint and the later Chapter 2 lessons;
- the main app, its databases, import pipeline and worktrees;
- AI services and final artwork.

## 1. How the design was adapted

The design JSON was translated, never imported, into the documented contract (`SCREEN_TYPES.md`, `LESSON_FORMAT.md`):
- **Screens:** screen ids, order, types, targets, prompts, options, feedback, audio lines and Arabic are as designed.
- **Design-only fields:** `evidence`, `first_attempt`, `audio_gate`, `pronunciation_focus`, `required_labels` and the like went into contract fields where one exists, otherwise into the screen's `authoring_note`.
- **Every adaptation** is listed in `staging/ADDED.json` (35 entries). The main ones:
  - **Answer patterns:** the design's literal forms were consolidated into patterns covering every listed form, such as `No, (we aren't|we're not|we are not) [teachers]. (We're|We are) students.`. Natural equivalents were added only where they keep the required move: "What's your nationality?", "We're students." as a correction, "No, we aren't teachers. We're students.". Near misses were added for wrong facts, the wrong pronoun, a missing article or plural, and each missing part of a combined move. Combined moves accept either order wherever the design did.
  - **The design's "Yes, we're." near misses** (L08-S15, S24 turn 2) can't be patterns: the matcher expands *we're* to *we are*, so they equal the accepted answer. The preview guard rejects them before matching instead (§3).
  - **Recall cues:** in "ياباني / يابانية", a near miss written as both Arabic forms also matches either form alone.
  - **Nationality cards:** the country pair is in the card label, "Country: Egypt". Sets already show per-card labels, so it stays visible with support text off. It is a word association, not a personal fact (COMPONENT_CONTRACTS `pair_bank` fallback).
  - **Notices:** `pairs` layout for L08-S05 (a student → students; the required meanings شخص واحد / شخصان as labels), L08-S12 (question → group answer) and L04-S22 (full → short form).
  - **L07-S21:** the stressed syllable is highlighted (Japa**nese**, Chi**nese**, I**tal**ian).
  - **Pronunciation screens:** they got the contract's required fields: focus kind and marked text, a near miss, and the neutral "Good. Play the model again and compare." They check words only.
  - **Controlled writing:** the design's `writing_review` became a self-check at the end of the success message, e.g. "Now check it yourself: capital W, capital M, any apostrophe and the full stop." No orthography is assessed.
  - **Guided exchanges:**
    - a required `situation` line ("Role-play: you and Maya arrive at reception.");
    - the per-turn `instruction` and its Arabic from the design;
    - a neutral end message, "You practised the conversation.", which stays true after a skipped line;
    - the closing line as the last partner turn.
  - **Not represented:** the line-level optional translations in scenes, dialogues and explorer lines, plus one example translation. No field holds them, so each affected screen's note records them.

## 2. Component development (changed contract documentation)

### Multi-participant perspective in `pattern_explorer` (proposed; needs owner approval)

This is a backward-compatible extension of the existing `perspective` layout; no new screen type was added. Its contract is documented in `SCREEN_TYPES.md`, `LESSON_FORMAT.md`, `demo/app/src/proposed-screens/README.md` and the checker header.

**Fields:**
- `participants`: 2–4, facts optional (up to 4, with required meanings).
- `groups: [{id, members, facts?}]`.
- `addressee`: one listener, or a list.
- `referent`: who the model is about.

**Rendering:**
- **Groups:** an outlined "Group · مجموعة" box holds the members and their genuinely shared facts.
- **People:** each one is shown with fixed facts and text badges Speaking / Listening / About, carrying their Arabic meanings (يتحدث / يستمع / المتحدث عنه) whatever the support setting.
- **Outlines:** the speaker has a solid outline and the referent a dashed one, so nothing relies on colour.
- **Relation row:** speaker → listeners, then "About: …".
- **Screen readers:** they hear "Maya speaks to Alex about Maya and Mia".
- **Layout:** at 320 px the group box spans the width, with the members two by two.

**Checker rules:**
- **People:** participants are unique and in the cast. Group members are unique participants, each in one group at most. A group fact that a member contradicts is rejected.
- **Models:** addressees are non-empty participants, never the speaker. Referents are participants, and every line is by a participant.
- **Agreement:** with a referent, the speaker's own lines must agree with it. *We* includes the speaker and someone else; *you* means the listeners; *they* means two or more others; *he/she* means one other person; *I* means the speaker.

**Negative test:** 12 broken copies (unknown or empty addressee, speaker as addressee, duplicate members, a contradictory shared fact, *we* without the speaker, *you* not the listeners, an unknown referent, 5 participants, an unknown role field, a role translation without a title, a line by an outsider). All 12 were reported.

**Used in:**
- **L08-S08:** Maya and Mia (group) with Alex: *we* vs plural *you*.
- **L08-S19:** the room check. I added the visitors' group as the referent of both views.
- **L04-S04:** Maya speaks to Alex about Leo, and Leo to Alex about Maya; the speaker and the referent are different people.
- **L09-S19:** four people: member → outsider (*we*), outsider → group (*you*), Maya → Alex about Leo and Mia (*they*).

The two-person form (accepted Batch A, L06-S21 and L03-S28) is unchanged. The checks confirm it still renders its own stage.

### Role card heading and role on `text_input` (proposed; needs owner approval)

- **The problem:** the design asks for every assigned fact set to be labelled "Practice card" (بطاقة تدريبية). Several cards also describe other people ("Name: Maya, Pronoun: she"), which the fixed "Your role" heading would misstate.
- **The fields:**
  - `role.title`, with optional `localizations.ar.title`, replaces the heading.
  - `role` is allowed on `text_input`, so fact-based writing shows the same card.
- **Usage:** every Batch B fact card is headed "Practice card".
- **Nested cards are flattened** to at most 4 short rows:
  - **L04-S28:** "Nora (she): Teacher", "Nora: country, nationality: Italy, Australian", and the same two rows for Eli.
  - **L09-S29:** "Nora (she): role, nationality: Teacher, American", the same row for Emma, and "Country (both): the US".

### Cast

Nora and Eli joined the A1-C02 cast. Nora's entry follows Chapter 1. Eli has the app's existing voice, `eli` in `lessonAudio.ts`. Their briefs say their facts change between practice cards; none is a fixed biography.

### Temporary pictures

The 6 supplied SVGs are in `demo/assets/images/c02-batch-b/`, mapped as 8 temporary image ids (manifest additions only). They contain no text, scripts or links. A missing picture collapses, and the facts and text carry the content.

## 3. Matcher and evidence

- **Guard:** the preview short-answer guard (`tools/short_answer_guard.ts`) already covered *we're*; its code is unchanged.
  - **Rejected:** "Yes, we're.", "Yes we’re" and "Yes, we're. And you?", with "In a short answer, use the full form: Yes, we are.". This is the existing accepted wording; the design's CSV wording, "Use the full form: Yes, we are.", was not adopted.
  - **Passed through:** "Yes, we are." and "Yes, we're students.".
  - **Through the app's matcher alone:** "Yes, we're." is accepted. This is a recorded limitation (`TEST_LIMITATIONS.json`).
  - **Future cases:** the he/she/they bare answers are unit-tested only (L10/L11 own them).
- **Seeds:** all 325 seeds were used.
  - **Matcher seeds:** 275 became real cases. Accept → accept. Reject-or-incomplete → a near miss with the seed's exact feedback, or no match when the feedback is the screen's no-match message. Reject → no match.
  - **UI seeds:** the 50 choice, matching and reorder rows are checked in the browser.
- **Added cases:** 165, covering mixed full and contracted forms, case and punctuation, wrong facts, the wrong pronoun, a missing article or plural, missing parts, the reversed order and polite closings.
- **Turn numbering:** the design's turn *n* is turn index 2*n* − 1 in the lesson.
- **Not claimed:**
  - pronunciation, stress or the this/these sound (perception and rehearsal only);
  - strict spelling or punctuation (the learner checks them);
  - anything from speech beyond its transcript;
  - any evidence from matching except recognition.
- **The browser voice:** the design's `audio_gate` items (stress and this/these perception, every listening item) need human-checked recordings before learners. The browser voice has not been verified.

## 4. Legacy L04 migration

- **Archive:** the live legacy L04 is in `levels/a1/02-pilots/ch02-where-are-you-from/archive/a1_ch2_lesson_04_archived_2026-11-29.json` (also in the backup).
- **Comparison:** its live screen ids and types (S01–S12) match `SCREEN_MIGRATION.csv` exactly, so there is **no discrepancy** from the baseline archive (`staging/MIGRATION.json`).
- **Retained, same purpose, revised content:** S01, S03, S04 (comparison → `pattern_explorer`, "He or she?"), S08, S09, S10 and S11.
- **Retired and not reused:** S02, S05, S06, S07 and S12.
- **Lesson id:** A1-C02-L04 is kept. The before/after sheets compare the retained screens.

## 5. Points for the educational review

These are design questions, recorded here and not changed:
1. **Facts change for recurring names.** Each change is labelled "Practice card", as the design's policy asks, but a learner meets several versions:
   - **Nora:** Australian (L07-S28), from Egypt and Italian (L07-S30, a hidden voice), from Italy and Australian (L04-S28), British (L09-S21/S23), American and from the US (L09-S29).
   - **Mia:** from Egypt (L08-S02), Mexican (L04-S13), Egyptian (L07-S32).
   - **Leo:** from Brazil (L09-S19), from Mexico (L09-S24).
   - **The sharpest case is L09:** S21 shows Eli as American and Daniel as Turkish, and the next screen, S22, says both are Turkish.
2. **L08-S14:** the English prompt "The two visitors are students. Are you students?" doesn't say the learner is in the group. The Arabic says so (أنت ضمن المجموعة).
3. **L08-S05:** the required meaning for *students / teachers* is شخصان ("two people"), while the rule says "two or more".
4. **"About" badge:** المتحدث عنه is my Arabic wording; please confirm it.
5. **L07-S21:** it states the stressed syllables right before S22 asks for them, so S22 checks hearing with the rule just shown.
6. **L09's workload and focus.** About 17 of its 30 screens are mainly about nationality or country words; about 11 practise the lesson's new skill (introducing several people, *these are*, *they*):
   - **The vocabulary block:** the lesson opens with 11 vocabulary screens (S02–S12): three new words, a matching task, three recalls and four recalls of earlier words.
   - **The shared facts** are mostly nationality or country (S21–S24, S27, S29).
   - **The design itself marks the lesson "high workload".**
   - **Possible changes**, which would be a redesign and are not made:
     - move the four earlier-word recalls (S09–S12) into Milestone 2 or a later lesson;
     - spread the three new words through the group scenes;
     - use roles or names for some shared-fact tasks.
7. **The chapter's description** (`can_do`, `learner_goal`, completion) still describes the old scope: where you live, what language you speak. It is outside this batch and unchanged.

## 6. Validation

Details are in `validation-2026-11-29/VALIDATION.md`. All of it is technical evidence.

| Check | Result |
|---|---|
| App validator + proposed-contract checker, A1-C02 | **0 errors** (11 known warnings) |
| App-matcher answer cases | **861/861** (421 existing + 440 new) |
| Preview guard cases | **39/39** |
| New checker rules, negative test | **12/12** faults reported |
| `c02b_checks.mjs` | **594/594** |
| `lesson_checks.mjs` (4 lessons) | **43/43** |
| Batch A regression | `c02_checks` **440/440**, `lesson_checks` **32/32**, accepted snapshot identical |
| Chapter 1 regression | `lx_checks` **233/233**, `checkpoint_checks` **34/34**, `lesson_checks` **49/49**, accepted snapshot identical |
| Reference lessons v1.0 | Unchanged; checks pass |

**Not tested:** recordings, speech recognition, a real screen reader, devices, learners.

## 7. Review packs

`review-packs/A1-C02-L08.zip`, `A1-C02-L07.zip`, `A1-C02-L04.zip` and `A1-C02-L09.zip`. Each has:
- the lesson JSON and Markdown, and the full screenshot sequence;
- this report, `ADDED.json`, `MIGRATION.json` and `TEST_LIMITATIONS.json`;
- the audio manifest and the asset map;
- the validation folder.

The L04 pack also has the before/after sheets.
