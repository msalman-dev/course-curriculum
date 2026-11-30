# A1-C02-L12 "Understanding People's Introductions": accepted snapshot v1.0

**Status (owner, 30 Nov 2026):** the content review is approved, along with the redesigned S21, the removal of S23 and the compact S24. The two remaining acceptance checks passed:
- S24's sticky board and scrolling;
- S25's open response.

This snapshot is the accepted record. A change needs a new version; no redesign.

**Still pending (not part of this acceptance):**
- the chapter-level regression (`c02*_checks`, `lx_checks`, `checkpoint_checks`, `lesson_checks` for Chapter 2), run at chapter acceptance;
- final artwork, real recordings, learner testing and production integration.

| | |
|---|---|
| Lesson | A1-C02-L12, position 11, 11 screens: S01, S17–S22, S24–S26, S16 |
| Characters | Clara (teacher, Rome, Italy), Marco (student, Milan, Italy), Dalia (teacher, Egypt); fictional practice identities, in the Chapter 2 cast |
| Retired ids (never reuse) | v1's S02–S15 (`archive/a1_ch2_lesson_12_v1_retired_2026-11-30.json`, with the whole v1 lesson); S23 (`archive/a1_ch2_lesson_12_S23_retired_2026-11-30.json`) |
| Capabilities used | Listening group (S17–S19 + transcript S20); notice `layout: "conversation"` (S21); messages text card (S22); `guided_exchange.compact` with a read-only profile board (S24); `open_response` (S25); single-clip listening (S26) |

## History

1. **v1 (ChatGPT):** imported and superseded in design; history in `00-project/imports/2026-11-30-chatgpt-a1-c02-l12-v1/`.
2. **Experience Design v2.2:** approved, then the JSON was written by ChatGPT (`00-project/imports/2026-11-30-chatgpt-a1-c02-l12-v2.2/`).
3. **The owner's visual review:**
   - S21 became a conversation;
   - S22 got message bubbles, from a preview rule with no lesson change;
   - S23 was removed;
   - S24 became compact profile cards (`00-project/imports/2026-11-30-owner-review-l12-v2.2/`).
4. **Acceptance check fix:** S24's board was made opaque, and conversation lines scroll in below it.

## What is here

| Folder | Contents | Compared with the live files? |
|---|---|---|
| `lessons/` | The accepted lesson | Yes, byte for byte |
| `tests/accepted_cases_A1-C02-L12.json` | L12's answer cases: 2 entries (S24's two turns), 21 matcher cases | Yes |
| `tests/answer_tests_A1-C02.json` | The chapter's test file at acceptance | No |
| `context/` | The chapter file at acceptance (cast with Clara, Marco, Dalia) | No |
| `contracts/` | The preview contracts at acceptance, including the listening-group contract | No |
| `archive/` | The retired screens and v1 | No |
| `records/` | The approved design, brief, QA review, the owner's review, changes and test-fixture changes | No |
| `validation/` | See below | No |

The validation folder holds:
- the at-acceptance validator on the accepted cases;
- a Level 1 run of C01 and C02;
- the S24/S25 acceptance checks (66/66), with screenshots;
- the review screenshots.

Preview: `demo/index.html` 83a7a43387a99b1c.

Check with `tools/check_accepted_snapshot.sh 00-project/accepted/A1-C02-L12-v1.0`.

## Known limitations

- **Audio:** the browser voice is unverified, and Clara, Marco and Dalia's voices need human review.
- **Speaking:** S25's speaking path was tested with a stand-in recogniser, not real speech recognition.
- **Not tested:** a real screen reader, devices and learners.
- **Pending curriculum change:** the location questions move to L03 (singular) and L08 (plural), as new versions of those snapshots.
