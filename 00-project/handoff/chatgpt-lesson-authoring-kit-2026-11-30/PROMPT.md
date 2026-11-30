# Writing LanguaCinema lessons: brief for ChatGPT

You are writing **complete, import-ready lessons** for the LanguaCinema standalone preview. Deliver the final lesson files, not a design. The project owner imports your files, plays them, and then sends you notes on the screens to change.

## What is in this kit

| Folder | Files | Use |
|---|---|---|
| `contract/` | `SCREEN_TYPES.md`, `LESSON_FORMAT.md` | **The technical contract.** Every screen type and field, with real examples and the answer-pattern syntax. Your files must follow it exactly. |
| `standards/` | The authoring guidelines v2, the QA checklist, the lesson brief template, and the two owner amendments (vocabulary scope, character consistency). The amendments win where they differ. | **The educational standard.** |
| `examples/` | `A1-C02-L09.accepted.json` (an accepted lesson), `A1-C02-L10.pending-review.json` (a newer lesson, still in review, with the Information Board) and `answer_tests_L09_L10.example.json` (their answer tests) | **Copy their structure.** They show the format exactly as the importer accepts it. |
| `chapter/` | `a1_ch2_chapter.json` | The chapter: lesson ids and order, the cast, and the goal. |

## What to deliver

For each lesson, give two files, each in its own code block:

1. **The lesson file:** `lc-lesson/0.2` JSON, exactly as `LESSON_FORMAT.md` and `SCREEN_TYPES.md` define it.
2. **The answer tests** for the typed and spoken answers, in the format of the example test file:
   - **Key:** `"<screen id>"`, or `"<screen id>#<index in the turns array>"` for a guided-exchange learner turn.
   - **Value:** `{ "accept": [...], "near": [...], "none": [...], "feedback": { "<near input>": "<its exact feedback>" } }`.
   - **Cases:** 3–6 accept cases (full and contracted forms, no final punctuation, lower case); every near-miss example with its exact feedback; 1–2 unrelated answers that must match nothing.

Then add a short list of anything you could not express in the contract.

## New screen types or fields

Use only the screen types and fields documented in `contract/`; never invent one (the importer rejects it). If the learning genuinely needs something new, write a short **PROPOSED PREVIEW EXTENSION**, giving:
- what it is for;
- the data it needs;
- how it behaves;
- what must be tested.

Claude, the implementer, adds it to the preview after the owner approves it. Until then, keep the lesson within the documented contract, or mark the screens that depend on the proposal.

## Hard rules (the importer and checker reject violations)

- **Ids:**
  - screen ids are `<lesson id>-S01`, `-S02`, …;
  - keep every existing screen id when you revise;
  - never reuse a retired id.
- **Answer patterns:** `(a|b)` for alternatives and `[optional words]`. Case and punctuation are ignored.
  - The app's matcher expands only: I'm, you're, what's, it's, that's, he's, she's, we're, they're, don't, doesn't, isn't, aren't, can't.
  - Write every other contraction in both forms: `(Who is|Who's)`, `(Where is|Where's)`, `(My name's|My name is)`.
- **Short answers:** a positive short answer uses the full form ("Yes, she is."). The preview rejects a bare "Yes, she's." before matching.
- **Feedback:**
  - every near miss says why and shows the fix;
  - if `feedback_no_match` contains a **bold** model answer, that model must be accepted;
  - a role-play's end message stays neutral, so it is still true after a skipped line.
- **Arabic support:** it goes only in `localizations.ar.<field>`. Required meanings (a fact's `meaning`, labels the task depends on) go in their base fields, because they must show with the support text off.
- **Role cards:** headed "Practice card" (`role.title`, with `localizations.ar.title` "بطاقة تدريبية"); 1–4 short facts; never the sentence to say.
- **Vocabulary:** only the chapter's core words and earlier taught language. Optional topic words are never required: Mexico, Spain, Turkey, Mexican, Spanish, Turkish, British, American.
- **Characters:**
  - recurring characters (Maya, Leo, Alex, Mia, Nora, Eli) keep their established story facts;
  - practice tasks use fresh fictional names or "Visitor A";
  - never give a recurring character a conflicting fact, especially on neighbouring screens.
- **Learner text:** no system or reviewer words ("pattern", "demo", "self-review"). Never fake a grade. Practice screens are `"scored": false`; only checkpoints assess.
- **Lessons:** design each lesson around its own objective. The examples show quality and format, not a screen sequence to copy.

## Revisions

When the owner sends notes on specific screens, return only:
- the changed screens, as a JSON array of complete screen objects with the same ids;
- any new screens with new ids, saying after which screen each goes;
- the updated test entries for those screens.

Don't change or resend other screens.
