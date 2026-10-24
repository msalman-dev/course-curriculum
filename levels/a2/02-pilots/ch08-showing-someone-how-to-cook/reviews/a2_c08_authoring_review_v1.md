# EN A2 C08 — Authoring Review v1

## Delivery and scope

- Source: approved EN A2 v3 curriculum, C08 `Showing Someone How to Cook` (5 planned lessons).
- Source can-do: explain a short recipe with clear steps and respond to simple questions about ingredients and order.
- Artifacts: one chapter JSON, five complete lesson JSON, learner-facing preview, this review.
- Core distribution: L1 cut/mix/add/pan; L2 boil/fry/bake/serve; L3 recipe/sauce and bounded duration/replacement chunks; L4/L5 introduce **no core** language.
- Recycles A2 C07 food quantities, A1 C11 food, and A1 C10 time/minutes.
- Bounded `after + -ing` is *not* assessed productively.

## Automated local checks

| Check | Result |
|---|---|
| Lesson count | 5/5 |
| Screen count | 56 total; 13 / 13 / 13 / 9 / 8 |
| Unique ordered screen IDs | 56/56 |
| Schema naming convention | lc-chapter/0.2, lc-lesson/0.2 |
| L4/L5 new core language | 0 / 0 |
| Critical scored screen | A2-C08-L05-S03, audio-backed |
| Scored items | S03, S04, S05, S06 plus conversation Can-Do component |
| Component weights | 10 + 20 + 20 + 50 = 100 |
| Conversation turns | 4 practice, 4 checkpoint |
| Targeted retry entries | 1 critical + 4 moves |
| First accepted practice/checkpoint answer overlap | 0 |
| Recorded JSON/package integrity | Checked after packaging |
| Live validator/matcher/browser | **NOT RUN** — repo not available here |

## Screen type distribution

- `ai_conversation`: 2
- `ai_setup`: 2
- `checkpoint_intro`: 1
- `choice`: 16
- `comparison`: 3
- `dialogue`: 3
- `language_card`: 6
- `lesson_opening`: 4
- `notice`: 2
- `pronunciation`: 3
- `reorder`: 5
- `situation`: 1
- `speaking`: 4
- `text_input`: 4

## Quality notes / later review

1. The lexical inventory includes all ten canonical cooking candidates: cut, mix, boil, fry, bake, add, serve, pan, recipe and sauce. The verbs fry/bake appear in contrastive instruction practice, but aren't expected in the final new rice recipe.
2. Integration practises the missing-ingredient solution only after L03 introduced it; the checkpoint uses a different dish, different missing ingredient and corrected timing that is *audio-only*.
3. No first accepted/model learner response is identical between L04 practice and L05 checkpoint. Some common fixed cooking commands remain in accepted variants where natural.
4. Spoken answers and writing use 3 or more accepted patterns and meaningful near-miss feedback. As with all pattern-match authored content, natural answers beyond enumerated patterns may still be rejected; test and expand after import.
5. The checkpoint uses four separate scored non-conversation screens and one scored Can-Do component, matching the existing 5-component architecture. The critical screen belongs to listening; unlike the earlier C06/C07 reading-critical issue, it is actually audio-backed.
6. The original source proposes **after + -ing** as receptive/chunk only. This draft does not require it; it can be a later receptive enrichment if desired without new mastery obligations.
7. Visuals have text-free prompts, but assets have not been drawn; all TTS and browser validation remains for the repository.
8. Screens with `record: false` teach pronunciation receptively; they do not claim automatic pronunciation grading.

**Status:** AUTHORING DRAFT — structurally checked, not certified as importable/playable. Requires Claude Code live validation, TTS/audio and browser playthrough before publication.
