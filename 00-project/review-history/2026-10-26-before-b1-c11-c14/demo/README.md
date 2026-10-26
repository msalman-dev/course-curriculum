# LanguaCinema local visual demo

Open `index.html` in a modern browser. It is a standalone file with its course snapshot, styles and application code embedded. No installation, login, API key or server is required. The local preview opened during development is temporary; the HTML file is the permanent deliverable.

## What you can try

- Browse all current English A1–C1 chapters and their actual lesson counts.
- Play the 360 current full lesson drafts; inspect 385 clearly labelled outlines without pretending they contain authored activities.
- Move through lesson screens, choose answers, compare typed responses, build ordered sentences and follow scripted conversation turns.
- Use optional browser text-to-speech. Voice availability depends on the browser/OS; these are not generated course recordings.
- Leave notes per chapter, lesson or screen. They are stored in that browser and can be exported as JSON. Notes are not written automatically to curriculum files or sent anywhere. Export before switching browsers/origins or clearing browser storage. Some browsers restrict storage for local files; use the temporary local-server option if needed.
- Use Recent changes to find A1 C01–C09/C16/C25, A2 C27 and B1 C01–C10.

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
