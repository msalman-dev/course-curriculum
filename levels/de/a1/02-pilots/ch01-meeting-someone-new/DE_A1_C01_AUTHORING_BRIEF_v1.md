# DE-A1-C01 Meeting Someone New — Authoring Brief v1

**For:** the German A1 content author (lesson JSON is written from this brief) and the reviewers who approve it first.
**Status:** DRAFT v1, correction pass 1 applied (scope leaks, name-exchange logic, du/Sie notice, checkpoint S02, scripted-conversation rule). **Do not generate lesson JSON until this brief is approved.**
**Source of truth:** `levels/de/a1/00-canonical/de_a1_canonical_syllabus_v1_locked.md` (Chapter 1 record, §4 authoring rules, §5 policies, §12 checkpoints, §13 integration). Cast: `00-canonical/de_a1_cast_sheet_v1.md`. If this brief and the syllabus disagree, the syllabus wins; report the conflict instead of choosing.
**JSON contract:** the English pilot's `levels/a1/02-pilots/ch01-meeting-someone-new/reviews/a1_ch1_engineering_review_v1.md` §4, schema `lc-lesson/0.2` / `lc-chapter/0.2`, plus the German rules in §8 below.

---

## 1. Chapter at a glance

| | |
|---|---|
| **Chapter id** | `DE-A1-C01` |
| **Learner-facing title** | Meeting Someone New |
| **Can-Do (canonical)** | Greet someone with *du* or *Sie*, exchange names, ask how someone is, and say goodbye. |
| **Lessons** | 5: L1–L3 teach, L4 integrates, L5 is the checkpoint. The count is competency-driven; don't add filler. |
| **Prerequisites** | None (foundation chapter). |
| **Feeds** | Ch2 (origin, introductions), Ch5 (repair), Ch27 (conversation), Ch29 (mission). |
| **Support language** | **English** (decision A6, pilot): titles, instructions, prompts, `meaning`, hints, feedback. All learning content (model lines, audio, accepted answers) is German and must not depend on English. |
| **Register** | *du* and *Sie* are both productive. Each comes from **who the learner is talking to**, never from a grammar lecture. |
| **Cast** | Mateo (`mateo`, du), Lena (`lena`, du), Herr Demir (`demir`, Sie), Frau Brandt (`brandt`, Sie), narrator. |

### The story of the chapter

The learner has just moved to a German city and starts an evening course at the Volkshochschule (VHS).

| Lesson | Scene | Relationship and register |
|---|---|---|
| L1 | Course café, first evening: meeting Mateo, then another new classmate | Peers, first meeting → *du* |
| L2 | VHS office: meeting Herr Demir | Professional, first meeting → *Sie* |
| L3 | Second course week: seeing Mateo and Herr Demir again | Acquaintances → *Wie geht's?* / *Wie geht es Ihnen?*, goodbyes |
| L4 | Before class at the café: Mateo and Lena (*du*); then at the VHS office: Herr Demir (*Sie*) | Register switch inside one evening |
| L5 | Checkpoint. Stairwell at home, evening: the downstairs neighbour Frau Brandt (*Sie*), a new person in a new place. Scored items feature Lena (*du*) | Transfer |

## 2. Language scope

The productive load stays small. Not every candidate chunk gets equal weight.

| Tier | Items | Treatment |
|---|---|---|
| **Core productive** (needed for the Can-Do) | *Hallo!* · *Guten Tag.* · *Ich heiße …* · *Wie heißt du?* · *Wie heißen Sie?* · *Und du?* · *Und Sie?* · *Wie geht's?* · *Wie geht es Ihnen?* · *Gut, danke.* · *Und dir?* · *Und Ihnen?* · *Tschüss!* · *Auf Wiedersehen!* | Taught, practised, used in conversation, assessed |
| **Productive, light** | *Guten Morgen. / Guten Abend.* (choosing by time of day) · *Freut mich.* · *Ich bin …* · *Mein Name ist …* | Taught. Always **accepted** as alternatives; never the only accepted answer. *Guten Abend* is needed in the checkpoint because the scene is in the evening |
| **Receptive** | *Es geht.* (understood; accepted as an answer) · *Herr / Frau* + surname (characters use it; learner production is optional and accepted) · *Moin · Servus · Grüß Gott · Grüezi* (regional greetings: recognise only) · *Sehr gut. · Super.* | Heard and read, never required |

- **Not in Ch1:** *Woher kommst du?*, *Das ist …* (introducing others) and *Wie ist Ihr Name?* belong to Ch2 and Ch4. Numbers, spelling, weekdays (*Bis Donnerstag!*) and *mein / dein* as grammar are later chapters too. Don't use them in model answers, distractors or hints (English review: scope leaks).
- **No untaught German in character lines.** Every German line a character says uses Ch1 language (core, light or receptive tier above). Background (who, where, why) goes in **English support text**: the `situation`, `context`, `ai_setup` fields and prompts. Example: "Herr Demir is checking names on the course list." is English context; he says only *Wie heißen Sie?*
- **Dative chunks:** *dir* and *Ihnen* appear only inside *Und dir? / Und Ihnen? / Wie geht es Ihnen?*. Never explain them.
- **Pragmatic rule:** *Wie geht's?* is **never** used on a first meeting. It appears only in L3–L5 with people the learner has met before (Mateo, Herr Demir), or in the checkpoint as Frau Brandt's welcoming question to a new neighbour. That is a plausible use of the formal *Wie geht es Ihnen?*, never of *Wie geht's?*.

## 3. Register design (du / Sie)

- **The person carries the form.** In every scene the image, situation line and partner tell the learner who they are talking to: a young peer in a café, a man in a suit at an office desk, an older neighbour. The learner uses the matching form.
- **Contrast is shown, not lectured.** In L2, Mateo says *Hallo, Lena!* on one screen and *Guten Tag, Herr Demir!* on the next (receptive, a `comparison` screen). One short `notice` (AT-11) names the pattern in plain English, as an A1 rule for this course: "With friends and classmates: **du**. In formal situations and with adults you don't know: **Sie**." It is not presented as a complete rule for German society. The characters and contexts remain the main teaching device. No paradigm table.
- **Capital *Sie*:** one notice moment in L2. (*Sie* = you, polite, always capital.)
- **Every scenario and guided exchange declares `register`** (`"du"` or `"Sie"`). The validator rejects accepted answers in the other register, so they belong in `near_misses`.
- **Wrong-register policy** (decision A8, Ch1 = explicit target):
  - A wrong-register answer is a **near miss**, with a hint that names the person: "Herr Demir is not a friend — use **Sie**: **Wie heißen Sie?**"
  - It is a support event, never an automatic fail. In the checkpoint it costs one support step, so Can-Do 2 at best (passed, not mastered) until the learner corrects it. A targeted retry then allows mastery.
  - The bold sentence in that hint must be an accepted answer.

## 4. Lessons

Each lesson follows **context → notice → understand → practise → use**. One screen is one learner step. Screen ids are `DE-A1-C01-Lnn-Snn`. The flows give suggested screen types with activity codes (`AT-nn` from `00-shared/activity-system/activity_type_system_v1.md`). Adjust if a step needs it, but keep the variety and the per-word teaching method.

### L1 — Hallo! (`DE-A1-C01-L01`)

| | |
|---|---|
| **Learner promise** | Say hello to someone your age and swap names. |
| **Functions** | greet informally; give your name; ask a peer's name; return the question |
| **New language** | *Hallo! · Ich heiße … · Wie heißt du? · Und du?* (core); *Ich bin …* (light) |
| **Recycled** | — (first lesson) |
| **Grammar (internal only)** | *ich heiße / du heißt* as frames; W-question with the verb second (seen, never named) |
| **Pronunciation** | item stress *hal-LO*; ich-Laut in *ich* (focus kind `ich_ach_laut`); falling intonation on *Wie heißt du?* ↘ (`sentence_stress` or `intonation`) |
| **Listening** | hear *Wie heißt du?* vs *Ich heiße …*; pick out Mateo's name once he gives it |
| **Reading** | a course group-chat message: *Hallo! Ich bin Mateo :)* |
| **Speaking** | answer Mateo's *Wie heißt du?* and return it with *Und du?*; ask a new classmate's name (they haven't said it yet) |
| **Writing** | type a one-line chat greeting with your name (`text_input`) |
| **Scenario / register** | course café, first evening; Mateo, then a second classmate who appears only in a text prompt; **du** |
| **Prerequisites** | none |

**Name-exchange logic:** a name is only ever asked for **before** that person has given it. Mateo asks first without giving his name; the learner answers and returns the question; only then does Mateo give his name.

**Suggested flow (about 12 screens):**
1. `lesson_opening`: the course café; Mateo waves.
2. `situation`: English context: "First evening of the course. A man your age sits down next to you." One line: Mateo: *Hallo! Wie heißt du?* (He hasn't said his name. Every audio line needs a cast speaker; the learner is never a speaker.)
3. `choice` [AT-16, listen and choose]: what does he ask? (*Wie heißt du?* among close options)
4. `language_card`: *Ich heiße …* (meaning, example, narrator audio).
5. `pronunciation` [AT-26, `record: false`]: *Hallo!* with the stress mark *hal-**LO***.
6. `choice` [AT-13, natural response]: Mateo asks *Wie heißt du?* Pick the natural reply (*Ich heiße …*).
7. `speaking` [AT-28]: partner Mateo: *Hallo! Wie heißt du?* Answer with your own name (frame support).
8. `language_card`: *Und du?* (meaning: return the question). Example phrase model, **narrator** audio: *Ich heiße Anna. Und du?* (Not Mateo: he must not reveal his name before the learner asks him in step 10.)
9. `pronunciation` [AT-26]: *Ich heiße …*, ich-Laut in *ich*.
10. `speaking` [AT-28]: partner Mateo: *Hallo! Wie heißt du?* Give your name and return the question (*Ich heiße … Und du?*). Feedback then plays Mateo: *Ich heiße Mateo.*
11. `speaking` [AT-28], text prompt with no partner audio: "Another new classmate, about your age, sits down and says hello. You don't know their name. Greet them and ask their name." → *Hallo! Wie heißt du?*
12. `text_input` [AT-07]: reading. Mateo's chat message *Hallo! Ich bin Mateo :)*; reply with your name.

**Completion:** can greet a peer, give their name, ask *Wie heißt du?* / *Und du?*. Recap of 3 items or fewer.

### L2 — Guten Tag! (`DE-A1-C01-L02`)

| | |
|---|---|
| **Learner promise** | Greet someone formally and swap names with *Sie*. |
| **Functions** | greet by time of day; give your name; ask a stranger's or official's name politely; return the question |
| **New language** | *Guten Tag. · Wie heißen Sie? · Und Sie?* (core); *Guten Morgen. / Guten Abend. · Freut mich. · Mein Name ist …* (light); *Herr / Frau* + surname (receptive) |
| **Recycled** | *Ich heiße … · Hallo!* (L1) |
| **Grammar (internal only)** | *Sie heißen*; W-question word order (verb second) noticed with `reorder`; capital *Sie* |
| **Pronunciation** | phrase stress *Guten **TAG*** / ***GU**ten **MOR**gen* (`word_stress`); falling *Wie heißen Sie?* ↘ |
| **Listening** | morning / afternoon / evening greetings matched to clock-time scenes; register spotting (*du* or *Sie*?) |
| **Reading** | — (optional: Herr Demir's name on a desk sign, described in the screen text, not drawn in the image) |
| **Speaking** | greet Herr Demir and give your name (he asks); ask an unknown adult's name; answer *Wie heißen Sie?* and return it with *Und Sie?* |
| **Writing** | — |
| **Scenario / register** | VHS office, registering for the course; Herr Demir; **Sie**. Contrast moment: Mateo greets Lena (*du*) and Herr Demir (*Sie*) |
| **Prerequisites** | L1 |

**Name-exchange logic:** the learner hears Herr Demir introduce himself to Mateo (step 2), so the learner never asks *his* name. *Wie heißen Sie?* and *Und Sie?* are practised with adults who haven't given their name (steps 10–11).

**Suggested flow (about 12 screens):**
1. `lesson_opening`: the VHS office.
2. `dialogue`: Mateo registers before the learner. Herr Demir: *Guten Tag! Mein Name ist Demir. Wie heißen Sie?* Mateo: *Guten Tag! Ich heiße Mateo Silva.* Herr Demir: *Freut mich, Herr Silva.* (Two adults who don't know each other use *Sie*.)
3. `choice` [AT-21, read and locate]: which question does Herr Demir use? (*Wie heißen Sie?*)
4. `comparison`: *Hallo, Lena!* vs *Guten Tag, Herr Demir!* (Mateo's two greetings; labels "friend" and "office").
5. `notice` [AT-11]: *du* or *Sie*, carried by the person, plus the capital *Sie*. One check question.
6. `reorder` [AT-08]: *Wie / heißen / Sie / ?* (items shuffled).
7. `choice` [AT-16]: listen to three greetings; match *Guten Morgen / Guten Tag / Guten Abend* to the clock scene.
8. `pronunciation` [AT-26]: *Guten Tag.* phrase stress.
9. `choice` [AT-13]: Herr Demir says *Freut mich!* What is a natural reply?
10. `speaking` [AT-28], text prompt with no partner audio: "At the information desk, an older woman you don't know asks you: *Wie heißen Sie?*" Give your name and return the question → *Ich heiße … Und Sie?*
11. `speaking` [AT-28], text prompt: "It's 3 p.m. You need to talk to a man at the reception desk. You don't know him. Greet him and ask his name." → *Guten Tag! Wie heißen Sie?*
12. `guided_exchange` [AT-30, `register: "Sie"`]: it's the learner's turn at the office desk. Herr Demir: *Guten Tag! Wie heißen Sie?* → *Guten Tag! Ich heiße …* → Herr Demir: *Freut mich.* → *Freut mich, Herr Demir.* (Model answers may include *Herr Demir*; the plain forms are always accepted.)

**Completion:** can greet formally by time of day, give their name, ask *Wie heißen Sie?* / *Und Sie?*, and tell *du* from *Sie* situations.

### L3 — Wie geht's? Tschüss! (`DE-A1-C01-L03`)

| | |
|---|---|
| **Learner promise** | Ask someone you know how they are, answer, and say goodbye. |
| **Functions** | ask how someone is (acquaintance); answer; return the question; take leave informally and formally |
| **New language** | *Wie geht's? · Wie geht es Ihnen? · Gut, danke. · Und dir? · Und Ihnen? · Tschüss! · Auf Wiedersehen!* (core); *Es geht.* (receptive, accepted); *Sehr gut. · Super.* (receptive) |
| **Recycled** | *Hallo! · Guten Abend.* (L1–L2); the *du / Sie* choice (L2) |
| **Grammar (internal only)** | *dir / Ihnen* only inside the chunks; no case talk |
| **Pronunciation** | ü in *Tschüss* (exposure; listen and compare, `umlaut`, `record: false`); *auf **WIE**dersehen* (`word_stress`); falling *Wie **GEHT**'s?* |
| **Listening** | four short see-again scenes; decide which answer and which goodbye fit |
| **Reading** | two message endings: *Tschüss!* to Mateo vs *Auf Wiedersehen!* to Herr Demir |
| **Speaking** | answer and return *Wie geht's?* to Mateo, and *Wie geht es Ihnen?* to Herr Demir |
| **Writing** | — (optional `text_input`: type *Tschüss!*; the ae/oe/ue fallback is accepted with a spelling note) |
| **Scenario / register** | second course week: Mateo in the corridor (**du**); Herr Demir at the office door after class (**Sie**) |
| **Prerequisites** | L1, L2 |

**Suggested flow (about 11 screens):**
1. `lesson_opening`: a week later.
2. `dialogue`: Mateo and Lena (flatmates) at the course door. Lena: *Hallo, Mateo! Wie geht's?* Mateo: *Gut, danke. Und dir?* Lena: *Super!*
3. `choice` [AT-13]: Mateo asks *Wie geht's?* Natural answer?
4. `language_card`: *Gut, danke. Und dir?*
5. `dialogue`: Mateo meets Herr Demir again. Mateo: *Guten Abend, Herr Demir! Wie geht es Ihnen?* Herr Demir: *Gut, danke. Und Ihnen?* Mateo: *Sehr gut, danke.*
6. `comparison`: *Und dir?* (Mateo) vs *Und Ihnen?* (Herr Demir).
7. `speaking` [AT-28]: answer Mateo and return the question.
8. `speaking` [AT-28]: answer Herr Demir and return the question.
9. `phrase_set`: *Tschüss! · Auf Wiedersehen!* (two items only).
10. `pronunciation` [AT-26, `record: false`]: *Tschüss*, ü exposure.
11. `choice` [AT-37, mixed retrieval]: four mini-situations; pick the goodbye.

**Completion:** can ask and answer *Wie geht's? / Wie geht es Ihnen?*, return the question in the right register, and choose *Tschüss* or *Auf Wiedersehen*.

### L4 — Integration: one evening, two registers (`DE-A1-C01-L04`)

| | |
|---|---|
| **Learner promise** | Handle a whole short meeting with a friend and with an official, choosing *du* or *Sie*. |
| **Functions** | all Ch1 functions combined, with the register switch |
| **New language** | **none** (integration rule) |
| **Recycled** (`recycled_language`, required, each tagged) | e.g. `"Hallo! (C01)"`, `"Wie heißt du? (C01)"`, `"Wie heißen Sie? (C01)"`, `"Wie geht's? (C01)"`, `"Wie geht es Ihnen? (C01)"`, `"Und dir? / Und Ihnen? (C01)"`, `"Tschüss! / Auf Wiedersehen! (C01)"` |
| **Scenario / register** | before class at the course café: Mateo, and Lena, who walked Mateo to the course and is leaving (**du**); then at the VHS office: Herr Demir, checking names on the course list (**Sie**). All context is English support text. |
| **Characters** | Mateo, Lena, Herr Demir |
| **Prerequisites** | L1–L3 |

**Suggested flow** (not the 4-screen template: at least two activity types besides the conversations):
1. `lesson_opening`.
2. `choice` [AT-16, critical-style practice]: three voices; is each speaker using *du* or *Sie*?
3. `reorder` [AT-08]: *Wie / geht / es / Ihnen / ?*
4. `ai_setup` → `ai_conversation`, practice scenario **`DE-A1-C01-AI-01`**, `register: "du"`, Mateo and Lena, S3 support. Moves:
   - **greet + wellbeing:** Mateo: *Hallo! Wie geht's?* → *Gut, danke. Und dir?*
   - **meet a peer** (first meeting; Lena hasn't said her name): Lena: *Hallo!* → *Hallo! Ich heiße … Wie heißt du?* → Lena: *Ich bin Lena.*
   - **goodbye** (English context: "Lena is leaving."): Lena: *Tschüss!* → *Tschüss, Lena!* (plain *Tschüss!* accepted)
5. `ai_setup` → `ai_conversation`, practice scenario **`DE-A1-C01-AI-02`**, `register: "Sie"`, Herr Demir, S3. English context: "Before class you go to the office. Herr Demir is checking names on the course list." Moves:
   - **greet:** Herr Demir: *Guten Tag!* → *Guten Tag, Herr Demir!* (plain *Guten Tag!* accepted)
   - **give name:** Herr Demir: *Wie heißen Sie?* → *Ich heiße …*
   - **wellbeing:** Herr Demir: *Danke. Wie geht es Ihnen?* → *Gut, danke. Und Ihnen?*
   - **goodbye:** Herr Demir: *Sehr gut, danke. Auf Wiedersehen!* → *Auf Wiedersehen, Herr Demir!* (plain accepted)
6. (Optional) `text_input` [AT-07]: after class, a one-line chat message to Mateo: *Tschüss, Mateo!*

**Completion:** completes both conversations, choosing the register each time.

### L5 — Checkpoint (`DE-A1-C01-L05`, `kind: "checkpoint"`)

The checkpoint tests **transfer**: the same moves as practice, with a **different person, place, time of day and opening**. Frau Brandt and the stairwell appear nowhere in L1–L4.

| Screen | Type | Scored | What it measures |
|---|---|---|---|
| S01 | `checkpoint_intro` | — | Scene: evening, the stairwell at home |
| S02 | `choice` [AT-16] | **critical**, listening | English context: "Frau Brandt, an older regular customer, comes into the bike shop where Lena works. They know each other." Audio, fresh: Frau Brandt: *Guten Abend!* Prompt: "What does Lena say to Frau Brandt?" German options: *Guten Abend! Wie geht es Ihnen?* ✓ · *Hallo! Wie geht's?* · *Guten Abend! Wie geht's?* · *Wie heißt du?* The learner shows the right register **in context**; no explanation in English is asked for. Options can also be played as Lena's audio. |
| S03 | `choice` [AT-37] | retrieval | Text only: "At a party you meet someone your age. They haven't said their name. What do you ask?" Correct: *Wie heißt du?* Distractors: *Wie heißen Sie?* (wrong register), *Wie geht's?* (wrong function on a first meeting), *Auf Wiedersehen.* Fresh context: no party scene in L1–L4. |
| S04 | `choice` [AT-37] | retrieval | 8 p.m., you meet your neighbour. Which greeting? (*Guten Abend.*) |
| S05 | `reorder` [AT-08] | language control | Same party: you've said your name; now ask theirs → *Und / wie / heißt / du / ?* |
| S06–S07 | `ai_setup` → `ai_conversation` | Can-Do | Scenario **`DE-A1-C01-AI-03`**, `mode: "checkpoint"`, `register: "Sie"`, Frau Brandt, S5, `useful_language: []` |

**Checkpoint conversation (4–5 scored learner turns; moves, not final wording).** English context (`ai_setup`): "Evening. On the stairs in your building you meet an older woman. She lives downstairs. You haven't met before." Every German line uses Ch1 language only.

| # | Frau Brandt (wording varies from practice) | Learner move (`move`) | Required |
|---|---|---|---|
| 1 | *Guten Abend!* | **greet** (time-aware: *Guten Abend!*) | ✓ |
| 2 | *Wie heißen Sie?* | **give name and ask hers** (*Ich heiße … Und Sie?*; *Wie heißen Sie?* also accepted). She hasn't given her name yet. | ✓ |
| 3 | *Brandt. Helga Brandt. Freut mich.* | **respond** (*Freut mich.*) | optional |
| 4 | *Wie geht es Ihnen?* | **answer and return in Sie** (*Danke, gut. Und Ihnen?*) | ✓ |
| 5 | *Sehr gut, danke. Auf Wiedersehen!* | **take leave formally** (*Auf Wiedersehen!*) | ✓ |

- **Register is evidence.** *Wie heißt du? / Und dir? / Tschüss!* to Frau Brandt are near misses with a hint naming her ("Frau Brandt is your neighbour, not a friend — use **Sie**: **Und Ihnen?**"). That gives Can-Do 2 at best, and a targeted retry allows mastery.
- **Scoring (shared architecture):**
  - Components: retrieval 10 (S03, S04), listening 20 (S02), language control 20 (S05), Can-Do 50 (AI-03).
  - Pass: `can_do_min: 2`, `other_items_min_percent: 70`, `critical_screens: ["DE-A1-C01-L05-S02"]`. Mastered = pass with Can-Do 3.
- **Retry targets:** one per required move, `trigger: {learner_move: "greet" | "give name and ask hers" | "answer and return in Sie" | "take leave formally"}`, plus `{critical_screen: "DE-A1-C01-L05-S02"}`. Each `focus_card` must be an answer that turn accepts.
- **No replay.** The first accepted pattern (the model answer) of each checkpoint turn must not repeat a practice model answer (L2 guided exchange, L4 scenarios; the validator warns, PR-15). Ch1's formulas are short, so they are told apart like this:

  | Move | Practice model (L2 / L4) | Checkpoint model (L5) |
  |---|---|---|
  | greet | *Guten Tag, Herr Demir!* | *Guten Abend!* |
  | name | *Ich heiße …* | *Ich heiße … Und Sie?* |
  | respond | *Freut mich, Herr Demir.* | *Freut mich.* |
  | wellbeing | *Gut, danke. Und Ihnen?* | *Danke, gut. Und Ihnen?* |
  | goodbye | *Auf Wiedersehen, Herr Demir!* | *Auf Wiedersehen!* |

  The plain forms stay **accepted** everywhere; they just aren't first. Adding *Herr / Frau* + name to a model answer is fine (light, accepted), but it is never required.
- **`recycled_language`** must be populated and tagged `(C01)`.
- Scored wrong-answer feedback never says "try again" (one attempt).

## 5. Pronunciation (Ch1 only, per the locked map)

| Focus | Where | Kind | Notes |
|---|---|---|---|
| Item stress *hal-**LO*** | L1 | `word_stress` | Model it as a fact about this word. **Never** state "German stresses the first syllable". |
| ich-Laut in *ich* | L1 | `ich_ach_laut` | Intelligibility: [ç], not [k] or [ʃ]. A listen-and-compare screen; `record` only if useful. |
| Phrase stress *Guten **TAG*** | L2 | `word_stress` / `sentence_stress` | |
| Falling W-question | L1–L2 | `intonation` | *Wie heißt du?* ↘. Don't teach a rising W-question. |
| ü in *Tschüss* | L3 | `umlaut` | **Exposure:** `record: false`. The speech recogniser can't grade it. |

`marked_text` uses `**bold**` for stress. **No `_` link marks** in German (the validator warns). The glottal-stop mark `ǀ` is not needed in Ch1.

## 6. Vocabulary and screen rhythm

- **Small input, then change activity:** meet a chunk in context, then listen/choose, then respond, then personalise. Never two cards in a row; never a greeting-card sequence.
- **Per-word method:** obvious chunks (*Hallo!*) arrive in the scene. A `language_card` is used only where the meaning or form isn't guessable (*Ich heiße …*, *Wie heißt du?*, *Gut, danke. Und dir?*).
- **Gendered nouns:** Ch1 has one (*der Name*, inside *Mein Name ist …*), well under the cap.
- **`reorder`** appears only where word order is the point: W-questions (L2, L4, L5).
- **Images:** 3:2 for `lesson_opening` / `situation`, 1:1 for cards. `image.id` = lower-cased screen id + slug (`de-a1-c01-l01-s01-cafe`). Every brief ends with "No text in the image." Characters follow the cast sheet palettes. Images must show who the partner is (age, setting), because that is the register cue.

## 7. Chapter file (`DE-A1-C01`)

- `characters`: `mateo` (Mateo), `lena` (Lena), `demir` (Herr Demir), `brandt` (Frau Brandt). `name` must equal the cast sheet `display_name` exactly (validator). `voice_brief` and `visual_brief` come from the cast sheet. `reference_image` points to `../visuals/character-references/<id>/de-a1-c01-char-<id>-sheet.png` (to be produced).
- `completion.checklist`, about 4 items: greet with *du* or *Sie* · swap names · ask how someone is · say goodbye.
- Files: `levels/de/a1/02-pilots/ch01-meeting-someone-new/data/de_a1_ch1_chapter.json`, `de_a1_ch1_lesson_01.json` … `de_a1_ch1_lesson_05_checkpoint.json`. The `de_` prefix keeps filenames unique across the curriculum tree.

## 8. German authoring rules (validator-enforced unless noted)

1. **Ids are DE-prefixed only:** `DE-A1-C01`, `DE-A1-C01-L01`, `DE-A1-C01-L01-S01`, `DE-A1-C01-AI-01`; images `de-a1-c01-l01-s01-<slug>`. Mixed prefixes are errors.
2. **German matcher profile** (automatic from the id prefix):
   - No English contraction expansion: *im* stays *im*; only *geht's / gibt's* equal *geht es / gibt es*.
   - Input is NFC-normalised.
   - *ae / oe / ue / ss* typed for *ä / ö / ü / ß* is accepted with a spelling note in normal typing, so you don't need to write *heisse* alternatives.
3. **Accepted answers:** 3 or more natural patterns per productive point, using `(a|b)` and `[optional]`. Accept the light variants: `(Ich heiße|Ich bin|Mein Name ist) {name}.`, `[Hallo!] Wie heißt du?`, `(Gut|Sehr gut|Danke, gut)[, danke]. Und (dir|du)?` for a peer. Accept *Es geht.* where an answer to *Wie geht's?* is asked for.
4. **Near misses:** 2–3 per productive point, covering the wrong register (always, in Ch1), an incomplete answer (*Gut.* without returning the question), and the wrong function (*Tschüss* as a greeting).
5. **Every complete bold sentence in a hint or `feedback_no_match` must be accepted** by that screen. Name the missing piece in the lead-in, then give the full sentence in bold.
6. **No learner-visible slots.** `{name}` and similar appear only in `accepted`, `near_misses[].pattern` and `branches[].if_matches`. Elsewhere use an example value with a note (*Ich heiße Sami.* "Use your own name.") or a frame (*Ich heiße …*).
7. **`register` is required** on every scenario and `guided_exchange` (`"du"` / `"Sie"`). Accepted answers must fit it; the other register goes in `near_misses`.
8. **`recycled_language`** is non-empty, with `(C01)` tags, on L4 and L5.
9. **`support.kind: "none"`** takes `text: null`, never `""`.
10. **Pronunciation `focus.kind`** must come from the German list (`word_stress`, `sentence_stress`, `intonation`, `ich_ach_laut`, `umlaut`, …). English-only kinds (`weak_forms`, `contraction`, `linking`, `plural_s`, `ed_endings`) are errors.
11. **No `recap` screens** (no renderer).
12. **Speakers:** only cast ids plus `narrator`. The narrator voices isolated words and phrases on cards only, never a character's line. `{learner_name}` read-back lines take `audio: null`.
13. **Model answers are German; support text is English (A6).** Don't put English inside German model lines, and don't make German content depend on English wording. Arabic support will be added later as localisation of the English support fields.
14. **Checkpoint:** 5 scored items, 1 critical, weights 10/20/20/50, 4–5 scored turns, triggers on every retry target, and no "try again" in scored feedback.
15. **Conversations are scripted, not AI.**
    - `ai_setup` / `ai_conversation` / `ai_scenarios` are **internal schema names only**. The learner-facing label is **"Conversation Practice"**, and no learner-facing text says "AI".
    - These German A1 pilot conversations are **scripted and branch-authored**: character turns, learner turns with `accepted` / `near_misses` / `branches`.
    - **No live LLM** is used in the pilot.

## 9. Acceptance before import

1. `npm run content:validate -- <data dir>` reports **0 errors**. Review every warning, especially replay.
2. Dry-run import: `npm run content:import -- <data dir> --dry-run`, which creates the `DE-A1` course and leaves `EN-A1` untouched.
3. **Before the real import and play-test** (platform checklist):
   - PR-2 manual de-DE microphone test passed.
   - Frau Brandt's multilingual voice listening check passed.
   - Character reference sheets produced.
4. Play every lesson end to end with the playthrough tooling, including one run per register error (wrong *du/Sie*) to confirm the near-miss → Can-Do 2 → targeted-retry → mastered path.
