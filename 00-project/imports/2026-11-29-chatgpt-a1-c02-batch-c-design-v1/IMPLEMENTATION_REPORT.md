# A1-C02 Batch C (L10, L11) and the Information Board: implementation report

30 Nov 2026. Standalone preview only. **Status: implemented from ChatGPT's design v1.0 (owner authorisation and Information Board approval, 30 Nov 2026). Both lessons are returned for independent review. Batch D is not started.**

**Not touched:**
- every accepted lesson: Chapter 1, Batch A v1.1, Batch B v1.0 (snapshot made today, before Batch C);
- the frozen reference lessons;
- the legacy checkpoint L05, and L12/L13;
- the main app, its databases, the import pipeline and worktrees;
- AI services and final artwork.

**What is in this folder:**
- `source/`: ChatGPT's package (SHA-256 verified on arrival); `IMPORT_RECORD.md` records the earlier gate.
- `author_c02_batch_c.py`: design → lesson JSON. It wrote `staging-batch-c/` (the two lessons and `ADDED.json`), which was then imported with `tools/import_lesson.mjs`.
- `build_c02c_tests.py`: the answer tests, with `TEST_FIXTURE_CHANGES.json`.
- `validation-2026-11-30/`: the evidence.

**Backup:** `00-project/backups/2026-11-30-before-c02-batch-c/` (chapter and tests). L10 and L11 are new files: no earlier draft existed in the chapter's data or archive, so there was nothing to migrate.

## The lessons

| Lesson | Position | Screens | Board screens |
|---|---|---|---|
| A1-C02-L10 Asking About Another Person | 9 | 23 | S08 (one card, 2 hidden facts), S21 (one card, 3 hidden facts, then a correction) |
| A1-C02-L11 Asking About a Group | 10 | 20 | S17 (two group cards, 4 hidden facts), S18 (read-only two-card list to check) |

- **The design is implemented as supplied:** all 43 screens, their ids and order, content, answers, feedback and authored dialogue.
- **No new core words, and no optional topic word.**
- **Practice people are fictional:** Lina, Omar, Hana, Adam, Sara, Ben and Ada, the Group A/B names and Visitors A–C. Alex and Maya are hosts only. Leo, Maya and Mia appear only in the L11-S04 perspective views.

### Adaptations to the documented contract (all in `staging-batch-c/ADDED.json`)

- **Choice practice cards** (L10-S05, S12; L11-S05, S09): shown as the choice's documented short text card (`stimulus.text`, first line "Practice card"). A choice screen has no role card, so the Arabic heading "بطاقة تدريبية" is not shown there.
- **Reorder practice cards** (L10-S06, S13): a reorder screen has no role card, so the card's purpose goes in the prompt: "Make the question. You want to know her country." and "Make a question. You want to check his role.". The "?" joins the last word tile, as the documented tile convention does ("from?", "a teacher?"); the word order is unchanged.
- **Dialogue practice cards** (L10-S02, S09; L11-S02): not shown, because a dialogue has no role card and the lines carry the facts. This also avoids S02 labelling Lina "Visitor A" while the S08 board's Visitor A is Hana. The dialogues' English instruction is written from the supplied Arabic support line.
- **Writing review** (L10-S18, L11-S14): the design's self-check text ends the success message. The matcher ignores case and punctuation; there is no orthography claim.
- **Pronunciation** (L10-S20): focus `linking` "**Is she** from Italy?", with the design's focus text as the tip. It matches words only and never judges the sound.
- **Notices:** the examples carry highlights for the form being taught. The design gives none, except that L10-S10 asks to "show the word-order move".
- **Guided exchanges:**
  - the design's opening / before / learner / reply order is flattened into documented turns;
  - the per-turn "Well done." lines are not represented (a learner turn has no success field; the reply plays instead);
  - the end message stays the design's neutral "You reached the end of the practice.".
- **L11-S18:** board mode `read_only` (the design's `guided_order` with no reveals).
- **Answers:**
  - the design's literal accepted strings became patterns with explicit full/contracted alternations;
  - near misses that differ only in the negative form ("No, she isn't." / "No, she is not." / "No, she's not.", same feedback) are one pattern;
  - every literal example in the design is a test case and passes.

## The Information Board (approved preview extension)

Built from `source/COMPONENT_CONTRACTS.json` and the prototype, as a backward-compatible extension of `guided_exchange`.

- **Data** (documented in `SCREEN_TYPES.md`, `LESSON_FORMAT.md` and the preview README):
  - `information_board {mode, cards[{id, title, fields[{id, label, meaning, value|null}]}]}`;
  - a `reveal [{card, field, value}]` on the partner reply that states a fact;
  - `active_card` on a learner turn.
- **Files:**
  - `InformationBoard.tsx` (new);
  - `GuidedExchangePlus.tsx`: the board state;
  - `ScriptedConversationPlus.tsx`: two hooks that only report events, `onTurnStart` and `onLine(turn, afterSkip)`. Matching, the support ladder and reports are unchanged.
- **Behaviour:**
  - **Before a reveal:** an unknown field shows "?" ("Not known yet" to screen readers). Its value is never rendered (text, attribute, accessible name) until its reply displays.
  - **Wrong answers:** a wrong or wrong-intent answer plays no reply, reveals nothing and doesn't move the current card.
  - **Skips:** after "Skip this line" the reply still plays, and its fact is tagged "shown with help". The turn report keeps "skipped", and the screen is not recorded as right on the first try.
  - **The current card:** two cards show the current one open, outlined and marked "Current" (text and `aria-current`); the other is a one-line toggle (`aria-expanded`).
  - **Required Arabic:** every label carries its required Arabic meaning, whatever the support setting.
  - **Layout and announcements:** the board sticks under the header at every learner turn. A polite live region announces each new fact once, and replaying a reply adds nothing.
  - **Fresh runs:** a fresh run starts from the original unknown fields.
- **Checker** (`checkInformationBoard`):
  - **Structure:** ids, 1–2 cards, 1–4 fields, the required Arabic meaning;
  - **Reveals:**
    - every unknown field revealed exactly once;
    - only unknown fields revealed, and only by a reply that states the value and directly follows its learner turn;
    - a valid `active_card`;
    - read-only boards reveal nothing;
  - **No leaks:** no hidden fact before its reply in the title, situation, goal, card titles, known values, earlier lines, instructions or feedback (a yes/no check may name its own hypothesis);
  - **Placement:** no role card with a board; not scored; not in checkpoints.
  - A broken copy proved each rule fires (`validation-2026-11-30/checker_negative_cases.txt`).
- **Limits:**
  - the preview has the lesson data in the page, so this is practice, not a secure test;
  - the guided order is fixed;
  - with two cards, the card just completed collapses when the next turn moves to the other group (its new fact stays reachable through the toggle, the announcement and the reply);
  - backlog 9i.

## Short-answer guard

The existing preview guard already rejects a bare "Yes, he's / she's / they're" (punctuation and curly apostrophes included) and lets full sentences through. The supplied screen and turn cases are added:
- L10-S16;
- L10-S22 turn 3;
- L11-S12;
- L11-S18 turn 2.

They are checked by the guard unit runner and in the browser. The app's matcher is unchanged and still accepts them (a recorded limitation, 9f).

## Answer tests

`build_c02c_tests.py` builds 29 new entries for L10/L11 in `tests/answer_tests_A1-C02.json` (all other entries are asserted unchanged):

| Source | Cases |
|---|---|
| Matcher seeds | the 204 matcher-layer rows of `ANSWER_TEST_SEEDS.csv` |
| The design's literal examples | every accepted string and near-miss example |
| Added (79 cases) | curly apostrophes, lower case without punctuation, mixed full/contracted forms, a different intent or fact |
| **Total** | 126 accept, 101 near miss and 56 no match, plus 32 guard cases |

The 24 choice and reorder seed rows are browser checks. The details are in `TEST_FIXTURE_CHANGES.json`.

## Validation

See `validation-2026-11-30/VALIDATION.md`.

## Review packs

Full packs: `review-packs/A1-C02-L10.zip` and `review-packs/A1-C02-L11.zip`. They include screenshots of the board's start, wrong-question, reveal, assisted-reveal and completed states.
