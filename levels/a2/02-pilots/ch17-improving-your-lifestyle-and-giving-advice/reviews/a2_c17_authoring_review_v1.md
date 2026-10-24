# A2-C17 Authoring Review v1

**Status:** AUTHORING DRAFT — locally checked; not runtime certified.  
**Canonical source:** English A2 v3 Chapter 17 — *Improving Your Lifestyle and Giving Advice*.  
**Chapter Can-Do:** Explain an everyday problem and give simple, helpful advice with a reason.

## Generated files

- `data/a2_ch17_chapter.json`
- `data/a2_ch17_lesson_01.json` — What's Making You Tired?
- `data/a2_ch17_lesson_02.json` — Giving Useful Advice
- `data/a2_ch17_lesson_03.json` — Offering a Different Idea
- `data/a2_ch17_lesson_04.json` — Making a Healthy Change
- `data/a2_ch17_lesson_05.json` — Helping a Friend Feel Better
- `data/a2_ch17_lesson_06_checkpoint.json` — Finding a Practical Solution
- `EN_A2_C17_LESSON_PREVIEW_v1.md`
- `reviews/a2_c17_authoring_review_v1.md`

## Screen counts and language load

| Lesson | Screens | Newly taught core | Recycled / applied |
|---|---:|---|---|
| L01 | 13 | tired, stressed, not enough rest, energy, busy week, worried | A1 feelings/problem, A2-C03 habits/because |
| L02 | 13 | should, shouldn't, rest, healthy, exercise | L01 tired/stressed, A2-C03 because |
| L03 | 13 | Why don't you ...?, Maybe try ..., instead, short break, I can't do that because ... | L02 should/shouldn't, A2-C12 too/enough |
| L04 | 13 | need to, a small change, a realistic plan, sleep earlier, make time for | L01–L03 |
| L05 | 9 | **none** | L01–L04 and earlier A2 habits |
| L06 | 8 | **none** | L01–L04, A2-C03 and basic A1 wellbeing |
| **Total** | **69** | | |

Notes: Some entries are multiword frames/collocations rather than isolated words. Every teaching lesson remains below the recommended ~5–8 independently taught core items. Recycled items are present in both `target_language.recycled_language` and lesson-level `recycled_language`.

## Screen-type distribution

| Type | Count |
|---|---:|
| lesson_opening | 5 |
| dialogue | 4 |
| choice | 18 |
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
| situation | 1 |
| **Total** | **69** |

Across independent productive screens and scripted learner turns: **58 accepted variants** and **36 near-miss patterns** (including the four unrecorded pronunciation models, which use accepted patterns but `record: false`). The checkpoint has four independent scored items and one scored conversation component, making five scored components/items under the existing architecture.

## Checkpoint evidence and transfer

| Component | Screen/scenario | Weight | Test |
|---|---|---:|---|
| `retrieval` | L06-S04, L06-S06 | 10 | Main problem and suitable recommendation |
| `listening` **(existing runtime name for reading slot)** | L06-S03 | 20 | Critical reading of Maya's diary and availability |
| `language_control` | L06-S05 | 20 | Form a supportive suggestion with reason |
| `can_do` | `A2-C17-AI-02` | 50 | Four required conversational moves, including response to Saturday commitment |

Scoring: `can_do_min = 2`, `other_items_min_percent = 70`, critical screen `A2-C17-L06-S03`; mastery through the conversation component; all four required conversation moves have targeted retry entries. The critical reading item also has a dedicated retry target.

**Practice:** Leo, late study, Wednesday after-class café job, alternate lunch break.  
**Checkpoint:** Maya, late study, Friday report deadline, Saturday family help, alternate Saturday afternoon break.

First accepted/model responses reused verbatim across the two scenarios: **0**. The same communicative chunks necessarily remain accepted; the chapter does not change the core language in the integration or checkpoint.

## Local checks performed

- JSON parsed successfully for all seven `.json` files.
- Exactly six lessons: positions 1–6; 69 unique, sequential screen IDs.
- Every `choice` has exactly one correct answer.
- All `reorder` shuffled tokens exactly match their first correct order.
- All `speaking` / `text_input` / recorded-model `pronunciation` screens contain matcher data; bold full model sentences in `feedback_no_match` are in `accepted`.
- All scripted learner turns have at least three accepted responses, near misses, and accepted primary feedback models.
- All near-miss feedback models for scripted learner turns are accepted.
- All four checkpoint learner moves have retry targets, each focus card is an accepted answer.
- Five scored items/components: 4 independently scored screens + scripted Can-Do; component weights total 100%.
- L05 integration and L06 checkpoint have empty core language inventories.
- Chapter and lesson IDs use A2-C17 consistently. All image briefs use `3:2` and conclude **No text in the image.**
- Original dialogue and lesson content authored for this chapter; not copied from curriculum references.

## Blockers / handoff to Claude Code

1. **Run the real LanguaCinema content validator and parser** for every file. These local checks do not prove schema compatibility.
2. **Check the reading-to-`listening` component mapping**, inherited from previous A2 authoring packages. It is the existing scoring bucket name, but whether a reading critical item is allowed must be verified against the repository implementation.
3. **Run real matcher tests** for contractions, punctuation, optional words and every feedback model; do not assume a static string check is enough.
4. **Generate and listen to audio**, verifying natural stress, weak should, casting and no stray untaught spoken phrases.
5. **Dry-run import then play-through**, testing wrong advice, ignoring the stated scheduling constraint, supported hints, critical failure and targeted recovery to mastery.
6. **Verify official English cast IDs, appearance references and import paths** from the live repo; the chapter uses the same character convention as the earlier A2 packages.
7. **Do not overwrite live A1, the locked A2 syllabus or concurrently edited runtime files.**

**Verdict:** READY FOR REPOSITORY VALIDATION, not yet certified ready for live import. Keep the approved six-lesson chapter and avoid generating additional lessons during this pass.
