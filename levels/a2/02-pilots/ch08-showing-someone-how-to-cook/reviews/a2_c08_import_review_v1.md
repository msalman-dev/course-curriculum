# EN A2 C08 — Import Review v1

**Date:** 24 October 2026 · **Scope:** `data/` (chapter + 5 lessons). Not imported; dry run only.

## Results

| Check | Result |
|---|---|
| `content:validate` | 0 errors, 0 warnings (6 files) |
| Matcher sweep (`sweep_answers.ts`) | 19 specs, 206 checks, 0 failures (all original ChatGPT sentences still accepted) |
| Probes | `reviews/a2_c08_matcher_probes.json`: ≥3 accepted variants, ≥2 near misses, ≥1 no-match per spec |
| `content:import --dry-run` | Plans cleanly: chapter A2-C08, 5 lessons, 56 screens, 56 lesson items |

## Changes by category

- **Accepted lists widened (19 specs).** 51 literal sentences replaced by 47 patterns covering fillers (`OK`, `please`, `first of all`), sequence-word variants (`Then/Next/After that/Now`), `them` for the named food, article omission, digits (`10`, `12`), `into small pieces`, `You need to/have to/can …`, both clause orders for `instead of`. Target structures stay required in teaching screens (imperative + sequence word in L02, `for … minutes` in L03, `instead` in L03-S13/L04-S07). In the two conversations a plain `Use the sauce.` / `Fresh tomatoes.` is accepted, since it answers Mia's/Alex's "What can I use?" correctly.
- **Near misses: 32 → 73.** The three pronunciation screens (L01-S10, L02-S10, L03-S11) had none (validator errors); each now has two partial-answer near misses. Every spec now has ≥2: wrong verb form (`cutting`, `boiling`), wrong step (`add/mix` before `cut`, `serve` too early), missing sequence word, missing `instead`/`of`, missing destination (`to the pan`), `many/a few sauce`, `at ten` vs `for ten minutes`, and old/wrong details in the checkpoint (ten minutes, fresh tomatoes).
- **Choice content (6 screens).** Replaced distractors that used words not yet taught or were implausible: L01-S03 `Serve the sauce` → `Mix the tomatoes`; L01-S13 `Boil and bake` → `Cut and add`; L02-S03 `Bake a cake` → `Add the vegetables`; L03-S05 `Boil ten past minutes` → `Boil the pasta ten minutes ago` (with a specific reason); L05-S04 `More tomatoes from the empty bowl` → `Fresh tomatoes` (the practice answer, now wrong). L04-S02 feedback made specific.
- **Checkpoint.** Added triggers to all 5 retry targets (1 critical screen + 4 learner moves, all matching the scenario). Fixed 3 focus cards that contradicted the checkpoint (`cut the tomatoes`, `tomatoes instead of sauce`, `mix the tomatoes`). The S02 recipe-card line now says the old time (`boil the rice for ten minutes`), so the critical S03 correction (twelve) is a real change the learner heard. Checkpoint near-miss models changed so they differ from the practice models.

## Open for the owner

- **Move 1 overlaps practice.** Both conversations start with "cut the vegetables". The original accepted sentences pin this answer in both scenarios, so it was not changed. If wanted, the checkpoint dish could use a different first ingredient (e.g. chicken, A1-C11) in a later revision. The other three checkpoint moves use new values (rice, twelve minutes, sauce instead of tomatoes).
- The checkpoint recipe has the same step order as the practice recipe (cut → boil → add → mix → serve). The syllabus asks for a changed order. That would need a re-authored recipe and was left as is.
- No audio or images generated; play-through still needed after import.
