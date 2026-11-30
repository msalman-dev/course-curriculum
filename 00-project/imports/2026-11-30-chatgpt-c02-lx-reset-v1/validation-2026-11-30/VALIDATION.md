# Validation: Shared Audio Comprehension and the compact components (30 Nov 2026)

**Preview tested:** `demo/index.html` 8af0f43a612bbef4. Uncommitted work on git 1f98e44. All of this is technical evidence, not learner evidence.

**Scope (impact-based):** the change is to shared preview components (the listening player and the perspective renderer), the contract checker and a fixture. Accepted lesson content is unchanged. What ran:

| Check | Result |
|---|---|
| App validator, contract checker, matcher and guard cases, C01 + C02 (`level1/`) | 0 errors; 1112 matcher and 71 guard cases pass |
| Accepted snapshots (C01, Batch A v1.0 and v1.1, Batch B) | Unchanged |
| Listening-group example through the validator and checker | Clean. A deliberately broken copy triggers every listening rule: an own stimulus, transcript_after, a quoted line, the transcript before the group, no transcript after it |
| `listening_checks.mjs` (new, targeted) | **51/51** |
| Typecheck of the preview app | Clean |

**What `listening_checks` covers:**
- **Playback:** the whole conversation plays in order, normally and slowly, with replay.
- **Autoplay:** only on the first question.
- **Leaks:** no line in the page, attributes or accessibility tree before the dialogue, with support on and off.
- **Answers:** wrong-then-right keeps the first attempt; there is one record per question.
- **Navigation:** leaving a question cancels playback, and no later line starts.
- **Missing audio:** it says "Audio unavailable", offers the words, and never counts the answer as a first try.
- **Transcript:** the dialogue after the group shows every line.
- **Layout:** 320 px with no horizontal scroll, and the compact perspective at 320 and 390 px.

**Screenshots** (`screenshots/`):
- **After the redesign, 320 and 390 px:** the perspective with 2 people (L06-S21), 3 (L08-S08) and 4 (L09-S19); the single listening item L12-S05 before and after answering; the listening group (question 1, a wrong pick, question 2, the transcript).
- **Before** (`before-390/`): the same screens from earlier review packs, at 390 px only.

**Not run, and why:**
- **The chapter browser suites** (`c02_checks`, `c02b_checks`, `c02c_checks`, `lx_checks`, `checkpoint_checks`, about an hour): they were updated to the new markup but not rerun, following the owner's no-long-runs rule. They are recommended before the next chapter acceptance, since the perspective renderer and the listening player are shared.
- **Real audio, speech recognition, screen readers, devices and learners:** untested.
