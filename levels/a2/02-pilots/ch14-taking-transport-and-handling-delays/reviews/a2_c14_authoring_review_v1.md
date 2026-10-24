# English A2 Chapter 14 — Authoring Review v1

**Review status:** Locally consistent authoring draft. Not independently certified by the LanguaCinema repository validator, answer matcher, TTS pipeline or live browser play-through.

## 1. Canonical fit

- **Canonical chapter:** C14 — *Taking Transport and Handling Delays*.
- **Can-Do:** Read journey information, follow a route with changes, and respond to a delay or cancellation.
- **Functions:** check transport information; describe route and transfers; explain delay/cancellation; ask for another service; relay a new departure or stop to a companion.
- **Grammar:** `have to/don't have to` for journey requirements; contextual `can/can't` for permission/possibility; recycled `because/so` and present time forms. No productive future-tense paradigm added.
- **Prerequisites:** A1-C15 transport, A1-C10 time, A2-C13 multi-step directions and repair; A2-C13 remains required before the level's strict linear deployment.
- **Originality:** Original fictional locations, route data, passenger conversations, practice and checkpoint scripts.

## 2. Deliverable counts

| Lesson | Screens | Teaching function | Core new items |
|---|---:|---|---:|
| L01 Finding the Right Service | 13 | timetables, platforms, fares | 6 |
| L02 Explaining the Route | 13 | connections and requirements | 6 |
| L03 When the Service Is Late | 13 | changed announcements and consequence | 5 |
| L04 Changing My Journey | 13 | alternatives and actionable message | 5 (incl. bounded frames) |
| L05 Finding a New Way There | 9 | scripted integration | 0 |
| L06 Handling a Difficult Journey | 8 | transfer checkpoint | 0 |
| **Total** | **69** | | |

**Screen type distribution:** 5 lesson openings, 4 dialogues, 18 choices, 8 language cards, 4 comparisons, 4 notices, 6 reorders, 4 pronunciation tasks, 5 speaking tasks, 5 text-input tasks, 2 Conversation Practice setups, 2 Conversation Practice runs, 1 checkpoint intro, and 1 checkpoint situation.

**Scripted scenarios:** `A2-C14-AI-01` practice (5 required learner moves) and `A2-C14-AI-02` checkpoint (5 required learner moves). These use only existing English cast IDs: Leo, Mia, Alex, Maya.

## 3. Lexical and grammar pacing

- L01: *platform, timetable, departure, fare, single ticket, return ticket*.
- L02: *change trains, get on, get off, connection, have to, don't have to*.
- L03: *delayed, cancelled, announcement, because, so* (linkers recycled from earlier levels/chapters and strengthened here).
- L04: *alternative; Can I take the bus?; The bus leaves at...; We need to...; confirm*. These are functional chunks, not a new modal or tense unit.
- L05 and L06: No new productive/core items; tagged recycling explicitly populated.
- The most demanding speaking task uses a short reason and the new time/stop; the written task uses one or two practical sentences.

## 4. Transfer and checkpoint scoring

**Practice setting:** Brookside → Market Square; cancelled 15:20 train; direct replacement bus 15:35 from stop A, arriving 16:05; relay to Leo.

**Checkpoint setting:** Pine Road → Museum Square; cancelled 14:25 train; replacement 14:40 bus, arriving 15:25; printed stop C **superseded** by spoken stop D; relay to Maya before a 15:40 tour.

The essential change **stop D** is NOT in the checkpoint's written notice/context or learner-facing setup list. It comes from the critical audio; the choice options necessarily include both stop D and the obsolete stop C. The checkpoint scenario's internal `allowed_language` and matcher patterns include D for scoring, but do not substitute for the audio.

Scoring follows the supported planning architecture:

- `retrieval`: S04 + S06, weight 10.
- `listening`: S03, weight 20; the only critical item (audio stimulus).
- `language_control`: S05, weight 20.
- `can_do`: `A2-C14-AI-02`, weight 50.
- Pass at Can-Do ≥ 2 with ≥ 70% of the remaining component score; mastered after independent Can-Do 3.
- Five conversation retry targets plus one listening retry target, with focus models that are accepted by the corresponding turn or choice.

**Practice/assessment replay check:** 0 identical first accepted answers between the two scripted conversations. Same function, new interlocutor/locations/numbers and fresh decisions.

## 5. Automated local tests performed

Using parseable JSON and static assertions (not the live repo):

- 7 JSON files produced: one chapter and six lessons; all parse correctly.
- All six lesson IDs match the chapter record, with unique sequential screen IDs.
- 69 screens; [13, 13, 13, 13, 9, 8] per lesson.
- L05 and L06 have `target_language.core = []`.
- Two unique, correctly linked scenarios; each contains 5 required learner moves.
- Exactly 4 scored screens plus the scored conversation component; exactly one critical screen; component weights total 100.
- 20 productive learner steps including scripted turns, with ≥3 written accepted patterns and ≥2 near-miss patterns each; 40 near misses total.
- 60 complete bold feedback model occurrences are exact entries in corresponding accepted lists.
- Six checkpoint retry entries match their targeted move IDs, with valid accepted focus models.
- Zero identical first-accepted learner model answers between integration and checkpoint.
- All image briefs end with `No text in the image.`

**Local test result:** PASS; no static errors or warnings from the custom checks.

## 6. Remaining live-repository verification and QA risks

1. **Do not claim engine compatibility based on these local tests.** Run the real `content:validate` and dry-run import against the current repo to check schema, allowed focus kinds, slots, screen metadata and score parsing.
2. **Test spoken number normalization**: 17:40 / five forty, 18:10 / six ten, station names and optional contractions. The accepted patterns cover some natural variants but are not exhaustive.
3. **Check checkpoint presentation:** whether the internal scenario `allowed_language` / metadata is accidentally shown on `ai_setup`; it must not reveal stop D before listening.
4. **Check audio-only task**: the `stimulus.audio` must play, with the transcript hidden until after scoring; never silently turn the critical item into text reading.
5. **Check targeted retry + actual Can-Do scoring** using a wrong critical item, wrong bus stop, wrong departure and failed relaying; mastery must remain reachable.
6. **Respect the locked prerequisite dependency on A2-C13** for an orderly course release. This is a self-contained authoring draft, not proof the earlier chapter exists in the app.
7. **Generate and inspect audio/artwork separately.** Image briefs are prompts, not image files. Reference paths are placeholders unless verified in the repository.

## 7. Handoff

**Decision:** READY FOR REPOSITORY VALIDATION — not yet certified for import or play-through.

No chapter or lesson content from other levels was modified. All scripts, travel notices, questions and exercises were newly authored for this chapter.
