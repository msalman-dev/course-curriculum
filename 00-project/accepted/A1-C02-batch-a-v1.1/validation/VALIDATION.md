# Validation: owner-review fixes to A1-C02 (29–30 Nov 2026)

**Version tested:**
- content: the live files after `apply_review_fixes.py`, with sums in `../../../backups/2026-11-29-before-c02-review-fixes/` for the "before";
- preview: `demo/index.html` sha256 `543419696a77529f…`, built 29 Nov 2026 23:16 (`--as-of 2026-11-29`), after every change of this pass;
- every check below ran on that build;
- nothing is committed (git HEAD db0cad9 plus uncommitted work).

**Scope:** **Level 4 (full regression)**, because the change set includes a shared renderer label (`demo/app/src/messages/*.json`: the About badge). `tools/run_checks.mjs --dry-run` confirms this. It ran once, on the final candidate. The suites ran in sequence: this run started before the runner existed.

**Kind of evidence:** all of this is technical. None of it is learner evidence.

| Check | Result |
|---|---|
| App validator + proposed-contract checker, A1-C02 (`validator_A1-C02.txt`) | **0 errors**. 11 known warnings: 4 lessons not yet written, character art, the deliberate "Yes, I'm." / "Yes, we're." distractors, and the legacy checkpoint's retry target. |
| App-matcher answer cases, A1-C02 | **803/803** (+9: L09-S27 and S31 rebuilt; `../TEST_FIXTURE_CHANGES.json`) |
| Preview guard cases | **39/39** |
| `c02b_checks.mjs` (L08, L07, L04, L09) | **579/579**. New checks: the L08-S05 labels with no شخصان; the S12 explanation; the S14 prompt; the About badge with الحديث عن, support on and off; L09-S27's card, its copied-model feedback and a mixed full/contracted answer; L09-S31's fresh pair |
| `c02_checks.mjs` (Batch A: L02, L06, L03) | **429/429** |
| `lesson_checks.mjs`, the 7 C02 lessons | **71/71** |
| App validator, A1-C01 (`validator_A1-C01.txt`) | **0 errors**; 454 answer cases |
| `lx_checks.mjs` (C01) | **233/233** |
| `checkpoint_checks.mjs` (C01-L04) | **34/34** |
| `lesson_checks.mjs`, C01 L02/L05/L03/L06/L07 | **49/49** (same lessons and count as the earlier regressions) |
| Reference lessons v1.0 | Unchanged; checks pass |
| Snapshot A1-C01-v1.0 | Identical |
| Snapshot A1-C02-batch-a-v1.0 | Fingerprints OK; L06 identical; L02/L03 reported REVISED, superseded by v1.1 |
| Snapshot A1-C02-batch-a-v1.1 (new) | Fingerprints OK; L02, L03, L06 identical to the live files; 45 accepted answer entries identical (in the runner's Level 1 run, `runner-level1/`) |

**One invocation error, recorded:** `regression_lesson_checks_C01_wrong-scope-incl-L01-L04.txt`. I first ran C01 `lesson_checks` with L01 and L04 included. 64 checks passed, then it stopped at L04 with a timeout clicking a disabled option.
- **Why:** L04 is the checkpoint. It allows a single attempt, so the "wrong answer first" flow cannot apply. `checkpoint_checks` covers L04 (34/34), and `pilot_checks` covers L01.
- **Not a regression:** the earlier runs used L02, L05, L03, L06 and L07, as did the rerun.
- **Recorded in the impact map:** `tools/test_impact.json` now lists the exclusion.

**Not tested:**
- recordings: the browser voice is unverified;
- speech recognition;
- a real screen reader;
- devices;
- learners.
