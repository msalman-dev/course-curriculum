# A1 Chapter 1 detailed editorial pass and visual demo

25 October 2026. English A1/A2 remain open for revision. C2 remains deferred for all languages.

## Owner clarification: no fixed lesson count

Each chapter needs its own lesson count, chosen from distinct communicative outcomes, prerequisites, input/practice needs, productive use, retrieval and transfer. There is no default quota or obligatory one-of-each lesson-type formula. Shared architecture already rejects fixed templates; the conflicting A2 “~5–6 lessons, mission 7” rule is removed from current planning metadata. The canonical A2 plan, project quality standard and durable instructions now carry the owner's clarification.

## A1 C01: retain four lessons provisionally, with specific corrections

The chapter has four coherent stages: greet/give a name; ask a name/respond; introduce a friend/close; transfer checkpoint. Four lessons serve these outcomes without padding to six. No new lesson is justified by this pass alone. Review is based on active lesson data and objectives; it is not a learner timing study or production validation.

| Lesson | Review and revision |
|---|---|
| A1-C01-L01 Saying Hello | Keep greeting/name input → bounded practice → own-name output. Pronunciation is intelligibility practice, not evidence that typed matching assesses voice. |
| A1-C01-L02 Asking Someone's Name | S02 formerly called a name-giving reply wrong after Hello, although it can be natural in context. The task now explicitly asks for a greeting; feedback explains the task rather than declaring an introduction unnatural. Retain the question/response model and guided exchange. |
| A1-C01-L03 Meeting a New Person | S06 now accepts “This is Leo.” as well as “This is my friend, Leo.”; the short form is removed from near-miss feedback. The practice scenario accepts Hi/Hello to Leo after an introduction. Bye is accepted as a natural closing variant alongside existing taught closings; it is not a new required checkpoint form. |
| A1-C01-L04 Checkpoint | Keep current transfer scenario (Alex/Mia), listening detail, introduction and closing. Its own pattern list already accepts the short “This is Mia.”. Prompted name exchange does not independently establish every possible greeting/question move; retain distributed evidence and examine this in later final-level review. |

All four chapter lessons retain their IDs and positions. Only L02/L03 data changed; corresponding A1 import copies and hash manifest are synchronised. Original files are backed up during installation. No change is made to the legacy scoring weights or pass gates. Exact production matcher acceptance and branch behaviour remain to be checked in the real app.

## Visual demo delivered

`demo/index.html` is standalone and includes all 126 current English chapters, 744 lesson entries, 303 full lessons and 2,866 screens. The 441 un-authored lessons remain labelled outlines. The library and lesson lists use real array lengths; the present chapter sizes are 4, 5, 6, 7 and 8, with no enforcement of that range. Rebuilding reads current content and updates the snapshot manifest.

Features: level/search filters; recent revisions; chapter/lesson browsing; direct links by chapter/lesson ID; screen navigation; choice feedback/retry; typed pattern comparison with near misses; clickable sentence ordering; model/hint review; scripted conversations and simple branch inserts; optional browser speech; local review notes and JSON export. Images remain deferred. The source JSON and artwork briefs can be inspected deliberately under review tools.

This is a local editorial interface, not the production player. No fake AI tutor, pronunciation score, free-writing grade or CEFR mastery result is presented. Browser speech is an optional preview voice, not a course audio asset. The demo does not validate the application's support ladder, retry merging, scorer or importer.

## Verification

- Standalone HTML/data extraction checks: all 126 chapter and 744 lesson IDs resolve without duplicates; 303 full lessons have correctly linked chapter IDs; all referenced scenarios exist.
- Renderer covers all 16 screen types present in the existing content. This is code/data coverage, not a claim that all 2,866 screens were clicked manually.
- Twelve focused checks passed for the demo pattern helper, including optional phrases, alternatives, near misses, third-person forms and the revised short introduction. These are not tests of the production matcher.
- Browser checks passed for desktop library/chapter/lesson views, choice wrong/correct/retry, typed near miss/model answer, sentence ordering, revised introduction acceptance, guided conversation completion, persisted note after reload, reopening its exact screen and JSON export. The synthetic test note was cleared afterward.
- Browser views confirmed 4-lesson A1 C01, 7-lesson A2 C27, and an 8-lesson C1 chapter via search; un-authored C1 content is shown as an outline rather than fake lessons.
- A2 critical screen shows a listening control with the script hidden until answer/review in this demo. This does not close the real-player transcript/replay/back-navigation gate.
- No browser console errors were observed in the tested flows. Real course recording quality, mobile viewport rendering, every branch, every accepted variant and production import/assessment remain unverified.

## Next bounded batch

Continue detailed review at A1 C02–C04: actual input, lexical/pronunciation load, answer fairness, retrieval and independent transfer. Use the local demo to gather owner notes. Decide each chapter's lesson count separately; split or merge only where the learning needs warrant it, with stable IDs or an explicit migration map. Then continue A1 C05 onward and A2; do not confuse a first-chapter pass and demo delivery with final course approval.
