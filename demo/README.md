# LanguaCinema curriculum preview

`index.html` is a standalone, learner-facing preview of the English course. It opens directly from disk; no server or login is needed. It plays lessons with the real LanguaCinema course-player components, imported at build time from the app repo.

The earlier reviewer workbench is archived in `../00-project/backups/2026-10-27-legacy-demo-workbench/`.

## What you see

- **Course page:** modelled on the app's learner course view (`web/src/views/Stories.tsx`), with a level picker and chapters shown as modules with their lessons.
  - Planned lessons that only have an outline show as "Coming soon".
  - The rebuilt B1 Chapter 4 is highlighted for review.
- **Lesson player:** the app's own `CoursePlayer` chrome and screens: close button, progress bar, one Continue button and the same feedback.
  - `app/src/player/PreviewCoursePlayer.tsx` is a fork of `CoursePlayer.tsx`. Its only changes, each marked `PREVIEW`, render the proposed screen types and report the current screen to the review panel.
  - Checkpoint scoring and retry are the app's real logic.
- **Proposed screen types:** `reply_choice`, `open_response`, `dialogue.listen_first` and `recap`. They are written in the app's style; see `app/src/proposed-screens/README.md` for fields and porting notes.
- **Interface language:** English or Arabic (right-to-left), using the app's own message files. Lesson content stays left-to-right.
- **Reviewer tools:** a slim tab on the screen edge. It shows:
  - the lesson and screen IDs and the screen type;
  - what the app's content validator says about the lesson;
  - the screen data;
  - notes per screen and per lesson. Notes are saved in this browser only. Inside a lesson, **Export this lesson’s notes** saves just that lesson (its lesson note and screen notes, with each screen’s number, type and title); **Export all notes** saves everything.

## Rebuild

```bash
node demo/build_preview.mjs --as-of 2026-10-27     # from the curriculum root
node demo/app/scripts/smoke.mjs                     # optional browser smoke test + screenshots
node demo/app/scripts/playthrough.mjs B1-C04-L01 …   # plays every screen of real lessons as a good learner would
```

The build does the following:
1. Reads chapter and lesson files from `levels/*/02-pilots/*/data/`. Level plans fill in outline-only lessons; a chapter file decides lesson order and count.
2. Runs the app's validator (`server/src/modules/course-content/lcContent.validate.ts`) over every chapter.
3. Builds `app/` with Vite into one file, `demo/index.html`.
4. Writes `snapshot_manifest.json`, with input hashes and counts.

First run: `npm install --prefix demo/app`.

The build needs the LanguaCinema repo; set `LANGUACINEMA_ROOT` if it isn't at `/home/mahmoud/Documents/In-Progress/LanguaCinema`. The built `index.html` doesn't need the repo.

## Limits

- **Audio:** the browser's voice, with a stable voice and pitch per character. The app voices lines with server-side edge-tts instead. The owner decided (27 Oct 2026) not to generate audio for the preview; the build's optional `demo/audio/manifest.json` hook stays unused.
- **Speech recognition:** the browser's (Chrome/Edge), as in the app. Typing always works.
- **No server:** nothing syncs. Finished lessons, notes and the chosen level or language are stored in this browser only.
- **Validator counts:** these report import readiness, not teaching quality.
- **Proposed screen types:** the real validator rejects them until they are added to the app. The review panel lists them separately from content errors.
- **Smoke test:** checks rendering and basic flows in headless Chrome, with speech stubbed. It is not a learner test.

## Keeping the preview in step with the app

**Pinned since 27 Nov 2026.** On 13 Nov the app replaced this course player with its new learning engine (`web/src/components/learning/`; it plays lessons converted to `lc-lesson/1`). So the preview builds against a snapshot of the app's web source at commit 2fa540f, the last one with the old player. Make the snapshot with `demo/tools/pin_app_web.sh [commit]`; it goes to `demo/vendor/languacinema-web`, which git ignores. It's a read-only `git archive`, so the app repo isn't changed. Without the snapshot, the build falls back to the live app, which no longer has these components. The validator still runs from the live app's server.

The preview renders lessons with the (pinned) app components. Two things are copies and need re-syncing when that player changes:

- `app/src/player/PreviewCoursePlayer.tsx` is a fork of the app's `CoursePlayer.tsx`; every preview change is marked `PREVIEW`.
- The forks in `app/src/proposed-screens/*Plus.tsx` and `ScriptedConversationPlus.tsx` copy app screens and add proposed behaviour.

The styles are not copies. `app/src/index.css` imports the app's `globals.css` (tokens, dark theme, motion, text size), and `app/tailwind.config.js` extends the app's `tailwind.config.mjs`. The app's providers are the real ones; `main.tsx` wraps everything in `ExperienceProvider` (sounds, haptics, confetti, preferences).

Last re-sync: 31 Oct 2026, after the app's redesign (design tokens and dark theme, lesson streak and sounds, autoplay setting). The pre-sync copies are in `00-project/backups/2026-10-31-preview-before-app-redesign-sync/`.

## Review packs and lesson content

- `node demo/app/scripts/review_pack.mjs <lesson or chapter id> [--dark]` plays each lesson like a learner who answers well. Per lesson it writes a PDF with every screen's screenshot (before and after answering) next to its full content, the lesson as Markdown and JSON, and the PNGs, to `review-packs/<id>/` and `review-packs/<id>.zip`. It also includes the filled-in review prompt and the two references. See `00-project/authoring/README.md`.
- In the reviewer panel, inside a lesson, **Download lesson content (.md)** saves the same readable script, without screenshots.
- `node demo/app/scripts/playthrough.mjs <lesson or chapter id …>` plays lessons at any level and fails if a screen can't be completed.
