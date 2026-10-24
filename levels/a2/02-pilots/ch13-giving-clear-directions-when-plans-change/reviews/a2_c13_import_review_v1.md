# A2-C13 Import Review v1: Giving Clear Directions When Plans Change

**Date:** 24 October 2026. Not imported. Dry run only, nothing written to MongoDB.

## Results

- **Validator:** 0 errors, 0 warnings (chapter + 5 lessons).
- **Matcher sweep:** 20 specs, 226 checks, 0 failures (every original ChatGPT sentence still accepted; probes in `a2_c13_matcher_probes.json`, ≥3 accepted / ≥2 near-miss / ≥1 no-match per spec).
- **Dry run:** plans cleanly: chapter A2-C13, 5 lessons, 56 screens, 56 lesson items.

## Changes by category

| Category | Count |
|---|---:|
| Answer specs rewritten as patterns (speaking 5, text_input 4, pronunciation 3, conversation learner turns 9) | 20 specs (54 literal sentences → 47 patterns) |
| Near misses: from 34 to 75. Added for missing `is` (Arabic L1 copula drop), `pass`/`past`, `left`/`right`, `before`/`after`, a missing second step, a missing landmark, the wrong landmark, and a closure ignored | +41 |
| `feedback_no_match` rewritten to say what to add, then end in a bold model answer | 20 |
| Pronunciation near misses (one partial answer + one wrong-word form each) | 3 screens (were empty, which was a validator error) |
| Retry targets: `trigger` added (1 critical screen + 5 learner moves), `when` reworded | 6 |
| Choice feedback made specific / implausible distractors replaced | 6 screens (L01-S03, L01-S13, L02-S06, L02-S13, L04-S03) |
| Completion fields: learner-facing recap replacing source tags (L04, L05); `next_preview` set to the real C14 title (chapter + L05) | 4 fields |

## Content rewritten and why

- **L04-S08 (speaking).** Leo's line asked "where do I cross?", but the task was to ask a checking question, so a question was answered with a question. Leo now says something vague ("Is it the place by the park?"). The learner checks it with **Do you mean the crossing near the park?** The original accepted answers still pass. Removed two near misses that made no sense ("You must know everything.", "Turn left right now.").
- **L03-S10.** The model text "No, turn RIGHT, not left." is now lowercase in the text and audio, so TTS doesn't read it as shouting. The stress is still marked in `marked_text`.
- **L05 AI-02 turn 8.** Maya's last wrong-turn line came out of nowhere. It now uses the taught chunks: "Let me check. I turn left after the lights. Is that right?"
- **L01-S13 / L04-S03.** Replaced distractors nobody would choose ("between the two skies", "across from itself", "a road through the museum") with plausible wrong answers ("opposite the corner", "in the middle of the street", "Market Square").

## Decisions taken in the patterns

- Short elliptical answers that fit the turn are accepted: "Opposite the library.", "The crossing near the park.", "Yes, it is." to "Is the entrance opposite the park?". A bare "Yes." is a near miss.
- L03-S11 (practice): "Turn right after the lights." with no "No" is a near miss, because the screen teaches "a clear no plus the corrected step". In the checkpoint (AI-02 turn 9) the same answer is **accepted**, because the repair still gets through.
- Checkpoint answers require the checkpoint's facts (Hill Street, bakery, Park Road, pharmacy). The practice route (cinema, Willow Road, park) is not accepted there. No checkpoint model answer is the same as a practice-conversation model answer.

## Open

- The checkpoint conversation has no learner move that *checks* understanding (the syllabus mentions "check understanding"). The repair move covers the misunderstanding. I left this as authored.
- No audio or images generated, and not played through.
