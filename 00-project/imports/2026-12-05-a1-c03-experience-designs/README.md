# Chapter 3 design intake — 5 December 2026

Owner request: review Giving Your Address again and bring the Chapter 3 work into GitHub. This is a draft integration record, not an acceptance or production import. The live master manifest still has seven lessons, and the preview's validator/matcher and screen contracts are authoritative. No accepted snapshots, frozen reference lessons, app code, chapter manifest or live lesson JSON changed.

## Proposed sequence (stable lesson IDs)

| Position | ID | Title | Design version | Activities | State |
|---:|---|---|---|---|---|
| 1 | A1-C03-L02 | Your First Numbers | v3 | 23 | design prepared; live schema/ID migration pending |
| 2 | A1-C03-L08 | More Numbers | v2 | 16 preferred / 18 existing-component fallback | design prepared; supplies vocabulary and multi-field task pending |
| 3 | A1-C03-L11 | Numbers up to 100 | v1 + approved rename | 18 | rename approved; retain number formation and pronunciation |
| 4 | A1-C03-L12 | Numbers in Everyday Life | v1 | 11 | educational design approved; contract mapping pending |
| 5 | A1-C03-L01 | Talking About Your Age | v1.1 | 13 | design revised; cast and board feasibility pending |
| 6 | A1-C03-L07 | Spelling Your Name | v1.2 + approved alphabet-order change | 27 before order change | alphabet-order amendment not yet implemented; do not import v1.2 unchanged |
| 7 | A1-C03-L03 | Giving Your Phone Number | v2.0 | 22 | prototype approved; hidden partner response and exact matching pending |
| 8 | A1-C03-L04 | Sharing Your Email Address | v1.0 | 22 | prototype approved; hidden partner response and exact matching pending |
| 9 | A1-C03-L10 | Giving Your Address | v1.0 | 22 | reviewed; targeted changes and contract mapping pending |
| 10 | A1-C03-L09 | Completing a Personal Information Form | not authored | — | later; owns first name/last name/full name/surname recognition |
| 11 | A1-C03-L05 | Signing Up for a Class | legacy only | — | later redesign |
| 12 | A1-C03-L06 | Chapter Checkpoint | legacy only | — | later redesign |

The nine design records below are review transcriptions, not byte-identical transfers of the original ZIP/HTML packages. L10 includes the 22-screen source sequence and its detailed review. No copyrighted reference files or demonstration audio binaries are committed. Do not label the designs as implemented or accepted. Do not deploy these files as lessons. Use existing components and the real app schema; report genuine gaps. Keep learner-facing context and feedback original. Retain all IDs only after live comparison; archive replaced legacy screens without reusing retired IDs.

## Integration gate
1. Reconcile the proposed twelve-lesson plan with the canonical syllabus and live chapter file. Do not create placeholders for L09 or falsely mark legacy L05/L06 as approved.
2. Implement the already-approved alphabetical-order change for L07, with practice between groups; first/last name belongs to L09.
3. Resolve the listening-turn contract gap in L03/L04/L10. Existing Information Board reveal is on the character reply, not after a transcription. A split ask → audio-only dictation → confirmation is an existing-component alternative, but is a change to the approved prototype and must be reviewed. Never show the answer before dictation, and do not claim a skipped or assisted turn was correct.
4. Verify exact number/email matching, leading zeroes, Arabic-Indic digits and real TTS. Do not silently loosen matcher patterns or invent fields. No real personal data.
5. Author native JSON and answer tests one lesson at a time, preserve migration history, run quick checks and PR CI, then owner manual playthrough. GitHub Pages publishes master only. Chapter acceptance/regression is separate.
