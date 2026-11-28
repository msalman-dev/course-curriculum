# Stage 7B.2 — Critical pilot review and revision v1.2

Status: content review candidate, not production-approved. Only C01-L01 and C02-L01 are authored. The 20-lesson approved architecture v1.1 is byte-for-byte unchanged.

## Executive decisions

- Preserve both lesson IDs, all 43 prior pilot screen IDs and all 21 pre-pilot screen types. Two new meaning checks: C01-L01-S13 (name), C02-L01-S29 (Egypt). Seven pilot-only recall screens change from text_input to speaking; version progress before import.
- Move all seven C02 lexical retrievals to speech-first cued recall with typed fallback. This reduces mandatory spelling before C03; it does not eliminate the need for ASR verification or delayed recall.
- Keep the two learning cycles and interleave recognition and retrieval. New total: 16 + 29 screens. Retain 12/18-minute estimates as provisional; actual time and fatigue must be measured.
- Add short Arabic instructional scaffolding and word meaning cues for the existing Arabic-speaking pilot. This is not a global localisation policy. Test bidi, Arabic shaping and screen-reader behaviour.
- C01: make contractions and written conventions explicit, use a fixed name for supported writing and assigned speaking, accept natural partner address and name-form alternatives. C02: remove premature third-person example; make second-set country examples; teach/refresh reciprocal question in contextual input; new role-play partner, fixed learner origin.
- Do not imply pronunciation accuracy, real-world identity validation, orthographic production or independent open conversation from normalized text matches. Core writing later in C02 remains blocked by unverified evaluation.

## Critical language / matcher findings

The current English contraction table expands I’m/im to I am but does not expand name’s to name is (shared answerPattern.ts, blob ac4aaad182a7fa72f8b612226bf9e1001158b6fc). Both name forms are explicitly accepted; optional Maya/Hi prefixes use the documented optional-token syntax. Accepted patterns take precedence over near misses. The free name and place slots are heuristics, not gazetteers or identity verification. The regression suite deliberately records two false accepts as known limitations; those tests must not be interpreted as successful educational outcomes. Fixed learner identities use literal answers. Normalisation ignores case and punctuation; the capitalisation/contraction choices intentionally contrast visually or acoustically distinct options.

## Screen-by-screen review (43 prior screens)

### Pilot 1

**A1-C01-L01-S01 — lesson_opening → lesson_opening** (position 1 → 1)

- Focus: Prerequisites / accessibility. English promise and action labels assume basic literacy; first lesson needs a clear starting cue.
- Revision: Retain English objective; add concise Arabic meaning support to subtitle.
- Evidence: Orientation only.
- Outstanding: Review rendering and learner response.

**A1-C01-L01-S02 — situation → situation** (position 2 → 2)

- Focus: Input / meaning. Natural short dialogue, but the learner encounters I’m without explicit meaning support.
- Revision: Retain dialogue and add a simple contextual Arabic cue.
- Evidence: Supported exposure, not independent listening.
- Outstanding: Review rendering and learner response.

**A1-C01-L01-S03 — language_card → language_card** (position 3 → 3)

- Focus: Vocabulary. Meaning is clear with Arabic gloss; example repeats the word without a new context.
- Revision: Use an addressed greeting in a natural context, without introducing a new construction.
- Evidence: Meaning and sound exposure.
- Outstanding: Review rendering and learner response.

**A1-C01-L01-S04 — language_card → language_card** (position 4 → 4)

- Focus: Vocabulary. Hi and Hello both natural, but distinction in register is not explained.
- Revision: Clarify Hi as a friendly alternative, without rigid formal/informal rules.
- Evidence: Meaning and sound exposure.
- Outstanding: Review rendering and learner response.

**A1-C01-L01-S12 — language_card → language_card** (position 5 → 5)

- Focus: Vocabulary. Blank badge is ambiguous without a meaning check; example uses an alternative name construction.
- Revision: Use the existing gloss and explicitly mark the model as meaning support; add a separate name meaning check.
- Evidence: Word introduction, not recall.
- Outstanding: Review rendering and learner response.

**A1-C01-L01-S05 — choice → choice** (position 6 → 7)

- Focus: Listening. Two alternatives test only sound recognition, not general understanding. Correct feedback generic.
- Revision: Keep focused sound-to-written recognition and give explanatory feedback.
- Evidence: Recognition from audio with visible choices; transcript must be hidden.
- Outstanding: Generate and listen to audio; verify transcript_after and replay.

**A1-C01-L01-S06 — phrase_set → phrase_set** (position 7 → 8)

- Focus: Chunk load / meaning. Three equivalent phrases shown; meaning is only implicit.
- Revision: Show primary form first and one Arabic equivalence; alternatives explicitly recognition only.
- Evidence: Modelled phrase exposure.
- Outstanding: Review rendering and learner response.

**A1-C01-L01-S07 — notice → notice** (position 8 → 9)

- Focus: Literacy / grammar. Capital I/name explained, apostrophe not explicitly explained despite orthography objective.
- Revision: Make apostrophe and final full stop visible, with simple bilingual explanation.
- Evidence: Noticing only; recognition in S07C, no strict production scoring.
- Outstanding: Review rendering and learner response.

**A1-C01-L01-S07A — choice → choice** (position 9 → 10)

- Focus: Listening / pronunciation. Correctly contrasts full and short forms, but source audio has not been generated.
- Revision: Keep contrast; feedback names the heard form, not grammatical correctness.
- Evidence: Auditory form discrimination; no acoustic production score.
- Outstanding: Verify generated full/contracted models are distinct and choices display separately.

**A1-C01-L01-S07B — choice → choice** (position 10 → 11)

- Focus: Listening comprehension. New name is appropriate; Maya and Mia may be hard to distinguish with TTS.
- Revision: Retain contrasting names; simplify prompt and explain answer.
- Evidence: Specific detail from a short new message.
- Outstanding: Listen to model; check names are distinguishable without written transcript.

**A1-C01-L01-S07C — choice → choice** (position 11 → 12)

- Focus: Orthographic recognition. Two capitals tested; source contract also mentions apostrophe. Feedback only reveals answer.
- Revision: Add apostrophe contrast and specific feedback.
- Evidence: Recognition of written form, not typed accuracy.
- Outstanding: Expected normalized-option warning; ensure tapped options remain visually distinct.

**A1-C01-L01-S08 — text_input → text_input** (position 12 → 13)

- Focus: Controlled writing / matcher. Free name slot permits arbitrary name-like strings and mixes personal data with controlled writing.
- Revision: Use a supplied name and a model frame; accept full and alternate forms. Include self-check for capitals/punctuation.
- Evidence: Supported written construction; case, punctuation and apostrophe accuracy not verified by matcher.
- Outstanding: Review rendering and learner response.

**A1-C01-L01-S09 — pronunciation → pronunciation** (position 13 → 14)

- Focus: Pronunciation / honest feedback. Both full and contracted forms accepted although instruction asks same words; rehearsal cannot judge contraction acoustically.
- Revision: Explicitly invite short-form rehearsal; accept both forms as word matches without claiming short-form success.
- Evidence: Rehearsal of a model; not acoustic assessment.
- Outstanding: Review audio and recogniser; confirm feedback does not assert accent quality.

**A1-C01-L01-S10 — speaking → speaking** (position 14 → 15)

- Focus: Speaking / accepted alternatives. Greeting the named partner can naturally include her name; existing accepted patterns reject it.
- Revision: Accept optional partner name; allow supported alternate name form; keep assigned identity literal.
- Evidence: Supported greeting and name; fixed identity checked by patterns.
- Outstanding: Test actual optional-token matcher and ASR; distinguish typed fallback.

**A1-C01-L01-S11 — speaking → speaking** (position 15 → 16)

- Focus: Transfer / matcher. Open name slot is heuristic; prompt is unnecessarily complex for first lesson.
- Revision: Simplify situation and prompt. Keep optional real or invented name, use explicit models for fallback.
- Evidence: Unframed pattern-constrained self-introduction; no actual identity or spontaneous fluency verification.
- Outstanding: Test slot false accepts/rejects; do not equate typing with speech.

### Pilot 2

**A1-C02-L01-S01 — lesson_opening → lesson_opening** (position 1 → 1)

- Focus: Workload / prerequisites. Six country names plus country and one exchange is reasonable only with grouping and support.
- Revision: Use simple objective and Arabic orientation, retain two cycles.
- Evidence: Orientation only.
- Outstanding: Review rendering and learner response.

**A1-C02-L01-S11 — language_card → language_card** (position 2 → 2)

- Focus: Vocabulary / grammar. Egypt is a country introduces third-person be and article before they are taught.
- Revision: Remove sentence example; teach meaning directly with globe and gloss.
- Evidence: Meaning and sound exposure.
- Outstanding: Review rendering and learner response.

**A1-C02-L01-S12 — language_card → language_card** (position 3 → 3)

- Focus: Vocabulary / visual accuracy. Correct gloss and audio script, but unverified generated map could mislead. No sentence example needed before origin chunk.
- Revision: Keep word-only card; use geographically verified map asset brief.
- Evidence: Meaning and spoken form exposure.
- Outstanding: Use verified map silhouette, not unreviewed generated borders; check audio.

**A1-C02-L01-S13 — language_card → language_card** (position 4 → 4)

- Focus: Vocabulary / visual accuracy. Correct gloss and audio script, but unverified generated map could mislead. No sentence example needed before origin chunk.
- Revision: Keep word-only card; use geographically verified map asset brief.
- Evidence: Meaning and spoken form exposure.
- Outstanding: Use verified map silhouette, not unreviewed generated borders; check audio.

**A1-C02-L01-S14 — language_card → language_card** (position 5 → 5)

- Focus: Vocabulary / visual accuracy. Correct gloss and audio script, but unverified generated map could mislead. No sentence example needed before origin chunk.
- Revision: Keep word-only card; use geographically verified map asset brief.
- Evidence: Meaning and spoken form exposure.
- Outstanding: Use verified map silhouette, not unreviewed generated borders; check audio.

**A1-C02-L01-S02 — situation → situation** (position 6 → 6)

- Focus: Input / pragmatics. Dialogue models the question and answer but gives no reciprocal turn or meaning cue.
- Revision: Keep Leo’s Brazil fact; include already taught And you? and Maya’s consistent Egypt reply.
- Evidence: Supported conversation input, not audio-first comprehension.
- Outstanding: Review rendering and learner response.

**A1-C02-L01-S03 — language_card → language_card** (position 7 → 7)

- Focus: Chunk teaching. Example duplicates target with no added meaning beyond gloss.
- Revision: Explicitly mark it as one useful question; no full inversion lesson here.
- Evidence: Chunk exposure.
- Outstanding: Review rendering and learner response.

**A1-C02-L01-S04 — language_card → language_card** (position 8 → 8)

- Focus: Chunk teaching / support. Both forms are appropriate but the answer card only illustrates Brazil.
- Revision: Give a second taught country in example; identify full form as equivalent, not separate mandatory production.
- Evidence: Contextual model; supported substitution.
- Outstanding: Review rendering and learner response.

**A1-C02-L01-S05 — choice → choice** (position 9 → 9)

- Focus: Listening / meaning. Only one first-set comprehension item; generic feedback repeats Arabic option.
- Revision: Keep audio-only sentence, explicitly connect heard word with meaning.
- Evidence: Specific origin detail in a new utterance.
- Outstanding: Verify hidden transcript and playback.

**A1-C02-L01-S18 — text_input → speaking** (position 10 → 13)

- Focus: Vocabulary retrieval / literacy / workload. Typed-only recall conflates word knowledge with spelling before systematic alphabet instruction.
- Revision: Change this new pilot-only screen to speech-first cued recall, with optional typing. Exact lexical target and Arabic meaning cue retained.
- Evidence: Cued spoken-word recognition via ASR or typed recall; not unaided spelling or pronunciation quality.
- Outstanding: Verify single-word ASR, retry and text fallback; review progress version for changed screen type.

**A1-C02-L01-S19 — text_input → speaking** (position 11 → 11)

- Focus: Vocabulary retrieval / literacy / workload. Typed-only recall conflates word knowledge with spelling before systematic alphabet instruction.
- Revision: Change this new pilot-only screen to speech-first cued recall, with optional typing. Exact lexical target and Arabic meaning cue retained.
- Evidence: Cued spoken-word recognition via ASR or typed recall; not unaided spelling or pronunciation quality.
- Outstanding: Verify single-word ASR, retry and text fallback; review progress version for changed screen type.

**A1-C02-L01-S20 — text_input → speaking** (position 12 → 12)

- Focus: Vocabulary retrieval / literacy / workload. Typed-only recall conflates word knowledge with spelling before systematic alphabet instruction.
- Revision: Change this new pilot-only screen to speech-first cued recall, with optional typing. Exact lexical target and Arabic meaning cue retained.
- Evidence: Cued spoken-word recognition via ASR or typed recall; not unaided spelling or pronunciation quality.
- Outstanding: Verify single-word ASR, retry and text fallback; review progress version for changed screen type.

**A1-C02-L01-S15 — language_card → language_card** (position 13 → 14)

- Focus: Vocabulary / contextualization. Second-set cards lack examples even though the origin phrase has already been taught.
- Revision: Add a model sentence using narrator as example voice and verified map brief.
- Evidence: Word and phrase exposure, not a factual claim about narrator.
- Outstanding: Check map asset and audio.

**A1-C02-L01-S16 — language_card → language_card** (position 14 → 15)

- Focus: Vocabulary / contextualization. Second-set cards lack examples even though the origin phrase has already been taught.
- Revision: Add a model sentence using narrator as example voice and verified map brief.
- Evidence: Word and phrase exposure, not a factual claim about narrator.
- Outstanding: Check map asset and audio.

**A1-C02-L01-S17 — language_card → language_card** (position 15 → 16)

- Focus: Vocabulary / contextualization. Second-set cards lack examples even though the origin phrase has already been taught.
- Revision: Add a model sentence using narrator as example voice and verified map brief.
- Evidence: Word and phrase exposure, not a factual claim about narrator.
- Outstanding: Check map asset and audio.

**A1-C02-L01-S21 — choice → choice** (position 16 → 17)

- Focus: Listening / comprehension. One second-set sentence recognition task with predictable generic feedback.
- Revision: Keep Australia as correct, distinguish from other country meanings.
- Evidence: Specific spoken origin detail.
- Outstanding: Verify hidden transcript and clear audio.

**A1-C02-L01-S22 — text_input → speaking** (position 17 → 19)

- Focus: Vocabulary retrieval / literacy / workload. Typed-only recall conflates word knowledge with spelling before systematic alphabet instruction.
- Revision: Change this new pilot-only screen to speech-first cued recall, with optional typing. Exact lexical target and Arabic meaning cue retained.
- Evidence: Cued spoken-word recognition via ASR or typed recall; not unaided spelling or pronunciation quality.
- Outstanding: Verify single-word ASR, retry and text fallback; review progress version for changed screen type.

**A1-C02-L01-S23 — text_input → speaking** (position 18 → 20)

- Focus: Vocabulary retrieval / literacy / workload. Typed-only recall conflates word knowledge with spelling before systematic alphabet instruction.
- Revision: Change this new pilot-only screen to speech-first cued recall, with optional typing. Exact lexical target and Arabic meaning cue retained.
- Evidence: Cued spoken-word recognition via ASR or typed recall; not unaided spelling or pronunciation quality.
- Outstanding: Verify single-word ASR, retry and text fallback; review progress version for changed screen type.

**A1-C02-L01-S24 — text_input → speaking** (position 19 → 22)

- Focus: Vocabulary retrieval / literacy / workload. Typed-only recall conflates word knowledge with spelling before systematic alphabet instruction.
- Revision: Change this new pilot-only screen to speech-first cued recall, with optional typing. Exact lexical target and Arabic meaning cue retained.
- Evidence: Cued spoken-word recognition via ASR or typed recall; not unaided spelling or pronunciation quality.
- Outstanding: Verify single-word ASR, retry and text fallback; review progress version for changed screen type.

**A1-C02-L01-S28 — text_input → speaking** (position 20 → 23)

- Focus: Vocabulary retrieval / literacy / workload. Typed-only recall conflates word knowledge with spelling before systematic alphabet instruction.
- Revision: Change this new pilot-only screen to speech-first cued recall, with optional typing. Exact lexical target and Arabic meaning cue retained.
- Evidence: Cued spoken-word recognition via ASR or typed recall; not unaided spelling or pronunciation quality.
- Outstanding: Verify single-word ASR, retry and text fallback; review progress version for changed screen type.

**A1-C02-L01-S25 — choice → choice** (position 21 → 21)

- Focus: Listening / mixed retrieval. Standalone country listening is useful but was clustered after all typed recalls.
- Revision: Interleave with speech recall; provide word-specific feedback.
- Evidence: Audio meaning recognition, not sentence comprehension.
- Outstanding: Verify audio; vary task order.

**A1-C02-L01-S26 — choice → choice** (position 22 → 18)

- Focus: Lexical meaning. Useful Italy recognition but not interleaved with retrieval.
- Revision: Move earlier in second cycle, simple cue.
- Evidence: Recognition from visible alternatives.
- Outstanding: Review rendering and learner response.

**A1-C02-L01-S27 — choice → choice** (position 23 → 24)

- Focus: Reading. The sentence repeats the visible model Brazil fact; matching country meaning is a weak reading task.
- Revision: Use a new short written message with a taught country, ask for the stated country.
- Evidence: Reading one stated fact, not nationality inference or broader profile comprehension.
- Outstanding: Review rendering and learner response.

**A1-C02-L01-S06 — reorder → reorder** (position 24 → 25)

- Focus: Grammar construction. Task is suitable; feedback only says start with Where.
- Revision: Explain full word order after an error.
- Evidence: Reordering with visible tokens, not independent question recall.
- Outstanding: Review rendering and learner response.

**A1-C02-L01-S07 — pronunciation → pronunciation** (position 25 → 26)

- Focus: Pronunciation. Chunking focus is not visibly marked; expected words feedback is appropriate.
- Revision: Focus on phrase as a whole; clear feedback not acoustic claim.
- Evidence: Rehearsal, not verified rhythm or stress.
- Outstanding: Review actual audio naturalness.

**A1-C02-L01-S08 — speaking → speaking** (position 26 → 27)

- Focus: Personalization / matcher. Broad place slot can accept non-places, and requires no actual country knowledge.
- Revision: Keep optional personal origin, explicitly separate flexible pattern evidence from factual verification. Use specific missing-from feedback; do not pretend near-miss rules can exclude all invalid place-like strings.
- Evidence: Supported construction with flexible place-like slot; cannot verify country or nationality.
- Outstanding: Test slot false accepts/rejects and personalization support for unfamiliar English country names.

**A1-C02-L01-S09 — speaking → speaking** (position 27 → 28)

- Focus: Question retrieval. Ask Leo task is close to final script and instruction uses abstract origin.
- Revision: Ask a different character in a short independent question rehearsal; simplify prompt.
- Evidence: Cued question production, no claim information exchange until reply occurs.
- Outstanding: Review rendering and learner response.

**A1-C02-L01-S10 — guided_exchange → guided_exchange** (position 28 → 29)

- Focus: Communication / fact consistency. Leo’s Brazil is already known from S02; choose-Egypt-or-Japan accepted either, with no persisted choice.
- Revision: New fictional visitor role for Mia; fixed Japan learner card; reveal Italy only after question. Accept a genuine greeting prefix. Add closing acknowledgement model from C01.
- Evidence: Two required constrained moves and an unknown-to-learner role fact; not open AI or fact capture.
- Outstanding: Verify actual turns, support, first-response matching, wrong-country feedback and typed fallback.

## New screens

| ID | Purpose | Evidence |
|---|---|---|
| A1-C01-L01-S13 | Identify the meaning of name | Written word-to-meaning recognition |
| A1-C02-L01-S29 | Identify the meaning of Egypt | Written country-to-meaning recognition |

## Residual risks

- Two additional screens and seven spoken tasks may increase time, even though spelling demand decreases. The design is an experiment; do not infer improved retention until measured.
- The free personalization task may accept invalid place/name-like strings and reject uncommon valid names. This is disclosed in feedback and test cases; consider optional self-check or validated semantic evaluation in later engine work.
- Assets are scripts and briefs only. Actual audio, country map accuracy, artwork, transcript timing, ASR and screen order require runtime validation.
- Actual Joi and shared matcher not executed locally. Local assertions reproduce only a limited subset of the fetched source. Network DNS resolution failed and repository/Joi dependencies are not installed. Actual repository regression runner included. Partial chapter warnings are expected.
- No changes to source repository, database, other lesson content, or stories. The design remains pending pilot approval.
