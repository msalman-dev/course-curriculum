# Kit manifest (30 Nov 2026; refreshed after the L13 open_response decisions, and on 1 Dec 2026 for the testing policy and the context-before-vocabulary principle)

Every file below was copied from the live repository when the kit was built; the fingerprint is the live file's SHA-256 (first 16 hex).

| Kit file | Live source | SHA-256 |
|---|---|---|
| `contract/SCREEN_TYPES.md` | `00-project/authoring/SCREEN_TYPES.md` | `9309bf2c76bbaa25` |
| `contract/LESSON_FORMAT.md` | `00-project/authoring/LESSON_FORMAT.md` | `12a3c7bfd352efc1` |
| `contract/LISTENING_GROUP_CONTRACT.md` | `00-project/plans/SHARED_AUDIO_COMPREHENSION_PROPOSAL.md` | `9ddb46d9b748b18e` |
| `standards/README.md` | `00-project/authoring/standards-v2/README.md` | `83a2a9096dd8b9fb` |
| `standards/CONTENT_AUTHORING_GUIDELINES_V2.md` | `00-project/authoring/standards-v2/CONTENT_AUTHORING_GUIDELINES_V2.md` | `b2c101822b9ada13` |
| `standards/LESSON_BRIEF_TEMPLATE.md` | `00-project/authoring/standards-v2/LESSON_BRIEF_TEMPLATE.md` | `d18158f560fb4c7d` |
| `standards/LESSON_QA_CHECKLIST.md` | `00-project/authoring/standards-v2/LESSON_QA_CHECKLIST.md` | `50884847d3c5f5f2` |
| `standards/AMENDMENT-2026-11-29-VOCABULARY-SCOPE.md` | `00-project/authoring/standards-v2/AMENDMENT-2026-11-29-VOCABULARY-SCOPE.md` | `2a219902e220fedf` |
| `standards/AMENDMENT-2026-11-29-CHARACTER-CONSISTENCY.md` | `00-project/authoring/standards-v2/AMENDMENT-2026-11-29-CHARACTER-CONSISTENCY.md` | `35a67fb0ec65b68e` |
| `standards/AMENDMENT-2026-11-30-LEARNING-EXPERIENCE-DESIGN.md` | `00-project/authoring/standards-v2/AMENDMENT-2026-11-30-LEARNING-EXPERIENCE-DESIGN.md` | `881fe9ab3efc013a` |
| `standards/TESTING_POLICY.md` | `00-project/authoring/TESTING_POLICY.md` | `5ad54c3aa873e001` |
| `chapter/a1_ch2_chapter.json` | `levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_chapter.json` | `e690f31ca86f5d41` |
| `examples/A1-C02-L09.accepted.json` | `levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_lesson_09.json` | `bd044fa7d2e279fa` |
| `examples/A1-C02-L10.pending-review.json` | `levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_lesson_10.json` | `2d8d782b760360e9` |
| `examples/answer_tests_L09_L10.example.json` | levels/a1/02-pilots/ch02-where-are-you-from/tests/answer_tests_A1-C02.json (L09 and L10 entries) | derived |
| `examples/listening-group.example.json` | demo/app/fixtures/proposed-screens.json ("listening-group" lesson) | derived |
| `examples/open_response.writing.example.json` | demo/app/fixtures/proposed-screens.json ("writing-response" screen) | derived |
| `examples/open_response.example.json` | levels/b1/02-pilots/.../B1-C04-L01-S13 (one screen) | derived |

Content checks at build time: SCREEN_TYPES has the listening mode: yes; SCREEN_TYPES has the Information Board: yes; LESSON_FORMAT has the listening group: yes; chapter cast has clara/marco/dalia: yes; answer-test example = live entries: yes; listening example = live fixture: yes; chapter title is Getting to Know People: yes.
