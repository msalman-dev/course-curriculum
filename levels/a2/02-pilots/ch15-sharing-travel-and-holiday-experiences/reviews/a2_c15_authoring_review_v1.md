# EN-A2-C15 Authoring Review v1

**Chapter:** A2-C15 — Sharing Travel and Holiday Experiences  
**Authority:** English A2 canonical 27-chapter / 149-lesson v3 plan (Chapter 15 entry).  
**Status:** Authoring draft ready for repository validation; **not certified as imported or playable**.

## 1. Authored files

| File | Purpose |
|---|---|
| `data/a2_ch15_chapter.json` | Chapter metadata, cast, completion |
| `data/a2_ch15_lesson_01.json` | Describing a Trip |
| `data/a2_ch15_lesson_02.json` | What Went Wrong? |
| `data/a2_ch15_lesson_03.json` | What Happened in the End? |
| `data/a2_ch15_lesson_04.json` | Asking About Someone's Holiday |
| `data/a2_ch15_lesson_05.json` | Telling My Holiday Story + scripted practice |
| `data/a2_ch15_lesson_06_checkpoint.json` | Sharing a Trip with a Friend + scored transfer |
| `EN_A2_C15_LESSON_PREVIEW_v1.md` | Readable teacher / author preview |

## 2. Scope and sequencing

| Lesson | Screens | New core inventory | Recycled language |
|---|---:|---|---|
| L01 | 13 | journey, luggage, flight, passport, arrive in/at, stayed, comfortable | A2-C05, A2-C06, A2-C14 transport context |
| L02 | 13 | delayed, missed, crowded, because, so | L01 and A2-C14 delays |
| L03 | 13 | at first, then, in the end, but, disappointed, quiet, art gallery | past verbs and L02 cause/result |
| L04 | 13 | How was your trip?; What happened after that?; Why did you ...?; Did you enjoy ...?; That sounds interesting! | L01–L03 and previous past questions |
| L05 | 9 | **none** | all prior chapter skills + A2-C05/C06/C14 |
| L06 | 8 | **none** | all prior chapter skills + A2-C05/C06/C14 |
| **TOTAL** | **69** | | |

*Although* appears **receptively** in L03 (as required by the approved progression), not in the scored productive patterns. Past simple questions use familiar `did` + base verb without extending the grammar beyond the Chapter 15 goal. `Flight` and `passport` are covered in an additional short note so they are not awkwardly forced into the domestic seaside story.

## 3. Screen distribution

| Type | Screens |
|---|---:|
| lesson_opening | 5 |
| dialogue | 3 |
| situation | 3 |
| choice | 17 |
| language_card | 8 |
| comparison | 4 |
| notice | 4 |
| reorder | 6 |
| pronunciation | 4 |
| speaking | 5 |
| text_input | 5 |
| ai_setup | 2 |
| ai_conversation | 2 |
| checkpoint_intro | 1 |
| **Total** | **69** |

All `ai_setup` / `ai_conversation` content is **scripted**, not live LLM conversation. Cast: Mia, Maya, Leo and Alex using the English A1-established cast registry/voice references.

## 4. Conversation and checkpoint transfer

- **Practice (`A2-C15-AI-01`):** Stonebridge, train delayed, missed museum tour, art gallery instead; partner Mia.
- **Checkpoint (`A2-C15-AI-02`):** Willow Bay, coach delayed by rain, missed boat, next boat full, walking route/photos; partner Alex.
- Each conversation asks for five distinct learner moves with **3+ supported model responses** and **2 near misses** per move.
- Their **first accepted learner responses have zero exact repetitions** across the two scenarios. Fixed discourse devices (*because*, *then*, *in the end*) are deliberately recycled.
- Critical checkpoint audio has a fact unavailable in the written situation (next boat full). Transcript remains hidden during the critical question.
- Four on-screen scored screens plus conversation = **five scored components**: retrieval 10%, listening 20%, language control 20%, Can-Do 50%.
- `can_do_min: 2`, `other_items_min_percent: 70`, one critical audio screen, six targeted retry entries including one per required learner move.
- L05/L06 both specify `target_language.core: []` and non-empty recycled language.

## 5. Local QA results

**Passed (local static checks):**

1. All seven JSON files parse; 6 lesson IDs and all 69 screen IDs are unique and sequential.
2. Activity screen shapes use documented fields seen in the existing A2 authoring files.
3. Exactly one correct option in every choice item.
4. Every reorder item uses the same token multiset as its correct answer.
5. Every speaking/text-input screen has at least three accepted variants and two near misses.
6. Both scripted conversations have five required learner moves with multiple accepted options and near misses.
7. **64 occurrences of complete bold feedback model answers** were checked for exact inclusion among the matching accepted responses; all passed.
8. Critical audio dependency, five-component scoring, six retry targets, and practice/checkpoint first-model differences passed local checks.
9. Image briefs end with `No text in the image.`

## 6. Repository verification still needed

- Run the actual LanguaCinema **content validator**, not just JSON/static Python checks.
- Run the actual **matcher tests** on all accepted/near-miss variants, including the five long checkpoint answers. A deterministic matcher may fail valid natural variations that are not enumerated.
- Confirm audio, voice names, image references, pronunciation focus and rendering with the currently deployed client.
- Verify that A2-C14 transport/delay prerequisites have been authored, imported, or otherwise supported before making Chapter 15 available to learners.
- Test **critical listening failure → targeted retry → mastery** in a real play-through.
- Run import `--dry-run` in the actual repository before any real import; verify no existing English records will be overwritten.

No live validator, audio synthesis, importer, or browser play-through was performed in this authoring environment. This is a complete **content draft**, not an engineering sign-off.

## 7. Future card-level review

Later review can refine voice stress, density of some information-rich captions, visual consistency, feedback tone and wider natural accepted paraphrases. No chapter-level syllabus change is recommended.
