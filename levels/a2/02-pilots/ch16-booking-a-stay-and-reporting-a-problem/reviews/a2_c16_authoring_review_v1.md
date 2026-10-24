# English A2 C16 — Authoring Review v1

**Status:** Original full chapter package generated; local static checks PASS; repository validation and end-to-end play-test NOT RUN.

## 1. Canonical alignment

- **Chapter:** `A2-C16` — *Booking a Stay and Reporting a Problem*
- **Can-Do:** Compare accommodation details, request a change, and explain a simple problem politely.
- **Approved sequence:** Choosing the Right Room → Confirming the Booking → Explaining a Room Problem → Getting the Room You Need → Resolving a Booking Problem.
- **Hard prerequisite baseline:** `A1-C23` basic check-in; `A2-C09` service-repair requests; `A2-C11` comparisons.
- **Grammar staging:** *I’d like / Could I / Could you?* and *Is there...?* reused; *should* remains receptive if used at all, not assessed productively. Basic *check in/out* and *included* are introduced as functional language.
- **No curriculum or lesson-count changes.** Content is entirely original and does not reuse source-proprietary scripts.

## 2. File inventory

| Filename | Purpose |
|---|---|
| `data/a2_ch16_chapter.json` | `lc-chapter/0.2` metadata and cast |
| `data/a2_ch16_lesson_01.json` | Room features, comparisons and choice |
| `data/a2_ch16_lesson_02.json` | Booking dates and conditions |
| `data/a2_ch16_lesson_03.json` | Specific room complaints and polite fixes |
| `data/a2_ch16_lesson_04.json` | Scripted hostel reception integration |
| `data/a2_ch16_lesson_05_checkpoint.json` | Fresh guesthouse transfer checkpoint |
| `EN_A2_C16_LESSON_PREVIEW_v1.md` | Learner-facing examples and authoring overview |
| `reviews/a2_c16_authoring_review_v1.md` | This audit and remaining checks |
| `a2_c16_local_checks.json` | Machine-readable local QA report |

## 3. Lesson structure and language

| Lesson | Screens | New core language (introduced) | Recycled language / skill |
|---|---:|---|---|
| L01 | 13 | single/double room; quiet; Wi-Fi; per night; a room with; available | A1 check-in and A2 comparisons/service requests |
| L02 | 13 | booking confirmation; check in; check out; included; two nights; could you confirm | L01 room types/features; dates and time |
| L03 | 13 | too noisy; not clean; towel; key card; does not work; change rooms; could someone bring | L01 suitable-room choices; L02 booking details; A2-C09 complaints |
| L04 | 9 | **None** | All C16 language in hostel key-card repair and booking-services query |
| L05 | 8 | **None** | New booking mismatch + workable change, with C16 language |
| **Total** | **56** | | |

The integration and checkpoint have empty `target_language.core` arrays and nonempty tagged recycled-language arrays. Checkpoint uses a different problem, accommodation provider and solution from practice. The scenario language reuses previously taught A1/A2 structures when naturally needed.

## 4. Screen-type distribution

| Screen type | Count |
|---|---:|
| `lesson_opening` | 4 |
| `dialogue` | 3 |
| `choice` | 14 |
| `language_card` | 6 |
| `comparison` | 3 |
| `notice` | 3 |
| `reorder` | 5 |
| `pronunciation` | 3 |
| `speaking` | 5 |
| `text_input` | 4 |
| `ai_setup` | 2 |
| `ai_conversation` | 2 |
| `checkpoint_intro` | 1 |
| `situation` | 1 |

The learner sees **Conversation Practice**, not unrestricted AI chat. Each of the two authored scenarios has five required learner moves. The chapter introduces small groups of target expressions through context and interleaves input, noticing, comprehension and productive tasks rather than consecutive vocabulary cards.

## 5. Response coverage and local checks

- **Unique/sequential screen IDs:** 56/56, PASS.
- **Independent productive `speaking`/`text_input` screens:** 9, with **27 accepted patterns** and **18 near-miss patterns**.
- **Scripted practice:** 5 required learner turns, each with ≥3 accepted patterns and ≥2 targeted near misses.
- **Scripted checkpoint:** 5 required learner turns, each with ≥3 accepted patterns and ≥2 targeted near misses.
- **Bold complete feedback models:** checked against the corresponding accepted lists for independent productive screens and scripted learner turns, PASS.
- **Reorder:** all tile multisets match a listed correct order, PASS.
- **Choices:** one correct option each, with option-specific feedback, PASS.
- **Dialogue cast/audio fields:** consistency checked for all 20 dialogue/situation lines; scenarios also checked, PASS.
- **Image brief formatting:** `3:2` and every brief ends `No text in the image.`, PASS.
- **No unsupported `recap` screens**, PASS.
- **Practice/checkpoint first-model responses:** 0 exact duplicates.

These are **local Python structural checks**, not the repository validator and not a live matcher simulation. Three variants per prompt still cannot guarantee that every natural English answer is covered.

## 6. Checkpoint transfer and scoring

**Practice at Elm Hostel:** key card fails; reception replaces the card; learner checks breakfast.

**Checkpoint at Willow Guesthouse:** confirmation promises double with Wi-Fi; allocated room is single without Wi-Fi; reception can offer double without Wi-Fi now, or double with Wi-Fi at six. Learner needs Wi-Fi and must agree to wait for a suitable double room.

This tests the same communication functions—read the booking, explain a problem, request a fix and accept an available option—without reusing practice-specific facts or model answers.

- S03 critical reading on fresh two-note comparison.
- S04/S06 retrieval (10% combined).
- S05 language control (20%).
- S03 comprehension, using the engine's existing `listening` component key (20%).
- Scripted Can-Do conversation (50%).
- `can_do_min: 2`, non-Can-Do minimum 70%, one critical item.
- Six targeted retries: critical screen + five scored learner moves. Each conversation retry focus card is a valid accepted model for its move.

**Open engine compatibility check:** the scoring engine may label the 20% comprehension component `listening`. S03 is intentionally a **reading** task using the existing component name. Claude Code must verify it works with `AT-21` reading choices and does not distort progress reporting. Do not silently replace the scoring field.

## 7. Pedagogical review

**KEEP:** clear A2 progression from feature comparisons to confirming details and solving an actual room problem; bounded new phrase load; appropriate reused requests rather than an unnecessary modal-grammar lesson; distinct checkpoint decision that cannot be solved by reciting the practice dialogue.

**KEEP + IMPROVE later:** after live play-through, check the naturalness of spoken-date recognition, the matcher tolerance for contractions (`I'd / I would`, `doesn't / does not`) and booking variants, and polish image/card rhythm if needed. These refinements do not require rebuilding the chapter structure.

## 8. Import readiness and honest limitations

- Local JSON parsed and static checks: **PASS**.
- Live LanguaCinema `content:validate`: **NOT RUN**.
- Live matcher and test suite: **NOT RUN**.
- Real TTS / listening check: **NOT RUN**.
- Dry-run import and DB coexistence: **NOT RUN**.
- Browser play-through with wrong-answer/targeted-retry runs: **NOT RUN**.

**Recommendation:** Ready for **repository validation**, not yet certified for real import or learner release. Verify the critical-reading scoring mapping and every validator warning; repair only genuine engine/content failures before considering the chapter playable.
