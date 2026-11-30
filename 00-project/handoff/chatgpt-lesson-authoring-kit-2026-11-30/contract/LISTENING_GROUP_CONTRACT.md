# Shared Audio Comprehension: the listening group (approved and implemented, 30 Nov 2026)

30 Nov 2026. Answers the LX reset handoff (`00-project/imports/2026-11-30-chatgpt-c02-lx-reset-v1/`) and reviews ChatGPT's `PROPOSED_SHARED_AUDIO.md` (L12 v1). **Status:** the owner approved it on 30 Nov 2026 ("Approve the listening group"), and it is implemented in the preview as described. Implementation: `demo/app/src/proposed-screens/ListeningChoicePlus.tsx` (the bar and sequential playback), `PreviewCoursePlayer.tsx` (the group frame and the source), `tools/proposed_lc_extensions.ts` (`checkListeningGroup`). Example: `#/fixture/listening-group`. No course lesson uses it yet.

**Final contract adjustments from the proposal:** the listening controls are "Listen to the conversation" and "Listen slowly"; missing audio offers "Show the words instead" (that answer never counts as a first try); the group's dialogue screen after the questions is required.

## What it is for

The learner hears one connected multi-speaker conversation, then answers a few questions about it, one at a time, without seeing the words. The words are shown afterwards. Each question keeps its own id, options, feedback and first-attempt record.

## The smallest contract: one new group mode

The preview already has `group` (`set`: shown together; `sequence`: answer screens one at a time in a shared frame). The proposal adds **one mode and one field**:

```json
"group": {
  "id": "centre-conversation",
  "title": "At the centre",
  "mode": "listening",
  "source": [
    { "speaker": "maya", "text": "Good morning, Alex. These are my friends, Lina and Sami.", "audio": { "speaker": "maya", "text": "Good morning, Alex. These are my friends, Lina and Sami." } },
    { "speaker": "alex", "text": "Where is Lina from?", "audio": { "speaker": "alex", "text": "Where is Lina from?" } }
  ]
}
```

- **Which screens:** every screen of a `listening` group is a `choice` with no `stimulus` of its own. The group's `source` (2–12 authored lines, each with its own audio and a cast speaker) is the shared recording. The `source` sits on the group's first screen only; the others carry the same `group.id`.
- **Nothing else changes:** prompts, options, feedback, `scored`, `transcript_after` (must be false or absent), ids and test cases stay per screen.
- **Revealing the words:** an ordinary `dialogue` screen placed after the group, with the same lines, shows the transcript. No new reveal field is needed; the order of screens is the gate.

## Behaviour in the preview

1. **The bar:** a compact listening bar (the new `ListeningChoicePlus` style) at the top of each question.
   - "Listen" plays the whole source in order, each line in its speaker's voice, with natural pauses.
   - "Slow", "Listen again" and "Playing…" status are as now.
   - No autoplay unless the learner's setting allows it; audio stops on navigation.
2. **One question at a time** in the shared frame, with only the current question shown. No transcript, future question or answer before its first response. Feedback explains only the current answer.
3. **Evidence:** retries are practice; the first attempt stays the record; replays add no accuracy and are counted.
4. **The transcript:** the following `dialogue` screen shows it. A learner who leaves the group early can't reach it before finishing the linked questions, because the player is linear.
5. **Fresh practice:** a new run starts with nothing heard.
6. **Missing audio:** the question shows "Audio unavailable" and cannot be answered, rather than being scored without hearing.

## Checker rules (`proposed_lc_extensions.ts`)

- **The group:**
  - `mode: "listening"` groups are contiguous, 2–5 screens, all `choice`, none with its own `stimulus`;
  - `transcript_after` is not true;
  - `source` appears exactly once (the first screen) with 2–12 lines; each line's audio text equals its text, and speakers are in the cast.
- **The transcript screen:** a `dialogue` that repeats the source lines may only come after the group, never before it.
- **Answers:** no option, prompt or feedback in the group may quote a source line verbatim (a leak check), except a correct option that is a short fact ("Brazil").
- **App validator:** the stripped copy removes `group`. The app's player needs the port before such lessons go live (backlog). Until then they are preview-only.

## Acceptance tests (when built)

- **Leaks:** no transcript or future fact in the DOM or the accessibility tree before the dialogue screen (support on and off).
- **Playback:** play, replay and slow play the full ordered source; navigation stops the audio; no autoplay when it is off.
- **Answers:** a wrong pick followed by the right pick keeps the first-attempt record; replays add no accuracy; a fresh run starts from nothing heard.
- **Layout:** 320 px and keyboard; screen-reader names for the bar and its status.
- **Regression:** ordinary single-clip listening items and dialogues are unchanged.
- **Not claimed:** real recordings still need human review; a browser mock doesn't verify comprehension.

## Why not the alternatives

- **The same lines copied into each question's stimulus:** this duplicates content and invites drift, and the learner hears four separate clips instead of one conversation.
- **A new screen type:** more contract and player code for what a group already does (a shared frame, one question at a time).

L12's listening cycle can use it once its experience design is approved.
