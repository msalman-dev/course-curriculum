# English A2 Chapter 20 — Authoring Review v1

**Status:** AUTHORING DRAFT. Locally checked; not imported, live-validated, audio-generated or browser play-tested.

## Syllabus fidelity

- **Chapter:** A2-C20 — Talking About Future Goals.
- **Can-Do:** Explain plans for the next few months, distinguish intentions from fixed arrangements, and describe simple steps.
- **Approved sequence:** L1 Sharing My Next Goal; L2 Making a Plan in Steps; L3 A Plan or an Arrangement?; L4 Making Plans That Work; L5 Talking About My Goals.
- **Prerequisites:** A1-C22 plans; A2-C04 present continuous; A2-C19 schedules/obligations.
- **Productive grammar:** *going to* intentions (L1–L2); present continuous for confirmed arrangements (L3). *want/hope to* are bounded phrases. Evidence-based prediction is **receptive only** (L2 S13), not assessed productively.

## Created files

- data/a2_ch20_chapter.json
- data/a2_ch20_lesson_01.json
- data/a2_ch20_lesson_02.json
- data/a2_ch20_lesson_03.json
- data/a2_ch20_lesson_04.json
- data/a2_ch20_lesson_05_checkpoint.json
- EN_A2_C20_LESSON_PREVIEW_v1.md
- reviews/a2_c20_authoring_review_v1.md

## Lesson sequence and screen counts

| Lesson | Purpose | Screens | New core language |
|---|---|---:|---|
| L01 Sharing My Next Goal | Intention + reason | 13 | going to; goal; improve; save money; hope to |
| L02 Making a Plan in Steps | Sequence an achievable plan | 13 | first, then, after that; start/continue; next month |
| L03 A Plan or an Arrangement? | Tell decided intention from booked time | 13 | fixed arrangement using present continuous + time |
| L04 Making Plans That Work | Integrate and adjust after new work shift | 9 | **none** |
| L05 Talking About My Goals | Fresh schedule and photo goal | 8 | **none** |
| **Total** | | **56** | |

## Screen type distribution

- `ai_conversation`: **2**
- `ai_setup`: **2**
- `checkpoint_intro`: **1**
- `choice`: **14**
- `comparison`: **4**
- `dialogue`: **3**
- `language_card`: **6**
- `lesson_opening`: **4**
- `notice`: **3**
- `pronunciation`: **3**
- `reorder`: **5**
- `situation`: **1**
- `speaking`: **4**
- `text_input`: **4**

## Productive and assessment review

- Six lesson/assessment JSON files, unique sequential screen IDs; 56 total.
- Every teaching speaking or writing screen has **3 accepted models** and **2 specific near misses**, plus feedback with an accepted complete model.
- Both conversations are **scripted/branch-authored**; their internal `ai_` schema labels are not learner-facing LLM claims.
- L04 practice: Leo wants to improve English; a changed Tuesday work shift moves **flexible speaking practice** to Thursday; Wednesday 6 p.m. meeting stays booked.
- L05 transfer: photography goal; confirmed **Saturday 10 a.m. photo walk**; changed Thursday 6 p.m. workshop conflicts with work until 7; learner changes the **flexible Sunday practice** step. Different person, goal, timing and event.
- Checkpoint: **5 scored items** across **4 weighted components** (two retrieval screens, one critical reading screen, one reorder, one conversation); weights `retrieval=10`, `listening=20`, `language_control=20`, `can_do=50`.
- Critical **reading** item is `A2-C20-L05-S03` and uses the engine's existing component ID **`listening`**. This label/skill mismatch must be verified with the live repo before import; do not claim reading is acoustically assessed.
- Conversation has **4 required learner moves** and 1 optional closing; each required move has a separate targeted retry focus. The critical comprehension item also has a retry.
- Checkpoint first accepted learner models vs integration first models: **0 exact duplicates**. Shared functional chunks remain legitimate but are used with new details.
- `recycled_language` is nonempty on L04 and L05; both have no new core language.
- Checkpoint *other_items_min_percent=70*, *can_do_min=2* and one critical screen.

## Risks and limitations

1. **Live engine verification pending.** Static shape is patterned on A2-C10 and conforms to the prior package's `lc-lesson/0.2` structure. No repo validator, runtime matcher, importer, voice generation or browser tests have been run.
2. **Reading score mapping.** The existing 20-point engine field is called `listening`, although the critical task is reading; verify that it correctly processes scored text before import.
3. **Personalisation.** Open-ended learner-defined goals should not be auto-scored by a fixed pattern matcher. These authored tasks use bounded scenarios and multiple alternatives. The full learner freedom can be added in a later engine-backed quality pass.
4. **A2 phrasing.** The plan asks for meaningful connected steps. Learners practise these in L02 and produce them with a scaffold before the S5 checkpoint.
5. **Visuals.** Image briefs reference existing English cast; no binary character art or audio files are generated here.

## Local checks performed

- Python `json.loads` all 6 files: PASS.
- Screen identifiers and expected sequence: PASS.
- Five approved lesson positions and screen counts: PASS.
- No new L04/L05 core: PASS.
- Productive answer alternatives and feedback model inclusion: PASS.
- Image brief suffix: PASS.
- Checkpoint items, weights, critical screen and retry entries: PASS.
- Practice/checkpoint first model exact duplicate check: PASS (0).

**Recommendation:** READY FOR LIVE-REPO VALIDATOR REVIEW, not yet marked playable/import-ready.

## Final quality polish

- Retained all 56 screens and the approved five-lesson order.
- Removed unsupported **will** alternatives from productive L02 models.
- Kept future arranged-time language for L03 teaching rather than an early L01 distractor.
- Changed L04 daily-step advice to natural **You can ...** / **First, ...** phrasing.
- Corrected L05 reorder to contain **three** genuinely ordered steps, rather than only two.
- Restored `support_range: S1-S3` in the first four lessons to match the prior authoring contract.
