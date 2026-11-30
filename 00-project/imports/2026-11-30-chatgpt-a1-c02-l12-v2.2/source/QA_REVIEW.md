# Pre-delivery authoring QA — L12 v2.2
Status: candidate; local static checks passed. Not an application validator or browser result.

## Pass 1 — Curriculum and experience
Compared the twelve activities to the approved v2.2 design and current kit prompt. Preserved the two-person connected scenario and the separate transfer clip. Confirmed zero new core targets, no room tasks, no nationality trick and no new components. The pending location relocation is recorded separately, not counted as completed coverage. Recognition of Milan is supported by the text and its spelling is provided for the report. Matching is a recognition follow-up, not a second independent reading test. Duration is an estimate. No claim of learner effectiveness.

## Pass 2 — Content and language
Checked every dialogue line, fact, reading prompt, answer, Arabic instruction and report against the design. Clara/Marco/Dalia match the updated cast. No old names or conflicting facts remain. The conversation and transcript are identical; the cities appear first in the reading. Shared listening feedback does not quote three-word source sequences or give the answer to a subsequent question. Arabic is optional guidance only. Avoided duplicate facts in S25 situation and keyword support (facts appear in keyword support once). Corrected the earlier suggestion of He for Clara by retaining she/Clara in models; no watch_for rules. Reading uses documented plain text rather than an invented message layout.

## Pass 3 — Answers and feedback
Reviewed both S24 learner turns and all five choice items. Kept bare No and natural negative/full variants. No special success message for bare No. Removed the combined Milan, Italy response (existing checker constraint, not an English error). Changed a redundant single-alternative parenthesised pattern to plain words. Tested 12 accepted examples, 5 near examples and 4 unrelated examples in a local approximation of documented normalization/pattern syntax. Every authored near miss has a reason and an accepted model; the no-match bold models also match. Answer and near expansions do not overlap in this approximation. Matching pairs form a bijection. Neutral exchange ending; S25 is never matcher-graded. The fixed matcher cannot recognize all valid paraphrases; the included patterns cover the approved examples, not unrestricted conversational English.

## Pass 4 — Technical and integrity
Opened the updated ZIP, verified 19 files, ZIP CRC and all 14 manifest fingerprint prefixes locally; checked documented keys for each of 12 active screens, group structure/source ownership and exact transcript, cast/audio consistency, IDs and archive, answer-test keys and open_response required fields. Re-ran local checks after the pattern correction. See VALIDATION.txt for the actual assertion log. No undocumented fields introduced. The current kit is preview-only for shared listening and open_response; no main-app parity claimed.

## Preview acceptance still required
- DEFERRED: actual app validator and preview extension checker, actual matcher and relevant impact-based browser tests; Claude runs these in the repository.
- DEFERRED: verify voice mapping for Clara and Dalia (female) and Marco, real audio and intelligibility. Local tests check text/IDs only.
- DEFERRED: manually inspect S17–20: no transcript or future answer leaks, audio playback/replay/slow/navigation, missing-audio assisted behavior and first attempts; S26 single clip still works.
- DEFERRED: inspect 320px/390px, Arabic support on/off, S22 line breaks, S23 matching and retry, S24 compact visible fact card and accepted/near/skip behavior, S25 keyword visibility, hidden model, checklist and neutral completion. Open response has no automated coverage according to Claude; play it manually. Do not claim an acoustic or free-writing assessment.
- DEFERRED: accepted snapshot/reference checks and chapter acceptance regression per testing policy. Location coverage relocation tracked separately.
- NOT APPLICABLE: new core instruction/assessment, checkpoint scoring, final artwork, AI, main-app integration.

Do not approve solely on static checks. No live repository access was used; the source kit is verified against its bundled manifest, not independently against repository files.
