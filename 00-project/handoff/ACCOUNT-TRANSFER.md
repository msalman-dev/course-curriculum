# English course transfer audit · 1 January 2027

Use this as a dated inventory. Start work from a fresh checkout and compare the current head with production/a1-continuation at 9b067ea22868836b02892de0272f47519c149980. At audit time master was d8e2c483 and PR #2 was open. The production branch contains the handoff plus [the later production direction](AUTOMATED-COURSE-CONTINUATION.md). Reading master alone misses those changes.

## First session on a new account

> Read AGENTS.md, the automated continuation instructions, [the working handoff](CONTINUE-COURSE-AUTHORING.md) and [the review guide](INDEPENDENT-COURSE-REVIEW.md). Identify the branch and SHA. Compare the current chapter manifest, local changes and recovered candidates before editing. Report what is accepted, what is provisional, what evidence is missing and the next permitted action. Give the owner a short Egyptian Arabic explanation and the implementer a precise English brief. Never treat an archived prompt or a report of passing tests as authority to release.

Use the latest explicit owner instruction for scope. The January direction allows sequential candidate production, with separate review gates. Older stop-after-each-draft language describes the earlier workflow. Keep design review before integration. Escalate material syllabus changes, shared engine changes and unresolved quality or rights issues. Owner acceptance, merging and deployment are distinct decisions. This transfer performs none of them.

## What exists by level

All paths are relative to the repository. Counts refer to the audited revision. Pilot counts are files in live chapter data directories, without archives or import bundles. A file count cannot establish instructional quality.

| Level | Planning authority and progression | Generated map / pilot inventory |
| --- | --- | --- |
| A1 | levels/a1/00-canonical/a1_canonical_syllabus_v1_locked.md says reopened on 25 October. See 01-curriculum-development for grammar, vocabulary, functions, skills, pronunciation and recycling. See 00-canonical/a1_final_coverage_matrix_v2.md. | November map says 148. Tree has 164 lesson files across 28 chapters. Map places C03-L05 sixth, manifest eleventh. Prefer manifest for playback order. |
| A2 | levels/a2/00-canonical/a2_canonical_syllabus_v1_locked.md also says reopened. See en_a2_chapter_map_v3.md, en_a2_progression_and_audit_v3.md and en_a2_checkpoint_evidence_v3.md in 01-curriculum-development. | Map and tree both count 149 across 27. Count agreement alone does not verify wording. |
| B1 | Reviewed outline v0.4, 156 provisional outlines. Reconcile against the pilots before using these counts for scheduling. | Map and tree count 157 across 25. |
| B2 | Draft v0.1, 24 chapters and 152 planned outlines. | No generated map found. 27 pilot lesson files across four chapters. |
| C1 | Draft v0.1, 22 chapters and 140 planned outlines. | No generated map or pilot lesson files found. |

For B1–C1 use levels/<level>/01-curriculum-development/en_<level>_syllabus_and_lesson_outlines_v*.md, progression_recycling_matrix_v1 and the adjacent source coverage and boundary reviews. No locked English B1–C1 syllabus found. Do not promote outlines by changing their filenames. The available generated maps live in 00-project/authoring/course-maps. Refresh only from reconciled live data in a separate maintenance task.

## Source verification and access

- All five original level JSONs matched the uploaded Git blob identities. Look in data-sets for A1, B1, B2 and C1, and references/datasets for A2. The draft lesson record counts are 259, 248, 224, 192 and 128 in ascending level order. The CEFR file in references/cefr also matched (136 blueprint records). Embedded generation prompts are historical.
- The uploaded master has 2,445 unified records. references/datasets/master_language_content_reference_dataset_updated.json has 2,487. Comparing complete records after JSON key sorting found 2,410 shared distinct records. Preserve the older source privately for reconciliation. Never blindly overwrite or concatenate these sets.
- The five drafts describe derivation from a combined reference corpus. A provenance statement or an existing public copy alone cannot establish redistribution permission. No dataset was republished in this change. Review existing public reference provenance separately, particularly the mixed master.
- [Private reference index](PRIVATE-REFERENCE-INDEX.csv) lists filenames and purposes only. A1 books, selected units, supplements and transcripts were listed. For higher levels only contents extracts were located for the coursebook series. An extract cannot substantiate a claim to have reviewed a complete unit or recording. Reconnect legitimately accessible originals privately. Check the exact edition before citing pages.

## Retain the calibration from A1 Chapters 1–3

1. Inspect the shared exit targets and checkpoint implementation specification under 00-shared. Use the current level scope, the original level draft, master, CEFR and then relevant supporting sources for gap checks. Record actual access. Write original learner material. Design a communicative exit task and check adjacent chapters before assigning ownership.
2. For A1 Unit 1 follow the competency matrix in 00-project/imports/2026-11-28-chatgpt-a1-unit01-authoring-handoff/01-educational-spec and the ownership, recycling and checkpoint tables in 2026-11-28-chatgpt-a1-unit01-v1.2/architecture-v1.1 under the same imports root. Apply the later 2026-11-29-chatgpt-a1-c02-topic-refactor-v1/source/REVISED_LEXICAL_POLICY.csv. The older 34-item proposal cannot make optional topic words compulsory.
3. Read 00-project/authoring/standards-v2 including the vocabulary, character and experience amendments, brief template and QA checklist. Check the frozen examples under 00-project/reference-lessons/v1.0 and the C02-L13 writing snapshot. Keep recurring character facts consistent. Distinguish fictional role-card details from the learner's identity. Check Arabic meanings where required and complete the English path with optional help off.
4. Preserve modelling before retrieval. Check meaning, pronunciation and use in context. Test whether a prompt or translation leaks the listening answer. Verify spelling and audio by ear. Separate a correct word match from phonetic assessment. Require independent evidence for independent claims.
5. Compare the actual prototype with the rendered native lesson under the live SCREEN_TYPES.md and LESSON_FORMAT.md contracts. Review educational design, learner edge cases and technical behaviour separately. Use TESTING_POLICY.md. Give the implementer a reproducible input, observed behaviour and expected behaviour. Record tested revision, assumptions, real versus simulated checks, pending decisions and next dependency at each handoff.
6. Keep A1-C01 snapshots intact. The reviewed remote contains A1-C01-v1.0. A later local v1.2 was reported but not located as a matching remote snapshot. Reconcile locally. Recheck the reported C02 L03/L06/L08 snapshot differences without rewriting the baselines. Review C03 L09 owner playthrough status separately.

## Immediate recovery

See [the candidate register](../imports/2027-01-01-candidate-recovery/README.md). The corrected L05 content can now be compared offline. Matching tests, preview audio recovery implementation, real-device evidence and a newer L06 remain unverified. Check the implementer's local branch before any import. Preserve all accepted snapshots and do not start dependent production on the assumption that the checkpoint passed.
