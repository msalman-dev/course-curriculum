# Pre-delivery review — A1-C02-L12 v1.0

Four review passes performed on the authored candidate. See VALIDATION.txt for exact local checks. Educational status: candidate, not accepted or runtime-validated.

| Checklist area | Status | Evidence / limitation |
|---|---|---|
| Scope, title, position, one-lesson boundary | PASS | Actual chapter file and design review checked. No L13 or checkpoint authored. |
| Vocabulary classification and prerequisites | PASS (document review) | No new core target; 8 optional words excluded; location forms explicitly modelled first. L11 prerequisite acceptance pending. |
| Original input and character consistency | PASS | Draft revised to avoid known recurring facts giving answers away; fresh fictional visitors and profiles. |
| Workload and activity boundaries | PASS (design) | 16 screens selected for skill development; duration estimate only. |
| Recognition, comprehension, report, downstream use | PASS (design) | Independent source types and fresh reports; L13 and L05 later. |
| Audio comprehension / no answer leakage | PASS (authored structure); DEFERRED (runtime) | Four linked clips with transcript_after false and transcript later on S08. Not whole-recording comprehension; proposed upgrade separate. |
| Reading comprehension / fact consistency | PASS | All correct choices supported by text; negative and shared facts explicit. |
| Writing / spelling | NOT APPLICABLE | Not a composition lesson; typed fallback not speaking or strict orthographic evidence. |
| Pronunciation | DEFERRED | No pronunciation assessment claim; actual voices need human review. |
| Interaction and valid answer alternatives | PASS (local approximation) | 26 concrete cases, 10 bold correction models, accepted/near disjoint; 56 literal expansions. Actual matcher pending. |
| Choice quality | PASS (editorial) | 10 questions, 27 options, unique correct option, meaningful distractors and feedback. |
| Stable IDs, documented types, fields | PASS (local) | Contract-derived allowlist and identity checks. Actual app validator/checker pending. |
| Group behavior | NOT APPLICABLE | No grouped screens. |
| Arabic support and required content | PASS (authored fields); DEFERRED (render) | Support localizations separate; cues/text required in base fields. Actual RTL and support-off tested by implementer. |
| Audio speaker and script | PASS (metadata); DEFERRED (media) | 18 audio objects; cast and text correspondence checked. |
| Assets | PASS | No required image or external asset. |
| Recap and completion | PASS | Practice wording only. |
| Browser states, regression, reference checks | DEFERRED | Run appropriate targeted/chapter testing against current preview using accepted policy. |
| Owner approval / freeze | DEFERRED | Import candidate, review preview, revise only if needed. |
| Production integration | DEFERRED | Main app untouched. |

## Changes during internal reviews
- Replaced familiar recurring-character facts with new visitors so prior lesson memory cannot substitute for the new listening task.
- Added a fresh first-person introduction distinct from the segmented conversation.
- Simplified the gist cue to avoid telling the learner the purpose before listening.
- Expanded reporting patterns to cover names in either order, full/contracted forms, one/two sentences and selected natural variants; kept required facts explicit.
- Removed unnecessary cue language flag; relied on the documented cue.text field.
- Rechecked all final files from disk after these changes.

## Runtime handoff
Run actual app validator and proposed checker, exact answer fixtures via actual matcher, targeted preview checks for S03–S09 and S10–S15 including support off and transcript timing, and appropriate regression according to TESTING_POLICY.md. Confirm actual audio recording/voice playback; do not claim that text match evaluates speech or pronunciation. Report failures, warnings, deferred checks and exact content/preview versions. Return full review pack for L12 only. If the shared recording extension is approved, implement it in the standalone preview and update the affected screens/tests rather than independently redesigning the lesson.
