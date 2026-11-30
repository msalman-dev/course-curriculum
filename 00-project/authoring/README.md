# Authoring kit: working with ChatGPT (or anyone) on lessons

| File | What it is |
|---|---|
| [standards-v2/](standards-v2/README.md) | **The educational standard** (adopted 28 Nov 2026): [Content Authoring Guidelines v2](standards-v2/CONTENT_AUTHORING_GUIDELINES_V2.md), the [lesson brief template](standards-v2/LESSON_BRIEF_TEMPLATE.md), the [QA checklist](standards-v2/LESSON_QA_CHECKLIST.md), and which checklist items a tool checks. |
| [SCREEN_TYPES.md](SCREEN_TYPES.md) | **Technical contract:** every screen type, its purpose, fields, behaviour and a real example. Generated; rebuild with `python3 tools/build_screen_types_doc.py`. |
| [LESSON_FORMAT.md](LESSON_FORMAT.md) | **Technical contract:** the shape of a lesson and chapter file, plus the format rules. |
| `00-project/reference-lessons/` | Reference lessons v1.0 (frozen): examples of implementation quality, not a screen sequence to copy. |
| `course-maps/<LEVEL>_COURSE_MAP.md` | What each chapter and lesson actually teaches, generated from the lesson files: `python3 tools/build_course_map.py A1 A2 B1`. Send it with the level's syllabus so ChatGPT knows what learners already know. |
| Level syllabus | A1: `levels/a1/00-canonical/a1_canonical_syllabus_v1_locked.md` (the full plan: scope, progression, chapter goals). B1: `levels/b1/01-curriculum-development/en_b1_syllabus_and_lesson_outlines_v0.4.md`. |
| [standards-v2/AMENDMENT-2026-11-30-LEARNING-EXPERIENCE-DESIGN.md](standards-v2/AMENDMENT-2026-11-30-LEARNING-EXPERIENCE-DESIGN.md) | **Learning Experience Design Standards** (owner, 30 Nov 2026): an approved experience design before any lesson's final JSON; mobile-first presentation; listening/reading validity. |
| [TESTING_POLICY.md](TESTING_POLICY.md) | **Testing and review-pack policy** (owner, 30 Nov 2026): four test levels chosen by the change (`tools/run_checks.mjs`, `tools/test_impact.json`), parallel runs with recorded retries, one complete regression on the final candidate, full vs delta review packs. |
| [prompts/create_lesson.md](prompts/create_lesson.md) | Prompt for ChatGPT to write a new lesson. |
| [prompts/review_lesson.md](prompts/review_lesson.md) | Prompt for ChatGPT to review a lesson or chapter (and propose new screen types if needed). |
| [prompts/revise_lesson.md](prompts/revise_lesson.md) | Prompt for ChatGPT to apply review notes to a lesson. |

## Review a lesson or chapter

1. Build the preview: `node demo/build_preview.mjs`.
2. Make a review pack: `node demo/app/scripts/review_pack.mjs B1-C04-L02`, or `B1-C04` for a whole chapter. For focused corrections to a reviewed lesson, make a **delta pack** instead: `--delta S05,S12 --baseline <baseline pack>` (only the affected screens; see [TESTING_POLICY.md](TESTING_POLICY.md) §5).
   - It writes `review-packs/<id>/` and `review-packs/<id>.zip`.
   - Per lesson there's a PDF with every screen's screenshot (before and after answering) next to its full content, the lesson as Markdown and JSON, and the screenshots as PNGs.
   - It also includes `REVIEW_REQUEST.md` (the prompt, filled in), `SCREEN_TYPES.md` and `LESSON_FORMAT.md`.
3. In ChatGPT: upload the PDF(s), `SCREEN_TYPES.md` and `LESSON_FORMAT.md`, then paste `REVIEW_REQUEST.md`.
4. Send ChatGPT's answer to Claude. It checks each point against the app and our rules, applies the good ones and explains any it skips.

**Quicker, text only:** in the demo, open the reviewer panel inside a lesson and choose **Download lesson content (.md)**.

## Create a new lesson with ChatGPT

Only once the owner has supplied the lesson's educational specification.

1. Use [prompts/create_lesson.md](prompts/create_lesson.md). Attach the guidelines, the lesson brief (or the specification), `SCREEN_TYPES.md`, `LESSON_FORMAT.md`, the chapter file, the earlier lessons of the chapter and one reference lesson.
2. Save the answer to a file; the code fence can stay. Then run `node tools/import_lesson.mjs that-file.json`.
   - It checks the lesson with the app's validator in a temporary copy, and writes nothing if there are errors. Paste the errors back to ChatGPT.
   - If it passes, it saves the file in the chapter folder and adds the lesson to the chapter.
   - Use `--dry-run` to check without saving.
3. Validate the chapter with the lesson's answer tests, rebuild the preview and play the lesson (support text on and off). Test at the level the change needs (`node tools/run_checks.mjs --changed <files>`; [TESTING_POLICY.md](TESTING_POLICY.md)); a new lesson gets a full pack and, before acceptance, the chapter regression. Then make a review pack and fill in the QA checklist (`briefs/<lesson id>-qa.md`).

**A new chapter:** ChatGPT also writes the chapter file. Import both files at once: `node tools/import_lesson.mjs chapter.json lesson1.json … --chapter-dir levels/<level>/02-pilots/chNN-<slug>/data`.

## New screen types

If ChatGPT's review or new lesson includes a "PROPOSED PREVIEW EXTENSION" (or "PROPOSED SCREEN TYPE"), the owner approves it first (guidelines §1). Then Claude builds it in the preview (`demo/app/src/proposed-screens/`), adds it to the checker (`tools/proposed_lc_extensions.ts`) and to `SCREEN_TYPES.md`, adds a runtime check, and documents how to port it to the app. The app gets it when the owner ports the proposed types.

## Keep in mind

- **Validation is technical only.** A lesson that passes is importable; whether it teaches well is something to judge by playing it and reviewing it.
- **B1-C04 is generated.** It comes from `source/author_c04_r4.py`; tell Claude when you import into that chapter, so the script and the files stay in step.
- **The preview's player is pinned.** It uses the app's player as of 13 Nov 2026 (`demo/tools/pin_app_web.sh`), because the app's new learning engine replaced that player. See `demo/README.md`.
