# Stage 7B.2 — Engine source review and execution boundary

The original Stage 7B.1 schema verification is preserved in the earlier package. This pass re-fetched the relevant screen schema from `server/src/modules/course-content/lcContent.validate.ts` (blob `f24e93e0dd083ad05823ad314eee8ca5aeac3eea`, lines 90–210) and matcher from `packages/learning/src/shared/answerPattern.ts` (blob `ac4aaad182a7fa72f8b612226bf9e1001158b6fc`, contraction table, slot rules, parsing and classifyAnswer). Both match the earlier verified blob SHAs. Repo: `msalman-dev/movie-speak-arabic`, ref `feat/learning-engine`.

- `lc-lesson/0.2`, `lc-chapter/0.2`, no new schema fields, no new screen types.
- `speaking` requires title, prompt, feedback_success, allow_retry, text_fallback, accepted, near_misses, feedback_no_match. Optional partner/situation/support may be null. Seven recall screens now use this supported component with no partner or visible English model and a typed fallback. Single-word ASR acceptance and fallback still need runtime testing.
- `choice` accepts either audio or text stimulus and options with text/correct/feedback. Two new choices use text stimuli. Capitalisation and contracted/full-form distinctions may trigger normalized-option warnings; review each warning. Do not remove necessary orthographic contrasts to silence warnings.
- The live English matcher expands I'm/im to I am; name's is not in the contraction map. Explicit patterns include both name forms. Accepted patterns are checked before near misses; no heuristic can exclude a bad value that already matches a slot. Actual matcher code is not run by our local subset checks.
- All image IDs and cast/audio text passed local shape checks. Asset content was not generated. Existing chapter manifests remain complete by design and 18 lesson JSON files are intentionally absent. Do not import partial chapters into a live database.

## Run actual checks in a checked-out repository

After installing the repository's workspace dependencies, execute `./validate-with-repo.sh /absolute/path/to/movie-speak-arabic`. It runs the real content validator per pilot chapter and executes the actual shared matcher against the regression cases. The runner is supplied but has NOT run in this environment (repository and Joi/workspace dependencies unavailable, raw network DNS failure). The local subset results are reported separately. Treat known slot limitations as diagnostic results, not success on language objectives. Investigate every failure and any unexpected warning before moving to production.

## Runtime release gates

Player array order versus ID order; screen-type migration; RTL and mixed English/Arabic layout; voice generation and listening contrasts; transcript timing; ASR and typed modality; support/hint recording; single-word matching; guided exchange; saved progress evidence version; map accuracy; independent writing and orthography assessment for later lessons; multi-speaker audio-first and checkpoint scoring.
