# A1 Chapter 1 "Meeting Someone New": accepted snapshot v1.0

**Milestone (owner, 29 Nov 2026):** Chapter 1 is accepted as a reviewed educational chapter in the standalone preview.
- **Approved:** the LX Design Audit v1 Batch A refinements and Batch B.
- **Still pending:** final artwork, audio verification, learner testing and production integration.
- **No further redesign pass.**

## What is here

| Folder | Contents |
|---|---|
| `lessons/` | The chapter file and the seven accepted lessons, in teaching order: L01 (= frozen reference v1.0, unchanged), L02, L05, L03, L06, L07, checkpoint L04 |
| `tests/` | `answer_tests_A1-C01.json`, 454 answer cases through the app's matcher |
| `contracts/` | The preview contracts these lessons depend on, as of acceptance: `SCREEN_TYPES.md`, `LESSON_FORMAT.md`, `proposed_lc_extensions.ts` (checker), `short_answer_guard.ts`, `PREVIEW_SCREENS_README.md`, and the picture mapping `manifest.json` |

`SHA256SUMS` fingerprints every file. To check that the live chapter still matches, run `tools/check_accepted_snapshot.sh 00-project/accepted/A1-C01-v1.0`.

The live files remain in `levels/a1/02-pilots/ch01-meeting-someone-new/`. A change to an accepted lesson needs a new snapshot version, as with the reference lessons. The frozen reference lessons v1.0 (`00-project/reference-lessons/v1.0/`) are separate and unchanged.

## Decisions recorded with the acceptance

- **Approved:**
  - the English wording in L02-S12 and L07-S05;
  - removing the L02-S08/S13 notes;
  - the shared missing-picture behaviour: decorative pictures collapse, and their status is shown to reviewers only;
  - speaker reveal, the narrator scene dividers and the checkpoint attempt design (fresh attempts, with the first-attempt evidence kept).
- **L02-S10 final correction:** the neutral end message "You met the new visitor.", which stays true after a skipped line.
- **Checkpoint scoring:**
  - the weights (10/20/20/50) and pass predicates are unchanged;
  - the internal `mastered` state is not evidence of complete language mastery, and learners never see the word.

## Remaining limitations

- **Pictures:** schematic and temporary (`contracts/manifest.json`); final artwork is to come.
- **Audio:** the preview uses the browser voice; recordings and pronunciation have not been verified.
- **Speech:** speech recognition wasn't tested, since answers were typed in the checks. The matcher checks words only, never pronunciation.
- **Contractions:** the app's matcher expands only 14 contractions (I'm, you're, what's, it's, that's, he's, she's, we're, they're, don't, doesn't, isn't, aren't, can't). The preview's short-answer guard is preview-only until the app adopts it (backlog 9f).
- **Attempt history:** kept only for the preview session, not durably.
- **Checkpoint evidence:** the role-play primes the later items in the order shown, so those items aren't independent evidence.
- **Not tested:** real devices, a real screen reader (only accessible names and roles were checked), and learners.
- **App:** none of the proposed screens or fields exists in the app yet; see `00-project/plans/ENGINE_IMPROVEMENTS_FOR_APP.md`.
