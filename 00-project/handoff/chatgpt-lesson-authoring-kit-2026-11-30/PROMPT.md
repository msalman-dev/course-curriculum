# Writing LanguaCinema lessons: brief for ChatGPT

You are writing **complete, import-ready lessons** for the LanguaCinema standalone preview. Deliver the final lesson files, not a design. The project owner imports your files, plays them, and then sends you notes on the screens to change.

## What is in this kit (updated 30 Nov 2026, after the listening group was built)

| Folder | Files | Use |
|---|---|---|
| `contract/` | `SCREEN_TYPES.md`, `LESSON_FORMAT.md`, `LISTENING_GROUP_CONTRACT.md` | **The technical contract.** Every screen type and field, with real examples and the answer-pattern syntax; the listening group is under *Groups* in `SCREEN_TYPES.md`, and `LISTENING_GROUP_CONTRACT.md` is its full approved contract. Your files must follow them exactly. |
| `standards/` | `CONTENT_AUTHORING_GUIDELINES_V2.md`, `LESSON_BRIEF_TEMPLATE.md`, `LESSON_QA_CHECKLIST.md`, the three owner amendments (vocabulary scope, character consistency, learning experience design), `README.md` (which checks are automatic and which need a person) and `TESTING_POLICY.md` | **The educational standard and QA.** The amendments win where they differ. |
| `examples/` | `A1-C02-L09.accepted.json` (accepted); `A1-C02-L10.pending-review.json` (in review; the Information Board); `answer_tests_L09_L10.example.json` (their answer tests); `listening-group.example.json` (a working listening group: one conversation in `group.source`, three linked questions, then the dialogue with the words); `open_response.example.json` (a speaking `open_response`, B1-C04-L01-S13); `open_response.writing.example.json` (a writing-only `open_response` with Arabic checklist support) | **Copy their structure.** They show the format exactly as the importer accepts it. The listening and open_response examples are not Chapter 2 content. |
| `chapter/` | `a1_ch2_chapter.json` | The chapter: lesson ids and order, the goal and the **cast**. The cast includes `clara`, `marco` and `dalia` for L12; every audio `speaker` must be a cast id or `narrator`. |

## Chapter 2 notes for the next lessons

- **Speakers:** use the cast ids from `chapter/a1_ch2_chapter.json`. For L12: `clara`, `marco` and `dalia`, with Alex as `alex`.
- **Listening group:**
  - give `group.source` (the conversation) on the first question only;
  - the questions have no `stimulus`, and `transcript_after` is false;
  - a `dialogue` with exactly the same lines comes right after the group;
  - never quote a line of 3+ words in a prompt, option or feedback.
- **open_response:**
  - **Writing tasks:** use `allow_speech: false`. The screen then has no microphone, a five-line box and the button "Review my writing".
  - **Keywords:** `support.kind: "keywords"`, one idea per line, shown as chips.
  - **Self-review:** `checklist` holds up to 5 items, with `localizations.ar.checklist` (one string per item) and `localizations.ar.feedback_done` for Arabic support.
  - **Other fields:** `watch_for` may be an empty list; `model` (`{text, audio}`, narrator) is shown only on request.
  - **Grading:** nothing is graded. The screen is recorded as "submitted", and the learner's exact text (first and latest draft) is kept for the session.
  - **Example:** `examples/open_response.writing.example.json`.
- **Ids:** new screens get new ids, retired ids are never reused, and kept screens keep their ids (for L12: keep S01 and S16; new S17–S26).
- **Location questions** (*Where am I? / Where are we? / Where are you?*): they move to L03 and L08 later. Don't add them to L12.

## Design first (owner, 30 Nov 2026)

Before writing a lesson's final JSON, send its **experience design** for the owner's approval, as `standards/AMENDMENT-2026-11-30-LEARNING-EXPERIENCE-DESIGN.md` §1 describes:
- the central learner task, context, roles and fixed facts;
- target, recycled and support language;
- the inputs and the activity sequence, with why each major activity exists;
- the expected evidence;
- the key mobile layouts;
- audio and asset needs.

It is not a fixed template. Write the JSON only after the owner approves the design.

## Visual references (owner, 30 Nov 2026)

With an experience design you may attach SVG/PNG references for the key screens and states (for example a writing screen before, during and after review). They are **inspiration only**. Claude builds the screens with the app's own components and design tokens and doesn't paste the SVGs into the app. Use them to show:
- hierarchy;
- what is visible when;
- which states exist.

Keep to the educational content and interactions. Don't add pixel requirements.

## What to deliver

For each lesson, give two files, each in its own code block:

1. **The lesson file:** `lc-lesson/0.2` JSON, exactly as `LESSON_FORMAT.md` and `SCREEN_TYPES.md` define it.
2. **The answer tests** for the typed and spoken answers, in the format of the example test file:
   - **Key:** `"<screen id>"`, or `"<screen id>#<index in the turns array>"` for a guided-exchange learner turn.
   - **Value:** `{ "accept": [...], "near": [...], "none": [...], "feedback": { "<near input>": "<its exact feedback>" } }`.
   - **Cases:** 3–6 accept cases (full and contracted forms, no final punctuation, lower case); every near-miss example with its exact feedback; 1–2 unrelated answers that must match nothing.

Then add a short list of anything you could not express in the contract.

## Testing (owner, 1 Dec 2026)

`standards/TESTING_POLICY.md` §0 governs testing:
- **The owner** plays every lesson and does all visual testing.
- **Claude** runs only the quick checks on your files: JSON and schema validation, the contract checker, and your answer tests through the app's matcher (when answer patterns change).
- **Don't ask for** browser tests, screenshots, automated playthroughs, visual review packs or regression runs in your prompts to Claude. They are not run for content, and requests for them are ignored.
- **Component tests** are run only when a new or changed preview component is built.
- **Chapter regression** happens once, at chapter acceptance.
- **Still required:** keep delivering complete answer tests with every lesson and every revision; they are the automatic check on your answers.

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
