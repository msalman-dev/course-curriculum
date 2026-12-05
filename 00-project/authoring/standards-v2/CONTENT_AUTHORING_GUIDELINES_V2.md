# LanguaCinema — Content Authoring Guidelines v2.0

**Date:** 28 November 2026  
**Status:** Proposed operational standard for owner approval; based on accepted reference lessons v1.0.  
**Scope:** Original structured English courses A1–C1; the immediate implementation target is A1 in the standalone preview. Main-app integration is deferred. These guidelines neither authorize additional lessons nor replace approved lesson contracts.

## 1. Authority and workflow

Use the approved curriculum and the current lesson contract as the controlling educational brief. For A1 Unit 1, use the integrated Stage 6C.4 educational specification and approved Stage 7A architecture v1.1. Empower Second Edition Starter is the educational benchmark, not a text to reproduce. Original level datasets and the master/CEFR references provide additional coverage and level guidance; supporting books and Busuu inform gaps, sequencing and digital learning experience. When sources conflict, record the issue and resolve it with the approved syllabus, rather than combining every source's vocabulary into a compulsory list. For subsequent levels use their approved level-specific reference hierarchy and exit outcomes.

The two frozen lessons A1-C01-L01 and A1-C02-L01 are implementation references, not permission to duplicate their examples across the course. The latest SCREEN_TYPES.md and LESSON_FORMAT.md supplied with the 28 November reference packs govern field names, shape and supported preview behaviour. They supersede older drafts on preview capabilities. The deferred app backlog is not a source of currently implemented features. If a pedagogical need cannot be expressed using documented capabilities, flag it, propose a focused preview extension, obtain approval, test and version it before relying on it. Do not silently delete the skill or invent a JSON field.

Authoring sequence: read brief and previous lessons → prepare language/prerequisite ledger → choose original input and activity sequence → author complete screens and response logic → validate and review in preview → revise → freeze approved version → record chapter coverage and recycling. Do not author other lessons until their educational specifications are supplied. Do not edit the main app, create an integration worktree, import production content or change databases during this workflow.

## 2. Learning contract and level suitability

Every teaching lesson has one observable, natural communicative outcome and a short learner-facing promise. Grammar is an enabling system, not the lesson title. Prefer “Checking personal information” over “Verb be: questions”. Include a relevant situation, concrete exit task, and sufficient teaching/practice before the task. One outcome may require more than one screen or learning cycle. Some lessons consolidate existing language and introduce no core vocabulary.

| Level | Expected use | Design emphasis |
|---|---|---|
| A1 | Short, predictable exchanges and simple messages | Small chunks, concrete cues, modelling, gradually reduced support |
| A2 | Connected everyday descriptions, experiences and arrangements | Short sequences, reasons, follow-up, practical problem solving |
| B1 | Independent narratives, opinions and everyday problems | Connected discourse, examples, clarification, manageable unexpected turns |
| B2 | Extended discussion, evaluation and negotiation | Argument, evidence, register, counterarguments and reformulation |
| C1 | Nuanced professional, academic and social communication | Implication, precision, tact, rhetorical control and complex interaction |

These are design orientations, not certified level outcomes. Higher levels must add communicative demands, not merely rarer words. Adapt the following beginner workload defaults to the level and task; do not copy a first-lesson template to B2/C1.

## 3. Language ownership and prerequisite ledger

Before authoring, list every required lexical sense, chunk, construction, pronunciation feature and task operation. Record its first teaching owner, where it is retrieved, expected modality, support and evidence. Distinguish:

- `target_language.core`: new principal productive language in the documented lesson contract. Every item needs explicit teaching and relevant use. Where a curriculum target is receptive only, track that explicitly in the internal ledger rather than treating it as compulsory production.
- `target_language.supporting`: explicitly taught or presented recognition targets/alternatives, e.g. full forms and alternative name statements in C01-L01. Natural correct alternatives can be accepted without requiring every learner to produce all of them.
- `target_language.exposure`: incidental language only. Never silently demand it in a required answer.
- `recycled_language`: reference the earlier lesson ID and language actually used again. An item appearing incidentally is not demonstrated recycling.
- Bounded task language: instructions, labels, names, articles or inflected forms that are supplied or explained for the current task, without introducing an entire grammatical system. Track these internally; do not add undocumented lesson fields.

Validate the actual screen order, not just the lesson dependency graph. Required cues, distractors that need comprehension, role labels, supporting explanations and scripted follow-ups must be intelligible. Provide an Arabic cue, a gloss, a model or a simpler instruction where needed. A role fact can supply a new proper name; this does not mean the learner knows that word independently. Distinguish current location from origin, origin from nationality, role from personal identity. No assumptions from appearance, names, flags or nationality. Explicitly provide facts for controlled tasks.

## 4. Learning rhythm and workload

A typical cycle is encounter → understand → notice → practise → retrieve → communicate → review. It can repeat within a lesson. Use only steps that advance the outcome. A short scene can precede explicit teaching if its meaning is accessible; it must not become an unsupported test. Alternate teaching and response opportunities rather than presenting many passive cards in succession. Rehearse language before unsupported production. End with a meaningful application or a skill-specific exit task and concise recap.

Starting A1 workload guidelines: 3–5 unrelated words, 4–7 closely related lexical targets, 2–4 principal new productive chunks, one principal construction family per lesson. Count distinct senses, required forms and task operations as well as standalone words. These are flexible design heuristics, not CEFR limits. Break a larger coherent set into cycles; review after each. Do not split a communicative objective merely because there are many related forms; split or defer when learners must manage several independent demands. Do not reduce practice to hit a screen-count target. Record estimated duration as an estimate until measured with learners. Count authored screens, presentation containers and learner response opportunities separately.

## 5. Vocabulary acquisition

Teach words with meaning, target audio, useful contextual examples and deliberate retrieval. Teach chunks and collocations with their intended function and sense (e.g. “Nice to meet you” before broader independent uses of meet). Avoid redundant definitions, meaningless example repetition, lengthy notes and decorative images. For each compulsory productive lexical target, plan recognition, cued recall and appropriate contextual use, possibly across linked lessons; document any deferred step and owner. Not every word needs its own full-screen card or its own sentence exercise in the same lesson.

**Context before vocabulary (owner, 1 Dec 2026).** Where the goal is communication, the learner first meets a new word in a comprehensible sentence or short exchange (a story moment, a picture with a line, a short conversation), and only then sees its word card.
- **The card's example** should come from that context, as a complete sentence. Avoid bare fragments such as "A person."
- **Meaning:** the context must be understandable without the picture and audio alone. Give Arabic support, and keep the word's required meaning on its card.
- **New structures in the context** (e.g. *That's Alex. He's a teacher.* before third-person teaching) are supported exposure only, never required production or assessment.
- **Not a screen per word:**
  - one context may introduce several related words;
  - a word already met in a meaningful sentence (for example in the lesson's story scene) needs no extra context screen;
  - don't add screens only to satisfy this principle.
- **First applied:** the C02 focused revision (`00-project/imports/2026-12-01-chatgpt-c02-focused-revision-v1/`): L06 *person*, *class*, *new*, *here*; L03 *right*; L08 *group*.

Use a `language_card` for an individual word requiring attention, and `group.mode: set` for 2–4 related language cards. The documented technical limit is 2–6; use larger sets only with educational justification. A set of countries can be followed by meaning recognition, matching, spoken recall and an origin exchange. Use `phrase_set` with `lead_first: true` when one productive expression should lead and the others are alternatives. Grouping is a presentation decision, not evidence of acquisition.

Use matching to establish relationships efficiently. It is recognition even when all pairs are correct; retain genuine recall with no visible target-language options. Speech-first lexical recall via `speaking` + `cue` + `text_fallback: true` is useful before systematic spelling instruction. A typed fallback provides written retrieval evidence, not spoken evidence. Do not penalize an intended spoken retrieval because of an unverified speech recognizer. For explicitly taught spelling or orthography use purposeful controlled writing or review. Revisit vocabulary in a later lesson using changed contexts, mixed banks and less support. A visible word in a role card can support sentence production but does not test its unaided lexical recall.

## 6. Grammar and pronunciation

Context → model → noticing → concise explanation → controlled use → meaningful communication. Use `notice`, `comparison`, related cards and sentence construction; highlight the exact contrast or replaceable segment, not whole paragraphs. Keep explanations simple and avoid technical metalanguage when unnecessary. Teach full and contracted forms in appropriate contexts, subject perspective and question-response relationships, then accept natural equivalents. Use bounded language before systematic articles, plurals, possessives or other later systems only with clear models. Explicitly distinguish grammar discovery from written conventions. In a notice, use separate labelled examples and visible punctuation highlights for an apostrophe/full stop rather than a tiny isolated colour change.

Select pronunciation features useful for the objective: sounds, contraction perception, syllables, stress, linking, prominence, rhythm, intonation and higher-level discourse delivery. Use listening discrimination where the actual distinction matters; do not let visible transcripts answer auditory questions. Rehearsal should include a trustworthy audio model and a specific focus. Word transcription/matching does not measure acoustic accuracy, intelligibility, stress or accent. Feedback may encourage listening and comparison; it must not claim an acoustic judgment. Accept valid dialect variants when they meet the task; keep a consistent instructional audio model. Audio scripts are not recordings: review real playback, accent, stress, clarity and speed when assets are available.

## 7. Listening, reading, speaking and writing

**Listening:** distinguish models, answer checking, perception and comprehension. Comprehension must require the audio to answer and initially hide answer-bearing transcripts (`choice` with `stimulus.audio`, `transcript_after` as documented). Use fresh, level-appropriate input; vary questions on meaning and relevant facts. For a linked multi-speaker activity keep transcripts hidden until required questions are complete; this capability remains a preview/engineering requirement until implemented and tested. Do not represent multiple independent one-sentence recognition items as a complete conversation-comprehension test.

**Reading:** use original messages, profiles, notices and later longer discourse. Questions must depend on what the text actually states, not a stereotype, memorized model or geography inference. Text comprehension is distinct from vocabulary identification. Supply essential unknown language or defer the task. Move from extracting individual facts to interpretation and comparison appropriate to the level.

**Speaking:** listening/model → rehearsal → substitution → cued production → personalization → guided exchange → transfer, flexibly. Record actual support separately; a personal answer is not automatically independent. Give learners turns that require them to ask, respond, introduce, correct or obtain information, rather than always responding to a character who performs the objective for them. For a genuine information gap do not disclose the partner's answer earlier in the same scenario. A1 is predictable; higher levels introduce disagreement, ambiguity, follow-ups and negotiation where the implemented engine can handle them.

**Writing:** progress from controlled construction and correction to meaningful connected text. Use `text_input` for bounded responses. `open_response` is documented as a proposed preview self-review activity, not verified automatic writing assessment; check it before use. Never grade arbitrary personal composition using a few fixed strings. Meaning, task completion, grammatical control and orthography are separate dimensions. Case/punctuation normalization prevents strong claims about written conventions; use recognition, explicit self-review or a verified strict mode. Profile composition and independent evaluation remain required outcomes to resolve before their owning lessons are accepted. Do not replace a required writing outcome with multiple choice.

## 8. Screen selection and preview contract

These are the documented authoring capabilities, not a new schema. Read the exact type sections in the current SCREEN_TYPES.md before generating JSON.

| Purpose | Preferred existing type / field | Evidence or limitation |
|---|---|---|
| Orient | lesson_opening, situation | No scored answer; short promise and scene |
| Present words | language_card; group.mode set | Individual card identities retained |
| Present alternatives | phrase_set; lead_first | Supporting forms explicitly labelled |
| Discover forms | notice, comparison; highlight, labels | One contrast at a time |
| Understand speech or text | choice with stimulus | Hide audio text before response; 2–4 options |
| Match meanings | matching | Whole-set recognition, not individual recall |
| Construct | reorder, text_input | Controlled form evidence |
| Retrieve orally | speaking with cue | Cue is required; no visible English target |
| Rehearse | pronunciation | Word match/self-comparison, not acoustic evaluation |
| Communicate | speaking, guided_exchange; role | Fixed facts, coherent turn intent |
| Review | recap and completion.recap | Preview recap supported; app renderer deferred |
| Assess | checkpoint_intro, scored tasks, ai_setup/ai_conversation | Scripted, not live AI; verify supported scoring |

Other documented proposed types (reply_choice, open_response, word_forms, listen_first and other extensions) may be considered when educationally justified. Their presence in documentation alone does not mean they are frozen reference-v1.0 capabilities or tested for the relevant use case. Do not introduce them without a targeted preview verification. The approved group modes operate on consecutive screens: same ID/title/mode for the group, 2–6 screens, one contiguous run per group ID; set contains language cards, sequence contains answer screens. No groups in checkpoints under the current contract. Never aggregate child responses into one answer or change identity merely to improve presentation. For sequence groups the shared heading replaces repeated screen titles; use short prompts and prominent cues, not redundant fallback instructions.

`matching` uses left/right arrays of equal size (2–6), unique lowercase IDs, distinct right labels and a complete bijection of pairs. Do not match identical text to itself. Use taught unambiguous meanings. Shuffle both columns without aligned answers; allow undo and formative correction. First-try success requires all pairs correct on the first check. Correct pairs locked on retry do not turn the first attempt into a success. It counts as one recognition answer under the frozen preview design; malformed-pair acceptance in the app remains deferred P0. Do not deploy matching as a scored checkpoint until its assessment behaviour is explicitly approved.

## 9. Language support and accessible presentation

Separate target language (English models/audio/answer patterns), required content (meanings, cues, text stimuli, choices, matching items, role facts) and optional guidance. The current contract is Arabic-supported English, not full multilingual localization. Arabic meanings in `meaning`, Arabic recall cues in `cue: {text, lang: "ar"}`, Arabic options in the base fields and Arabic matching items remain visible even when optional support is off. A choice required meaning cue can be `stimulus: {text: "إيطاليا"}` with a separate English instruction. Teach every required Arabic answer/meaning earlier in the appropriate required content or provide explicit prior-lesson evidence under the checker. Never hide the only solvable cue in optional support. Test both settings.

Use `localizations.ar` only for documented guidance fields (title, subtitle, context, situation, goal, prompt, secondary_text, note, explanation, intro). Do not invent localized feedback or answer fields; brief bilingual lexical relations within meaning/feedback/recap may be required and must render intelligibly, not be concatenated via “ · ” as fake localization. Prefer separate fields whenever supported. Do not translate target text, accepted patterns or target audio. Review Arabic accuracy, direction, mixed-script punctuation and readability. Keep English at the level learners can understand; use concise Arabic scaffolding rather than a second long explanation. Future support-language switching requires translated required semantic stimuli, not just toggling optional Arabic.

## 10. Dialogue, matcher and feedback

Use original characters and situations; maintain canonical character facts or explicitly label fictional role-play identities. Keep essential role facts visible throughout all learner turns via `role.facts` (1–4 label/value facts); do not display complete expected responses in the role card or mission goal. Long scenario details may collapse. A supplied fact is not a hint to the grammatical construction. Use scripted fixed-intent branches; if different accepted intentions require different next turns, implement and test the branches or constrain the task. `ai_conversation` is scripted under the current contract; do not describe it as an unconstrained live AI conversation.

Read the matcher documentation and test actual responses. Patterns use `(a|b)`, `[optional words]`, and documented slots `{name}`, `{place}`, `{language}`, `{age}`, `{phone}`, `{email}`. Case and punctuation are ignored; do not use punctuation as an answer distinction in normalized matching or `[,]` as optional syntax. Explicitly include taught contraction alternatives not normalized (including `name's` vs `name is`, and documented I've/haven't/hasn't/didn't). Use `contraction_sensitive` only for a documented and tested contrast; listening choices can distinguish full/short forms without semantic-normalization ambiguity. Fixed facts require explicit accepted values, not a permissive slot. Slots cannot verify a real name, country or fact. A broad accepted pattern may shadow a near miss; test positive, negative and overlap cases. A model answer suggested by feedback must actually be accepted. For choice each option gets contextual feedback; for pattern-based responses supply at least one meaningful near miss and a valid fallback as specified by the type. No invented near-miss field on a choice or matching screen.

Feedback is short, warm and actionable. “Remember to include from.” or “Check your role card: Japan.” rather than technical terms like pattern/matcher. Correct valid replies consistently; do not treat a grammatically correct alternative as wrong unless the stated task genuinely requires a particular form. In formative practice give a cue before a full model where possible; an answer after a model is supported evidence. For a scored one-try item explain the error without promising another attempt. Typed fallback must not be described as spoken or pronunciation success. A generic success message must apply to all accepted variants; orthography self-review is not a strict grade.

## 11. Assessment, progress and recycling

Teaching lessons are formative; `scored`/`critical` true only in checkpoints. Use exit tasks to observe progress, not new compulsory tests for every small activity. At chapter level map each core can-do to a suitable representative task, including necessary learner moves, new stimuli, input modality, support, retry and remediation. The current 10/20/20/50 checkpoint split is a provisional architecture convention, not a new mandatory weighting. Verify actual checkpoint contracts and scoring before authoring. Recognition is not recall. A strong discrete-item score must not compensate for failure of an essential can-do move. Respect one scored try and existing pass/critical/retry rules. Separate writing evidence, listening comprehension, lexical recall, language control and interaction; do not invent unsupported scoring fields or multi-mission aggregation. If an outcome cannot be measured yet, record the limitation and retain the outcome for verified implementation or review.

Track learning lifecycle: introduced → practised → applied → recycled → expanded → assessed. Do not claim mastery or retention without evidence. First attempt, later retry, actual support, spoken/typed modality and skipped turns need separate records in the future app. The preview can test interaction and show provisional feedback, but server-side progress, XP, time, revision compatibility and replay deduplication are deferred. Never infer actual learner acquisition from test-run accuracy or rapid simulated completion times. Do not remove an essential skill because it cannot yet be automatically scored.

## 12. Audio, images and originality

Each spoken line uses the documented `{text, audio: {text, speaker}}` shape where required. Audio text matches the intended displayed utterance; speaker resolves to chapter cast or narrator. Follow the existing chapter voice registry and British spelling convention. Use original input and examples, not copied reference texts or exercises. Recycle familiar characters and language in new meaningful circumstances; retain explicit fiction vs biography distinctions.

Use illustrations to convey meaning or establish a situation, not merely decorate cards. Image metadata uses documented stable lowercase screen-based IDs, aspect, brief and character references. Reserve numeric IDs for new image-bearing screens when letter suffixes conflict with image validation. Provide accurate reusable country flags and consistent portraits when assets are implemented; do not fabricate visual cues or assess flag knowledge unintentionally. Use text/annotation for grammar. Artwork is currently deferred; a placeholder must not be the sole required stimulus. Keep alternative accessible cues; do not reveal an answer unintentionally in alt text or labels. Record assets and missing-media limitations in a review manifest. Review actual audio and artwork separately before release.

## 13. Authoring files and stable identity

Use `lc-chapter/0.2` and `lc-lesson/0.2` with the current documented preview extensions. Keep one file per lesson and chapter in `levels/<level>/02-pilots/chNN-<slug>/data/`, following LESSON_FORMAT.md naming rules. Stable IDs are separate from display position: preserve existing IDs; new inserted IDs use a documented suffix or a fresh numeric ID as appropriate. Never renumber after sorting. Do not reuse an ID for a materially different task without a migration decision; retain the old definition and record revised content meaning. Chapter lesson order and prerequisites must agree. Final checkpoints retain their identity and occur at the end. Reference v1.0 copies are frozen; new edits require explicit versioning and rationale. Do not regenerate original author scripts that overwrite approved edits without checking their source-of-truth status.

Per lesson: deliver JSON, readable review, language/prerequisite map (can be embedded in review), asset briefs, positive/negative answer cases and validation results. Per chapter: reconcile competency/lexical ownership, skills coverage, prerequisite progression, delayed recycling, checkpoints and outstanding release gaps. An internal traceability file may contain richer metadata; never add undocumented runtime fields for convenience.

## 14. Quality gates: preview acceptance versus release

**Before authoring:** approved scope and lesson brief, language ownership, prior dependencies, stable IDs, known engine contracts.

**Before preview acceptance:** validate with app base validator and preview extension checks; test all new answer cases; rebuild and inspect learner view including support on/off, wrong-answer/hint/retry states, grouped navigation, role facts and final recap. Check actual audio if available, typed and spoken paths as available. Use the frozen reference tests as regressions, not as proof of new answers. Record what was executed, reported or deferred. Suggested documented commands: `node tools/import_lesson.mjs <file.json>` in the standalone authoring environment and `node demo/build_preview.mjs`. Confirm that the importer writes only preview authoring files; no main-app DB import. `tools/check_reference_lessons.sh` is reported by the coding agent; run it in the authoring repository when available. New lessons must have their own tests. Review errors before continuing; do not bypass validation.

**Chapter acceptance:** all core outcomes have meaningful instructional coverage, no unresolved prerequisite or duplicated/omitted ownership, intentional review and assessed can-do moves, original content, documented limitations. Optional stories cannot supply missing essential teaching. New preview capabilities require specific tests and versioned documentation.

**Deferred main-app release gate:** integrate preview contracts, conversion and rendering; fix matching bijection and accuracy deduplication; verify individual attempts, support, modality, progress, rewards, migrations, RTL, mobile and audio; validate real runtime and accessibility. No release claims until executed. Main-app integration is explicitly not a prerequisite for further content authoring in the standalone preview. Review compatibility at a chapter/unit/level milestone chosen by owner; do not start app work automatically.

## 15. Reference use and known boundaries

C01-L01 reference demonstrates a short social objective, grouped greetings, a primary phrase, contraction vs literacy notices, supported then independent-intent production and recap. C02-L01 demonstrates two lexical cycles, matching plus separate recall, auditory and textual comprehension, sentence construction and fixed-role exchange. Neither is a universal screen sequence. The 18/31 authored screen counts are descriptive, not targets. C02 lists I am from [country] as exposure although S04 explicitly presents it; for subsequent lessons classify explicitly presented variants as supporting. This nonblocking metadata observation does not authorize modifying the frozen reference. Some recap/feedback strings deliberately contain short lexical relations in both languages; follow required-content policy and rendering, not mechanical string splitting.

The authoring guidelines are based on actual supplied lesson files and documentation plus approved earlier curriculum and review findings. Actual reference freeze fingerprints and coding agent test scripts were not included in the review packs; local hashes in SOURCE_REGISTER.json fingerprint the supplied copies only. The reported 84 matcher tests and 28 browser tests were not independently executed here. No production release, app changes, new lesson JSON or learner outcome claims are made.
