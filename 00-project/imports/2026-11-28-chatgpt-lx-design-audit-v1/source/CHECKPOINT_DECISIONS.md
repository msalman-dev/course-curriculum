# Checkpoint decisions — A1-C01-L04

## Review of the report and source
The supplied JSON has 4 scoring components: retrieval 10, listening 20, language control 20, can_do 50. Pass requires can_do >= 2, other_items_min_percent 70 and critical S04 correct. The 70% is **not** a total-score pass threshold. The reported 83%/67% cases are example aggregate scores; the predicates, not the aggregate, govern pass. Two reading/writing screens are unscored. S09 tests recognition of written conventions, not spelling production. Eight required turns sample communication; initiating Nice to meet you and apologising are practised in earlier lessons, not independently required here. No actual speech recognition or learners tested. Claude reports 19/19 checkpoint tests; not rerun here.

## Decisions
1. **Rename mastered in learner-facing UI.** Keep internal state IDs for compatibility; display “Checkpoint passed” or “Checkpoint passed with support” depending on rubric level 3 vs 2. If all six scored short items correct AND all eight turns match first time, show “All assessed tasks correct on the first try.” Never imply all of A1, all language in the chapter, speaking proficiency or durable mastery. Show a compact component breakdown and separate reading/writing evidence. If a wrong item exists, show what to practise, even if pass. If rubric 0/1 or critical item wrong or other predicate fails: “Not yet — practise and try a new checkpoint.”
2. **Practice must not overwrite the attempt.** Accept Claude's distinction. A learner can practise freely and keep the original checkpoint result. Permit a fresh full reassessment using a new attempt identity, reset support state, preserve earlier result. If no fresh-attempt mechanism exists in preview, document it and add it only to preview; do not claim a new score before it is implemented. Do not require the learner to repeat unrelated lessons or permanently lock chapter completion. Fresh parallel forms are a future enhancement; repeating the same checkpoint is retest, not independent evidence.
3. **Narrator scene change.** Keep the authored line “Later, Alex comes over.” Display it as a scene divider, never as Alex/Leo chat. Narrator audio independent; visible “Later” / “لاحقًا”; pinned role facts stay available. No third encounter. No LLM.
4. **Reduce answer leakage.** Move conversation before scored retrieval and construction (see DESIGN_SPEC). Later items can still be primed by earlier dialogue and feedback; measure first-attempt performance on this authored sequence, not independent retention. Avoid same question/options across L07 and checkpoint (L07 S11 revision). Hide first partner name until introduction. No answer revealed in accessibility tree or image. Speaker identity is a voice key, not an exposed label.
5. **Role facts vs language help.** Name Maya and Friend Mia are required non-linguistic facts; keeping them visible must not reduce support score. Replay is allowed per existing rubric; a retry/hint is 2, model 1, skip/unmatched 0. Capture first-try and eventual match separately; retain response modality. Typed matches are language pattern evidence only. Do not equate them with speaking performance.

## Explicit acceptance cases
- all eight required turns first try + all six short items right → passed, all assessed items correct, not 'mastered'.
- eight first-try turns + one noncritical short item wrong, pass predicates still satisfied → passed with specific review suggestion; no perfect claim.
- critical listening wrong even with otherwise high aggregate → not yet.
- seven matched, one required skipped → rubric 0, not yet, no matched evidence for skip.
- all turns match after retry/hint and other predicates satisfied → passed with support (rubric 2).
- model needed → rubric 1, not yet even with all short items correct.
- repeat failed item in practice → original score unchanged; practice completion separate.
- fresh full checkpoint attempt → new identity, first attempt history preserved, fresh state.
- narrator at phase transition does not count as a learner response; role facts still visible at all 8 turns.
- audio-only answers hidden before response; optional Arabic off never removes required cues; no partner name until actual introduction.
- writing remains reachable before results; orthography self-check not assessed by matcher; reading/writing separate, no added weight.

Policy choices are proposals for owner acceptance. Do not change weights or pass thresholds or main-app logic in this batch. Document main-app backlog only.
