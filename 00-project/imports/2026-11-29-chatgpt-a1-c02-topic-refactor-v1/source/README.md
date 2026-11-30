# LanguaCinema — A1 Chapter 2 Topic-policy refactor v1.0

Owner requested immediate curriculum refactoring and deferred generalised Topics. This package is a targeted amendment, not a new course architecture, an implementation of Topics, or a release approval. It supersedes the previous 34-required-word Chapter 2 policy and the earlier Batch B screen designs where they conflict. The 13 lessons, stable lesson IDs, positions, communicative goals, grammar progression and two milestones remain.

## Educational decisions
Retain the six already taught countries (Egypt, Brazil, Japan, China, Italy, Australia) and the six corresponding adjectives in L07, because this preserves the existing frozen reference and avoids rewriting a coherent nationality bank. Retain the UK and the US in L02 because using the definite article and short/long forms is a useful bounded contrast. Mexico, Spain, Turkey, Mexican, Spanish, Turkish, British and American move to the optional topic. This is a curriculum decision, not a CEFR-mandated list or a universal rule about which words matter. The topic contains all eleven pairs, including the core words, and can later grow independently.

| Lesson | Position | Original screens | Revised screens | Decision |
|---|---:|---:|---:|---|
| L01 | 1 | 31 | 31 | Frozen, unchanged |
| L02 | 2 | 32 | 22 | Remove the three-country lexical cycle and three redundant standalone recalls. Keep city/country, UK/US articles, reading, writing and exchange. |
| L06 | 3 | 29 | 29 | Unchanged |
| L03 | 4 | 33 | 32 | Replace optional-country-dependent facts/questions and archive one Spain recall. Keep confirmation/correction and role/room practice. |
| L08 | 5 | 27 | 27 | Replace optional place names in two tasks only. |
| L07 | 6 | 33 | 33 | Retain the coherent six-adjective bank. |
| L04 | 7 | 23 | 15 | Remove nationality teaching/recall bank; introduce and report the same people from familiar facts. Keep reading, writing, listening, report. |
| L09 | 8 | 30 | 18 | Begin with introductions; keep these/this, we/you/they, shared and individual facts. Use shared roles/rooms in core group tasks; recycle one country and one nationality in context. |
| L10/L11/L12/L13/L05 | 9–13 | Not in scope | Not authored | Apply new lexical policy when designing. |

The six changed-or-reviewed lessons included in the candidate files contain 147 activities instead of 178; 33 retired IDs plus 2 genuinely new IDs yield a net reduction of 31. L01 and L06 are excluded from those totals. L04/L09 counts refer to prior designs, not proven implemented lessons.

## Files and authority
- `CHAPTER_02_POLICY_OVERLAY.json`, `REVISED_LEXICAL_POLICY.csv`: scope/ownership amendment (all original 34 rows retained; 26 core and 8 optional). These supersede the old lexical counts and owners, not the full educational specification.
- `A1-C02-L02-REVISED-CANDIDATE.json`, `A1-C02-L03-REVISED-CANDIDATE.json`: exact candidate revisions based on the latest supplied review packs. Compare live source before applying. They use the prior schema but have not been validated in the app.
- `BATCH_B_DESIGN-v1.1.json`: complete controlling design for L08/L07/L04/L09; replaces the old Batch B screen designs and any conflicting lesson brief/example. NOT import-ready JSON. Earlier component contracts and original design assets remain useful; included as baseline references.
- `SCREEN_CHANGES.csv`, `ARCHIVED_ACTIVITIES.json`: concrete per-screen migration against supplied baseline. `BASELINE_SCREEN_MIGRATION.csv` remains useful for the old legacy L04 migration only; the revised changes take precedence for retired v1.0 design IDs.
- `CORE_EVIDENCE_SCAN.csv`: static core teaching and retrieval candidates; not evidence of mastery.
- `BATCH_A_CHANGED_TEST_SEEDS.csv`, `BATCH_B_ANSWER_TEST_SEEDS-v1.1.csv`, `REVISED_AUDIO_MANIFEST.csv`: expected behaviour and authored audio; expand patterns into concrete engine test cases. No runtime test results claimed. Keep unaffected previous tests and document retired/changed cases.
- `BASELINE_COMPONENT_CONTRACTS.json`, `BASELINE_SHORT_ANSWER_GUARD_TESTS.csv`, `BATCH_B_ASSET_MAP-v1.1.csv`, `assets/`: previously specified reusable capabilities and temporary assets; no Topics-specific runtime requirement.
- `TOPICS_DEFERRED_BACKLOG.md`, `TOPIC_SEED.csv`, `TOPIC_LINKS_DESIGN.json`: future feature note and data-only placeholders. Not a database schema or lesson contract.
- `SOURCE_REGISTER.json`, `VALIDATION.txt`, `SHA256SUMS.txt`: provenance, static checks and checksums.

## Implementation sequence
1. Record the deferred backlog item now. Do not build Topic Explorer or modify the main app. Record this lexical scope amendment in the authoring standards and curriculum records, preserving historical documents.
2. Preserve current accepted Batch A and both frozen reference snapshots. Confirm live L02/L03 match the source packs, then apply candidate changes as new preview versions. Archive removed content and keep stable IDs for unchanged purposes. Do not rewrite L01, L06 or Chapter 1. Rebuild only affected packs and run regression checks, then return the two revised packs for independent review.
3. Replace the pending Batch B design v1 with v1.1 before authoring L08/L07/L04/L09; if any have already been authored, compare against the revised design and archive superseded content. Preserve live legacy L04 before migration. Validate all four as the next implementation batch. No later lessons yet. Keep the existing multi-participant perspective extension and short-answer guard requirements (see baseline contracts); use temporary assets as mapped.
4. Record retired test fixtures and run actual content validator, proposed-contract checker, matcher and browser tests, including required Arabic support off, group order, fresh audio-first comprehension, role facts, natural alternative responses, hidden answers and existing accepted references. Preserve first-attempt evidence and checkpoint pass rules. Where a matcher seed uses pattern syntax, instantiate concrete learner inputs, not literal pattern strings. Check negative feedback and wrong facts against the revised scenarios; do not weaken tests merely to get a pass.
5. No optional topic dependency: every required word must be taught or supplied as appropriate. L10/L11/L12/L13 and the future C02 checkpoint must sample the revised core, never require the eight optional words. Topic recommendations are future metadata only. Continue immediately without them.

## Limitations
The review used supplied local review packs and design files, not the current live repository. Changes were authored locally in candidate files; no app or repository was modified. Static validation only. Audio, speech recognition, browser behavior, real devices and learner effectiveness are unverified. Estimated lesson times remain provisional. Any live-source divergence or unsupported contract must be reported before importing; the older app matcher limitations are unchanged. Topic architecture and database migration require a separate inspection of the existing game Topic model.
