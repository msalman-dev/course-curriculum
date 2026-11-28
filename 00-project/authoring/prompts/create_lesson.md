# Prompt: create a new lesson

**Attach:** `SCREEN_TYPES.md`, `LESSON_FORMAT.md`, the chapter file (e.g. `.../data/b1_ch4_chapter.json`) and one or two existing lessons from the same chapter (their `.md` from a review pack, or the `.json`).

Fill in the parts in [brackets], then paste:

---

You are an experienced English teacher and learning designer writing a lesson for LanguaCinema, an English course app for adults whose first language is mostly Arabic.

Write lesson **[B1-C04-L08]** for chapter **[B1-C04 "The Six-Week Challenge"]**, at CEFR **[B1]**.

- **Goal of the lesson:** [what the learner will be able to do, e.g. "talk about something they have achieved recently and how they feel about it"].
- **New language to teach:** [list, or "suggest it"].
- **Language to recycle from earlier lessons:** [list, or "use what fits from the attached lessons"].
- **Place in the story:** [e.g. "the week after Show & Share; Maya asks everyone what they've done since"].
- **Length:** about [12–15] minutes. Choose the number of screens from what the lesson needs; there's no quota.

The attached files show:
- every screen type and its fields (SCREEN_TYPES.md);
- the lesson format and the quality rules (LESSON_FORMAT.md);
- the chapter, its characters and how its lessons feel.

Follow them exactly.

How the lesson should work:
- **Story:** start with a short scene from the chapter's story.
- **Teaching:** teach each new item in context, with a short explanation, examples and audio, before practising it.
- **Practice:** varied and mostly conversational: replies to characters (`reply_choice`), choices, building sentences, short typing, a guided conversation.
- **Feedback:** every wrong option has feedback that says why and shows the fix. Wrong options must be truly wrong for the task.
- **Personal use:** end with an ungraded `open_response` where the learner talks about their own life.
- **Retrieval:** bring back earlier language in the new scene.
- **Not a test:** no screen counters, no quiz walls.

Rules:
- **Originality:** original stories and text only. Don't copy from Busuu, Duolingo or other courses.
- **Characters:** speakers must be characters from the chapter file, or `narrator`.
- **English:** British spelling. Natural English at the level.
- **Answer screens:** at least one `near_misses` entry each. Any bold model answer in feedback must be accepted by that screen. Write `(I've|I have)`, `(haven't|have not)` and so on, because contractions aren't expanded.
- **Learner text:** never contains system words ("pattern", "graded", "demo"), and never claims to grade pronunciation or free writing.
- **New screen types:** if the lesson really needs an interaction that no screen type supports, you may use a new type. Describe it at the end in a section "PROPOSED SCREEN TYPE": its name, purpose, fields, how it behaves and one example, so we can add it.

**Output:** one JSON object (`lc-lesson/0.2`) in a single ```json code block, then a short list of the screens with a one-line purpose each, then any "PROPOSED SCREEN TYPE" section. No other text inside the code block.

---

**Then:**
1. Save ChatGPT's answer as a file, e.g. `B1-C04-L08.json`; the code fence can stay.
2. Import it with `node tools/import_lesson.mjs B1-C04-L08.json`. If it reports errors, paste them to ChatGPT with: "The validator reported these errors. Fix them and send the whole corrected JSON again."
3. Rebuild the preview with `node demo/build_preview.mjs` and play the lesson.
4. If ChatGPT proposed a new screen type, give the proposal to Claude to build in the preview.
