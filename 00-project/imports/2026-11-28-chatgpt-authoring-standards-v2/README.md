# Import: Content Authoring Standards v2 (ChatGPT, 28 Nov 2026)

**Source:** `~/Downloads/LanguaCinema-Content-Authoring-Standards-v2/` (4 files), received 28 Nov 2026 with the owner's instruction to adopt them. The files are kept unedited in `00-project/authoring/standards-v2/`, and their hashes are in `SHA256SUMS` there.

**Status:** adopted by the owner as the educational standard. The guidelines' header still says "Proposed operational standard for owner approval". That wording is ChatGPT's; the files were not edited.

**Role of each source** (from the owner's instruction):

| Source | Role |
|---|---|
| `authoring/standards-v2/CONTENT_AUTHORING_GUIDELINES_V2.md` | The educational standard |
| `authoring/SCREEN_TYPES.md`, `authoring/LESSON_FORMAT.md` | The technical contract |
| `reference-lessons/v1.0/` | Examples of implementation quality, not a screen sequence to copy |

`reviewed-against/` holds `SCREEN_TYPES.md` and `LESSON_FORMAT.md` exactly as ChatGPT reviewed them. Their hashes match `SOURCE_REGISTER.json` (`71b55d65…`, `3de68eb1…`). The live docs were then corrected (see below), so they no longer match those hashes.

## Review against the technical contract (28 Nov 2026)

Every field name, limit and rule in the guidelines was checked against the live `SCREEN_TYPES.md`, `LESSON_FORMAT.md`, `tools/proposed_lc_extensions.ts` and the app's validator and matcher. The app's code was only read.

**Consistent with the contract.** No change was needed for:

- group rules: consecutive screens, 2–6, same mode and title, `set` holds language cards, `sequence` holds answer screens, no groups in checkpoints;
- matching rules;
- the localizable fields, which are the same list as `LOCALIZABLE_FIELDS`;
- `role.facts` (1–4);
- `cue`;
- `lead_first`;
- `target_language.supporting`;
- `transcript_after`;
- `text_fallback`;
- `contraction_sensitive`;
- the six slots;
- `[,]` not allowed;
- the choice option count (2–4);
- the `{text, audio: {text, speaker}}` line shape;
- `recap`, which the preview renders but the app does not;
- `ai_conversation`, which is scripted.

**Hashes in `SOURCE_REGISTER.json`.**

- The two lesson hashes (`f727a752…`, `debba210…`) are the review-pack copies. The packs write JSON with a 1-space indent, so they hash differently from the frozen files.
- Parsed, they are identical to `reference-lessons/v1.0/A1-C01-L01.json` (`d84e0dd3…`) and `A1-C02-L01.json` (`6028bfbc…`). Both are now recorded in `reference-lessons/README.md`.
- The architecture v1.1 hash matches `imports/2026-11-28-chatgpt-a1-unit01-v1.2/architecture-v1.1/UNIT_01_ARCHITECTURE.json`.
- The guidelines v2 draft hash matches `imports/2026-11-28-chatgpt-engine-improvement-v1/CONTENT_AUTHORING_GUIDELINES_V2_DRAFT.md`.

**Where the guidelines are right and our docs were wrong or incomplete (fixed on 28 Nov):**

1. **Contractions.**
   - Our docs said the matcher doesn't expand "I've, haven't, hasn't or didn't", which implied it expands everything else.
   - The app's table (`packages/learning/src/shared/answerPattern.ts`) expands only these: I'm/im, you're, what's, it's, that's, he's, she's, we're, they're, don't/dont, doesn't/doesnt, isn't/isnt, aren't/arent, can't/cant, cannot.
   - So *name's*, *where's*, *I've*, *I'll*, *wasn't*, *won't* and others must be listed in both forms, as guidelines §10 says for *name's*. A1-C01-L01 already does this.
   - Fixed in `LESSON_FORMAT.md`, `SCREEN_TYPES.md` (generator), `AGENTS.md` and `PROJECT_STATE.md`.
2. **Image ids on inserted screens** (guidelines §12).
   - The app validator's image id pattern is `<level>-cNN-lNN-sNN-<slug>`, so a screen with a letter (`S07A`) can't carry an image whose id names that screen.
   - `SCREEN_TYPES.md` didn't say so. It now does: give a new image-bearing screen a fresh numeric id. The app backlog has an item for this.
3. **`near_misses`.**
   - `LESSON_FORMAT.md` said "every answer screen". The validator requires it on pronunciation, text_input, speaking and learner turns, not on choice, reorder or matching.
   - Guidelines §10: "no invented near-miss field on a choice or matching screen". Fixed.
4. **The example to copy.**
   - `LESSON_FORMAT.md` pointed at B1-C04-L01 as "a complete real lesson to copy from". B1-C04 is still pending owner review.
   - It now points at the reference lessons as examples of quality and says not to copy their screen sequence.
5. **The other proposed types and fields.**
   - `reply_choice`, `open_response`, `word_forms` and `dialogue.listen_first` are rendered in the preview and used in B1-C04, but no runtime test covers them. `pilot_checks.mjs` covers only the reference-lesson features.
   - Guidelines §8 asks for a targeted preview check before using them. This is now noted in `SCREEN_TYPES.md` and `LESSON_FORMAT.md`.
   - `prompts/create_lesson.md` no longer prescribes `reply_choice` and a closing `open_response`.
6. **The create, review and revise prompts.**
   - They now attach the guidelines, the brief and the checklist.
   - The create prompt starts from a filled brief and asks for the answer-test matrix.
   - A new screen type must be proposed and approved; the prompts no longer invite using one directly (guidelines §1).

**Gaps to resolve before authoring the remaining Unit 1 lessons** (both resolved later on 28 Nov by the Unit 1 authoring handoff and the owner's decision that Architecture v1.1 is approved; see `imports/2026-11-28-chatgpt-a1-unit01-authoring-handoff/IMPORT_RECORD.md`):

- **The Stage 6C.4 Unit 1 educational specification isn't in this repo.** Guidelines §1 names it, with architecture v1.1, as the controlling brief for A1 Unit 1. `SOURCE_REGISTER.json` lists it as `empower-a1-u01-stage06c4/UNIT_01_EDUCATIONAL_SPEC.md` (`cd909374…`). Please supply it with the lesson specifications.
- **Chapter structure.** Architecture v1.1 plans Unit 1 as C01 (7 lessons) and C02 "Getting to Know People" (13 lessons). The repo's A1 chapter files still hold the older plan, and the owner hasn't decided between them (`PROJECT_STATE.md`). The Chapter 1 specifications should say which lesson ids and positions they use.
- **Known metadata point (not a blocker).** Guidelines §15 notes that A1-C02-L01 lists *I am from [country]* as exposure, although S04 presents it. This is confirmed. The frozen v1.0 is unchanged; later lessons classify such variants as `supporting`.

**Not claimed:** the guidelines say ChatGPT didn't run the 84 answer tests, the 28 browser checks or the validator. They were run here on 28 Nov after this import with `tools/check_reference_lessons.sh`: validator 0 errors, all answer tests pass, both lessons match v1.0, browser checks pass. These are technical checks only, not learner evidence.
