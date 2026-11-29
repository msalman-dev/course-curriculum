# Validation results: Stage 7B.3, batch 2 corrections and batch 3 (28 Nov 2026)

Technical checks only; not learner evidence. Commands:

- `tools/validate_with_app.ts levels/a1/02-pilots/ch01-meeting-someone-new/data --tests …/tests/answer_tests_A1-C01.json` (app validator, read-only, + preview contract checker + 444 answer cases)
- `tools/check_reference_lessons.sh` (frozen reference lessons v1.0)
- `demo/app/scripts/lesson_checks.mjs A1-C01-L02 A1-C01-L05 A1-C01-L03 A1-C01-L06 A1-C01-L07 --tests …`
- `demo/app/scripts/checkpoint_checks.mjs A1-C01-L04`

## App validator, checker and answer tests
```
✔ a1_ch1_chapter.json  (0 errors, 4 warnings)
    warning characters[0].reference_image: File not found: ../visuals/character-references/maya/a1-c01-char-maya-sheet.png
    warning characters[1].reference_image: File not found: ../visuals/character-references/leo/a1-c01-char-leo-sheet.png
    warning characters[2].reference_image: File not found: ../visuals/character-references/alex/a1-c01-char-alex-sheet.png
    warning characters[3].reference_image: File not found: ../visuals/character-references/mia/a1-c01-char-mia-sheet.png
✔ a1_ch1_lesson_01.json  (0 errors, 4 warnings)
    warning screens[9].options[1]: Option "I'm Leo." differs from option 0 only in case or punctuation
    warning screens[13].options[1]: Option "I'm Alex." differs from option 0 only in case or punctuation
    warning screens[13].options[2]: Option "I'm alex." differs from option 0 only in case or punctuation
    warning screens[13].options[3]: Option "Im Alex." differs from option 0 only in case or punctuation
✔ a1_ch1_lesson_02.json  (0 errors, 0 warnings)
✔ a1_ch1_lesson_03.json  (0 errors, 0 warnings)
✔ a1_ch1_lesson_04_checkpoint.json  (0 errors, 2 warnings)
    warning screens[6].options[1]: Option "i'm Alex." differs from option 0 only in case or punctuation
    warning screens[6].options[2]: Option "Im Alex." differs from option 0 only in case or punctuation
✔ a1_ch1_lesson_05.json  (0 errors, 0 warnings)
✔ a1_ch1_lesson_06.json  (0 errors, 0 warnings)
✔ a1_ch1_lesson_07.json  (0 errors, 2 warnings)
    warning screens[14].options[1]: Option "i'm Mia." differs from option 0 only in case or punctuation
    warning screens[14].options[2]: Option "Im Mia." differs from option 0 only in case or punctuation

0 errors, 12 warnings

Proposed screens/fields checked here: 167; answer tests run: 444

Proposed screens and answer tests: clean
```

## Reference lessons v1.0
```
== A1-C01: validator + answer tests
✔ a1_ch1_lesson_01.json  (0 errors, 4 warnings)
Proposed screens/fields checked here: 167; answer tests run: 29
Proposed screens and answer tests: clean
== A1-C02: validator + answer tests
✔ a1_ch2_lesson_01.json  (0 errors, 0 warnings)
Proposed screens/fields checked here: 45; answer tests run: 55
Proposed screens and answer tests: clean
== drift from the frozen v1.0 copies
A1-C01-L01: matches v1.0
A1-C02-L01: matches v1.0
== runtime checks in the built preview
All checks passed
```

## Lesson browser checks
```
✔ A1-C01-L02 support off: no optional Arabic shown
✔ A1-C01-L02 support off: every required cue, option, item and meaning shown
✔ A1-C01-L02 navigation: 15 pages for 15 screens (sets on one page)
✔ A1-C01-L02 completion screen reached
✔ A1-C01-L02 no page errors (support off)
✔ A1-C01-L02 support on: Arabic guidance in its own RTL block
✔ A1-C01-L02 wrong first: 8 wrong options, 6 near misses, 3 no-matches, 3 learner turns, 4 role-card checks
✔ A1-C01-L02 wrong first: lesson still completes
✔ A1-C01-L02 no page errors (wrong first)
✔ A1-C01-L05 support off: no optional Arabic shown
✔ A1-C01-L05 support off: every required cue, option, item and meaning shown
✔ A1-C01-L05 groups: set pages show every word and meaning
✔ A1-C01-L05 groups: sequence frame "n of N", no repeated title
✔ A1-C01-L05 navigation: 22 pages for 28 screens (sets on one page)
✔ A1-C01-L05 completion screen reached
✔ A1-C01-L05 no page errors (support off)
✔ A1-C01-L05 support on: Arabic guidance in its own RTL block
✔ A1-C01-L05 wrong first: 2 wrong options, 9 near misses, 7 no-matches, 2 learner turns, 2 role-card checks
✔ A1-C01-L05 wrong first: lesson still completes
✔ A1-C01-L05 no page errors (wrong first)
✔ A1-C01-L03 support off: no optional Arabic shown
✔ A1-C01-L03 support off: every required cue, option, item and meaning shown
✔ A1-C01-L03 navigation: 15 pages for 15 screens (sets on one page)
✔ A1-C01-L03 completion screen reached
✔ A1-C01-L03 no page errors (support off)
✔ A1-C01-L03 support on: Arabic guidance in its own RTL block
✔ A1-C01-L03 wrong first: 2 wrong options, 5 near misses, 2 no-matches, 3 learner turns, 3 role-card checks
✔ A1-C01-L03 wrong first: lesson still completes
✔ A1-C01-L03 no page errors (wrong first)
✔ A1-C01-L06 support off: no optional Arabic shown
✔ A1-C01-L06 support off: every required cue, option, item and meaning shown
✔ A1-C01-L06 navigation: 14 pages for 14 screens (sets on one page)
✔ A1-C01-L06 completion screen reached
✔ A1-C01-L06 no page errors (support off)
✔ A1-C01-L06 support on: Arabic guidance in its own RTL block
✔ A1-C01-L06 wrong first: 4 wrong options, 6 near misses, 2 no-matches, 4 learner turns, 5 role-card checks
✔ A1-C01-L06 wrong first: lesson still completes
✔ A1-C01-L06 no page errors (wrong first)
✔ A1-C01-L07 support off: no optional Arabic shown
✔ A1-C01-L07 support off: every required cue, option, item and meaning shown
✔ A1-C01-L07 groups: set pages show every word and meaning
✔ A1-C01-L07 navigation: 16 pages for 17 screens (sets on one page)
✔ A1-C01-L07 completion screen reached
✔ A1-C01-L07 no page errors (support off)
✔ A1-C01-L07 support on: Arabic guidance in its own RTL block
✔ A1-C01-L07 wrong first: 10 wrong options, 5 near misses, 2 no-matches, 3 learner turns, 0 role-card checks
✔ A1-C01-L07 wrong first: lesson still completes
✔ A1-C01-L07 no page errors (wrong first)

All checks passed
```

## Checkpoint browser checks
```
✔ all first try: state mastered, can-do 3, other items 100 % ({"s":"mastered","c":3,"p":100,"o":100})
✔ weighted score 10/20/20/50 = 100 when all right
✔ role card (Name: Maya, Friend: Mia) in view at all 8 learner turns on 360×640 (true,true,true,true,true,true,true,true)
✔ listening transcripts hidden before answering (2 items)
✔ listening transcripts shown after answering
✔ writing task after the role-play is reachable; results come after it
✔ no page errors
✔ scored items take one attempt: no Try again, Continue unlocks (6 items) (true,true,true,true,true,true)
✔ one scored item wrong: first wrong stays wrong (83 %); still a pass ("mastered" by the app rule, can-do 3) ({"s":"mastered","p":83})
✔ two scored items wrong: 67 % is under the 70 % threshold → not yet ({"s":"not_yet","p":67})
✔ support "retry" on one turn → can-do 2, passed ({"c":2,"s":"passed","w":{"move":"reply and ask back","required":true,"outcome":"after_retry"}})
✔ support "hint" on one turn → can-do 2, passed ({"c":2,"s":"passed","w":{"move":"reply and ask back","required":true,"outcome":"after_hint"}})
✔ support "model" on one turn → can-do 1, not_yet ({"c":1,"s":"not_yet","w":{"move":"reply and ask back","required":true,"outcome":"after_model"}})
✔ skipped required turn → can-do 0, not yet; reported as skipped ({"c":0,"w":{"move":"accept apology","required":true,"outcome":"skipped"}})
✔ practice retry after a skip: first-attempt result unchanged (practice turns: first_try,first_try)
✔ practice retry: note shown and the CTA continues
✔ critical item wrong → not yet (critical missed) (["A1-C01-L04-S04"])
✔ critical retry answered right: still the first-attempt result (practice recorded separately)
✔ role card in view at all 8 learner turns on 390×844 (true,true,true,true,true,true,true,true)

All checks passed
```
