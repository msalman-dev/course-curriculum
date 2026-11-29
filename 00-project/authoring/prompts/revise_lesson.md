# Prompt: revise a lesson from feedback

Use this when you want ChatGPT itself to apply review notes. Otherwise send the notes to Claude.

**Attach:** the lesson's `.json` (from the review pack, or from `levels/.../data/`), `SCREEN_TYPES.md`, `LESSON_FORMAT.md`, `standards-v2/CONTENT_AUTHORING_GUIDELINES_V2.md`, and the feedback. Reference lessons v1.0 are frozen: revise them only with an owner decision and a new version.

---

Here is LanguaCinema lesson [B1-C04-L02] (JSON) and review feedback on it. Revise the lesson to apply the feedback points that are correct, and keep everything that already works.

Rules:
- **Ids:** keep every existing screen id. A new screen goes after the screen it follows, with a letter (`-S07A`, `-S07B`). Don't renumber, and don't change the lesson id.
- **Format:** follow SCREEN_TYPES.md and LESSON_FORMAT.md exactly; follow the guidelines for teaching decisions. Every typed or spoken answer keeps at least one `near_misses` entry, and any bold model answer in feedback must be accepted. List contractions the matcher doesn't expand in both forms (`(My name's|My name is)`, `(I've|I have)`).
- **Characters and spelling:** speakers come from the chapter cast. British spelling.
- **Feedback you disagree with:** don't apply a point you think is wrong; list it at the end with your reason.
- **New screen types:** if a point needs a new screen type or field, describe it in a "PROPOSED PREVIEW EXTENSION" section (name, purpose, fields, behaviour, example) instead of inventing fields silently, and say what the lesson does until it is approved.

**Output:** the whole revised lesson as one JSON object in a single ```json code block. Then answer tests for every changed answer screen (`{"<screen id>[#turn]": {"accept": [...], "near": [...], "none": [...]}}`). Then a list of what you changed, by screen id, and the points you didn't apply, with reasons.

---

**Then:** import it with `node tools/import_lesson.mjs <file>`. It validates first, backs up the old file and replaces it. Rebuild the preview and play it.
