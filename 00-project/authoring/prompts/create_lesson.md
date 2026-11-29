# Prompt: create a new lesson

**Only when the owner has supplied the lesson's educational specification.** Don't use this to generate lessons ahead of their specifications.

**Attach:**
- `standards-v2/CONTENT_AUTHORING_GUIDELINES_V2.md` (the educational standard);
- the filled lesson brief (`standards-v2/LESSON_BRIEF_TEMPLATE.md`), or the specification so ChatGPT can fill it first;
- `SCREEN_TYPES.md` and `LESSON_FORMAT.md` (the technical contract);
- the chapter file and the earlier lessons of the chapter (their `.md` from a review pack, or the `.json`);
- one reference lesson (`00-project/reference-lessons/v1.0/A1-C01-L01.json` or `A1-C02-L01.json`).

Fill in the parts in [brackets], then paste:

---

You are an experienced English teacher and learning designer writing a lesson for LanguaCinema, an English course app for adults whose first language is mostly Arabic.

Write lesson **[A1-C01-L02]** for chapter **[A1-C01 "…"]**, at CEFR **[A1]**, from the attached educational specification and lesson brief.

The attached files are:
- **CONTENT_AUTHORING_GUIDELINES_V2.md**, the educational standard. Follow it.
- **SCREEN_TYPES.md and LESSON_FORMAT.md**, the technical contract. Use only the types and fields documented there, exactly as documented.
- **A reference lesson.** It shows the implementation quality we expect. It is **not** a screen sequence or a screen count to copy: choose this lesson's activities from its own outcome and its language.
- The chapter and its earlier lessons, so you know what learners already know.

Before the JSON:
1. **The brief.** Complete the lesson brief if it isn't complete: language ownership (core, supporting, exposure, recycled, bounded), the activity sequence with stable screen ids, and what is not assessed.
2. **Capability gaps.** If the outcome needs an interaction that the documented types can't express, don't invent a field. Describe it in a section "PROPOSED PREVIEW EXTENSION": name, learning purpose, fields, behaviour on right and wrong answers, and one example. Then say what the lesson does until it is approved, or mark the lesson as blocked on it.

Rules that are easy to miss:
- **Ids:** `<lesson id>-S01`, `-S02`, …, in order. Keep any existing ids you are given.
- **Required and optional Arabic:** anything needed to answer (meanings, recall `cue`s, Arabic options, matching items) goes in base fields. Only guidance goes in `localizations.ar`.
- **Answers:** list every contraction the matcher doesn't expand in both forms (see LESSON_FORMAT.md). Any bold model answer in feedback must be accepted.
- **Learner text:** no system words ("pattern", "graded", "demo"). Never claim to grade pronunciation or free writing.
- **Originality:** original stories and text only. Don't copy from Empower, Busuu, Duolingo or other courses. British spelling. Speakers come from the chapter cast or are `narrator`.

**Output, in this order:**
1. The completed brief (Markdown).
2. The lesson as one JSON object (`lc-lesson/0.2` with the documented preview fields) in a single ```json code block. No other text inside it.
3. The answer tests, as a second ```json block: `{"<screen id>[#turn index]": {"accept": [...], "near": [...], "none": [...]}}`. Include the intended answer, natural alternatives, contraction variants, a missing key word, a wrong assigned fact and the Arabic cue typed back.
4. Any "PROPOSED PREVIEW EXTENSION" section.

---

**Then:**
1. Save the JSON block as e.g. `A1-C01-L02.json`, the tests as `A1-C01-L02.tests.json`, and the brief as `levels/<level>/02-pilots/chNN-<slug>/briefs/<lesson id>-brief.md`.
2. Import with `node tools/import_lesson.mjs A1-C01-L02.json`. If it reports errors, paste them to ChatGPT with: "The validator reported these errors. Fix them and send the whole corrected JSON again."
3. Validate the chapter with the tests (`tools/validate_with_app.ts <chapter>/data --tests A1-C01-L02.tests.json`), rebuild the preview (`node demo/build_preview.mjs`) and play the lesson with support text on and off.
4. Run `tools/check_reference_lessons.sh`, then fill in `standards-v2/LESSON_QA_CHECKLIST.md` as `briefs/<lesson id>-qa.md`.
5. A proposed extension goes to the owner for approval; Claude builds and tests it in the preview only after that.
