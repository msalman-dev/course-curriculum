# Proposed preview extension — Shared audio comprehension

Status: proposal only; no new field is present in the supplied lesson JSON. The existing-contract candidate is ready for local import verification. The owner can approve the extension before final educational acceptance if full-recording comprehension is required (recommended to meet the original Chapter 2 design in full).

## Purpose
Play one coherent multi-speaker recording, then ask a small sequence of gist/detail questions about the same recording. Do not reveal the transcript after the first item. This is useful for A1 and later levels, not specific to this lesson.

## Data needs (educational contract, not runtime schema)
- An authored source containing ordered utterances, each with speaker and audio text. Reuse S08's eight dialogue lines as the exact source. Each utterance's speaker resolves to the chapter cast.
- Linked question IDs S04–S07 in their current order, each retaining its own choice, feedback and evidence record. For continuous playback, phrase S04 as “What are they doing?” with correct option “Introducing friends and sharing information”; S05 “Where is Lina from?”; S06 “Is Sami a teacher?”; S07 “What nationality is Lina?”. Preserve correct answer meanings and distractor rationale. No other lesson changes.
- A stable source identity, a playback/replay state, and a reveal state independent of individual answer selection. Use the actual existing audio registry and player; choose the schema only after inspecting current implementation. Do not invent fields in existing files.

## Behavior
1. At entry, show context (at the centre), a play button and progress; no transcript or visible answer-bearing cue. Playback starts only on learner request. Play the entire conversation in speaker order, with natural turn pauses and distinct verified voices.
2. S04–S07 share the same recording; allow replay. Show only the current question. No transcript, future question, answer, or model text before the relevant first response. Feedback may explain the current answer, not future answers. Learner may retry in practice; preserve first-attempt evidence and support/replay count.
3. S08 reveals the full dialogue only after the linked question sequence is completed (or a defined assisted route, not recorded as independent completion). No separate score for reading the transcript. S09 remains an independent first-person clip.
4. Keep individual screen IDs and first-try results. Reset state on fresh practice, stop playback when leaving, avoid duplicate progress or accuracy updates. Handle missing audio without falsely scoring a comprehension task.

## Acceptance tests
- No transcript/hidden facts in visible DOM, accessible labels or help before the reveal gate; verify Arabic support on/off.
- Audio playback/replay on each item plays the same complete ordered exchange with distinct voices; stops on navigation; no autoplay. Human audio review is needed beyond automation.
- Wrong choice, retry, correct choice, assisted/skip path if applicable, back/forward, fresh session: no premature reveal or overwritten first attempt.
- One evidence record per question; replay does not add accuracy; compare existing choice behavior.
- Mobile 320px, keyboard and screen-reader labels, missing-audio handling, regression of regular single-clip choices and dialogue playback.

Main app and databases remain unchanged. No AI service. Until approved and implemented, use the existing candidate for review with its clearly documented segmented-listening limitation.
