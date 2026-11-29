# Prompt: review a lesson or chapter

**Make the files:** `node demo/app/scripts/review_pack.mjs <lesson or chapter id>`. This writes `review-packs/<id>/` and a zip.

**Attach:**
- each lesson's `-review.pdf` (screenshots of every screen, before and after answering, next to the screen's full content);
- `SCREEN_TYPES.md` and `LESSON_FORMAT.md` (the technical contract);
- `CONTENT_AUTHORING_GUIDELINES_V2.md` and `LESSON_QA_CHECKLIST.md` (the educational standard and the acceptance checklist).

All four are in the pack.

The pack's `REVIEW_REQUEST.md` is this prompt with the lesson filled in. Or paste this:

---

Please review the attached LanguaCinema lesson(s) as an experienced English teacher and learning designer. LanguaCinema is an English course app for adults whose first language is mostly Arabic. The PDF shows every screen as the learner sees it, before and after answering, next to its full content: options, feedback, accepted answers and conversation turns. SCREEN_TYPES.md and LESSON_FORMAT.md are the technical contract (the screen types and fields we can use). CONTENT_AUTHORING_GUIDELINES_V2.md is our educational standard, and LESSON_QA_CHECKLIST.md is how we accept a lesson. Judge the lesson against the guidelines and its own outcome. There is no required screen sequence.

Review:
1. **Teaching:** is the new language taught clearly, in context, with short explanations and good examples, *before* it is practised? Is anything used before it is taught, or never taught?
2. **Language:** is the English natural, correct and right for the level? Flag anything unnatural, ambiguous, or above or below the level.
3. **Practice and feedback:** is practice varied and meaningful? Does wrong-answer feedback say why and show the fix? Are any "wrong" options actually acceptable, or any answers that should be accepted missing?
4. **Flow and engagement:** does it feel like living a story, not taking a test? Anything too long, repetitive or confusing? Does it bring back earlier language?
5. **Screens:** from the screenshots, is anything unclear, crowded or easy to miss?
6. **Missing interactions:** if a learning moment needs an interaction that no screen type in SCREEN_TYPES.md supports, propose a new screen type. Give its name, the learning purpose, its fields, how it behaves (including what happens on right and wrong answers), and one example in the same JSON style. Only propose one when the existing types really can't do the job.

Keep in mind:
- The audio is the browser's voice in this preview; don't review voice quality.
- The app matches typed or spoken answers against patterns; it doesn't grade pronunciation or free writing.
- Don't suggest copying content from Busuu, Duolingo or other courses.
- Skip general advice we already follow (accessibility, localisation, design system); focus on this lesson's content.

**Answer format:**
- **Per screen:** one block per screen that needs a change, starting with the screen id on its own line (e.g. `B1-C04-L02-S05`), then what is wrong and exactly what to change. Give new wording where you can. Skip screens that are fine.
- **Whole lesson:** at most 5 general notes.
- **Checklist:** the QA checklist items that FAIL, each with the screen ids involved. Mark an item PASS only if you could check it from the PDF; say "not checkable from the pack" otherwise (audio, real devices).
- **Proposed screen types:** only if needed.

---

**Then:** send ChatGPT's answer to Claude (or save it into the demo's reviewer notes for that screen). Claude checks each point against the app and our rules before changing anything.
