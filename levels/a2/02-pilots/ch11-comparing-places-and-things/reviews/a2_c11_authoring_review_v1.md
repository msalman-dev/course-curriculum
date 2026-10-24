# A2-C11 Authoring Review v1

**Status:** AUTHORING DRAFT — local structural checks passed; repository/live engine not tested.

## Files generated

- `data/a2_ch11_chapter.json` (lc-chapter/0.2)
- `data/a2_ch11_lesson_01.json` through `data/a2_ch11_lesson_04.json`
- `data/a2_ch11_lesson_05_checkpoint.json`
- `EN_A2_C11_LESSON_PREVIEW_v1.md`
- `reviews/a2_c11_authoring_review_v1.md`

## Counts and activity distribution

- Lessons: **5**; screens: **56** (`13 + 13 + 13 + 9 + 8`).
- Practice scripted conversation: **5 learner turns**; checkpoint: **5 required learner turns**.
- New productive core entries: **15** across teaching lessons; zero in L4/L5.
- Standalone production points: **8** speaking/typing; scripted learner turns: **10**.
- Accepted-answer variants (standalone + conversation): **54**; near-miss patterns: **36**.

| Type | Count |
|---|---:|
| `ai_conversation` | 2 |
| `ai_setup` | 2 |
| `checkpoint_intro` | 1 |
| `choice` | 15 |
| `comparison` | 3 |
| `dialogue` | 2 |
| `language_card` | 6 |
| `lesson_opening` | 4 |
| `notice` | 3 |
| `pronunciation` | 3 |
| `reorder` | 5 |
| `situation` | 2 |
| `speaking` | 4 |
| `text_input` | 4 |

## New vs recycled language

| Lesson | New core | Main recycling |
|---|---|---|
| L01 | cheaper than; more expensive than; bigger; smaller; than | A1 shopping / home; A2 C10 |
| L02 | better; worse; more; less; the best option (bounded chunk) | L01 comparisons; A1 descriptions |
| L03 | quieter; faster; slower; not as ... as; the cheapest option (bounded chunk) | L01–L02 and prices |
| L04 | **none** | L01–L03, practice with cost vs quietness |
| L05 | **none** | L01–L03, independent choice from a new fact sheet |

The canonical **similar / different** candidates are encountered receptively in L02's noticing explanation, not introduced as separately assessed productive items; a later card polish can expand them if useful.

## Checkpoint transfer and grading

- Practice: East Café (£5/5min/noisy) vs Park Lounge (£7/10min/quiet), partner Mia, exam-preparation priority.
- Checkpoint: Riverside Room (free/12min/quiet/closes 6), Station Café (£3/4min/noisy/closes 9), Museum Study Desk (£1/7min/quiet/closes 8), partner Leo, **7 p.m. opening-time constraint**.
- Shared exact **first accepted learner models:** **0** (practice vs checkpoint); predictable fixed English remains accepted when contextually valid.
- Scoring: retrieval **10**, reading evidence under legacy `listening` component **20**, language control **20**, conversation Can-Do **50**; one critical `A2-C11-L05-S03`.
- Critical item asks for *both* quietness and opening time. The cheapest place is **not** the suitable 7 p.m. choice.
- Can-Do has **5 required moves**, and every required move has a machine-readable retry `when` string and focus card accepted by its move.
- Pass policy: Can-Do ≥2 and other scored items ≥70%, one critical item.

## Local checks run

- JSON round-trip and schema-shape parity with previous A2 chapter authoring files.
- Unique, sequential screen IDs: **PASS**.
- One correct option per `choice`: **PASS**.
- Word-order reorders use matching tile bags: **PASS**.
- Model answers are present in each productive item's accepted list: **PASS**.
- Bold near-miss correction models are accepted in the corresponding productive answer sets: **PASS**.
- Five-item checkpoint, critical item, weighting and retry targets: **PASS**.
- Integration/checkpoint have zero new core entries: **PASS**.
- First practice vs checkpoint accepted model overlap: **0**.

## Canonical naming cross-check

The uploaded v3 proposal labels C11 **Comparing Places and Things**. This package uses **Comparing Everyday Options**, the title specified in the user's current production request. The Can-Do and five individual lesson titles remain aligned. Confirm the intended learner-facing chapter title against the repository's locked document before import; do not silently edit the locked syllabus.

## Repo verification still needed

1. Validate with live LanguaCinema content validator and matcher.
2. Verify the 20-point critical reading item's use of the current score component key `listening` (as in earlier A2 drafts).
3. Verify spoken accepted variations in browser ASR and near-miss triggering.
4. Generate/test audio and render image briefs and the existing character reference paths.
5. Import dry-run before importing for real; test targeted retry and mastered path.

**Do not claim live playable status until these checks pass.**
