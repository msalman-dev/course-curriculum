# A1 Pilots

Pilot plan, design rules, review gates and build order:
`a1_pilot_selection_and_lesson_design_v1.md`

## Recommended Build Order

| # | Chapter | Folder | Status |
|---|---------|--------|--------|
| 1 | Ch01 Meeting Someone New | `ch01-meeting-someone-new/` | lessons 1–3 + checkpoint built and imported |
| 2 | Ch12 Ordering at a Café | `ch12-ordering-at-a-cafe/` | not started |
| 3 | Ch03 Sharing Your Details | `ch03-sharing-your-details/` | not started |
| 4 | Ch14 Finding Your Way Around Town | `ch14-finding-your-way-around-town/` | not started |
| 5 | Ch25 Writing Simple Messages | `ch25-writing-simple-messages/` | not started |
| 6 | Ch27 When Something Goes Wrong | `ch27-when-something-goes-wrong/` | not started |

## All A1 Chapters

One folder per chapter in `../01-curriculum-development/a1_chapter_map_v1.md`
(Working Draft). Milestone missions are not chapters and have no folders yet.

| Ch | Chapter | Folder | Status |
|----|---------|--------|--------|
| 01 | Meeting Someone New | `ch01-meeting-someone-new/` | pilot — built and imported |
| 02 | Where Are You From? | `ch02-where-are-you-from/` | lesson 1 built and imported |
| 03 | Sharing Your Details | `ch03-sharing-your-details/` | pilot — not started |
| 04 | Getting Help in English | `ch04-getting-help-in-english/` | not started |
| 05 | Talking About Your Things | `ch05-talking-about-your-things/` | not started |
| 06 | Talking About Your Family | `ch06-talking-about-your-family/` | not started |
| 07 | Describing People | `ch07-describing-people/` | not started |
| 08 | Saying How You Feel | `ch08-saying-how-you-feel/` | not started |
| 09 | Talking About Your Day | `ch09-talking-about-your-day/` | not started |
| 10 | Talking About Time and Dates | `ch10-talking-about-time-and-dates/` | not started |
| 11 | Talking About Food and Meals | `ch11-talking-about-food-and-meals/` | not started |
| 12 | Ordering at a Café | `ch12-ordering-at-a-cafe/` | pilot — not started |
| 13 | Describing Your Home | `ch13-describing-your-home/` | not started |
| 14 | Finding Your Way Around Town | `ch14-finding-your-way-around-town/` | pilot — not started |
| 15 | Getting Around Town | `ch15-getting-around-town/` | not started |
| 16 | Talking About Work and Study | `ch16-talking-about-work-and-study/` | not started |
| 17 | Talking About Free Time | `ch17-talking-about-free-time/` | not started |
| 18 | Talking About What You Can Do | `ch18-talking-about-what-you-can-do/` | not started |
| 19 | Shopping for What You Need | `ch19-shopping-for-what-you-need/` | not started |
| 20 | Talking About the Weather | `ch20-talking-about-the-weather/` | not started |
| 21 | Saying What’s Wrong | `ch21-saying-whats-wrong/` | not started |
| 22 | Making Plans Together | `ch22-making-plans-together/` | not started |
| 23 | Checking In for a Stay | `ch23-checking-in-for-a-stay/` | not started |
| 24 | Talking About Yesterday | `ch24-talking-about-yesterday/` | not started |
| 25 | Writing Simple Messages | `ch25-writing-simple-messages/` | pilot — not started |
| 26 | Keeping a Short Conversation Going | `ch26-keeping-a-short-conversation-going/` | not started |
| 27 | When Something Goes Wrong | `ch27-when-something-goes-wrong/` | pilot — not started |
| 28 | Your A1 Mission | `ch28-your-a1-mission/` | not started |

## Chapter Folder Layout

```text
chNN-slug/
├── internal/             a1_pilot_chN_<slug>_v1.md — what, how, why
├── learner-experience/   a1_pilot_chN_learner_experience_v1.md — screen-by-screen spec
├── data/                 a1_chN_lesson_NN.json — importable lesson content (lc-lesson schema)
├── visuals/
│   ├── characters/       a1-cNN-char-<character>.png
│   ├── lesson-01/        a1-cNN-l01-s01-<name>.png …
│   ├── …
│   └── lesson-NN-checkpoint/
└── reviews/              a1_chN_engineering_review_v1.md, pilot/UI review notes
```

Visual filenames are the `image.id` values from `data/*.json` plus `.png`
(e.g. `visuals/lesson-01/a1-c01-l01-s08-listen-repeat.png`). The chapter
prefix keeps them unique across the tree.

Approved chapters move to `../03-production/chapters/` — pilots stay here as history.
