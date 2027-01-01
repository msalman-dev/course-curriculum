# A1 production queue — coordinator checkpoint, 2027-01-01

Scope: English A1 only; do not begin A2 until A1's independent level audit and explicit owner acceptance. This is a production status record, not acceptance, deployment, or a lesson revision. Candidate integration is single-writer and requires separate educational, linguistic/adversarial learner, and native/technical review gates. Do not edit accepted snapshots in place. Licensed reference files never enter Git.

## Verified intake

- Baseline production/a1-continuation: `277da224afd3edfce890fd362677920d06b0b728`. PR #1 merged; PR #2 open, its head already ancestor of production. PR #3 open at `c093c855b884ae582bfdab84ec19b7fd90aa667a`, recovery-only files; not integrated.
- Recovered A1-C03-L05 `S09–S35` exact candidate SHA-256 `051d3ac1c13c4dedaab6e680b59f1b64f1f295dc42361b53399a97f8b860c111`. Live S01–S08 remains unchanged. Historical L05-specific fixtures and audio recovery patch not recovered. Original C03 checkpoint L06 remains legacy eight screens.
- Actual baseline pinned validator run in disposable checkout: C01 454 matcher cases; C02 1,107 matcher + 71 guard; C03 392 matcher + 154 form; zero validator errors; existing warnings and known report-only C02 live snapshot drift remain. Baseline standalone preview built. Node 24.24.0, not CI Node 22. No new browser/real-audio/device acceptance. Candidate separately failed 14 base and one proposed-contract validator errors due to unresolved Nina speaker references; no L05 fixtures in baseline.
- Independent educational and adversarial linguistic review of all 27 recovered screens: KEEP AND IMPROVE, not preview-ready. Confirmed material issues in field-specific answer matching, model-to-production bridge, answer leakage, cast and audio assistance/actual response evidence. Candidate repair and new fixture creation, plus separate isolated preview recovery proposal, underway. No new test result for the corrected candidate yet.
- Existing C02 snapshot hashes preserved; C02 focused revisions/L10–L11 manual acceptance/keyboard and checkpoint requirements remain distinct from owner-accepted versions.
- Sources consulted: actual Speakout A1 (Third Edition, 2022) printed pp. 6–9, 12–13, 18, 94, 162; relevant project-authored prior Empower research, original A1, master and project-authored CEFR datasets, and official CEFR Companion Volume supporting material. Direct Empower Starter book access pending; no claim of freshly inspected pages. Sources inform educational principles only, not copied learner content. Obtain relevant primary book pages before dependent new content. Preserve historical research provenance.

## Bounded queue and ownership

| Work ID | Scope | State / gate |
|---|---|---|
| C03-L05-RECOVERY | Exact candidate preservation and technical intake | complete intake; validation blocker identified |
| C03-L05-EDU / LING | Separate source/candidate educational and adversarial linguistic review | complete first pass; findings require correction and independent retest |
| C03-L05-CONTENT | Targeted recovered content/cast and NEW answer fixtures, preserve history | in isolated worktree; no shared engine edits |
| C03-L05-AUDIO | Separate minimal standalone-preview recovery proposal and component tests | isolated worktree; runtime/contract scope and independent technical review before integration |
| C03-L05-RETEST | Independent review of corrected content, actual matcher/implementation and preview | pending both candidate results; no premature pass |
| C03-L06 | Design checkpoint around actual reviewed language, fresh details, genuine transfer | planning may proceed independently; final candidate prerequisite L05 |
| C02-RECONCILE | Focused live vs accepted snapshot and remaining acceptance/checkpoint audit | independent read-only work; no acceptance claims |
| C04-ARCH | Preliminary chapter architecture, ownership and prerequisite audit | independent research; no dependent content production before C03 prerequisites |
| C04 onward | Sequential reviewed lesson/chapter production | pending stable prerequisites; parallel safe research only |
| A1-FINAL | Independent A1 level audit and owner review | pending; stop before A2 |

## Integration discipline

One coordinator writes the review branch only after actual artifact verification; isolated working branches/worktrees, separate reviewers, no overlapping file ownership. Preserve the PR3 candidate and accepted baselines. Use actual current `00-project/authoring/TESTING_POLICY.md`: content-only quick validation and target matcher fixtures, component tests for changed preview behavior, chapter regression at acceptance. Record tests not run and why. Owner playthrough and final acceptance are separate. No master merge, deployment, production app changes, database/schema changes, or copyrighted reference publication.

At each meaningful milestone update this queue with exact reviewed revisions, evidence paths, candidate dispositions and outstanding dependencies. Only verified candidate commits should enter the review branch. This checkpoint changes documentation only.
