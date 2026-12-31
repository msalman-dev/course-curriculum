# Continue LanguaCinema course authoring — new-chat handoff
## 1. Resume a review in a fresh account

Read [the independent review guide](INDEPENDENT-COURSE-REVIEW.md) for the opening prompt and worked probes. Start with [the L05 reconciliation below](#6-reconcile-l05-before-authoring). The December 7 baseline and December 12 follow-up below are historical.

PR #1 merged into master at d8e2c483. Check the current branch, commit, chapter manifest and any newer local changes before authoring. A review pack may be ahead of GitHub. CI cannot grant owner acceptance or permission to merge, deploy or change the app.

Read these live files on the branch under review, not archived or stale copies:
- `AGENTS.md`
- `00-project/WORK_QUEUE.md` (earlier chapters and pending issues; may lag C03)
- `00-project/authoring/README.md`, `LESSON_FORMAT.md`, `SCREEN_TYPES.md`, `TESTING_POLICY.md`
- `00-project/authoring/standards-v2/README.md`, `CONTENT_AUTHORING_GUIDELINES_V2.md`, `LESSON_BRIEF_TEMPLATE.md`, `LESSON_QA_CHECKLIST.md`, and the vocabulary-scope, character-consistency and learning-experience-design amendments
- Current chapter's data and answer tests under `levels/a1/02-pilots/ch03-sharing-your-details/`.
- `00-project/imports/2026-12-05-a1-c03-experience-designs/`: nine design-intake records, integration notes (NUMBERS_NATIVE_INTEGRATION.md, AGE_SPELLING_NATIVE_INTEGRATION.md, CONTACT_NATIVE_INTEGRATION.md, L09-native-integration.md). The old intake README is historical, not current implementation status.
- `00-project/plans/CH03_AUDIO_ONLY_EXCHANGE.md` for the audio-only extension.
Use the latest live contract and native JSON, not the old November authoring ZIP when it conflicts. Inspect real player components for feasibility.

## 2. Course purpose and research
We are building an original A1–C1 English course for a modern language-learning app, LanguaCinema. The syllabus is communicative: what can the learner do? Do not build grammar lectures or disconnected word lists. Review CEFR level, chapter ownership, prerequisites, recycling, vocabulary, grammar, pronunciation, skills and meaningful outcomes. The owner's project instructions specify original level datasets, master reference dataset, CEFR reference dataset and supporting materials for curriculum scope. For A1 lesson pedagogy and activity staging, Cambridge Empower Second Edition A1 Starter is the primary benchmark: inspect the actual Student's Book, Workbook, Teacher's Book, audioscripts and supplementary materials when relevant. Research reputable web examples and other apps (including Busuu) when helpful, but do not clone lesson titles, proprietary sequencing, dialogues, exercises, images or wording. All learner-facing content must be original; distinguish observed reference material from proposed design. Use the project uploads for references, not copyrighted book uploads to the repository. If an exact source is inaccessible, say so; do not pretend to have reviewed it. The L09 benchmark was Empower Unit 2C, printed pp. 20–21 (personal information and form writing); use the relevant source sections for the next lesson.

## 3. Owner's established experience-design preferences
These are defaults learned from actual lesson reviews, applied alongside the live standards, not a mandate to create an identical template for every lesson.
- Define a chapter and its ordered lessons before building them; work on one lesson at a time. Titles are natural, action-based and accurately reflect content. Do not name a numbers-only lesson Numbers in Everyday Life.
- Start with a useful communicative situation, not a vocabulary dump. Make new language accessible before demanding retrieval. Teach only what serves the lesson; distinguish core, recognition/exposure, recycled and optional vocabulary. Do not test unexplained vocabulary or force a learner to memorise irrelevant incidental speaker facts. Record small vocabulary ownership gaps (e.g. pens/notebooks/badges) for a later appropriate lesson rather than derail approved work.
- Use small meaningful sets; avoid ten new numbers in one view or consecutive alphabet grids. Teach the alphabet A–Z in order, with practice between groups. Grouping and screen count follow cognitive load and learning needs, not a fixed quota.
- Each new core question should be explicitly taught and practised before it is required. Do not add related questions, phrases, recordings or grammar merely because they are related. One primary audio control is the default for teaching one expression; a synonym can be recognition-only; use multiple clips only for a clear listening/contrast/interaction objective. No unpractised question audio.
- Prefer real application, active recall, listening discrimination, supported production and meaningful information-gap conversation to trivial matching or repeated recognition. Never make a learner recall a speaker's city/name purely as a memory task. Keep reference cards visible/collapsible when the objective is using information rather than remembering it. No duplicated headings, facts, instructions, cards or needless labels. Use contrast, highlighting, compact cards and dialogue where they improve understanding. Required Arabic meanings remain available; optional guidance translations obey the Arabic toggle. Use clear RTL Arabic and LTR English.
- Hide transcripts/answer-containing translations/board values during genuine listening or dictation until the learner answers, or deliberately requests help. Replays and slow playback when appropriate; mark assistance separately, never as independent success. Typing for transcription; speaking or typing for communication as appropriate. Use natural valid alternatives, targeted near misses, gentle feedback, no arbitrary exact-sentence requirements, and no grading of open production. A bare natural answer may be valid when it fulfils the task (e.g. "No." in a yes/no interaction), but not when the task explicitly needs corrected information.
- Fictional practice profiles, no forced real personal information. Use consistent cast, distinct names, speaker IDs, voices and facts; check earlier lessons and the cast before adding characters. Use reserved example.com/example.org addresses, 07700 900xxx practice numbers and fictional Bellford street addresses for Chapter 3. Avoid real contact data. British spelling. Do not imply every culture has a two-part Western name.
- Use speaking/role-play to accomplish a goal, not just repeat disconnected words. Open-response writing/speaking: hidden model until requested, relevant self-review checklist (up to 5), required watch_for (may be empty), neutral closing; no correct/incorrect grade. Follow current contract for optional Arabic checklist/closing and writing draft handling.
- Visual references (SVGs or HTML mockups) are inspiration for implementers such as Claude, not pixel-perfect specifications. Claude has freedom to use app components and propose better UX; must report contract gaps before implementing. Do not add arbitrary component types or undocumented fields. Missing/deferred art should not create learner-facing placeholders; review asset requirements separately.

## 4. Workflow and approval boundaries
For each lesson:
1. Inspect the current chapter, previous and next lesson scope, relevant Empower pages and useful external examples. Establish precise can-do, language ownership and prerequisites.
2. Propose an original experience design: scenario, exact screen sequence, content, audio purpose, answer behavior, Arabic support, varied exercises, final communicative task; review scope, repetition, progression, cognitive load and skill balance.
3. Build a genuinely interactive standalone HTML prototype for review (not just a static outline), with working examples and meaningful feedback. Where useful include individual SVG visual references for complex screens; avoid requiring a specific pixel layout. Use demonstration audio in a standalone prototype only when needed, clearly distinguished from production audio. In the repository/preview, authored audio scripts + browser voices are the rule; do not commit demo audio binaries or reference books.
4. Review the actual prototype and exercise it; use KEEP / KEEP + IMPROVE / MERGE / MOVE / SPLIT / REMOVE / ADD. Apply the owner's requested changes faithfully, not a different redesign. Report problems and any adaptations. Obtain owner approval of experience before native integration.
5. After approval, read native contract + current player code. Prefer existing components; genuinely new capability needs focused proposal and approval before dependency. Add reusable preview functionality, document schema and test it, if needed. Use lc-lesson/0.2 and lc-chapter/0.2; preserve stable lesson IDs and non-retired screen IDs, archive replaced content, never reuse retired IDs. Update teaching position independently from ID. Add focused matcher and guard/field tests; preserve existing tests. No main app/DB/import-pipeline changes. No unrelated edits to accepted lessons.
6. Commit to active review branch/PR; run policy-appropriate validation and CI; inspect logs rather than trusting green badge. Report actual results, warnings, report-only failures, changes, decisions and limits. Owner manual review is separate from implementation and technical validation. Real browser, Arabic, narrow-width, keyboard, voice and accessibility checks where relevant, per live testing policy. Avoid rerunning costly full browser suites on every content-only change: chapter/regression gates are defined in TESTING_POLICY.md. No acceptance snapshot until explicitly approved. Changes to accepted content require a new version; never overwrite old snapshots.
7. Update this handoff (or successor) with current branch/head, exact files, statuses, owner decisions, tests, limitations and next step after meaningful milestones. Keep the repository self-contained so future chats can recover context.

## 5. Chapter 3 historical baseline at 91ba43d6
Directory: `levels/a1/02-pilots/ch03-sharing-your-details/`
Manifest: `data/a1_ch3_chapter.json`
All 12 positions now exist in the live review branch. Ten redesigned lessons are implemented (193 activities); positions 11 and 12 are legacy placeholders in the sense of existing legacy content, not new approved designs. The first ten are not all formally accepted or deployed.

| Position | Stable ID | Title | Activities | Status |
|---:|---|---|---:|---|
| 1 | A1-C03-L02 | Your First Numbers | 23 | Native review candidate |
| 2 | A1-C03-L08 | More Numbers | 18 | Native review candidate (11–20; class supplies) |
| 3 | A1-C03-L11 | Numbers up to 100 | 18 | Native review candidate (21–100; formation/pronunciation) |
| 4 | A1-C03-L12 | Numbers in Everyday Life | 11 | Native review candidate (bus, prices, room numbers) |
| 5 | A1-C03-L01 | Talking About Your Age | 13 | Native review candidate; How old are you? explicitly taught |
| 6 | A1-C03-L07 | Spelling Your Name | 27 | Native review candidate; alphabetical groups + immediate practice |
| 7 | A1-C03-L03 | Giving Your Phone Number | 22 | Native review candidate |
| 8 | A1-C03-L04 | Sharing Your Email Address | 22 | Native review candidate |
| 9 | A1-C03-L10 | Giving Your Address | 22 | Native review candidate |
| 10 | A1-C03-L09 | Completing a Personal Information Form | 17 | v1.1 owner-approved design, native review candidate |
| 11 | A1-C03-L05 | Signing Up for a Class (planned; current native title Signing Up with Your Details) | 8 legacy | Legacy baseline only. See section 6 |
| 12 | A1-C03-L06 | Chapter Checkpoint (current Checkpoint: Sharing Your Details) | 8 legacy | Redesign after L05 |

All 12 native files + manifest were inspected at the baseline commit. The current chapter can-do: ask for and give simple personal details including spelling, age, phone, email, simple address, and check misunderstandings.

### Latest lesson: L09 — do not redo
The last reviewed experience v1.1 is already implemented: `data/a1_ch3_lesson_09_form.json`; integration note `00-project/imports/2026-12-05-a1-c03-experience-designs/L09-native-integration.md`.
Owner wanted less clutter and criticised three audio players for last name / surname / question. Final design: first name, last name, full name = core, surname recognition only; form/complete a form supporting; all other personal details recycled. One audio per vocabulary teaching screen, no question audio. Move asking first/last/full name to L05 if useful. Explicit immediate full-name practice; meaningful missing-field check; deduplicated reference cards; correct a swapped name; two listening fields at a time; assemble the recorded contact sheet; final reference-card form. 17 activities, 10 authored audio scripts. Native uses existing highlight rendering and compact labelled text where exact prototype paper-card styling isn't available. New reusable `form_completion` preview component: `demo/app/src/proposed-screens/FormCompletionView.tsx`; matching logic `tools/form_matching.ts` and preview `formMatching.ts`; inspect current contracts for fields. Correct fields locked, errors correctable, hidden listening answers, explicit assisted completion, session-only records, no grading. The original v1.1 HTML was not recoverable in this handoff session; the native JSON and integration note preserve its content and implementation. Do not reconstruct the prototype unless necessary for a specific review.

### Validation (verified, not a promise of acceptance)
Latest checked content CI: https://github.com/msalman-dev/course-curriculum/actions/runs/47574512492 (baseline 91ba43d).
- Chapter 3: zero validator errors, 17 warnings; 392 app matcher cases and 154 form field tests passed; proposed fields clean.
- Preview build passed. Deploy skipped (PR; Pages publishes master). Download the latest build artifact via Actions if reviewing before merge.
- Report-only snapshot check: Chapter 1, C02-L12 and C02-L13 passed; three existing C02 batch snapshots failed (A v1.0, A v1.1, B v1.0). Do not hide these under overall green CI. AGENTS/WORK_QUEUE document focused C02 revisions and pending new snapshots; investigate/resolve with owner rather than overwrite historical snapshots.
- Chapter 3 warnings: four missing character reference images, six spelling-audio mismatches, six email-audio mismatches and one legacy checkpoint retry target without trigger. Check actual pronunciation. Native browser playthrough, real phones/keyboard, real audio and screen reader/learner testing not yet verified for L09 and new engine components. Prototype v1.1 was previously reported tested with simulated playback; that is not native runtime acceptance.
- Existing audio-only guided_exchange capability is opt-in, with typed transcription and deferred board reveal. Real audio/playback failure/Arabic and mobile behavior need native review. Exact contact matching has limitations (enumerated formats, edge punctuation); inspect tests and do not overclaim.

## 6. Reconcile L05 before authoring

December 31 review record for **A1-C03-L05, position 11**. The stable ID differs from the display position.

| Evidence | What it establishes |
| --- | --- |
| GitHub master at d8e2c483 | `levels/a1/02-pilots/ch03-sharing-your-details/data/a1_ch3_lesson_05_signing_up.json` contains S01–S08. PR #1 did not deliver the newer candidate. |
| Supplied review JSON, inspected separately | “Signing Up for a Class” has S09–S35, including the fixed-order desk S33 (15 turns) and registration S34 (20 turns). Keep generated packs outside Git. |
| Latest author report | The corrected candidate was uncommitted and awaiting owner review. Reported 294 L05 and 686 chapter answer cases passing. No independent rerun here. Simulated audio exposed the two issues below. |

1. Ask the implementer to identify the local branch, HEAD, working changes and matching tests. Compare the candidate with the current remote. If only the legacy file is available, request a fresh text pack or candidate branch. Preserve local work and avoid regenerating L05.
2. Check S33 when visible-line playback never returns. The reported freeze needs a recovery path that keeps notes and allows the next question. Check S34 with playback errors. Revealing text reportedly skipped all ten replies. Preserve the chance to reply with support and make the final summary reflect actual attempts. Verify demo and app separately. Seek owner approval before a shared player change.
3. Owner playthrough remains pending. Check the interrupted question, Reid, letter names, email, keyboard and Arabic help on a phone. Record what was heard. Simulated playback only tests control flow.
4. Record the owner decision and any unresolved risks here. Once L05 is settled, review the L06 checkpoint at position 12 against the whole chapter. Use unfamiliar details and test an exchange with a misunderstanding. Check prerequisites before scoring. Keep free-order collection as a separate proposal.

## 7. Earlier pending work — not today's scope
Chapter 1 accepted snapshot is frozen. Chapter 2 still has pending focused revision/acceptance and checkpoint work: location questions (singular into L03, plural into L08) were moved in a focused revision per AGENTS, awaiting owner acceptance/new Batch A v1.2 and Batch B v1.1 snapshots; L10/L11 manual acceptance, real-device keyboard check for L13, L05 checkpoint and chapter regression remain pending as documented in live WORK_QUEUE. Do not silently change them while finishing Chapter 3. Final artwork, production voices, learner tests and main app integration remain separate. Optional vocabulary explorer is a future feature, not a core lesson vocabulary dump.

## 12 December follow-up — L09
Final educational/native source review: `00-project/imports/2026-12-05-a1-c03-experience-designs/L09-final-review.md`. Retained all 17 screens; restored the approved optional Arabic note on S07 only (v1.1.1 review candidate). Latest verified pre-edit CI run 47816919833 passed L09 validation and C03 matcher/form tests; three C02 report-only snapshot failures remain. Owner playthrough and fresh CI for the tiny content edit are the remaining acceptance gates. No merge/deployment. See section 6 for subsequent L05 work.
