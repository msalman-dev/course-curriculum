# LanguaCinema local visual demo

Open `index.html` in a modern browser. It is a standalone file with its course snapshot, styles and application code embedded. No installation, login, API key or server is required. The local preview opened during development is temporary; the HTML file is the permanent deliverable.

## What you can try

- Browse all current English A1–C1 chapters and their actual lesson counts.
- Play the 481 current full lesson drafts; inspect 265 clearly labelled outlines without pretending they contain authored activities.
- Move through lesson screens, choose answers, compare typed responses, build ordered sentences and follow scripted conversation turns.
- Use optional browser text-to-speech. Voice availability depends on the browser/OS; these are not generated course recordings.
- Leave notes per chapter, lesson or screen. They are stored in that browser and can be exported as JSON. Notes are not written automatically to curriculum files or sent anywhere. Export before switching browsers/origins or clearing browser storage. Some browsers restrict storage for local files; use the temporary local-server option if needed.
- Use Recent changes to find A1 C01–C09/C16/C25, A2 C27 and B1 C01–C25.

## Honest limits

This is an editorial testing demo, not the production learning app. It uses simplified pattern comparisons and basic scripted branch inserts. It does not implement production support-ladder scoring, mastery, targeted retry merging, real speech assessment, free-writing evaluation, every off-script response or validated CEFR assessment. Review tools can reveal source JSON and answers; this is not a secure exam. No microphone recording is requested. Images are deferred.

Displayed course content comes from current active files, not duplicated historical source snapshots. Counts and rendered lesson lists are dynamic. The current 4–8 range is an observation, not an allowed range or quota. The builder has no fixed chapter/lesson totals or six-lesson assumption.

The HTML is a snapshot. After any curriculum changes, rebuild it with:

```bash
python3 /home/mahmoud/Documents/course-curriculum/demo/build_demo.py
```

`build_demo.py` reads from its parent curriculum folder and uses `app.js` and `styles.css` to regenerate `index.html`. `snapshot_manifest.json` records exact input hashes and counts. Future source-version changes must be reflected in the builder's plan-file paths. Rebuilding invalidates demo answer/progress records for a changed fingerprint while preserving review notes.

For browser storage behaviour consistent with hosted pages, optionally start a local-only server from this folder:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8765/`. Stop the server when finished. It serves only this demo folder. Do not treat tests here as production importer/player tests.

Current user-facing date: 25 October 2026, Asia/Riyadh. Review/validation: `../00-project/reviews/2026-10-25-demo-and-a1-c01/`.

Latest content/review batch: `../00-project/reviews/2026-10-25-review-and-b1-c02/review_report_v1.md`. C03 uses its recorded lesson-array order, including new spelling. Full authoring drafts do not imply release readiness. The current rebuilt snapshot has static/data checks; its browser verification was blocked by the local-file URL policy.

Newest batch: `../00-project/reviews/2026-10-25-review-and-b1-c03/review_report_v1.md`. There are now 3,001 authored screens. C07 includes colour samples rendered directly in the demo; current production support for that draft field remains unverified. Current snapshot has static/data/pattern checks, without a new browser play-test.

Current production batch: B1 C04–C06, 20 new full drafts. Snapshot totals: 335 full lessons, 410 outlines, 3,166 screens. One demo delivery covers the whole batch. Evidence: `../00-project/reviews/2026-10-25-b1-c04-c06/batch_review_v1.md`. Current production-player and new browser validation remain pending.

Latest batch: C07–C10, 25 full drafts. Snapshot: 360 full lessons, 385 outlines, 3,360 screens. Evidence: `../00-project/reviews/2026-10-25-b1-c07-c10/batch_review_v1.md`. Local checks do not imply current-player or new browser validation.


## Earlier continuation — 26 October 2026: B1 C11–C14

Added **27 full lesson drafts / 207 screens**: C11 seven, C12 eight, C13 six, C14 six. B1 C01–C14 now has **90 authored lessons / 66 outlines**. Active English totals: **387 full drafts / 358 outlines / 745 entries / 126 chapters**, with **3,567 demo screens**.

Next bounded production batch: **B1 C15–C18**, with consolidated checks and one demo update. Preserve existing C01–C14 drafts. Then C19–C22 and C23–C25, followed by complete-level review. Keep A1/A2/end-to-end review queued separately: C03 first/last-name and full-form writing alignment; deeper C06, then C09/C10–C12; delayed evidence for C06/C09/C16/C25.

Evidence: `00-project/reviews/2026-10-26-b1-c11-c14/batch_review_v1.md` from the curriculum root. Actual A2 prerequisite records, instruction/practice/output links and concrete fresh retry supplements are saved inside each new chapter. Local checks passed; current-player import/schema/matching/scoring/transcript/retry delivery and authentic production assessment remain pending. One functional SVG class poster supports the linked-post reading task; no website artwork or recorded audio was generated. German remains next after English; all C2 and website images remain deferred.


## Earlier continuation — 26 October 2026: B1 C15–C18

Added **23 full lesson drafts /171 screens**: C15 six, C16 five, C17 six, C18 six. B1 C01–C18 now has **113 authored lessons /43 outlines**. Active English totals: **410 full drafts /335 outlines /745 entries /126 chapters**, with **3,738 demo screens**.

Next bounded production batch: **B1 C19–C22**, with consolidated checks and one demo delivery; then C23–C25 and complete-level review. Preserve C01–C18 drafts. Keep the separate A1/A2/end-to-end review carryforwards: C03 name/form-writing alignment; deeper C06, then C09/C10–C12; delayed evidence for C06/C09/C16/C25.

Evidence: `00-project/reviews/2026-10-26-b1-c15-c18/batch_review_v1.md` from the curriculum root. Each new chapter has complete readable content, actual A2 prerequisite records, teaching/practice/output links, selected lexical-item anchors and fresh retry supplements. Direct B1 prerequisites now include the earlier skills actually retrieved, without ID/count changes. Three accessible calendar/survey tables support the demo; critical listening transcripts/answers are not supplied as visible tables. Local data/helper checks passed; current-player import/schema/matching/scoring/transcript/retry delivery and analytic/human performance review remain pending. No recorded audio or website artwork generated. German follows English; C2 and website artwork remain deferred.


## Earlier continuation — 26 October 2026: B1 C19–C22

Added **26 full lesson drafts /182 screens**: C19 six, C20 seven, C21 seven, C22 six. B1 C01–C22 now has **139 authored lessons /18 outlines**, from **157 planned entries**. Active English totals: **436 full drafts /310 outlines /746 entries /126 chapters**, with **3,920 demo screens**.

C21 now separates statement/reference reporting from question reporting. New **B1-C21-L07** is third in teaching order; existing L01–L06 IDs and their outcomes are retained. The chapter order, progression/lexical schedules, tracker, demo and count metadata are reconciled. Data filenames follow teaching position, and lesson IDs remain the stable references. See the explicit change record in the batch review folder.

Next bounded production batch: **B1 C23–C25**, followed by complete B1 review. Preserve C01–C22 drafts. Keep the separate A1/A2/end-to-end review: C03 name/form-writing alignment; deeper C06, then C09/C10–C12; delayed evidence for C06/C09/C16/C25. B2/C1 full production and German remain unfinished; C2 and website artwork stay deferred.

Evidence: `00-project/reviews/2026-10-26-b1-c19-c22/batch_review_v1.md` from the curriculum root. Each chapter has full readable content, actual A2 prerequisite records, teaching/practice/output references, lexical anchors and fresh retry supplements. Local data/helper checks passed; current-player import/schema/matching/scoring/transcripts/retry delivery, audio and valid independent-performance evaluation remain pending. Three accessible development-source tables were added; critical listening answers are not shown as tables. No recorded audio or website artwork generated.


## Earlier continuation —26 October2026: B1 full drafting finished

**All157 B1 lessons across25 chapters now have full authoring drafts.** Added C23–C25:18 lessons/124 screens (5/6/7 lessons). Whole-B1 review also added two separate independent C01 checkpoint artifacts, repaired C06/C08 model-pattern mismatches and fixed broad-pattern support in the local preview. B1 contains1,244 screens. Active English totals: **454 full drafts /292 outlines /746 entries /126 chapters**, with **4,046 demo screens**. B2 has152 outline-only lessons; C1 has140. Full drafting is not live/editorial release approval.

The whole-B1 coverage/consistency check verifies157 files,25 checkpoints,40 feature paths, all selected lexical-schedule reference IDs and nine actual B2 handoff placements. It is a data/placement review plus focused editorial work, not a human approval of every sentence. Independent speaking/writing, pronunciation, audio, current-player schema/import/scoring/support/transcript and retry delivery remain pending.

Next production: **B2 C01–C04 full content**, starting from the existing v0.1 design and verified B1→B2 handoff; preserve B1 drafts. Do not add advanced narrative/aspect/reporting before the planned baseline retrieval. B1 C21 teaching order remains L01,L02,L07,L03,L04,L05,L06. Keep the separate A1/A2 and full English A1–C1 editorial/live review open (C03 name/form-writing; deeper C06/C09/C10–C12; delayed evidence C06/C09/C16/C25). German full development remains unfinished. C2 and website artwork stay deferred.

Read `00-project/reviews/2026-10-26-b1-complete-draft-review/whole_b1_review_v1.md` and `00-project/reviews/2026-10-26-b1-c23-c25/batch_review_v1.md` from the root. The final mission collects independent update, notes and reflection separately and has an authored fresh partner pack; no automated proficiency certification is claimed.


## Latest continuation — 26 October 2026: B2 C01–C04

Added **27 full B2 lesson drafts /180 screens**: C01 six, C02 seven, C03 six, C04 eight. B2 now has **27 authored /125 outline-only lessons**, across24 planned chapters/152 entries. English totals: **481 full drafts /265 outlines /746 entries /126 chapters**, with **4,226 demo screens**. B1 remains157 full drafts; C1 has140 outlines. These are authoring drafts, not release approval.

Next bounded production: **B2 C05–C08**, following the existing v0.1 progression and actual B1 handoff. C07 deliberately separates modal/perfect passive and causative/service negotiation: do not compress them into a single grammar lesson or require them in earlier learner models. Preserve C01–C04 originals and their evidence maps. B1 C21’s stable L07 remains third in teaching order.

Read `00-project/reviews/2026-10-26-b2-c01-c04/batch_review_v1.md` from the root. Each new chapter has original full input/practice/output, actual B1 prerequisite records, lexical anchors, four fresh checkpoint/retry/reviewer packs in total, and honest independent-task criteria. Tag-tone and relative-boundary listening need recorded contours; script labels are explanations, not auditory evidence. Current-player schema/import/matching/scoring/support/transcripts/retry delivery and human/valid analytic evaluation remain pending. No recorded audio or website artwork generated; C04 includes one functional SVG reading sketch.

Keep the separate A1/A2 and full English A1–C1 editorial/live review open, including name/form-writing, deeper C06/C09/C10–C12 and delayed-evidence carryforwards. B1 line-by-line editorial/workload/performance review remains open beyond its completed local coverage checks. German remains unfinished. C2 and website artwork stay deferred.
