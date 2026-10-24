# German A1 Cast Sheet v1

**Status:** CANONICAL v1 (implements decision A7 of `de_a1_canonical_syllabus_v1_locked.md`), 2026-10-02.

**Code:** `server/src/modules/course-content/courseCast.ts` (`GERMAN_CAST`, `GERMAN_NARRATOR_VOICE`). Ids, display names and voices here must match it. The validator rejects a German chapter that uses a character who isn't in `GERMAN_CAST`, or a name that differs from its `display_name`.

## 1. Design intent

- **Register is carried by people, not lectures.** Two characters are naturally *du* (peers) and two are naturally *Sie* (an older neighbour and a professional). The learner meets each form through who they are talking to.
- **Not all learners, not all the same age.** Ages run from 24 to 66. Only one character, Mateo, is learning German himself. The others are locals with ordinary jobs and lives.
- **One world for all of A1.** The learner has just moved to a mid-sized German city, lives in a flat building, and attends an evening German course at the *Volkshochschule* (VHS). Every recurring scene (course, flat, neighbourhood, town) has at least one cast member at home in it.
- **No stereotypes:** no costumes, accents or national clichés, and no character defined by their origin. Each character has a job, interests and a personality first.

## 2. The cast

| id | display_name | Age | Who they are | Default register with the learner | TTS voice (de-DE) |
|---|---|---:|---|---|---|
| `mateo` | Mateo | 29 | Fellow participant in the evening German course; moved from Porto for a job as a logistics planner | **du**, from the first meeting | `de-DE-KillianNeural` |
| `lena` | Lena | 24 | Mateo's flatmate; local, apprentice bike mechanic | **du** | `de-DE-AmalaNeural` |
| `brandt` | Frau Brandt | 66 | The learner's downstairs neighbour; retired librarian | **Sie** (throughout A1) | `de-DE-SeraphinaMultilingualNeural` |
| `demir` | Herr Demir | 47 | Course coordinator in the VHS office | **Sie** (always; professional) | `de-DE-ConradNeural` |
| `narrator` | — | — | Isolated words, phrases, numbers and letters only; never a character's line | — | `de-DE-KatjaNeural` |

### Mateo (`mateo`)

- **Full name:** Mateo Silva. **Age:** 29.
- **Role and contexts:** sits next to the learner in the evening German course. Recurs in course scenes (Ch1, 2, 5), numbers and phone swaps (Ch3), free time and ability (Ch18–19), and plans (Ch22). He is a little ahead of the learner, so his German models clear, **simple A1 sentences**, and he sometimes needs repair language himself (Ch5).
- **Register:** *du* with the learner, with Lena and with other course participants. *Sie* with Herr Demir and Frau Brandt, which models the contrast for the learner.
- **Personality:** friendly, organised, a bit over-prepared (always has a pen and a list), enjoys football and cooking.
- **Visual:** slim build, short dark curly hair, short beard, warm medium-brown skin, glasses.
- **Clothing palette:** mustard / ochre (a mustard jumper or jacket over a white T-shirt), dark jeans.
- **Voice:** young adult male, friendly and clear, slightly careful pace.

### Lena (`lena`)

- **Full name:** Lena Hoffmann. **Age:** 24.
- **Role and contexts:** Mateo's flatmate, born in the city, in the last year of an apprenticeship as a bike mechanic. Recurs in flat and food scenes (Ch11, 14), daily routine (Ch10), describing people (Ch8), plans and weekends (Ch22, 25), small talk (Ch20, 27), and as the *du* partner in the Ch1 checkpoint.
- **Register:** *du* with the learner, Mateo and peers. *Sie* with Frau Brandt and Herr Demir.
- **Personality:** direct, funny, practical, quick to suggest plans, impatient with long explanations.
- **Visual:** medium build, fair skin with freckles, straight reddish-blond hair in a high ponytail, small silver earrings.
- **Clothing palette:** forest green (a green work jacket or overshirt), grey T-shirt, practical boots.
- **Voice:** young adult female, bright and energetic, natural pace.

### Frau Brandt (`brandt`)

- **Full name:** Helga Brandt. **Age:** 66.
- **Role and contexts:** lives in the flat below the learner. Retired librarian, reads crime novels, does aqua fitness twice a week, looks after the building's courtyard plants. Recurs in neighbour encounters (Ch1 checkpoint, Ch6 family photos, Ch20 weather small talk), home and house problems (Ch14, 28), and as the person who checks the learner's form or letter (Ch4, 26). She may offer *du* only as exposure late in A1 (Ch27, *Wollen wir uns duzen?*).
- **Register:** *Sie* with the learner and Lena, and *Sie* with Herr Demir.
- **Personality:** warm but precise, enjoys correct spelling, curious about where people come from, never patronising.
- **Visual:** small and upright, short silver hair in a neat bob, light skin, reading glasses on a chain.
- **Clothing palette:** dusty rose and soft grey (rose cardigan, grey trousers), a patterned scarf.
- **Voice:** mature female, calm, warm and articulate.
- **Voice check:** this is a *multilingual* neural voice. Before the Ch1 pilot ships, listen to a sample to confirm it stays in German. If it drifts, swap to another de-DE female voice and regenerate the cast audio.

### Herr Demir (`demir`)

- **Full name:** Kemal Demir. **Age:** 47.
- **Role and contexts:** course coordinator in the VHS office: registrations, forms, room changes, certificates. Recurs at reception and the office (Ch1, 4, 5), in course or official information (Ch9 opening hours, Ch17 work), and as a formal point of help (Ch28). He grew up in the city; his German is the same as everyone else's.
- **Register:** *Sie* with the learner, with Mateo and with Frau Brandt. Always professional, never cold.
- **Personality:** calm, efficient, kind, dry humour, speaks clearly and repeats patiently when asked.
- **Visual:** tall, broad-shouldered, short black hair greying at the temples, neatly trimmed moustache, olive skin.
- **Clothing palette:** charcoal and light blue (charcoal jacket or knit, light-blue shirt), lanyard with a VHS badge (no readable text).
- **Voice:** mature male, steady and professional.

### Narrator (`narrator`)

Isolated items only: words, numbers, letters for spelling, and phrase models on `language_card` / `phrase_set` screens. Never a character's line (English rule carried over). Voice: `de-DE-KatjaNeural`, neutral, clear female.

## 3. Register map

| | learner | Mateo | Lena | Frau Brandt | Herr Demir |
|---|---|---|---|---|---|
| **Mateo** | du | — | du | Sie | Sie |
| **Lena** | du | du | — | Sie | Sie |
| **Frau Brandt** | Sie | Sie | Sie | — | Sie |
| **Herr Demir** | Sie | Sie | Sie | Sie | — |

Learners will hear the cast use the "other" register with each other, e.g. Mateo saying *Guten Tag, Herr Demir* right after *Hallo, Lena*. This is the main way the register difference is noticed.

## 4. Coverage across A1

| Stage | Main cast in use |
|---|---|
| 1–5 Erste Kontakte | Mateo (course peer), Herr Demir (office), Lena and Frau Brandt (Ch1 checkpoint transfer) |
| 6–10 Meine Welt | Lena, Mateo (family, things, people, routines); Frau Brandt (family photos, time) |
| 11–16 Alltag | Lena and Mateo (food, flat, town); service roles (§5) |
| 17–21 Leute und Freizeit | Mateo, Lena (work, hobbies, ability); Frau Brandt (weather small talk); Herr Demir (work, formal) |
| 22–25 Situationen meistern | Lena, Mateo (plans, weekend); service roles (doctor, hotel) |
| 26–29 Selbstständig + mission | All four, plus service roles |

## 5. Incidental (service) characters

Some chapters need one-off service roles: café staff (Ch12), market stall (Ch13), ticket desk (Ch16), shop assistant (Ch21), doctor's receptionist and doctor (Ch23), hotel receptionist (Ch24), caretaker (Ch28).

- Each such character is **added to this sheet and to `GERMAN_CAST` before its chapter is authored**, with an ASCII id, a `display_name` and a German voice. The validator enforces this. No line is ever voiced by an unmapped speaker.
- A main cast member's voice is never reused for a different character in the same scene.
- Voice pool for incidental roles: `de-DE-FlorianMultilingualNeural` (subject to the same listening check as Frau Brandt), plus Austrian or Swiss voices (`de-AT-*`, `de-CH-*`) where a receptive regional voice is deliberately wanted, never for a learner's model answer.

## 6. Image rules

Shared with the English course: modern editorial learning-app illustration, adult proportions, simple backgrounds, no logos, **no text in the image**, fixed palette per character (§2). Reference sheets go in `levels/de/a1/02-pilots/ch01-meeting-someone-new/visuals/character-references/<id>/de-a1-c01-char-<id>-sheet.png`, and later chapters point to them with `../../ch01-meeting-someone-new/visuals/…`.
