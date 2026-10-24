# <LEVEL> Canonical Syllabus — template v1

Use this template to draft the syllabus for a new level (B2, C1, or a new language's A1). Once it's reviewed and locked, save it as `levels/<level>/00-canonical/<level>_canonical_syllabus_v1_locked.md`. `npm run content:brief` then turns each chapter record into an authoring brief.

## How to draft it

Paste the following into the authoring chat, together with the inputs listed under it:

> You are designing the <LEVEL> stage of LanguaCinema's English course for Arabic-speaking adults. Using the exit outcomes and the previous level's locked syllabus below, write the complete <LEVEL> syllabus in exactly the structure of this template:
> - a status block
> - the exit promise
> - the learning arc
> - the chapter map table
> - the design contract
> - one chapter record per chapter, with its lesson table
>
> Keep to the CEFR <LEVEL> band. Every chapter must make the learner do something genuinely harder than at the previous level. Recycle earlier language deliberately, and name where each new chunk is recycled later.

Inputs to include:
- `00-shared/standards/a1_c1_exit_outcomes_draft_v1.md`: the section for this level.
- The previous level's locked syllabus: its chapter map and two or three chapter records, as a style reference.
- `00-shared/architecture/lesson_architecture_v1.md`, summarised: how lessons and checkpoints are built.

Review it with Claude for coverage gaps (functions, grammar, lexis, pronunciation, skills and transfer) before locking.

---

## Status

- Level: <LEVEL> · Chapters: <N> · Lessons: <N> · Status: DRAFT / LOCKED (date)
- Source documents: …

## <LEVEL> exit promise

What a learner can do at the end of the level, as 5–8 concrete can-do statements: interaction, speaking, listening, reading, writing, language control, pronunciation and independence.

## Learning arc

How the chapters group into 4–6 stages, and why they come in this order.

## Complete chapter map

| # | Chapter title (learner-facing) | Can-Do | New language focus | Checkpoint transfer |
|---:|---|---|---|---|
| 01 | … | … | … | … |

## Design contract for production

1. What counts as genuinely new at this level (not a repeat of the previous level).
2. Lesson rhythm: context → notice → understand → practise → use.
3. Output expectations: length and independence of spoken and written answers.
4. Checkpoint transfer rules.
5. Recycling rules.
6. Vocabulary load per lesson.
7. Pronunciation focus per chapter.
8. Any new screen or activity types this level needs (reading passage, extended listening, writing task, opinion conversation). List these explicitly, so the platform can support them before authoring starts.

---

## Chapter 01 — <Learner-facing title>

**Can-Do:** …
**Functions:** …
**New language / grammar:** …
**Recycled:** … (with source chapters)
**Productive lexical candidates:** …
**Chunks:** …
**Pronunciation:** …
**Scenario:** … (named recurring characters)
**Hard prerequisites / baseline:** …
**Recycling destinations:** …
**Checkpoint transfer requirement:** …

| L | Learner-facing title | What the learner can do | Language support | Input → practice → output |
|---:|---|---|---|---|
| 1 | … | … | … | … |
| 5 | <Checkpoint title> | Transfer checkpoint | chapter recycle | unseen context → spoken/written transfer |

(Repeat for every chapter. Keep the `## Chapter NN — Title` heading format: the brief generator finds chapters by it.)
