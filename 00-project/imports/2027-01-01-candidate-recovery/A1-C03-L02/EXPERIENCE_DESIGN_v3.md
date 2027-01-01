# A1-C03-L02 — Your First Numbers

**Experience design v3.0 — candidate for owner and technical review.** Supersedes v1 and v2. Position 1 of A1 Chapter 3, Sharing Your Details. No runtime JSON yet. SVGs are optional inspiration, not binding visual specifications. Claude chooses the final UI.

## Goal and lesson boundaries
Learners connect the spoken and written forms of 0–10 to numerals, count a small visible set, recognise numbers in mixed order, read a number aloud and hear a short digit code. New core vocabulary is exactly zero, one, two, three, four, five, six, seven, eight, nine, ten. No additional mandatory vocabulary or new grammar. `How many?` is supported task language; the dots make meaning clear, and the optional Arabic instruction helps. No demand to know English names of illustrated objects. No age questions, complete phone exchanges, prices, dates, room-label memorisation or 11+ numbers. This is a proposed design estimated at 8–12 minutes, not measured. Eleven one-word cards and ten practice activities, plus opening and recap (23 screens). Number names are introduced one at a time; practice interleaves small batches. No large grid during acquisition. Optional future review grids are a separate function.

## Curriculum scope update (owner approved title direction)
L02 Your First Numbers (0–10); L08 More Numbers (11–20); proposed L11 Numbers in Everyday Life (21–100, including twenty as prerequisite, tens and compound formation). L01 age follows all three. Retain title/ID of other planned Chapter 3 lessons; Giving Your Address remains before form completion. Proposed total 11 lessons including checkpoint. The older seven-lesson baseline and prior 10-lesson proposal are historical; Claude must verify live chapter plan and available IDs. This package only designs L02, not the other two. Numbers 11–100 are relocated, not removed from the level.

## Pacing and methods
First teach one–three, then match and listen in non-counting order. Teach four–five, then count and spell. Teach six–eight, then listen for a single number. Teach nine–ten and mix recognition. Introduce zero explicitly using an empty tray and numeral, then listen to a digit code, count on, retrieve a number and produce a short mixed sequence. Every core word appears with numeral and audio, all are targeted or recycled in an answer-bearing task; zero also occurs in dictation. Learners are not forced to recite ten in sequence as proof of mastery. Quantity visuals are original editable temporary assets; no text baked into pictures. The mandatory meaning field carries a numeral even if the art is absent. The count exercise uses four visible text dots (or equivalent accessible markers) to avoid introducing an unsupported image-dependent choice contract. Use only one target on each teaching screen. Keep content concise and audio user-initiated. Feedback after answering, never reveal audio text before an answer. Answer placement shuffles; matching is one-to-one. Avoid incorrect pronunciation claims. Final mixed speaking task is ungraded, with hidden example.

## Screen plan
Design-only data in SCREEN_PLAN.json is authoritative for proposed prompts, Arabic support, options, audio, intended answers, models, and feedback. It is deliberately **not** lc-lesson/0.2. Text_input and speaking patterns are intended test seeds, not verified engine matches. Screen positions are not IDs. See migration plan and compare live repository before fixing IDs.

| Position | Screen ID | Type | Purpose / content |
|---:|---|---|---|
| 1 | S01 | lesson_opening | Your First Numbers — Count, understand and say numbers from zero to ten. |
| 2 | S16 | language_card | one — one = 1; key |
| 3 | S17 | language_card | two — two = 2; pears |
| 4 | S18 | language_card | three — three = 3; oranges |
| 5 | S19 | matching | Match the numbers — Match each word to its number. |
| 6 | S05 | choice | Listen to the numbers — Audio: three, one, two |
| 7 | S20 | language_card | four — four = 4; pencils |
| 8 | S21 | language_card | five — five = 5; buttons |
| 9 | S22 | choice | How many? — Count the dots. How many? |
| 10 | S23 | text_input | Write the word — Audio: five |
| 11 | S24 | language_card | six — six = 6; envelopes |
| 12 | S25 | language_card | seven — seven = 7; leaves |
| 13 | S26 | language_card | eight — eight = 8; crayons |
| 14 | S03 | choice | Listen and choose — Audio: seven |
| 15 | S27 | language_card | nine — nine = 9; tiles |
| 16 | S28 | language_card | ten — ten = 10; beads |
| 17 | S29 | matching | Match the numbers — Match each word to its number. |
| 18 | S30 | language_card | zero — zero = 0; empty tray |
| 19 | S07 | text_input | Write the code — Audio: zero, eight, two |
| 20 | S31 | choice | What comes next? — Audio: seven, eight |
| 21 | S32 | speaking | Say the number — Say the number in English. |
| 22 | S33 | open_response | Read the numbers aloud — Say these three numbers in English, in order. Or type the words. |
| 23 | S34 | recap | Numbers you practised — Neutral recap |

## Technical feasibility (not a request to develop features)
The November 30 20-file kit explicitly documents language_card with target, required meaning, optional image; matching is a preview extension with a 2–6 pair contract (previous v2 incorrectly said it did not exist); choice, text_input, speaking with cue, recap and open_response are documented. No number_grid or new renderer needed. The latest live Chapter 3 contract was not supplied; ask Claude to confirm image ID availability, cue and localisation behaviour, and numeric rendering. Do not use a numeric meaning as a spelling answer. Choice visual stimulus uses text dots; optional art must never replace the cue. Test screen reader treatment of the dots; if unreadable, give accessible equivalent repeated markers or choose a number-recognition task instead, reporting the tradeoff. Don't bake in a new image field. Spelling five is a small supported production sample. The three-digit listening answer is a string (not an integer), preserving leading zero. Check Western and Arabic-Indic digit input, separator normalization, 82 rejection, wrong order and Arabic optional support. A speech recognizer might output numeral 9 for spoken nine; verify typed versus spoken handling before approving the exact answer. Never accept 9 as a correct typed answer to the visible 9 cue. If no reliable distinction, use an ungraded self-compare for S32 instead; no engine extension needed. S33 uses existing open_response with an empty watch_for, three numeral keyword cues, two checklist items and matching translations, hidden model; verify number chips preserve order. No AI service. No extra fields or types authorized.

## Visual reference policy
23 individual 390×844 screen SVGs plus 11 separate original quantity illustrations and an overview. Do not embed the wireframes as UI. Claude may choose better layouts, icons, typography, audio and interaction components. Keep one number in focus; no extra large grids or unnecessary repeated labels. Art is optional and replaceable; no requirement to match the SVGs pixel for pixel. Use SVG temporary art only if useful and compatible; actual artwork may be generated later. Confirm actual 320/390px layouts and no overflow with the current app. No final images, final JSON, imports or main-app work are authorized now.
