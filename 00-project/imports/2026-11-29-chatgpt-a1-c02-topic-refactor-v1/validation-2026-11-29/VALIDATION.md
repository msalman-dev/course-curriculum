# Validation: A1-C02 topic-policy refactor and Batch B v1.1 (29 Nov 2026)

These checks ran on the final build, after the import. The raw output is in the `.txt` files here, and the screenshots are in `c02b-checks/` and `c02-checks/`.

**Kind of evidence:** all of this is technical. None of it is learner evidence.

| Check | Result |
|---|---|
| App validator + proposed-contract checker, A1-C02 (`validator_A1-C02.txt`) | **0 errors**. 11 known warnings: 4 lessons not yet written, character art, the deliberate distractors "Yes, I'm." (L03) and "Yes, we're." (L08), and the legacy checkpoint's retry target. 326 proposed screens and fields were checked. |
| App-matcher answer cases, A1-C02 | **794/794** |
| Preview guard cases | **39/39** |
| `c02b_checks.mjs` (L08, L07, L04, L09) | **571/571** |
| `c02_checks.mjs` (L02, L06, L03, updated for the refactor) | **429/429** |
| `lesson_checks.mjs` L02, L03, L06, L08, L07, L04, L09 | **71/71** |
| Topic policy: no optional topic word on any rendered screen | Passes for L02, L06, L03, L08, L07, L04 and L09 (whole lessons at 320 px, support text off) |
| Chapter 1 regression: validator / `lx_checks` / `checkpoint_checks` / `lesson_checks` | 0 errors, **454/454** / **233/233** / **34/34** / **49/49** |
| Reference lessons v1.0 | Unchanged; checks pass |
| Accepted snapshot A1-C01-v1.0 | Identical |
| Accepted snapshot A1-C02-batch-a-v1.0 | Fingerprints OK. L06 is identical. L02 and L03 are REVISED, pending review, per the status file. The 40 unrevised accepted answer entries are identical; the 12 entries of the revised lessons are reported as revised. |

**Covered in the browser, beyond the earlier Batch B checks:**
- **Retired screens:** the retired L02 country screens are gone, and the UK/US screens stay.
- **L04 and L09:** they have no word cards or nationality matching, and L09 opens with the friends scene, then this/these.
- **L04-S24:** the visitor note reads "She's Sofia. She's Chinese. She's a student.".
- **L09-S21:** the mixed pair has no shared-role sentence.
- **The group perspective** in L09-S19 now shows Role and Room facts.
- **Role-plays:** the role cards for L04-S28 and L09-S29 follow v1.1, with every fact shown and the card in view at every turn at 320×640. Each turn shows its own instruction.
- **Whole lessons:** all seven play to the end at 320 px with support text off. Recall cues show without answers, listening transcripts stay hidden until answered, and nothing scrolls sideways.

**Changes to the check scripts** (recorded in the report):
- the retired L02 country-set checks were replaced by topic-policy checks;
- pictures off is now checked on L02-S13;
- the L09 nationality-set check was replaced by the v1.1 structure checks;
- L04-S24 and L09-S21 follow the v1.1 facts;
- both suites gained the optional-word check.

**Not tested:**
- recordings: the browser voice is unverified, and the stress and this/these perception items need human-checked audio;
- speech recognition;
- a real screen reader;
- devices;
- learners.
