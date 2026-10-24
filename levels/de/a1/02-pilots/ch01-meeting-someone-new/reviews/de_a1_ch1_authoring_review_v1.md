# DE-A1-C01 Meeting Someone New — Authoring Review v1

**For:** reviewers approving the German Chapter 1 pilot data before import.
**Date:** 2026-10-02
**Sources:**
- `00-canonical/de_a1_canonical_syllabus_v1_locked.md`
- `02-pilots/ch01-meeting-someone-new/DE_A1_C01_AUTHORING_BRIEF_v1.md` (approved)
- `00-canonical/de_a1_cast_sheet_v1.md`
- `lc-lesson/0.2` / `lc-chapter/0.2` schemas
- German validator and matcher profile

**Status:** validated, QA'd, dry-run imported. **Not imported.**

## 1. Files generated

`levels/de/a1/02-pilots/ch01-meeting-someone-new/data/`:

| File | Content |
|---|---|
| `de_a1_ch1_chapter.json` | chapter `DE-A1-C01`, cast (mateo, lena, demir, brandt), completion |
| `de_a1_ch1_lesson_01.json` | L1 *Hallo!*, 12 screens |
| `de_a1_ch1_lesson_02.json` | L2 *Guten Tag!*, 13 screens |
| `de_a1_ch1_lesson_03.json` | L3 *Wie geht's? Tschüss!*, 12 screens |
| `de_a1_ch1_lesson_04.json` | L4 *One evening, two conversations*, 8 screens; scenarios `DE-A1-C01-AI-01` (du) and `-AI-02` (Sie) embedded, as in the current schema |
| `de_a1_ch1_lesson_05_checkpoint.json` | L5 checkpoint, 7 screens; scenario `DE-A1-C01-AI-03` (Sie, checkpoint) |

No artwork was produced. `reference_image` points to the approved future paths.

## 2. Counts and distributions

**Screens: 52 in total.**

| Type | Count | | Type | Count |
|---|---:|---|---|---:|
| choice | 11 (21%) | | phrase_set | 2 |
| speaking | 8 | | text_input | 2 |
| lesson_opening | 4 | | comparison | 2 |
| pronunciation | 4 (2 listen-only) | | ai_setup / ai_conversation | 3 / 3 |
| dialogue | 3 | | situation, notice, guided_exchange, checkpoint_intro | 1 each |
| language_card | 3 | | reorder | 3 (L2, L4, L5) |

**Productive points: 26** (speaking, text_input, recorded pronunciation, guided-exchange turns, scripted turns).

| Measure | Distribution |
|---|---|
| Accepted patterns per point | 3 → 21 points · 4 → 3 points · 2 → 2 points |
| Near misses per point | 2 → 10 points · 3 → 15 points · 4 → 1 point |

The 2-pattern points are deliberate. L2-S09 repeats the fixed chunk *Guten Tag!*. AI-03 turn 1 is the checkpoint greeting *Guten Abend!* (with *Hallo, guten Abend!* also accepted). Neither has a natural third form inside Ch1 scope, so none was invented.

## 3. Language inventory

| Lesson | New core (`target_language.core`) | Exposure | `recycled_language` |
|---|---|---|---|
| L1 | Hallo! · Ich heiße … · Wie heißt du? · Und du? · Ich bin … | — | — |
| L2 | Guten Tag. · Wie heißen Sie? · Und Sie? · Guten Morgen. · Guten Abend. · Freut mich. · Mein Name ist … | Herr / Frau + surname | Ich heiße … (C01) · Hallo! (C01) |
| L3 | Wie geht's? · Wie geht es Ihnen? · Gut, danke. · Und dir? · Und Ihnen? · Tschüss! · Auf Wiedersehen! | Es geht. · Sehr gut. · Super. | Hallo! · Guten Abend. · du / Sie (C01) |
| L4 | **none** | — | 10 tagged items (all C01) |
| L5 | **none** | — | 7 tagged items (all C01) |

**Regional greetings** (Moin / Servus / Grüß Gott / Grüezi) are not used. The brief keeps them receptive and they weren't needed in any scene.

## 4. Practice vs checkpoint duplicate analysis

| Check | Result |
|---|---|
| L5 character lines identical to L4 lines | **0 / 5** |
| L5 first accepted (model) answers identical to any practice model answer (L2 guided exchange, L4 scenarios) | **0 / 5** |
| PR-15 replay warnings from the validator | **0** |

How the five checkpoint moves differ from practice:
- The person and setting are new: Frau Brandt, the stairwell, evening.
- Brandt's opening is a bare *Guten Abend!* followed by *Wie heißen Sie?*. Herr Demir used *Guten Tag! Wie heißen Sie?* in a single line.
- Practice model answers carry the partner's name (*Freut mich, Lena. / Auf Wiedersehen, Herr Demir!*), while checkpoint models are plain (*Freut mich. / Auf Wiedersehen!*).
- *Danke, gut. Und Ihnen?* in the checkpoint vs *Gut, danke. Und Ihnen?* in practice.

All plain and fixed forms stay accepted everywhere.

## 5. Register audit

| Interaction | Register | Evidence |
|---|---|---|
| L1 Mateo, unnamed classmate | du | Wrong-register near misses (*Und Sie? / Wie heißen Sie?*) on S10 and S11 |
| L2 Herr Demir, unknown adults (text prompts) | Sie | Comparison (*Hallo, Mateo!* vs *Guten Tag, Herr Demir!*), notice with the approved heuristic, capital *Sie*; du near misses on S11, S12, S13 |
| L3 Mateo (du), Herr Demir (Sie) | both | Comparison *Und dir? / Und Ihnen?*; near misses on S07 and S08 |
| L4 AI-01 Mateo + Lena | `register: "du"` | Sie forms are near misses |
| L4 AI-02 Herr Demir | `register: "Sie"` | du forms and *Tschüss* are near misses |
| L5 AI-03 Frau Brandt | `register: "Sie"` | du forms are near misses. The hint is a support event, which caps Can-Do at 2 for that attempt (A8); a targeted retry allows mastery |
| L5 S02 (critical) | — | Recognise Lena's Sie greeting to an older customer **in German**; no English explanation asked for |

The validator's register check confirms there are no other-register forms in any accepted answer.

## 6. Prerequisite and scope audit

- **Scope:** a mechanical scan of every German string the learner hears, reads or is accepted for found nothing outside the Ch1 inventory. The only hits were deliberate near-miss patterns (*Hello*, *Tschuss*) that anticipate learner errors, plus the `(C01)` tag. Fixed during QA: two completion titles with untaught German (*Prima!*, *Ausgezeichnet!*) became *Super!* (receptive in Ch1) and English text.
- **Name order:** every ask-name move comes before that person has given their name.
  - L1: Mateo asks first; the `Und du?` card uses the narrator (*Ich heiße Anna. Und du?*); Mateo's name appears only after the learner asks back.
  - L2: the learner only gives a name to Herr Demir; *Wie heißen Sie? / Und Sie?* are practised with unnamed adults.
  - L4: Lena is unnamed until AI-01. Her earlier appearances are as "a friend" and "Mateo's flatmate".
  - L5: Frau Brandt gives her name only after the learner asks.
- ***Wie geht's?*:** 0 occurrences in L1–L2. In L3–L4 it is used only with people already known (Mateo, Herr Demir, Lena↔Mateo). In L5 it appears only as a wrong option, flagged "first meeting" or "friends only".
- **Untaught German in character lines:** none. All background is in English (`situation`, `context`, prompts), e.g. "Herr Demir is checking names on the course list."
- **Learner-visible slots:** none (validator).
- **Bold models:** every complete bold model in hints and `feedback_no_match` is accepted (validator). Question fragments in lead-ins are written **Und dir**? so they aren't read as models.
- **Learner-facing labels:** all `ai_setup` titles are "Conversation Practice". No learner-facing text says "AI". Conversations are scripted and branch-authored; no LLM is used.

## 7. Checkpoint configuration (L5)

| Item | Setting |
|---|---|
| Scored components | retrieval 10 (S03, S04) · listening 20 (S02, **critical**) · language control 20 (S05 reorder) · Can-Do 50 (AI-03) |
| Pass | `can_do_min: 2`, `other_items_min_percent: 70`, `critical_screens: [S02]` |
| Can-Do conversation | 4 required moves: greet · give name and ask hers · answer and return in Sie · take leave formally. Plus the optional *Freut mich.* |
| Retry targets | 5, all with machine triggers (4 `learner_move` + 1 `critical_screen`). Every focus card is accepted by its target turn (checked with the matcher) |
| Scored feedback | no "try again" / "listen again" |

## 8. Validator output

```text
✔ de_a1_ch1_chapter.json  (0 errors, 4 warnings)
    warning characters[0..3].reference_image: File not found: ../visuals/character-references/<id>/de-a1-c01-char-<id>-sheet.png
✔ de_a1_ch1_lesson_01.json  (0 errors, 0 warnings)
✔ de_a1_ch1_lesson_02.json  (0 errors, 0 warnings)
✔ de_a1_ch1_lesson_03.json  (0 errors, 0 warnings)
✔ de_a1_ch1_lesson_04.json  (0 errors, 0 warnings)
✔ de_a1_ch1_lesson_05_checkpoint.json  (0 errors, 0 warnings)
0 errors, 4 warnings
```

All 4 warnings are the outstanding character reference sheets: expected, and gated.

The first validation run reported 15 errors. Every one was a bolded question fragment in a hint lead-in (e.g. **Und dir?**) being read as an unaccepted model answer. All were fixed by moving the `?` outside the bold.

## 9. Test and QA output

- **Server suite:** 167/167 pass.
- **Matcher probes:** 57/57 realistic learner answers classified as intended (German profile). They cover:
  - own names
  - *heisse / Tschuess* typed with the fallback
  - a decomposed accent
  - wrong register (*Und Sie?* to Mateo, *Und dir?* to Herr Demir and Frau Brandt)
  - missing return questions and bare names
  - *Tschüss* to formal partners
  - *Guten Tag* in the evening
- **Dry-run import** (`--dry-run --no-audio`, nothing written): course `DE-A1` created, chapter `DE-A1-C01`, 5 lessons, 52 screens, 52 lesson items. The English course was untouched.

## 10. Needs human review

1. **The checkpoint's *Wie geht es Ihnen?* comes straight after a first meeting.** This was approved in the brief, as a neighbour's friendly check-in. A native-speaker reviewer should confirm it sounds natural in the audio.
2. **Text-only prompts** (L1-S11, L2-S11, L2-S12) have no partner audio, because those people aren't cast members. Logically sound, but less immersive.
3. **L2-S02:** Mateo answers Herr Demir with his full name, *Ich heiße Mateo Silva.* This is a realistic office detail and is receptive only.
4. **Frau Brandt's multilingual TTS voice:** listen to her lines before import.
5. **Image briefs:** 8 briefs for 3:2 and 1:1 artwork, plus 4 character reference sheets, are still to be produced.
6. **L4 runs two Conversation Practice sessions back to back** (S05–S08). The runtime supports it, but check the pacing in the play-test.

## 11. Import readiness

Ch1 is **ready for import once the external gates pass**:
- the PR-2 manual de-DE microphone test
- the listening check of Frau Brandt's voice
- the character reference sheets, if required before the play-test (they are only warnings for import)

After import: play every lesson end to end with the playthrough tooling, including wrong-register runs, to confirm the path near miss → Can-Do 2 → targeted retry → mastered.
