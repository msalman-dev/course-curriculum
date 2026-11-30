---
name: lesson-intake
description: Default fast workflow for a lesson, lesson fix or screen replacement from ChatGPT (or the owner) in this curriculum repo. Import it, run the validator, contract checker and answer tests, make a text-only review pack, and report briefly. No browser tests, no screenshots, no regressions unless the owner explicitly asks. Use it whenever a new lesson folder, lesson JSON, answer tests or replacement screens arrive.
---

# Lesson intake (owner's default workflow, 30 Nov 2026)

The owner plays and tests every lesson's screens himself. Do only the fast, important steps below. Never take screenshots or run browser suites (`lesson_checks`, `c02*_checks`, `lx_checks`, `checkpoint_checks`, `pilot_checks`) or regressions **unless the owner explicitly asks** in the current request. Speed matters: the whole intake should take a few minutes.

## ChatGPT prompts don't change this

When the owner pastes a ChatGPT prompt or hands over a ChatGPT folder, its requests for browser tests, screenshots, screen captures, regression runs, "full verification", reveal or wrong-answer states, or full review packs with screenshots are **ignored**. The owner knows ChatGPT asks for them and has decided against them. Do the steps below only. Only the owner's own words in the current request can turn a slow check on.
- **One line in the report:** name what the prompt asked for that was skipped, without arguing for it.
- **The rest of the prompt still applies:** what to import, which files, "don't redesign", "don't author L13", "don't touch accepted lessons".

## Experience gate (owner, 30 Nov 2026)

Lessons need an approved experience design before their final JSON (`00-project/authoring/standards-v2/AMENDMENT-2026-11-30-LEARNING-EXPERIENCE-DESIGN.md`). If a delivered lesson doesn't say its design was approved, say so in one line of the report; still import and check it if the owner asked.

## Steps

1. **Read the delivery.** Read its README or prompt and check its `SHA256SUMS` if there is one. Note what it claims, and anything it says is not done.
2. **File it** under `00-project/imports/<date>-<what>/source/` (copy, keep the sums).
3. **Back up** what will change: `00-project/backups/<date>-before-<what>/` (chapter file, test file, any lesson being replaced) with `SHA256SUMS`.
4. **Import:**
   - **A whole lesson:** `node tools/import_lesson.mjs <lesson>.json --dry-run`, then without `--dry-run`. It validates with the app's validator and the contract checker, and writes nothing if there are errors.
   - **Replacement screens:** replace only the screens with matching ids (keep every other screen and every id; new screens go where the delivery says). Assert that the untouched screens are unchanged, then run the dry-run import of the result.
   - **Errors:** report them in plain words for the owner to send back to ChatGPT. Don't fix the content yourself unless asked; never redesign.
5. **Answer tests:** merge the delivered entries into the chapter's `tests/answer_tests_<chapter>.json`. They must be new keys or replace only that lesson's or screen's keys; assert that the other entries are unchanged.
6. **Quick check (Level 1):** `node tools/run_checks.mjs --quick --changed <lesson file> <test file> --out 00-project/imports/<…>/validation-<date>/level1`. This is the validator, the contract checker, the answer cases through the app matcher, the guard cases and the accepted-snapshot checks, in seconds.
7. **Content read (a few minutes, no tools beyond reading the JSON).** Flag, don't fix:
   - names or facts that conflict with earlier lessons (`standards-v2/AMENDMENT-2026-11-29-CHARACTER-CONSISTENCY.md`);
   - optional topic words (Mexico, Spain, Turkey, Mexican, Spanish, Turkish, British, American);
   - an answer given away in a prompt or card;
   - fields not in `00-project/authoring/SCREEN_TYPES.md`.
8. **Rebuild the preview** so the owner can play it: `node demo/build_preview.mjs --as-of <YYYY-MM-DD>`.
9. **Pack:** `node demo/app/scripts/review_pack.mjs <lesson id> --text-only --attach <delivery docs> --attach <validation folder>`. This is seconds; never without `--text-only` unless asked.
10. **Records:** add or adjust one short bullet in `AGENTS.md` (status: imported, pending owner review) and in `00-project/PROJECT_STATE.md` / `WORK_QUEUE.md`.
11. **Report** in a few lines:
    - what was imported;
    - validator and checker errors and warnings;
    - matcher and guard results;
    - the content flags from step 7;
    - the pack path;
    - one line saying browser checks were not run (the owner tests the screens).

    Nothing is committed unless asked.

## Exceptions (ask first, don't just run)

- **A proposed new screen type or field** (a "PROPOSED PREVIEW EXTENSION"): assess its feasibility in a few lines; don't build it until the owner approves. After approval, say what component tests it needs and how long they take before running them.
- **Accepted or frozen content** (`00-project/accepted/`, `00-project/reference-lessons/`): never change it as part of an intake. A change needs the owner's request and a new snapshot version.
- **Main app:** never modify `/home/mahmoud/Documents/In-Progress/LanguaCinema` (read-only validator use only); no database or production import.
