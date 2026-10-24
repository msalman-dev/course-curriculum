# Claude Code handoff — English A2 curriculum proposal v3

**Status: PROPOSED / AWAITING CONTENT OWNER APPROVAL.** Do not treat these files as a locked syllabus until the user approves them. No A2 lesson JSON is included in this handoff.

## Pre-step: make curriculum references available in the repo

The repo's `references/datasets/`, `references/cefr/` and `references/supporting-sources/` directories were **empty at review time**. In particular, `original_a2_full_course_content_dataset.json` exists outside the repo; do not assume Claude Code can read the original datasets from those empty directories.

**Before curriculum lock or lesson production:** copy the original A2, Master Language Content and CEFR Original Content reference datasets into the appropriate reference directories **or** document their exact accessible filesystem paths and verify all required sources are readable. Do likewise for any supporting references actually used. Keep original references read-only, preserve the declared source priority and use them for coverage/CEFR decisions only; never copy proprietary exercise wording. The locked A1 syllabus is the repo's prerequisite baseline. If a required source cannot be located, report the missing path rather than silently generating from assumptions.

## After approval: import the curriculum safely

Read these files in order:

1. `en_a2_chapter_map_v3.md`
2. `en_a2_lesson_outlines_v3.md`
3. `en_a2_progression_and_audit_v3.md`
4. `en_a2_checkpoint_evidence_v3.md` (27 chapter-specific checkpoint evidence records)
5. `en_a2_proposed_curriculum_v3.json` (structured equivalent; `checkpoint_evidence_plan` is a **planning-only field**, not a runtime schema field)

Review the **CURRENT repo** rather than restoring an old A1 JSON bundle. Read the actual locked English A1 syllabus and current A2 area (if any), `lc-chapter/0.2`, `lc-lesson/0.2`, validator, matcher, scoring/retry and import system. If a tracked or locked A2 syllabus already exists, compare before modifying; do not overwrite it silently. Do not edit A1 or German content.

### v3 targeted teaching and CEFR fixes (keep 27 / 149)

- C14, C22 and C27 must explicitly teach/test relaying essential information from an updated message/notice.
- C11 bounded practical *the best / the cheapest*, without launching a general superlatives unit.
- C26 L1 everyday cash/card, ATM/account context; C22 brief thanks/apology responses.
- C02 pronoun staging, C07 quantifier staging, C19 forbidden vs unnecessary, C20 evidence prediction receptive only.
- Follow the separate **27-row checkpoint evidence matrix**; do not automatically copy its planning JSON fields into the engine.
- **Mandatory feasibility check before any C22 scored email implementation:** verify the live application can genuinely evaluate 60–90-word connected writing. If not, keep its long email as an authentic task with honest feedback, assess supported subskills/functional details, and explicitly report the grading limitation. Do not award mastery for fake free-text scoring.

### Phase 1: curriculum lock (only after explicit approval)

- Copy the **approved** chapter map and lesson outlines into the existing English A2 curriculum-development convention.
- Produce one `a2_canonical_syllabus_v1_locked.md` with all 27 chapter Can-Dos, lesson outlines, grammar progression, vocabulary sets, communication functions, pronunciation, prerequisites and checkpoint transfer.
- Maintain source references and a 31-source-chapter → 27-canonical-chapter audit.
- All titles and lessons must be original and communicative. Final lesson count may change if task evidence demands it; never add filler.
- Make curriculum files git-trackable under the repo's policy.

### Phase 2: first two chapters only

Create complete original `lc-lesson/0.2` and `lc-chapter/0.2` content for **A2-C01 and A2-C02 only**. Adapt authoring detail to the *current* working A1 implementation and schema. Do not use the draft A2 dataset's generic eight-lesson sequence. No fixed screen-count target.

Each lesson should build context → notice → understand → practise → use with varied screens and realistic original dialogues. Concrete unknown vocabulary should be taught in context with visual language-card support when useful. Productive screens require natural alternative answers, targeted near misses and feedback; all bold complete feedback answers must be accepted. No learner-facing matcher slots. Support kind none requires `text: null`. Use existing English cast and current visuals paths (inspect repo). All image briefs end exactly `No text in the image.`

The integration must combine already-taught functions with scripted **Conversation Practice**, not introduce new core language. A checkpoint must test chapter Can-Do in an **unseen transfer situation** according to `en_a2_checkpoint_evidence_v3.md`, preserving current scoring, one critical item, targeted retry triggers, support ladder and `recycled_language` metadata. Do not use live LLM unless the engine and lesson type explicitly support it.

### Quality gates for pilots

1. Validator: 0 errors; explain every warning.
2. Test matcher behavior including accepted/near miss and bold-hint acceptance.
3. Practice-vs-checkpoint model/character overlap report, with intentional fixed chunks distinguished from copied scripts.
4. Run end-to-end app play-through: normal pass/mastered; one deliberate critical failure; targeted retry → mastery.
5. Confirm English A1 validation/results remain unchanged.
6. Produce per-chapter review reports: counts, screen variety, new language budget, teacher/learner output, coverage, blockers and fixes.

**Stop after the first two chapters.** Get the user's approval of the batch standard. Then use **five-chapter batches** (C03–C07; C08–C12; C13–C17; C18–C22; C23–C27), run those automated gates, and do NOT require individual card review between successful batches. After completing A2, run the full card-level UX/naturalness pass.

### Production policy

Never change A1 to accommodate A2. Preserve the real repo's uncommitted/engineering fixes and ID namespace. If the current schema differs from draft planning terminology, translate the plan to supported fields rather than inventing undocumented JSON properties. Do not import/play-test unless dev environment/gates actually permit it; distinguish validator success from an actual play-test.
