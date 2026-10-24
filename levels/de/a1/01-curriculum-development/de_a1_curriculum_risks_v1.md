# German A1 Curriculum Risks and Quality Audit v1

**Status:** DRAFT v1, correction pass 1 applied · **Scope:** curriculum risks (§1), platform blockers that limit the curriculum (§2), quality audit (§3), decisions (§4). Platform readiness: `de_a1_platform_readiness_checklist_v1.md`.

---

## 1. Curriculum risks

| ID | Risk | Likelihood | Impact | Mitigation | Trade-off |
|---|---|---|---|---|---|
| R-C1 | **Gender overload.** About 146 cap-counted gendered core nouns, plus about 20 predictable compounds; learners fail articles in production | High | Medium | Hard cap of ≤4 new gendered nouns per teaching lesson, enforced in the chapter map with per-lesson allocations (Ch11 cut from 18 to 12, Ch14 from 16 to 10, Ch23 from 14 to 9). Natural gender first (Ch6). Colour cue always with article text (A5). Wrong-article policy per **A8** | Accepting wrong articles raises Can-Do scores; rejecting them traps learners. A8 resolves it: a support event, and it blocks only *unsupported* mastery where articles are the chapter target. |
| R-C2 | **Accusative introduced too early** (Ch6) | Medium | Medium | Masculine-only change; natural gender; heavy recycling in 7, 11–14 | The alternative (delay to Ch12) means Ch6 and Ch7 learners produce *Ich habe ein Bruder* uncorrected for 5 chapters. |
| R-C3 | **Register errors penalise communication** | Medium | Medium | Per **A8**: a wrong register is a near miss / support event. Where register is the chapter's explicit target (Ch1, and the register-switch checkpoints in 17 and 20), it blocks unsupported mastery (Can-Do 3) until corrected, but never fails an otherwise successful Can-Do | Some teachers treat *du* to a doctor as a real error. At A1 it is intelligible, so a support event is the right weight. |
| R-C4 | **Dative chunks without a system** produce over-generalised errors later | Medium | Low at A1 | Chunk-only acceptance, near misses for common wrong forms, explicit A2 dative unit that re-analyses the chunks | Learners can't create new dative phrases at A1. That is acceptable at this level. |
| R-C5 | **Perfekt scope creep** in Ch25 | Medium | Medium | **A4 approved**: closed set of 8 chunks in Ch25, plus *verloren* in Ch28 (9 total). No participle formation, no haben/sein rule. Validator-checkable `allowed_language`. Checkpoint requires *war* plus one chunk | Ch25 is thinner than English EN 24. Accepted. |
| R-C6 | **Lesson count** (~160 provisional) is above English | Medium | Medium (production cost, learner time) | **A2**: 29 chapters approved as the working map; lesson counts provisional until the pilots are play-tested. No filler lessons. The vocabulary cuts in this pass were absorbed without adding lessons. If trimming is needed: Ch20 into Ch18 first | Trimming cuts recycling time for months (needed for Ch22). |
| R-C7 | **Informal time trap** (*halb drei*) | High | Low | Receptive mastery only; critical listening item in Ch9 | — |
| R-C8 | **Checkpoint replay** (English's #1 defect) | High unless enforced | High | Every chapter record already names a different checkpoint scenario. **Proposal:** a validator rule that flags any checkpoint learner model answer identical to one in the same chapter's practice scenario. | — |
| R-C9 | **Vocabulary thinning after Ch7** (English #7 defect) | Medium | Medium | Per-chapter lexical budget names gendered-noun counts. Rule: any lesson with ≥3 new gendered nouns must contain at least one `language_card` with an image. | More images to produce. |
| R-C10 | **D-A-CH variation** confuses learners | Low | Low | Productive German Standard German only; regional greetings receptive in Ch1; no Austrian or Swiss vocabulary in core | Austrian and Swiss learners are under-served. Acceptable for A1. |
| R-C11 | **Ch3 numbers chapter dropped or shortened in lesson design** (as happened in English C03) | Medium | High (9 chapters depend on it) | Dependency table lists Ch3 as the hardest prerequisite in the course; lesson-design check | — |
| R-C12 | **Separable + modal combination** (*Ich muss früh aufstehen*) appears naturally in Ch22–23 dialogue | Medium | Low | Allowed in character lines (receptive); learner productive answers avoid it or accept it | — |

## 2. Platform blockers (must be solved before German lessons can be imported)

Tracked as a scheduled checklist in **`de_a1_platform_readiness_checklist_v1.md`**. **No German lesson JSON is generated until every item there is implemented or explicitly scheduled as a prerequisite of the pilot that needs it.**

These are not curriculum decisions, but they determine whether the curriculum can be delivered as designed. All were found by inspecting the current code.

| ID | Blocker | Evidence | Severity | Needed change |
|---|---|---|---|---|
| **R-P1** | **German IDs would overwrite English content.** Chapter, lesson and screen IDs (`A1-C01-L01-S01`) carry no language. `external_id` indexes are globally unique, and the importer upserts on them. | `server/src/modules/course-content/lcContent.import.ts` (~L91, 105, 168); `tree-node.model.ts:55`, `tree-row.model.ts:45`, `lessonScreen.model.ts:24`; ID regexes in `lcContent.validate.ts:57-68` | **BLOCKER** | Either a language prefix in IDs (`DE-A1-C01-L01-S01`, image `de-a1-c01-l01-s01-…`, scenario `DE-A1-C01-AI-01`), which needs regex and importer changes, or `external_id` scoped to the course tree. **Approval item A1.** |
| R-P2 | **Matcher ignores case and has no umlaut fallback.** It cannot grade noun capitalisation or *Sie / sie*. There is no `ae / oe / ue / ss` equivalence and no Unicode NFC normalisation (decomposed ü fails). | `answerPattern.ts:131-142, 233` | High | Add NFC normalisation; a per-language equivalence (`ä ↔ ae`, `ß ↔ ss`) for typed input, accepted with a gentle note; an opt-in `case_sensitive` flag for writing screens (Ch4, Ch26). |
| R-P3 | **Slots are English.** `NOT_A_NAME / PLACE / LANGUAGE` stop-word lists, `PLACE_LINKS`, `LANGUAGE_LINKS = ['and','or']`, English `NUMBER_WORDS` (*fünfundzwanzig* fails `{age}`), `at / dot` in e-mail, English `SLOT_SAMPLES`. | `answerPattern.ts:89-124, 238, 253-258, 288` | High | Per-language slot configuration. German `{place}` needs *aus / in / nach* links and article countries; `{age}` needs German number words, including inverted forms. |
| R-P4 | **English contraction table is on by default and collides with German.** `im` expands to "i am", which breaks `{place}` next to *im*. German contractions (*geht's, gibt's, zum, ins*) aren't handled. | `answerPattern.ts:64-86` | High | Per-language contraction tables. For German, disable expansion and accept *geht's / geht es* via alternation. |
| R-P5 | **Speech recognition is fixed to `en-GB`.** | `AnswerInput.tsx:18`, `hooks/useSpeechRecognition.ts:40` | **BLOCKER** for speaking screens | Use the course language (the pattern already exists in `StudyCardRunner`). |
| R-P6 | **TTS voices are English and keyed by character id with no language scope.** An unknown character falls back to the en-GB narrator. | `lessonAudio.ts:8-19` | **BLOCKER** for audio | German voice map (edge-tts `de-DE-*`), scoped by course. |
| R-P7 | **Display formatting is English.** Speaker names come from the capitalised id (no umlauts: `juergen` → "Juergen"); `partnerNames` joins with "and"; English capitalisation rules for places. | `format.ts`; speaker regex `^[a-z][a-z0-9_]*$` | Medium | A `display_name` per character; localised join; German place capitalisation. |
| R-P8 | **Validator has English-specific checks.** American spellings; English number words in the audio-text check (false warnings for German digits); English "try again" regex; English-only `pronunciation.focus.kind` list. | `lcContent.validate.ts:354-391, 683`; `lcContent.types.ts:33-42` | Medium | Language-aware validator profile; German focus kinds (see pronunciation file §3). |
| R-P9 | **No checkpoint-replay check.** The English #1 defect is still only caught by review. | — | Medium | A new warning: a checkpoint learner model answer equals a practice model answer in the same chapter. |
| R-P10 | **`recycled_language` is required but can be empty.** | validator | Low | Error on integration and checkpoint lessons if empty. |
| R-P11 | **The `recap` screen type has no renderer.** | `CoursePlayer.tsx:336-390` | Low | Fix before use, or don't author `recap` screens. |

**UI language:** the learner-facing interface strings (*Not quite. Try again.*, *Your turn*) are English. That is fine if the German course is for English speakers. **Decision A6 (§4.2: English for the pilots; localisable support language later)** decides the learner's interface or support language. The project already stores EN + AR translations in the vocab seed, so the support language may be Arabic for some learners.

## 3. Quality audit

| Dimension | Verdict | Notes / trade-offs |
|---|---|---|
| **CEFR suitability** | PASS | All can-dos fit A1 "highly predictable, everyday, with support" descriptors. Ch25 is borderline (see R-C5). Ch27 is the top of A1 and acceptable with partner support. |
| **German-specific progression** | PASS | Gender → accusative → word order → modals → separable verbs is sequenced by need. See grammar progression §2 and §4. |
| **Prerequisite gaps** | PASS at map level | 16 risky points checked (prerequisites file §3). Correction pass 1 fixed 4 of them: number scope above 100, *verloren* not being in the Ch25 set, new language appearing in integration lessons (Ch7, Ch27), and *die Straße* duplicated in Ch4 and Ch15. Must be re-checked at lesson level. |
| **Unnecessary grammar load** | PASS with notes | Possible over-reach: *ihr* productive in Ch22 (limited to 2 questions); ordinals in Ch22 (needed); *gefällt mir* (chunk). All justified by need. |
| **Duplicate chapters** | WATCH | Ch12 Café / Ch13 Groceries / Ch21 Clothes share transaction moves (greet → ask → price → pay). Each adds distinct language: *möchten* and paying / quantities and *hätte gern* / *den* and *gefällt*. Ch9 Time and Ch22 Plans share time phrases by design (recycling). |
| **Vocabulary overload** | PASS after correction | The cap of ≤4 new gendered nouns per teaching lesson now holds in every chapter, with per-lesson allocations in the chapter map. Cuts: Ch11 18 → 12, Ch14 16 → 10, Ch23 14 → 9; Ch15, 16, 21 redistributed. Integration lessons introduce no new core (Ch7 and Ch27 corrected). |
| **du / Sie sequencing** | PASS | Both from Ch1; register declared per scenario; register switch used for transfer in 1, 17, 20; scored in 29. **Trade-off:** many A1 books introduce *Sie* first. Starting with both costs a little more in Ch1–2 but avoids a later "unlearn" moment and matches real use (peers say *du* immediately). |
| **Case sequencing** | PASS | Nom → Akk (6) → Akk definite (21); dative as chunks only. |
| **Article / gender load** | WATCH | See R-C1. |
| **Modal / separable sequencing** | PASS | *möchten* (12, chunk bracket) → *können* (19, system) → *wollen / müssen* (22). Separable in 10, expanded in 16 and 22. The modal + separable combination stays receptive. |
| **Pronunciation coverage** | PASS | All requested features mapped (pronunciation file §2). Assessability is limited by speech recognition (R-P5 and pronunciation §3). |
| **Reading / writing balance** | PASS | Reading in every chapter. Writing productive tasks in 2, 4, 6, 7, 10, 11, 13, 14, 17, 18, 20, 22, 23, 25, 26, 28, 29. Ch5, 12, 15, 16, 19, 21 are deliberately low-writing (oral / transactional). |
| **Listening / speaking balance** | PASS | Every chapter has listening with a critical-item candidate. Speaking checkpoint in all except Ch26 (written-chat checkpoint). |
| **Checkpoint measurability** | PASS | Each chapter names a different-content checkpoint scenario and a critical-item candidate; 4–5 scored turns. Relies on R-P2/P3/P4 being fixed so German answers match. |
| **A1 / A2 boundary** | PASS with flagged items | Deferred: *weil*, dative system, adjective declension, comparison, Perfekt system, *werden*, reflexives, *dürfen / sollen*. Borderline items listed in grammar §5. |
| **Real-life usefulness** | PASS | Doctor's appointment, pharmacy, *Zusammen oder getrennt?*, announcements, forms, and emergency numbers are directly useful for life in a German-speaking country. |

## 4. Decisions

### 4.1 Approved working decisions (recorded 2026-10-02)

| # | Decision | Approved setting |
|---|---|---|
| **A1** | ID scheme for German content | **APPROVED.** Language-prefixed IDs, e.g. `DE-A1-C01-L01-S01`, scenario `DE-A1-C01-AI-01`, image `de-a1-c01-l01-s01-…`. Implementation tracked in the platform readiness checklist (PR-1). |
| **A2** | Chapter count and order | **APPROVED as the working map:** 29 chapters. **Lesson counts are provisional** (~160 is an estimate, not a target) until the pilot chapters are built and play-tested. |
| **A3** | Register | **APPROVED.** *du* and *Sie* both productive from Ch1. |
| **A4** | Perfekt | **APPROVED.** Limited chunks only: 8 in Ch25 plus *verloren* in Ch28. No participle-formation system, no haben/sein rule teaching. |
| **A5** | Gender colour cue | **APPROVED only together with visible article text.** Colour is never the sole signal. |
| **A7** | Cast | **APPROVED.** A new German cast with age and role diversity, including at least one natural *Sie* relationship (e.g. an older neighbour, a receptionist or a teacher). |
| **A8** | Wrong article / wrong register | **APPROVED.** Normally a near miss / support event rather than an immediate communicative failure. If the structure is the chapter's **explicit target**, it may prevent unsupported mastery until corrected, but it does not make an otherwise successful Can-Do fail automatically. |
| **A9** | Umlaut fallback | **APPROVED.** `ae / oe / ue / ss` accepted in normal typing, with feedback showing the real spelling. Writing-focused tasks (Ch4, Ch26) may require real German spelling once UI support exists (on-screen umlaut keys). |
| **A10** | Folder location | **APPROVED.** Keep `levels/de/a1/01-curriculum-development/`. |

### 4.2 Decisions locked on 2026-10-02 (before the canonical syllabus)

| # | Decision | Locked setting |
|---|---|---|
| **A6** | Support language | **APPROVED FOR PILOT:** English is the canonical support and UI language for the German Ch1 and Ch6 pilots. **ARCHITECTURE REQUIREMENT:** target language and support language are separate concepts (`target_language = de`, `support_language = user preference`, initially `en` or `ar`). The support language must eventually be localisable independently of the target language. Arabic support is localisation, not a separate German curriculum, and German lesson logic is never duplicated per support language. |
| **L-1** | Noun-load exemption | Compounds of a known head noun and transparent *-in* forms are exempt from the max-4 new gendered nouns cap. They still count toward the general 5–8 new core items if they bring a new productive meaning or form. |
| **L-2** | *ihr* | Receptive from Ch18. Productive only as *Habt ihr Zeit? / Kommt ihr mit?*, introduced in Ch22; the same chunks may recur in 27 and 29. No paradigm drilling; never required for checkpoint success. |
| **L-3** | Ordinal dates | CORE in Ch22. |
| **L-4** | *gefallen* | Fixed lexical chunk in Ch21 (*Das gefällt mir / Wie gefällt Ihnen…?*). No dative analysis. |
| **L-5** | *denn* | EXPOSURE only; never required for productive checkpoint success. |
| **L-6** | *Ich hätte gern…* | Fixed shopping chunk in Ch13. Konjunktiv II is never named or taught. |
| **L-7** | Perfekt | Closed inventory. Ch25: *gemacht, gearbeitet, gekauft, gegessen, gesehen, getroffen, gefahren, gegangen*. Ch28: *verloren* as one fixed phrase. No participle generation, no haben/sein rule. |
| **L-8** | Prerequisite contradictions (chapter map vs prerequisites table) | Ch7: Ch5 is **soft**. Ch13: Ch3 is **hard**. Ch20: hard = Ch3 + Ch10, Ch18 soft. The chapter map has been corrected to match. |

### 4.3 Waiting

_None._ A6 has been moved to 4.2.

### 4.4 Superseded entry

| # | Decision | Status |
|---|---|---|
| ~~A6~~ | ~~Learner support / interface language~~ | Superseded by §4.2 (approved for pilot). |
