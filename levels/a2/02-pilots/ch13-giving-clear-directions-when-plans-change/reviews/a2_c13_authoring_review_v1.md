# English A2 — Chapter 13 Authoring Review v1

**Status:** Authored, structurally checked; **not repository-validated**.

## Inventory

| Lesson | Title | Screens | New core items |
|---|---|---:|---:|
| A2-C13-L01 | Describing Useful Landmarks | 13 | 6 |
| A2-C13-L02 | Giving Clear Steps | 13 | 5 |
| A2-C13-L03 | Checking the Right Way | 13 | 5 |
| A2-C13-L04 | Finding Another Way | 9 | 0 |
| A2-C13-L05 | Guiding Someone Across Town | 8 | 0 |

**Total screens:** 56. **Scenarios:** 9-step practice structure with 4 required learner moves; checkpoint with 5 required moves.

## Screen type distribution

- `ai_conversation`: 2
- `ai_setup`: 2
- `checkpoint_intro`: 1
- `choice`: 14
- `comparison`: 3
- `dialogue`: 3
- `language_card`: 6
- `lesson_opening`: 4
- `notice`: 3
- `pronunciation`: 3
- `reorder`: 5
- `situation`: 2
- `speaking`: 4
- `text_input`: 4

## Vocabulary and prerequisites

- L1: opposite, across from, between, corner, entrance, square
- L2: go past, turn after, traffic lights, cross, then
- L3: Is that right?, Do you mean ...?, Let me check., The street is closed., another way
- L4: **no new core**
- L5: **no new core**

Prerequisites: A1-C14 directions; A1-C04 repair; A2-C12 neighbourhood places. All productive closure and clarification language is introduced in L3 before L4. L4 and L5 recycle prior language.

## Assessments and transfer

- Four individually scored checkpoint screens: S03 critical listening, S04 retrieval, S05 reorder, S06 retrieval. Fifth scored component is checkpoint conversation.
- Five required checkpoint learner turns plus five matching retry triggers; one additional critical-item retry.
- Fresh checkpoint route: **Station Square → Hill Street → Park Road → sports hall**, compared with practice: **Market Square → Market Lane → Willow Road → museum**.
- New checkpoint closure: Canal Walk **and bakery crossing** vs practice closure: Bridge Street.
- Critical update delivered through `choice.stimulus.audio`, not written in the situation text.
- First accepted learner model overlap between L4/L5: **0**. Fixed directions remain acceptable where natural.
- Scoring components: retrieval 10 + listening 20 + language control 20 + Can-Do 50 = 100. `critical_screens` = [A2-C13-L05-S03].

## Local checks

- Parsed chapter and five lesson JSON files.
- Checked 56 unique, sequential screen IDs.
- Checked one correct choice per choice screen; productive input points use at least three accepted responses and two near misses.
- Checked every complete bold feedback model in authored productive screens and scripted turns is listed in that item’s accepted answers.
- Verified zero new core items in integration/checkpoint.
- Verified all six targeted retry entries and absence of duplicate first-model practice/checkpoint answers.

**Outstanding before real import:** run the live content validator and matcher tests; verify supported choice `stimulus.audio`, conversation schema and actual checkpoint scoring; generate/listen to audio; play through good answers and wrong-turn/critical retries; confirm cast image paths. The repository was not available in this environment.
