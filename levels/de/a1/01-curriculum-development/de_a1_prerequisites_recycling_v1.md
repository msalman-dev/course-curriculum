# German A1 Prerequisites and Recycling v1

**Status:** DRAFT v1, correction pass 1 applied · **Related:** `de_a1_chapter_map_v1.md`, `de_a1_lexical_progression_v1.md` §4

**Definitions:**
- **Hard prerequisite:** the chapter's productive core cannot be done without it. The checkpoint would fail.
- **Soft prerequisite:** it helps, and is recycled, but the chapter could be taught without it.
- **Pre-exposure chunk:** used before its grammar is taught, as an unanalysed whole. It is listed explicitly so that no learner is asked to *build* it.

---

## 1. Dependency table

| Ch | Hard prerequisites | Soft prerequisites | Pre-exposure chunks used (taught later) | Feeds into (hard) |
|---:|---|---|---|---|
| 1 | — | — | *Und dir? / Und Ihnen?* (dative, never systematised at A1) | 2, 3, 5, 27, 29 |
| 2 | 1 | — | *sprichst* (stem change → 18); *aus der Türkei* (dative, receptive) | 3, 6, 17, 27 |
| 3 | 1 | 2 | *Wie bitte? / Noch einmal, bitte.* (→5); *deine / Ihre* (→6) | 4, 6, 9, 12, 13, 16, 22–24 |
| 4 | 1, 3 | 2 | *Können Sie… buchstabieren?* (→19); *Ihre* (→6) | 5, 23, 24, 26, 28 |
| 5 | 1, 2, 4 | 3 | *Ich habe eine Frage* (haben + Akk → 6; feminine, so no visible change); *Können Sie…?* (→19) | every later conversation (repair branch) |
| 6 | 2, 3 | 5 | — | 7, 8, 22, 25 |
| 7 | 6 | 5 | — | 8, 13, 14, 21, 28 |
| 8 | 6, 7 | 2 | *trägt eine Brille* (stem change → 18); *lange Haare* (adjective ending → A2); *aussehen* | 21 |
| 9 | 3 | 1 | *Hast du am Montag Zeit?* (→22) | 10, 12, 16, 17, 22–24 |
| 10 | 2, 9 | 6 | *nach Hause / zu Hause* (dative chunk) | 11, 16, 18, 22, 25 |
| 11 | 6, 7, 10 | 9 | *lieber* (comparison → A2) | 12, 13 |
| 12 | 3, 11 | 5 | *Ich möchte bitte bezahlen* (modal bracket → 19); *für mich, ohne Zucker* | 13, 21, 29 |
| 13 | 3, 11, 12 | 7 | *Ich hätte gern* (Konjunktiv II, chunk only) | 21, 29 |
| 14 | 6, 7 | 13 | *im Bad, in der Küche* (dative chunks); *auf dem Tisch* (EXP) | 15, 24, 28 |
| 15 | 5, 14 | 9 | *zum / zur* (dative chunks); *die erste Straße* (ordinals → 22) | 16, 23, 28, 29 |
| 16 | 3, 9, 10, 15 | 12 | *mit dem Bus*; *Muss ich umsteigen?* (→22) | 22, 24, 29 |
| 17 | 2, 9 | 3 | *bei + company, im Büro* | 26, 27 |
| 18 | 10, 11 | 17 | *ins Kino gehen* (Akk contraction) | 19, 22, 25, 27 |
| 19 | 5, 18 | 2 | *mir* in *Kannst du mir helfen?* | 22, 23, 28 |
| 20 | 3, 10 | 18 | *im Sommer* (dative chunk) | 22, 26, 27 |
| 21 | 7, 12, 13 | 8 | *gefällt mir* (dative); *ihn / sie* (EXP) | 29 |
| 22 | 9, 18, 19, 20 | 10, 16 | *Wann treffen wir uns?* (reflexive); *vor dem Kino*; *denn* (EXP) | 23–26, 29 |
| 23 | 4, 5, 9, 22 | 19 | *tut mir weh, mir ist schlecht, seit gestern* | 26, 28 |
| 24 | 4, 14, 22 | 9, 16 | *vom … bis zum*, *im dritten Stock* | 28, 29 |
| 25 | 10, 18, 22 | 16 | Perfekt chunks (closed set) | 26–29 |
| 26 | 22, 23, 25 | 4, 20 | *Komm doch mit! Ruf mich an!* (du-imperative, Akk pronoun) | 29 |
| 27 | 1, 2, 17, 18, 25 | 20 | *Wie lange schon?* | 29 |
| 28 | 4, 7, 14, 15, 25 | 19, 23 | — (*Ich habe … verloren* is taught here as a fixed phrase on the Ch25 pattern) | 29 |
| 29 | all | — | none (no new language) | — |

## 2. Dependency graph (hard prerequisites; edges already implied through another chapter are omitted for readability, see table above for the full list)

```mermaid
graph LR
  C1[1 Meeting] --> C2[2 From]
  C1 --> C3[3 Numbers]
  C3 --> C4[4 Details]
  C1 --> C4
  C2 --> C5[5 Help]
  C4 --> C5
  C2 --> C6[6 Family]
  C3 --> C6
  C6 --> C7[7 Things]
  C6 --> C8[8 People]
  C7 --> C8
  C3 --> C9[9 Time]
  C9 --> C10[10 Day]
  C2 --> C10
  C10 --> C11[11 Food]
  C7 --> C11
  C11 --> C12[12 Café]
  C3 --> C12
  C12 --> C13[13 Groceries]
  C7 --> C14[14 Home]
  C14 --> C15[15 Directions]
  C5 --> C15
  C15 --> C16[16 Transport]
  C9 --> C16
  C10 --> C16
  C9 --> C17[17 Work]
  C10 --> C18[18 Free time]
  C11 --> C18
  C18 --> C19[19 Can do]
  C5 --> C19
  C3 --> C20[20 Weather]
  C7 --> C21[21 Clothes]
  C13 --> C21
  C19 --> C22[22 Plans]
  C20 --> C22
  C18 --> C22
  C9 --> C22
  C22 --> C23[23 Doctor]
  C4 --> C23
  C22 --> C24[24 Hotel]
  C14 --> C24
  C22 --> C25[25 Weekend]
  C18 --> C25
  C25 --> C26[26 Messages]
  C23 --> C26
  C25 --> C27[27 Conversation]
  C17 --> C27
  C25 --> C28[28 Problems]
  C15 --> C28
  C26 --> C29[29 Mission]
  C27 --> C29
  C28 --> C29
  C24 --> C29
  C16 --> C29
  C21 --> C29
```

**Critical path:** 1 → 3 → 9 → 10 → 18 → 19 → 22 → 25 → 28 → 29.
Any change to Chapters 3, 9, 19 or 22 ripples through the second half of the course.

## 3. "Required before taught" audit

Every place where a productive requirement could come before teaching was checked. Results:

| Risk | Where | Resolution |
|---|---|---|
| Numbers used before being taught (the English §2.2 failure) | 4, 6, 9, 12 | Ch3 teaches the full 0–100 system and is a hard prerequisite. **Lesson-design check:** Ch3 must keep its L1–L3 number lessons. |
| Numbers above 100 required productively | 4 (postcodes), 13 (weights), 24 (room numbers) | **Level-wide rule:** productive 0–100 only. Postcodes, phone numbers and room numbers are produced as **digit sequences**. Weights use fixed quantity patterns (*100 / 200 / 500 Gramm*). Other hundreds, *tausend* and years are receptive. |
| *haben* + Akk in *Ich habe eine Frage* (Ch5) before Ch6 | 5 | Feminine *eine* looks like the nominative, so there is no visible accusative. Listed as a pre-exposure chunk. |
| Jobs in the family chapter (*Er ist Lehrer, arbeitet bei…*) | 6 | **Kept out of Ch6 productive scope.** Jobs come in Ch17. Ch6 facts are limited to relationship, age, residence/city and marital status. A job in Ch6 input is receptive only, and no Ch6 learner turn requires it. |
| *tragen* (*trägt*) before stem-changing verbs | 8 | Chunk *trägt eine Brille* only; the learner produces *hat eine Brille*. |
| *fernsehen* 3rd person (*sieht fern*) before Ch18 | 10 | Ch10 restricts *fernsehen* to ich / wir. |
| Dates (ordinals) needed by 23 and 24 | 22 | Taught in Ch22 L5, which is a hard prerequisite for both. |
| Months needed for dates | 20 | Ch20 teaches months; hard prerequisite for 22. |
| *müssen* productive in 22, but first seen in 16 | 16 → 22 | Ch16 is receptive only (*Muss ich umsteigen?* as a chunk question). |
| Perfekt *verloren* in Ch28 | 25 → 28 | **Corrected.** *verloren* was not in Ch25's set. It is now taught in Ch28 as one additional fixed problem phrase on the Ch25 chunk pattern, making 9 Perfekt chunks across A1. |
| New language first appearing in integration lessons | 7, 27 | **Corrected.** *Ich suche meinen…* moved to Ch7 L2; closing chunks moved to Ch27 L1. |
| *die Straße* listed as new in both Ch4 and Ch15 | 15 | **Corrected.** New in Ch4, recycled in Ch15. |
| Accusative *den* needed in Ch21 | 12 | Seen receptively in Ch12 (*Ich nehme den Kuchen* in input). Taught in Ch21. |
| *ihr* in Ch22 plans | 18 | Receptive since Ch18; Ch22 productive scope is limited to two questions. |
| *Sie*-imperative productive in Ch28 (*Rufen Sie…!*) | 15 | Taught productively in Ch15. |
| Location chunks in Ch15 (*links / rechts*) | 14 | Taught in Ch14. |

**No unresolved gaps** were found at map level. The checks above must be re-run at **lesson** level, because English shows that gaps appear when individual lessons are dropped (English C03-L02).

## 4. Spaced recycling plan

**Rule:** every chapter's core set is recycled **(a)** in the next 1–2 chapters, **(b)** once at a distance of more than 5 chapters, **(c)** in Ch29.

| Source | Near recycle | Far recycle | Mission (29) |
|---|---|---|---|
| 1 Greetings / register | 2, 5 | 17, 20, 27 | ✓ register scored |
| 2 Origin / languages | 3, 6 | 17, 27 | ✓ |
| 3 Numbers | 4, 6 | 12–13, 16, 22–24 | ✓ |
| 4 Spelling / details | 5 | 23, 24, 28 | ✓ |
| 5 Repair | 6, 7 | every conversation (repair branch) | ✓ |
| 6 Family | 7, 8 | 22, 25, 27 | (optional) |
| 7 Things / gender | 8, 11 | 13, 14, 21, 28 | ✓ |
| 8 People | 9 (EXP) | 21, 27 | — (low priority) |
| 9 Time | 10, 12 | 16, 22–24 | ✓ |
| 10 Day / separable | 11 | 16, 18, 22, 25 | ✓ |
| 11 Food | 12, 13 | 22, 25 | ✓ |
| 12 Café / paying | 13 | 21 | ✓ |
| 13 Groceries | 14 (EXP) | 21 | ✓ |
| 14 Home | 15 | 24, 28 | ✓ |
| 15 Directions | 16 | 23, 28 | ✓ |
| 16 Transport | 17 (*mit dem…*) | 22, 24, 25 | ✓ |
| 17 Work | 18 | 26, 27 | ✓ |
| 18 Free time | 19, 20 | 22, 25, 27 | ✓ |
| 19 Ability / requests | 20, 22 | 23, 28 | ✓ |
| 20 Weather | 22 | 26, 27 | ✓ (small talk) |
| 21 Clothes | 22 (EXP) | 29 | ✓ |
| 22 Plans / dates | 23, 24 | 26 | ✓ |
| 23 Doctor | 24 (EXP) | 26, 28 | ✓ |
| 24 Hotel | 25 (EXP) | 28 | ✓ |
| 25 Weekend | 26, 27 | 28 | ✓ |
| 26 Messages | 27 | — | ✓ |
| 27 Conversation | 28 | — | ✓ |
| 28 Problems | 29 | — | ✓ |

**Weak spots:**
- Ch8 (people) and Ch20 (weather) recycle least. Mitigation: Ch27's conversation scenarios use describing someone and weather small talk as topics.
- Ch13–14 are only far-recycled through Ch21 and Ch24. Acceptable.

## 5. Metadata rule for lesson design

Every lesson must populate `target_language.recycled_language` with the source chapter tag, e.g. `"Wie komme ich zum Bahnhof? (C15)"`. The English review found this field empty in all 146 lessons. For German it should become a **validator error on integration and checkpoint lessons**, not just a convention, so this table can be checked against what is built.
