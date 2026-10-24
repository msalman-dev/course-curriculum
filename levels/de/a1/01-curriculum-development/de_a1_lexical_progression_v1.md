# German A1 Lexical Progression v1

**Status:** DRAFT v1, correction pass 1 applied · **Related:** `de_a1_chapter_map_v1.md`, `de_a1_prerequisites_recycling_v1.md`

This is a **progression plan, not a word list**. It fixes three things:
- how German vocabulary is learned (articles, chunks, frames)
- how much is new per chapter and per lesson
- where each lexical set returns

Item-level inventories are written per chapter during lesson design, inside these limits.

---

## 1. Principles

1. **Article + noun + plural is one lexical item.** A noun is introduced as *der Schlüssel, die Schlüssel*, never as a bare noun. In lesson JSON the `language_card` shows the article. The plural is shown receptively and becomes productive only where the can-do needs it (food in Ch13, *Schuhe* in Ch21).
2. **Gender support is a visual cue plus the article in text.** Approved (A5): a consistent colour per gender on cards and highlights, **always together with the written article**, so colour is never the only signal (accessibility).
3. **Chunk before grammar.** High-frequency forms enter as wholes (*Wie geht's?*, *Ich hätte gern…*, *Das gefällt mir*, *Wann treffen wir uns?*). Later chapters analyse some of them (*Können Sie…?*, Ch5 → Ch19).
4. **Frames, not lists.** Every productive set comes with its frame: *Ich komme aus ___*, *Ich habe einen / eine ___*, *Ich fahre mit dem / der ___*, *Mein / Meine ___ tut / tun weh*.
5. **Per-word teaching method** (rule carried over from English C05-L01):
   - Obvious or cognate words (*das Hotel, der Bus, die Banane*) arrive inside the scene.
   - The **least guessable** words get a `language_card` with an image (*der Schlüssel, das Portemonnaie, die Haltestelle, die Versichertenkarte*).
   - The highest-risk **gender** items get a card even when the meaning is obvious (*das Handy, die Cola, der Joghurt*).
6. **Load limits:**
   - **Per teaching lesson:** 5–8 new core items (words or chunks), of which **no more than 4 are new gendered nouns**.
   - **Exempt from the gender cap:** compounds of an already-known head noun, *-in* forms, and nouns used only inside fixed chunks. **They still count toward the 5–8 new core items** if they bring a new productive meaning or form. The exemption removes only the separate article-learning burden (locked 2026-10-02).
   - **Per chapter:** 15–30 core items plus receptive extras.
   - **Integration lessons** introduce no new core items.
7. **Cognate awareness.** Many A1 nouns are English cognates (*Haus, Hand, Buch, Butter, Hotel*). They are fast for meaning but still need gender and pronunciation work. False friends at A1 are flagged in lesson design: *bekommen* ≠ become, *Handy* = mobile phone, *Chef* = boss, *also* = so, *wer* = who.
8. **Personalisation bank** per chapter: the learner's own country, languages, job, family members, hobbies and foods. This needs German slot support in the matcher (risk R-P3).

## 2. Lexical type progression

| Type | First appears | Grows in | Examples |
|---|---|---|---|
| Formulaic social phrases | 1 | 5, 12, 22, 27 | *Freut mich. Tschüss! Wie bitte? Tut mir leid. Herzlichen Glückwunsch!* |
| Question frames | 1 | 2, 3, 9, 13, 15, 16 | *Wie heißt du? Woher…? Wo…? Wie alt…? Wann…? Was kostet…? Wie komme ich…? Gibt es…?* |
| Survival phrases | 5 | 12, 15, 23, 28 | *Ich verstehe nicht. Wo ist die Toilette? Können Sie mir helfen? Hilfe!* |
| Article + noun sets | 6 | 7, 11–17, 21, 23 | family, objects, food, rooms, places, transport, clothes, body |
| Verb + noun collocations | 10 | 11, 16, 18, 22 | *Musik hören, Fußball spielen, Freunde treffen, eine Fahrkarte kaufen, einen Termin machen, Zeit haben, Hunger haben* |
| Separable verb chunks | 10 | 16, 22 | *aufstehen, einkaufen, fernsehen, anfangen, abfahren, ankommen, umsteigen, einsteigen, mitkommen, anrufen* |
| Preposition chunks | 2 | 9, 14–17, 20–24 | *aus Spanien, um acht, am Montag, im Bad, zum Bahnhof, mit dem Bus, bei Siemens, im Sommer, seit gestern* |
| Discourse markers | 2 | 10, 27 | *und, aber, oder, dann, zuerst, danach, also, ach so, echt?, doch* |
| Quantities and units | 13 | 21 | *ein Kilo, 200 Gramm, eine Flasche, eine Packung, ein Stück* |
| Written-register formulae | 4 | 26 | *Vorname, PLZ · Liebe…, / Sehr geehrte… / Viele Grüße / Mit freundlichen Grüßen* |

## 3. Chapter lexical budget

"New core" counts core words and chunks to be produced. Receptive items are separate and uncapped, but they must be glossed or inferable from context.

| Ch | Theme | New core (≈) | New gendered nouns (cap-counted) | Teaching lessons × cap 4 | Key frames | Receptive extras |
|---:|---|---:|---:|---|---|---|
| 1 | greetings, names | 16 | 1 (*der Name*) | 3 × 4 | *Ich heiße… / Wie heißt du / heißen Sie?* | regional greetings |
| 2 | countries, languages | 18 + personal | 3 (*das Land, die Sprache, die Stadt*) | 4 × 4 | *Ich komme aus… / wohne in… / spreche…* | article countries |
| 3 | numbers | 0–100 system + 6 | 2 (*die Zahl, die Telefonnummer*), plus *die Handynummer* (compound) | 3 × 4 | *Ich bin … Jahre alt.* · phone numbers digit by digit | numbers read in pairs, hundreds, *tausend*, years, prices, *die Vorwahl* |
| 4 | personal details | 18 | 4 (*Adresse, Straße, Wohnort, Geburtsdatum*), plus 5 compounds | 4 × 4 | *Wie schreibt man…? / Wie ist Ihre…?* | *Unterschrift, Geburtsort, Familienstand* |
| 5 | repair | 14 chunks | 3 (*die Frage, das Wort, die Toilette*) | 3 × 4 | *Was bedeutet…? Wie sagt man…?* | instruction verbs (*ankreuzen, ergänzen*) |
| 6 | family | 16 | 14 (4 / 4 / 4 / 2) | 4 × 4 | *Ich habe einen / eine / keine…* | *Tante, Onkel, Cousin(e)*; **jobs in input (receptive only, productive from Ch17)** |
| 7 | objects, colours | 20 | 9 (4 / 2 / 3 / 0) | 4 × 4 | *Das ist ein / kein… · Ist das dein…? · Ich suche meinen…* | *Kugelschreiber* (= *Kuli*), *Computer* |
| 8 | appearance, character | 16 | 3 (*der Bart*; *die Haare, die Augen* in chunks) | 3 × 4 | *Er / Sie ist… / hat…* | — |
| 9 | time | 25 (incl. days as *am* chunks) | 5 (3 / 0 / 2 / 0) | 4 × 4 | *Es ist… Uhr · am… · um…* | *Eingang, Ausgang, Ruhetag* |
| 10 | routine | 14 verbs + 4 markers | 0 | 4 × 4 | separable frame | *duschen, sich anziehen* (receptive) |
| 11 | food | 16 | **12** (4 / 4 / 4), down from 18 | 3 × 4 | *Ich esse / trinke (gern)… · zum Frühstück…* | *Saft, Apfel, Reis, Nudeln, Kuchen, Salat, Hähnchen, Pommes* |
| 12 | café | 14 chunks + 5 | 5 (3 / 1 / 1) | 3 × 4 | *Ich möchte / nehme… · Zahlen, bitte.* | *die Speisekarte, bestellen, das Getränk, das Restaurant* |
| 13 | groceries | 14 | 8 (4 / 4 / 0) | 3 × 4 | *Haben Sie…? · Ich hätte gern… · Was kostet / kosten…? · 200 Gramm…* | *Liter, Markt, Bäckerei, Butter, Banane, Birne, Salz*; hundreds beyond the taught weights |
| 14 | home | 21 | **10** (4 / 4 / 2 / 0), plus 3 compounds, down from 16 | 4 × 4 | *Es gibt… · Die Wohnung hat…* | *Haus, Garten, Sofa, Flur, Regal, Lampe, Treppe*, advert abbreviations |
| 15 | town | 15 | 7 (4 / 1 / 2 / 0) | 4 × 4 | *Wo ist…? · Wie komme ich zum / zur…?* | *Rathaus, Kreuzung, Kirche, Park* |
| 16 | transport | 16 | 9 (4 / 2 / 2 / 1), plus 2 compounds | 4 × 4 | *Ich fahre mit dem / der… · Eine Fahrkarte nach…* | *Ankunft, Anschluss, Flughafen, Taxi, Flugzeug* |
| 17 | work | 16 | 8 (4 / 3 / 1), plus *-in* forms | 3 × 4 | *Ich bin… · Ich arbeite als / bei…* | *Ingenieur(in), Ausbildung, Kollege / Kollegin, Chef / Chefin, Praktikum* |
| 18 | hobbies | 16 collocations | 2 | 3 × 4 | *Ich … gern · oft / manchmal / nie* | *wandern, malen* |
| 19 | abilities | 10 + recycled verbs | 0 | 3 × 4 | *Ich kann (gut / nicht)…* | *dürfen* (sign) |
| 20 | weather | 14 + months and seasons as *im* chunks | 4 (4 / 0) | 2 × 4 | *Es regnet / ist… · im…* | *der Schnee*, weather-report words |
| 21 | clothes | 15 | 7 (4 / 2 / 1) | 3 × 4 | *Haben Sie… in…? · Das passt (nicht). / Passt das? · Der / Die / Das … gefällt mir.* | *Kleidung, Hemd, Kleid, Umkleidekabine* |
| 22 | plans, dates | 20 chunks | 3 | 5 × 4 | *Hast du … Zeit? · Wollen wir…? · am …ten* | *das Geschenk, einladen, die Hochzeit* |
| 23 | health | 15 | **9** (4 / 2 / 2 / 1), down from 14 | 4 × 4 | *Mein … tut weh · Ich habe…schmerzen* | *Arm, Bein, Fuß, Auge, Versichertenkarte, Rezept* |
| 24 | hotel | 14 | 7 (3 / 0 / 4), plus 2 compounds | 3 × 4 | *Ich habe eine Reservierung · vom … bis zum…* | *der Koffer, das Gepäck* |
| 25 | weekend | **8 Perfekt chunks** + 8 | 2 | 4 × 4 | *Ich war… · Ich habe … gemacht · Ich bin … gefahren* | *der Urlaub, die Reise, besuchen*; other participles in character lines |
| 26 | messages | 14 formulae | 2 | 4 × 4 | salutations and closings | *der Absender, der Betreff, die Nachricht* |
| 27 | conversation | 18 discourse chunks | 0 | 3 × 4 | *Echt? · Und du? · doch* | *Wie lange schon?* |
| 28 | problems | 14 (incl. 1 Perfekt chunk *verloren*) | 7 (4 / 0 / 3) | 3 × 4 | *… ist kaputt / weg · Ich habe … verloren · Rufen Sie…!* | *der Unfall, die Feuerwehr* |
| 29 | mission | **0 new** | 0 | — | — | — |

**Reading the "gendered nouns" column:**
- Per-lesson splits are listed for teaching lessons only. Integration lessons and checkpoints introduce none.
- **Not cap-counted:** compounds whose head noun is already known (*das Schlafzimmer*, *die S-Bahn*), *-in* forms, and days, months, seasons and meals used only inside fixed chunks (*am Montag, im Juli, zum Frühstück*).

**Approximate productive total:** ~520 core items, including number words 0–100, plus ~280 receptive. About **146 cap-counted gendered nouns** plus about 20 predictable compounds. Of the 845 A1-tagged items in the project's vocab seed, many are numbers, nationalities, countries and forms that this plan covers as *systems* rather than as single items (§5).

**Number scope (level-wide):**
- **Productive:** 0–100, ages, phone numbers digit by digit, and prices and simple quantities in taught patterns.
- **Receptive / contextual:** common hundreds, *tausend*, years, and longer strings.
- **Digit sequences:** postcodes and long numbers.

**Heaviest gender load after correction:** Ch6 (14, natural gender, spread 4 / 4 / 4 / 2), Ch11 (12, 4 / 4 / 4), Ch14 (10). No teaching lesson in the level exceeds 4 cap-counted new gendered nouns.

## 4. Recycling tracker (high-value sets)

R = recycled productively · r = receptive or background.

| Set (introduced) | 3 | 4 | 5 | 6 | 7 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Greetings, du/Sie (1) | R | R | R | R | R | R | | | R | R | | R | R | R | | | R | R | R | R | | R | R | R | R |
| Origin, residence, languages (2) | | R | R | R | | | | | | | | | | R | | R | | | | | | r | R | | R |
| Numbers (3) | | R | | R | | R | R | | R | R | r | | R | | | | R | R | R | R | | | | R | R |
| Spelling, details (4) | | | R | | | | | | | | | | | | | | | | R | R | | R | | R | R |
| Repair chunks (5) | | | | R | R | R | | | R | R | | R | R | | | R | R | | R | R | | | R | R | R |
| Family (6) | | | | | | | R | | | | | | | | | | | R | | | R | | R | | r |
| Objects, colours (7) | | | | | | | | | | R | R | | | | | | R | | | | | | | R | R |
| Time, days (9) | | | | | | | R | R | | | | | R | R | R | | | R | R | R | R | R | | | R |
| Separable verbs (10) | | | | | | | | | | | | | R | | R | | | R | | | R | | | | R |
| Food (11) | | | | | | | | | R | R | | | | | | | | R | | r | R | | | | R |
| Paying, prices (12) | | | | | | | | | | R | | | R | | | | R | | | | | | | | R |
| Places, directions (15) | | | | | | | | | | | | | R | | | | | R | R | R | | | | R | R |
| Activities (18) | | | | | | | | | | | | | | | | R | | R | | | R | R | R | | R |
| Modals (12, 19, 22) | | | | | | | | | | R | | | R | | | | R | | R | | | R | | R | R |

**Spacing check:** every core set returns at least twice after its source chapter, and at least once more than 5 chapters later. The weakest are family (6), which returns in 22, 25 and 27, and objects (7), which returns in 13, 14, 21 and 28. These are adequate.

## 5. Cross-check against the project vocab seed (A1-tagged)

`server/resources/vocab-seed/de/words.json` contains 845 items tagged A1: 419 nouns, 121 verbs, 118 adjectives, 64 adverbs and 123 numerals. The chapter map was checked against it.

- **Covered as systems, not listed individually:**
  - months and weekdays (Ch9, Ch20)
  - country, nationality and language names (Ch2 personalisation bank)
  - numbers and ordinals (Ch3, Ch22)
  - colours (Ch7)
- **Assigned during the check, previously missing from the map:**

| Item(s) | Assigned to |
|---|---|
| *die Toilette* (*Wo ist die Toilette?*) | Ch5 survival chunk; recycled 12 |
| *der Eingang, der Ausgang, die Treppe, der Aufzug* | Ch9 signs (receptive); *der Aufzug* productive in Ch24, the others stay receptive |
| *das Formular, die Unterschrift, unterschreiben, der Geburtsort* | Ch4 |
| *die Vorwahl, anrufen, telefonieren* | Ch3 (receptive); Ch22 productive (*Ich rufe dich an*) |
| *die Speisekarte, bestellen, das Getränk, das Restaurant, schmecken* | Ch12 receptive (*Schmeckt's?* as a chunk in Ch11) |
| *der Kollege / die Kollegin, der Chef / die Chefin, der Kurs, die Schule, der Unterricht, die Prüfung, die Hausaufgabe* | Ch17 and Ch5, **receptive** (keeps Ch17 within the noun cap) |
| *das Geschenk, einladen, die Einladung, die Hochzeit* | Ch22 |
| *der Koffer, das Gepäck, der Flughafen, das Flugzeug, das Taxi, die Reise, der Urlaub* | Ch16, Ch24, Ch25 receptive (A2 travel vocabulary) |
| *das Geld, die Bank, überweisen (receptive), das Konto (receptive)* | Ch12–13 (*Geld*); Ch15 (*Bank*) |
| *das Foto, das Bild* | Ch6, receptive (photo context) |
| *der Hund* (pets) | Ch6 optional personalisation |
| *die Hand, der Mund, das Haar* | Ch8 / Ch23, receptive (*die Haare* productive as a chunk in Ch8) |
| *fragen, antworten, sagen, schreiben, erklären* | Ch5 |
| *warten, die Verspätung* | Ch16 |
| *sich fühlen* (*Wie fühlst du dich?*) | Ch23 receptive chunk |
| *pünktlich, früh, spät, schnell, langsam* | Ch9 / 10 / 16 |
| *falsch, richtig, klar, gleich* | Ch4–5 (*Das ist richtig / falsch. Alles klar.*) |
| *geben (es gibt), finden (Ich finde … gut — EXP), wissen (Ich weiß nicht — chunk)* | Ch14; Ch21 EXP; Ch5 chunk |

- **Deliberately not targeted at A1:**
  - grammar metalanguage (*Adjektiv, Infinitiv, Plural*); the learner-facing UI is English and grammar is not named in German
  - very low-utility or dated items (*Fax, Keyboard*)
  - any country not in the learner's personal bank

**Caveat:** the seed's CEFR tags come from a third-party learning site, and their provenance is not verified (see memory note on Seedlang data quality). They are used as a **sanity check**, not as the A1 specification.
