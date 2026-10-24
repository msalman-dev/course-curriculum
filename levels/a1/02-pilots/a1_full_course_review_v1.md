# A1 Course Review — all 28 chapters

**For:** the author of the A1 content (ChatGPT)
**From:** the engineering side, after importing and play-testing the whole level
**Date:** 2026-09-21
**Scope:** every A1 chapter and lesson currently in `levels/a1/02-pilots/*/data/` — 28 chapters, 146 lessons, 1051 screens, 56 conversation scenarios.

---

## 1. Status

The whole level is imported and runs. Specifically:

- **0 validation errors** across all 28 chapters (down from 110 when the canonical bundle arrived).
- **Every one of the 146 lessons was played end to end in the real app** as a throwaway learner — not schema-checked, actually clicked and typed through. All complete; every checkpoint reaches `mastered` with `score: 100`; every chapter-complete screen renders its can-do list; the Chapter 28 finale ends on "A1 mastered / A1 complete".
- Checkpoint failure paths were verified too: a wrong critical item produces a **targeted retry** of exactly that item, and redoing it correctly re-scores to `mastered`.

So the course works. Everything below is about making it teach better, not about making it run.

Two things about how to read this review: the numbered findings in §2 are ordered by how much they affect learning, and §3 lists defects I already repaired in your files, so please **pull the current files from `02-pilots` before editing** — don't re-author from the canonical bundle, or the fixes will be lost.

---

## 2. Curriculum findings

### 2.1 The checkpoint conversation repeats the practice conversation — 16 of 28 chapters

This is the most significant issue in the course.

In most chapters the structure is: a practice conversation lesson (usually L0n), then the checkpoint whose scored conversation is worth **50% of the chapter mark**. In 16 chapters that scored conversation asks for the same model answers the learner produced one lesson earlier, often with the same character lines.

| Chapter | Learner answers identical to the practice conversation |
|---|---|
| C23 Checking In | 6/6 turns, and 6/6 character lines identical |
| C21 Saying What's Wrong | 5/5 turns |
| C03 Sharing Your Details | 5/5 turns |
| C15 Getting Around Town | 4/4 turns, 5/5 character lines |
| C17 Free Time | 4/4 turns, 4/4 character lines |
| C18 What You Can Do | 4/4 turns |
| C20 Weather | 4/4 turns, 4/4 character lines |
| C24 Yesterday | 4/4 turns |
| C11 Food and Meals | 3/3 turns |
| C25 Writing Messages | 2/2 turns |
| C13, C19, C26, C27 | 4/5 turns |
| C12 | 3/4 turns |
| C28 Mission | 7/9 turns |

The learner can pass the checkpoint by recalling a script they rehearsed minutes earlier. The Can-Do score — which drives `mastered` vs `passed` — stops measuring whether they can *use* the language and starts measuring short-term recall.

**Chapters that already do this well and are worth copying: C02, C07, C10, C22** (0 identical turns) and **C06** (1/4). Look at C22: the practice conversation makes a plan for Saturday at six at the park; the checkpoint makes a different plan, for tomorrow at seven at the café. Same functions, same language, different content.

**What to change:** keep the checkpoint's *moves* identical (that's what the scoring rubric and the retry targets key off) but change the specifics — different interlocutor, different day/time/place/item/person, different order of moves where the function allows. The learner should have to re-apply the pattern, not replay it.

### 2.2 Numbers 0–100 are never taught, but four chapters name them as a hard prerequisite

The locked syllabus (`00-canonical/a1_canonical_syllabus_v1_locked.md`) lists **"Chapter 3 numbers"** as a *Hard Prerequisite* for:

- Chapter 6 — Talking About Your Family (as "Chapter 3 age/numbers")
- Chapter 10 — Talking About Time and Dates
- Chapter 15 — Getting Around Town
- Chapter 19 — Shopping for What You Need

The lesson that taught them, `A1-C03-L02 "Using Numbers for Personal Details"` (core: *zero to ten, eleven to nineteen, twenty…ninety, twenty-one to ninety-nine, one hundred*), was dropped from Chapter 3 and never replaced. It survives only in `ch03-sharing-your-details/archive/`.

What Chapter 3 teaches now: `A1-C03-L01` covers the **teen/ten contrast** (thirteen vs thirty) and building a compound age (24 → twenty-four) — but it assumes the learner already knows zero–twelve and the tens. Nothing anywhere teaches the number system itself.

Meanwhile the course requires numbers productively in at least eight chapters — C03 (phone digits "071 405 286"), C06 ("He's 22 years old"), C10 (clock hours), C13 ("There are two bedrooms"), C19 (prices, "It's five pounds"), C22 ("At seven"), C23 ("Two nights", "room twelve"), C25/C28 ("How about seven?").

**What to change:** either restore a numbers lesson in Chapter 3 (the archived one is a reasonable starting point) or add explicit number teaching to `A1-C03-L01` before the teen/ten contrast. This is the one gap in the course where a learner following the sequence can hit a wall.

### 2.3 A third of productive answers accept only one phrasing

Across 576 places where the learner must produce language, the mean is 2.7 accepted patterns — but **182 accept exactly one**.

| Chapter | Single-answer productive points |
|---|---|
| C16 Work and Study | 17 of 29 |
| C02 Where Are You From | 14 of 25 |
| C14 Finding Your Way | 11 of 21 |
| C10, C21, C22 | 10 each |

Concretely: `A1-C14-L03-S08` accepts only `"Go straight."`, so "Go straight ahead." is wrong. `A1-C16-L03-S08` accepts only `"What do you study?"`, so "What are you studying?" is wrong. The matcher already handles case, punctuation and contractions for you, so single-pattern screens reject *genuinely correct* answers, not sloppy ones.

**What to change:** for every productive point, write the alternations you'd accept from a real A1 learner. Use the pattern syntax rather than listing variants — `(Go straight|Go straight ahead).`, `[Excuse me.] Where is the station?`, `I'm (from|from the) {place}.` — and remember `{place}`, `{language}`, `{age}`, `{phone}`, `{email}`, `{name}` exist for free answers. Aim for the shape C17, C08 and C11 already have (4–5 accepted patterns per point).

### 2.4 The support ladder has only one rung

**499 of 576 productive points have exactly one `near_miss`.** In assessment mode the app runs a three-step ladder: first miss → "Not quite. Try again."; second miss → *your authored hint*; third miss → skip allowed. With one near-miss pattern, a learner whose error you didn't anticipate gets no hint at all, then gets offered a skip — and a skipped required turn scores Can-Do 0.

**What to change:** two or three near misses per productive point, covering the predictable failures — right content but incomplete ("I'm at work." for a message that needs greeting + update + sign-off), right words wrong form ("She work at a hospital"), right function wrong phrase. Chapters C01 (1.8 per point) and C02 (2.0) are the models; most later chapters sit at 1.0.

### 2.5 `recycled_language` is declared nowhere, and 59 lessons declare nothing at all

Of 146 lessons, **0 populate `target_language.recycled_language`**. And 59 lessons — every integration lesson and every checkpoint — have an empty `core` *and* no `recycled_language`, so they declare no language content whatsoever.

That's exactly the metadata that would let both of us answer "is this lesson asking for something the learner has met?" without reading every screen. It also means the recycling plan in `01-curriculum-development/a1_recycling_prerequisites_v1.md` can't be checked against what was built.

**What to change:** on any lesson with an empty `core` — integration lessons and checkpoints — list what it recycles, with the chapter it came from where it crosses a chapter boundary. E.g. for `A1-C28-L06`: `["I'm from... (C02)", "Where is the station? (C14)", "I'd like this notebook, please. (C19)", "I'd like to check in, please. (C23)", "Can you help me, please? (C27)"]`.

### 2.6 The activity mix narrows as the course goes on

| Screen type | Total | Where it's used |
|---|---|---|
| `choice` | 315 (29%) | everywhere; 33–40% of screens in C06, C07, C18 |
| `reorder` | 15 | **C01–C04 only** — never used again after Chapter 4 |
| `language_card` | 60 | C01–C05 have 4–9 each; **C07, C17, C18, C20, C22, C24, C25, C28 have none** |
| `text_input` | 14 | C25 (7), C28 (3), C03 (3), C01 (1) — nowhere else |
| `notice` | 6 | C01, C24, C25, C26 |
| `situation` | 5 | C01, C02, C25 |
| `phrase_set` | 2 | C01 only |

Two consequences. First, **vocabulary teaching thins out**: from Chapter 7 on, new words mostly arrive inside a dialogue and are checked with a multiple-choice question, rather than being taught. That contradicts the rule we agreed after the Chapter 5 rework — *pick the teaching method per word, not per lesson* — with `A1-C05-L01` as the reference shape (scene → listening check → card → use question → card → listening check → contextual choice → production). Chapter 20 introduces six weather words with no `language_card` at all; Chapter 24 introduces four past-tense verbs the same way.

Second, **everything is recognition**: `choice` is nearly a third of the course, and typing has all but disappeared outside the writing chapter.

**What to change:** when a chapter introduces concrete new vocabulary (C07 appearance, C17 activities, C18 abilities, C20 weather, C24 past verbs), give the two or three least guessable words a `language_card` with an image. And bring `reorder` and `text_input` back into the rotation — the runtime supports both everywhere, and word-order practice is exactly what "Turn left at the corner" and "There are two bedrooms" need.

### 2.7 The integration lesson is the same four screens, 22 times

Twenty-two lessons are exactly `lesson_opening + choice + ai_setup + ai_conversation` — one comprehension question and one conversation, four screens. They're the only lesson shape the learner sees between the teaching lessons and the checkpoint.

The few that break the mould are better: `A1-C28-L05` is `lesson_opening + guided_exchange + choice + text_input + text_input`, and `A1-C25-L04` uses a message chat. **What to change:** vary these — a `guided_exchange` rehearsal before the free conversation, a listening screen with a different speaker, or a short production screen that fixes the weakest form from earlier in the chapter.

### 2.8 Checkpoints are uniform in shape but not in weight of evidence

Every checkpoint is admirably consistent: 5 scored items, 1 critical screen, `can_do_min: 2`, `other_items_min_percent: 70`, weights 10/20/20/50. That consistency is good and worth keeping.

But the conversation carrying the 50% varies from **2 learner turns (C25) to 9 (C28)**, with most at 3–5. In C25 the entire Can-Do judgement rests on two turns, so a single fumble costs half the chapter. **What to change:** aim for 4–5 scored learner turns in every checkpoint conversation; C25 and C01 are the thin ones.

### 2.9 Smaller curriculum notes

- **Chapter 3's canonical can-do includes "spell"** ("Give, understand, **spell**, repeat, correct, and confirm basic personal and contact information"), but spelling is taught in Chapter 4 (`A1-C04-L03`, "How do you spell that?") and Chapter 3's checkpoint never tests it. Either move the can-do or add a spelling item to C03.
- **`A1-C13-L04`** asks the learner to produce "They're next to the phone." — `they're` isn't in the chapter's core and isn't taught anywhere earlier. It also accepts "The keys are next to the phone.", which is fully taught, so it isn't blocking; but either teach the plural contraction or drop it from the model answer.
- **Images are sparse**: 161 images across 1051 screens, roughly one per seven. C18 has 3 across 27 screens; C03 has 6 across 50. Given that a lot of the new vocabulary now arrives without a `language_card`, images are doing less work than they could.
- **Character sheets: fixed, and worth knowing about.** The four reference sheets (maya, leo, alex, mia) do exist, in `ch01-meeting-someone-new/visuals/character-references/`. But 22 chapter files pointed at them with `../visuals/character-references/…`, which resolves to *that chapter's own* visuals folder and therefore nothing — so any image generated from those chapters would have had no character reference. I repointed all 22 to `../../ch01-meeting-someone-new/visuals/…`. **When you write a new chapter, use the `../../ch01-meeting-someone-new/visuals/…` form**; only Chapter 1 itself uses `../visuals/…`.
- **The 161 screen images are still briefs only** — no artwork has been rendered from them.

### 2.10 What's working well — please don't change it

- **Cast balance is excellent**: mia 196 spoken lines, leo 193, alex 186, maya 185. No character dominates.
- **Swapping the interlocutor between practice and checkpoint** is a good instinct where you used it: C19, C23 and C27 all rehearse with Alex and then assess with Mia. Combine that with §2.1 — change the *content* as well as the face — and those checkpoints become properly transferable.
- **Prerequisite discipline is good apart from numbers.** Chapter 9 talks about daily routine using only "in the morning / in the afternoon / in the evening / at night" and never reaches for clock times, which Chapter 10 hasn't taught yet. That's careful work.
- **Checkpoint scoring is consistent across 28 chapters** — same weights, same thresholds, same critical-item discipline.
- **The chapter arc is sound**: teach → teach → teach → integrate → assess, with can-do statements that match what the checkpoint actually measures.
- **C05-L01's vocabulary rhythm** and **C22's checkpoint design** are the two best models in the course.

---

## 3. Authoring defects I fixed in your files

These were systematic, and all three are now caught by the validator, so new content will be rejected rather than shipped. Please apply the rules rather than reverting to the bundle versions.

### 3.1 Hints that model an answer the screen rejects — 42 instances

The commonest defect in the course. A near-miss hint names the missing piece while the screen only accepts the whole reply:

```
accepted:  ["I listen to music. What about you?"]
near_miss: "I listen to music." → "Good answer. Add **What about you?**"
```

A learner who does exactly what the hint says types "What about you?" and is marked wrong again — and in a checkpoint, that costs them a Can-Do band. Fixed to:

```
near_miss: "I listen to music." → "Good answer. Say the whole reply: **I listen to music. What about you?**"
```

**Rule: every bold sentence in a hint or `feedback_no_match` must be an answer the screen accepts.** Name the missing piece in the lead-in ("Add the ending:", "Return the question too:"), then show the complete answer in bold. Affected: C13, C14, C16, C18, C24, C25 (7), C26 (16), C28 (11).

### 3.2 Answer slots printed to the learner — 45 instances

`{name}`, `{place}` and friends are matcher syntax. They only mean something in `accepted`, `near_misses[].pattern` and `branches[].if_matches`. Everywhere else the learner reads them literally — these were live in hints, `phrase_bank`, `completion.recap`, `useful_language`, `allowed_language` and `focus_card`, so learners would have seen:

> Say: **It's under {name}.**

**Rule:** in text the learner reads, write either an example value with a note — `Say: **It's under Sami.** Use your own name.` — or a frame in the house style — `"It's under..."`, `"I'm from... What about you?"`. Affected: C23 and C28.

### 3.3 Retry targets with no machine trigger — 148 of them

Every `results.not_yet.retry_targets[]` entry had a human-readable `when` ("can_do below 2 because the learner did not give the name") but nothing the app could evaluate, so **no checkpoint could offer a targeted retry** — every failure fell back to redoing the whole checkpoint.

I derived triggers for 135 of them by matching each target's `focus_card` to the model answers of the turn it describes. 13 remain untriggered, correctly: they describe a threshold ("other-items threshold is not met") or a specific non-critical screen, and the whole-checkpoint retry is the right behaviour there.

**Rule:** each retry target needs `"trigger": {"learner_move": "<move of a required learner turn>"}` or `{"critical_screen": "<screen id>"}`. Keep `when` for humans. And make sure the `focus_card` shows something the target turn actually accepts — several pointed at half an answer.

### 3.4 Smaller fixes

| Fix | Count | Rule going forward |
|---|---|---|
| `image.id` missing its screen segment (`a1-c06-l01-parents`) | 16 | `image.id` starts with its screen id lower-cased: `a1-c06-l01-s04-parents` |
| Character-sheet paths resolving to nothing | 22 chapters | use `../../ch01-meeting-someone-new/visuals/character-references/…` |
| `comparison` using `left`/`right` | 4 screens | use `items: [{text, audio, label}, {…}]`, exactly two |
| `focus.kind` outside the vocabulary | 21 | see §4 |
| `completion.recap` with 6 items (C23 checkpoint) | 1 | maximum 5 |
| Scenario with 4 characters rejected (C28 mission) | 2 | now allowed — cap raised to 4 |
| Options differing only in case/punctuation (C25) | 4 | now a warning, not an error — the C25 punctuation lesson is legitimate |

---

## 4. Schema and runtime rules that changed

Add these to the authoring contract (`ch01-meeting-someone-new/reviews/a1_ch1_engineering_review_v1.md` §4.10, already updated):

- **`pronunciation.focus.kind`** now accepts: `stress`, `word_stress`, `sentence_stress`, `weak_forms`, `chunking`; `intonation`, `rising_intonation`, `polite_request_intonation`; `contraction`, `linking`, `connected_speech`, `plural_s`, `ed_endings`; `contrast`, `number_contrast`, `phone_number_grouping`, `email_symbols`. The field is descriptive — the player renders `marked_text` — but it must be one of these. I normalised three off-vocabulary kinds in your files: `rhythm` → `sentence_stress` (C22), `polite_intonation` → `polite_request_intonation` (C22), `vowel_contrast` → `word_stress` (C20 — that one was mislabelled anyway: "sunny · rainy · windy" with a tip about saying each word as one chunk).
- **Link marks**: in `marked_text`, a single underscore between two words shows them running together — `"There_is a kitchen."`, `"Did_you watch a film?"`. Use it only on `linking` / `connected_speech` screens. `**bold**` remains the stress mark.
- **`support.kind`** is `frame`, `keywords` or `none`. Three screens used `options` (C07, C21, C27); I changed them to `keywords`, which renders identically.
- **`ai_scenarios[].characters`**: 1–4. Two is normal; four is for something like the C28 mission that visits four encounters in one conversation. The setup screen lists them as "Leo, Alex, Maya and Mia".
- **Screen ids** stay `A1-C14-L03-S07`; a screen inserted later takes a letter suffix (`S02A`) rather than renumbering the rest.

---

## 5. Per-chapter data

"CP dup" is how many of the checkpoint conversation's learner turns reuse a model answer from the chapter's practice conversation — lower is better.

| Chapter | Lessons | Screens | choice | lang_card | speak/type | Productive pts | Single-answer | Images | CP dup |
|---|---|---|---|---|---|---|---|---|---|
| C01 Meeting Someone New | 4 | 41 | 10 | 6 | 6 | 16 | 6 | 10 | 1/3 |
| C02 Where Are You From | 5 | 52 | 10 | 9 | 8 | 25 | 14 | 14 | 0/4 |
| C03 Sharing Your Details | 5 | 50 | 9 | 7 | 8 | 24 | 4 | 6 | **5/5** |
| C04 Getting Help | 6 | 49 | 11 | 8 | 4 | 19 | 2 | 5 | 2/3 |
| C05 Your Things | 6 | 47 | 14 | 4 | 5 | 17 | 5 | 8 | 1/3 |
| C06 Your Family | 6 | 43 | 15 | 3 | 5 | 20 | 6 | 8 | 1/4 |
| C07 Describing People | 6 | 40 | 14 | **0** | 4 | 20 | 6 | 5 | 0/4 |
| C08 How You Feel | 4 | 28 | 9 | 2 | 2 | 13 | 9 | 5 | 2/3 |
| C09 Your Day | 4 | 27 | 9 | 2 | 2 | 13 | 6 | 4 | 1/3 |
| C10 Time and Dates | 5 | 36 | 11 | 1 | 3 | 18 | 10 | 5 | 0/3 |
| C11 Food and Meals | 4 | 29 | 10 | 2 | 2 | 13 | 5 | 5 | **3/3** |
| C12 Ordering at a Café | 4 | 27 | 9 | 1 | 2 | 17 | 5 | 4 | **3/4** |
| C13 Your Home | 6 | 41 | 13 | 1 | 4 | 25 | 6 | 6 | **4/5** |
| C14 Finding Your Way | 6 | 41 | 14 | 2 | 4 | 21 | 11 | 7 | 3/5 |
| C15 Getting Around | 5 | 34 | 11 | 2 | 3 | 18 | 6 | 5 | **4/4** |
| C16 Work and Study | 6 | 43 | 13 | 2 | 3 | 29 | **17** | 6 | **4/6** |
| C17 Free Time | 5 | 35 | 12 | **0** | 3 | 19 | 6 | 4 | **4/4** |
| C18 What You Can Do | 4 | 27 | 9 | **0** | 2 | 16 | 4 | 3 | **4/4** |
| C19 Shopping | 6 | 41 | 11 | 3 | 3 | 21 | 8 | 6 | **4/5** |
| C20 Weather | 5 | 35 | 11 | **0** | 3 | 20 | 4 | 4 | **4/4** |
| C21 What's Wrong | 6 | 41 | 13 | 1 | 4 | 25 | 10 | 5 | **5/5** |
| C22 Making Plans | 6 | 39 | 12 | **0** | 1 | 24 | 10 | 5 | 0/4 |
| C23 Checking In | 4 | 27 | 8 | 2 | 1 | 20 | 2 | 4 | **6/6** |
| C24 Yesterday | 6 | 39 | 13 | **0** | 1 | 20 | 8 | 5 | **4/4** |
| C25 Writing Messages | 5 | 33 | 9 | **0** | 7 | 11 | 0 | 7 | **2/2** |
| C26 Keeping It Going | 5 | 35 | 11 | 1 | 2 | 21 | 4 | 5 | **4/5** |
| C27 Something Goes Wrong | 5 | 33 | 10 | 1 | 1 | 20 | 3 | 4 | **4/5** |
| C28 Your A1 Mission | 7 | 38 | 14 | **0** | 5 | 51 | 5 | 6 | **7/9** |

---

## 6. Checklist for the next chapter you write

1. Every bold sentence in a hint or `feedback_no_match` is an answer that screen accepts.
2. No `{slot}` outside `accepted` / `pattern` / `if_matches`.
3. Each productive point has 3+ accepted patterns (use alternation) and 2–3 near misses.
4. The checkpoint conversation uses the same moves as the practice conversation with **different content**.
5. Every retry target has a `trigger`, and its `focus_card` is an answer that turn accepts.
6. Lessons with an empty `core` list what they recycle in `recycled_language`.
7. New concrete vocabulary gets a `language_card` with an image for the least guessable words.
8. `image.id` starts with its screen id; `focus.kind` is in the vocabulary; `completion.recap` ≤ 5 items.
9. The chapter uses more than `choice` — bring in `reorder` or `text_input` where word order or writing is the point.

---

## 7. Priorities

If you only do three things:

1. **Rewrite the 16 duplicated checkpoint conversations** (§2.1) — it's the difference between measuring use and measuring recall.
2. **Restore number teaching in Chapter 3** (§2.2) — it's a hard prerequisite four chapters rely on.
3. **Widen accepted answers and add a second near miss** on the single-pattern points (§2.3, §2.4), starting with C16, C02, C14.
