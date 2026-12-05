# L02 native integration — review candidate

Source reopened: exact v3 package SCREEN_PLAN.json and EXPERIENCE_DESIGN_v3.md. Scope: 0–10 only. 23 screens, eleven individual number cards, two matching exercises, four choices, two typed activities, two ungraded open responses, opening and recap. All new words taught before required use. No other lesson modified. Stable IDs S01/S03/S05/S07 retained; archive original file in chapter archive. S16–S34 checked against live and three historic number lesson versions. No new engine fields.

## Decisions and limitations
- S32 uses the source's explicit ungraded fallback: no misleading ASR-based pronunciation score, visible numeral 9 and hidden example nine. S33 remains ungraded.
- S23 spelling accepts five, not numeral 5 or ٥. S07 uses exact literal digit variants, not the unrestricted phone slot. The app matcher ignores certain punctuation; CI tests validate accepted/near/no-match cases, not all possible formatting.
- Optional artwork is omitted for this first import. Required numeric meanings and dot count remain usable. Visual accessibility of the dots, Arabic support, replay, actual voice and hidden model must be checked manually in the preview.
- Interim live manifest still lists seven lessons; L08/L11/L12 and other redesigned lessons are not implemented. The new L02 no longer teaches 11–100, so the legacy age lesson is not an aligned immediate successor. Do not accept the chapter until this is resolved. 
- 23-screen authoring structure, IDs, 11 core words, exercise prerequisites and static option correctness checked. CI validator and build status must be read from the actual run. No browser/learner or real-audio tests were run here. Not an accepted snapshot.
