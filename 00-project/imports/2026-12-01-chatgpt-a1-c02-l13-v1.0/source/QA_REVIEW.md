# L13 — pre-import quality review

Status: authoring candidate, not a validated or accepted preview snapshot. Approved experience design v1.0; 30 Nov 2026 20-file authoring kit. The ZIP was opened and tested; all 14 manifest hashes matched the files inside the supplied archive. This verifies kit consistency, not access to the live repository.

## Pass 1 — Scope and learning experience
PASS (content review). Chapter position 12, L13 title and exit task agree with architecture v1.1 LESSON_MAP, S06/S07 and AS-011/012. One coherent writing journey: model → conventions → recognition → own profile → revision → recap. No new required vocabulary or grammar. Farah and Hiba are fictional examples, not memorisation targets; Claude reported no name collisions. Recycles origin, roles, my friend, third-person be and nationality. No need for new images, listening tests, speaking tasks or role-play. Nine minutes is a design estimate, not measured duration. Keep pending location-question relocation and checkpoint work separate.

## Pass 2 — Language, consistency and guidance
PASS (content review). Read the final examples as continuous sentences and checked both English and Arabic. Farah is a student from Cairo, Egypt; Hiba is her teacher friend. The Egyptian example is generic, not a nationality inference about Farah. The profile model has four natural sentences. Both I am and I'm are valid. S07 permits any familiar fact, not only student/teacher, and real or fictional details. S03 uses a separate labelled full-stop example (four examples total, as in the SVG) to make the mark visible. S05 explicitly explains equivalence of forms and highlights whole units, following feasibility feedback. S07 checklist includes sentence starts so all taught capitalisation rules are represented. Arabic items correspond one-to-one; optional support stays separate. No invented localisation for recap items or keyword chips: those remain English, unlike the optional concept references. Existing SVGs are illustrative, not a content authority.

## Pass 3 — Answers and evidence
PASS (content review). Read all six options against their exact visible stimuli. S04 only lowercase egypt needs a capital; from and I'm are correct as printed. S06 the first complete thought ends after Egyptian; the remaining options are not valid sentence boundaries. Each option has specific feedback. These exercises assess recognition, not productive spelling. No fixed-string response is present. The matcher answer file is deliberately {}; do not add choice answers or a fictitious open-response accept list. REVIEW_TEST_PLAN.json has six choice cases and ten writing acceptance scenarios, including exact-space and blank-line draft seeds. The open response has no watch_for or look_for detection and does not claim correction. The profile model is identical to S02 and is only offered on request during review. Five optional self-checks distinguish content and writing conventions. Free writing quality and actual revision are not inferred from completion.

## Pass 4 — Exact documented contract and package
PASS (local structural checks). Reopened the new kit, checked SCREEN_TYPES, LESSON_FORMAT, the writing example and applicable amendments; compared the final JSON with the approved design. All eight IDs are unique, S01–S08. All screens unscored/noncritical; no unsupported runtime keys identified by the hand-coded checks. Each of eight narrator audio objects has text parity (seven notice examples, one hidden model). S07 uses AT-12, allow_speech false, keywords, empty watch_for, five checklist items, matching Arabic translations, neutral feedback_done. The six choice options have distinct strings and one correct option per screen. Re-read serialized JSON. 127/127 local checks passed (see VALIDATION.txt). These are independent of the app validator; no matcher tests were applicable. All eleven SVGs parse as XML. The SVGs are not runtime assets; Claude can adapt them to the design system.

## Acceptance checklist (only inspected evidence marked PASS)
| Check | Result / reason |
|---|---|
| Scope, language ownership, sequencing, originality | PASS — reviewed final content and approved brief |
| Recognition and independent writing opportunity | PASS — authored; actual learner performance unmeasured |
| Choice correctness, feedback, no fictional-fact recall | PASS — content review |
| Audio comprehension, pronunciation, matching, role-play, scored checkpoints | NOT APPLICABLE |
| Writing evidence vs grading | PASS — authored no scoring or exact matcher; runtime pending |
| Stable IDs, field set, cast/audio parity | PASS — local checks; live ID check and validator by Claude |
| Arabic required English base cues and five paired translations | PASS — data review; RTL/rendering pending |
| Images / missing media | NOT APPLICABLE — no required artwork |
| Actual optional narrator audio | DEFERRED — human audio check; no listening assessment depends on it |
| Preview validator, snapshot drift, choice and writing tests | DEFERRED — Claude runs Level 2 targeted checks |
| Actual S02/S03/S07 mobile rendering, wrong-answer retries, compare/edit, keyboard-sized viewport | DEFERRED — Claude screenshots/playthrough |
| Real-phone on-screen keyboard | DEFERRED — owner acceptance requirement; do not silently waive |
| Accessibility with real assistive technology and learner testing | DEFERRED — release/learner gate |
| Chapter regression, checkpoint and location relocation | DEFERRED — separate chapter work |
| Permanent profile storage, main app parity, actual learner data | DEFERRED — out of current preview scope |

## Known differences and limitations
- The copied design brief is historical and says writing-only draft retention was unverified. The new contract and Claude's report supersede that limitation for the generic fixture; L13 itself has yet to be played. No permanent save.
- There is no documented optional localisation for keyword chips or recap item arrays; no extra fields added. Arabic support on instructions, rules, checklist and feedback remains. The current contract requires narrator audio for notice examples and the hidden model; all are reading aids, not compulsory listening.
- The visual references are the previously approved inspiration, not a claim that actual screens have been rendered. Content and task behavior are controlling; Claude may choose the production layout.
- The local checker is not a substitute for `validate_with_app.ts` or the proposed checker. No app, browser, real-device or learner test was executed here. Claude's earlier 42/42 applies to his generic fixture, not this lesson.
- No accepted lessons, chapter data, main app, repository, or engine have been changed here.
