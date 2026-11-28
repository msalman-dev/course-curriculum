#!/usr/bin/env python3
"""Writes 00-project/authoring/SCREEN_TYPES.md: every screen type a lesson can use, what it is for,
its fields, how it behaves in the player, and a REAL example taken from the current lessons.

Field lists follow the app's validator (server/src/modules/course-content/lcContent.validate.ts) and
the proposed additions (tools/proposed_lc_extensions.ts). Examples are pulled from the lesson files
each time, so they never drift. Rerun after adding a screen type or changing a definition:

    python3 tools/build_screen_types_doc.py
"""
import glob
import json
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / '00-project/authoring/SCREEN_TYPES.md'

COMMON = ('id', 'type', 'activity_type', 'support_level', 'scored', 'critical', 'cta')
ANSWER = [('accepted', 'yes', 'Answer patterns that count as right. Syntax below.'),
          ('near_misses', 'yes, at least 1', '`{pattern, feedback}`: a typical mistake and feedback that says why and shows the fix.'),
          ('feedback_no_match', 'yes', 'Shown for any other answer. If it contains a bold model answer ending in . ! or ?, that model must be accepted.'),
          ('contraction_sensitive', 'no', 'true only if "I am" and "I\'m" must be told apart.')]

# type: (group, purpose, blocks Continue?, [(field, required, notes)], player notes)
TYPES = {
    'lesson_opening': ('App', 'The lesson cover: title, promise and up to three "you will…" lines.', 'no',
                       [('eyebrow', 'no', 'Small line above the title, e.g. "Chapter 4 · Lesson 1".'), ('title', 'yes', ''), ('subtitle', 'yes', 'One sentence: what the learner will be able to do.'),
                        ('image', 'yes (may be null)', 'Image brief (see below).'), ('features', 'no', 'Up to 3 short lines.')], ''),
    'situation': ('App', 'Sets the scene: who, where, what is happening, with a few spoken lines.', 'no',
                  [('eyebrow', 'no', ''), ('title', 'yes', ''), ('context', 'yes', 'One or two sentences of scene-setting.'), ('image', 'yes (may be null)', ''), ('lines', 'no', 'Dialogue lines `{speaker, text, audio, highlight?}`.')], 'Has a "Play conversation" button.'),
    'dialogue': ('App', 'A conversation to listen to and read: the main input of a lesson.', 'no (yes with listen_first, until played or revealed)',
                 [('title', 'yes', ''), ('instruction', 'no', 'Give a listening purpose, e.g. "Listen first. What went wrong?"'), ('image', 'no', ''), ('lines', 'yes, at least 2', '`{speaker, text, audio, highlight?}`. `highlight` bolds parts of the line.'),
                  ('listen_first', 'no (proposed)', 'true hides the words until the learner has played the conversation or taps "Show the words".')], 'Chat bubbles, one side per speaker. Play all, or tap a line.'),
    'language_card': ('App', 'Teaches one word, phrase or pattern: big target, audio, meaning, example.', 'no',
                      [('label', 'no', 'Eyebrow, e.g. "New phrase".'), ('target', 'yes', '`{text, audio, highlight? (proposed)}`. `highlight`: parts to mark, e.g. `["Brazil"]` in "I\'m from Brazil." to show what changes.'), ('meaning', 'yes', 'Plain, short. For Arabic-speaking learners usually the Arabic meaning: it is required content, never support text.'), ('example', 'no', '`{text, audio, highlight? (proposed)}`, ideally from the story.'), ('note', 'no', ''), ('image', 'no', '')], 'Normal and slow audio buttons.'),
    'phrase_set': ('App', 'A small set of related phrases, each with audio.', 'no',
                   [('title', 'yes', ''), ('phrases', 'yes, 1–8', '`{text, audio}`.'), ('note', 'no', 'Shown below the phrases.'), ('image', 'no', ''), ('lead_first', 'no (proposed)', 'true: the first phrase is the one to learn (shown large); the others are shown smaller as "Also correct".')], ''),
    'comparison': ('App', 'Two forms side by side, to notice a difference; optional quick check.', 'only with check',
                   [('title', 'yes', ''), ('items', 'yes, exactly 2', '`{text, audio, label?}`.'), ('note', 'no', 'The explanation.'), ('check', 'no', 'Quick check: `{prompt, stimulus (null, or {audio} / {text}), options}`.')], ''),
    'notice': ('App', 'A short rule with examples (grammar noticing); optional quick check.', 'only with check',
               [('title', 'yes', ''), ('explanation', 'yes', 'One or two sentences.'), ('examples', 'yes, 1–4', '`{text, audio, highlight?, label? (proposed)}`.'), ('check', 'no', 'As for comparison. Don\'t make the answer visible in the examples; an audio stimulus works well.'), ('image', 'no', '')], ''),
    'pronunciation': ('App', 'Listen and repeat with a stress or sound focus.', 'yes (if record is true)',
                      [('title', 'yes', ''), ('instruction', 'yes', ''), ('model', 'yes', '`{text, audio}`.'), ('focus', 'yes', '`{kind, marked_text}`. Mark stress with **bold**, no capitals or underscores. Kinds: stress, word_stress, sentence_stress, weak_forms, chunking, intonation, rising_intonation, polite_request_intonation, contraction, linking, connected_speech, plural_s, ed_endings, contrast, number_contrast, phone_number_grouping, email_symbols.'),
                       ('tip', 'yes', ''), ('record', 'yes', 'true = the learner says it (mic or typing).'), ('feedback_clear', 'yes', 'Neutral, e.g. "That\'s the question." Never claim to have judged sound.')] + ANSWER,
                      'The app checks words only; it never grades pronunciation.'),
    'choice': ('App', 'Pick one option: comprehension, listening, natural reply.', 'yes',
               [('prompt', 'yes', ''), ('stimulus', 'no', '`{audio}` (listening) or `{text}`.'), ('context_lines', 'no', 'Extra lines shown above the options.'), ('options', 'yes, 2–4', '`{text, correct, feedback}`. Feedback on every option says why.'),
                ('transcript_after', 'no', 'true shows the audio text after answering.'), ('max_replays', 'no', 'Limit replays (checkpoints).')], 'Options are shuffled; the learner retries until right (one try if scored).'),
    'reorder': ('App', 'Tap tiles to build a sentence (or order turns).', 'yes',
                [('prompt', 'yes', 'A reason to say it, not "put the words in order".'), ('mode', 'yes', '`words` or `turns`.'), ('items', 'yes', 'Shuffled tiles; must not already be in a correct order.'), ('correct_orders', 'yes', 'Every acceptable order.'),
                 ('feedback_correct', 'yes', 'Reinforce the pattern.'), ('feedback_incorrect', 'yes', 'A hint, not the full answer.'), ('audio', 'no (proposed)', '`{text, speaker}`: the finished sentence, playable once it\'s solved.')], ''),
    'text_input': ('App', 'Type a short answer: complete, fix or transform.', 'yes',
                   [('title', 'yes', ''), ('prompt', 'yes', ''), ('cue', 'no (proposed)', 'As for speaking.'), ('stimulus', 'no', '`{audio}` for dictation.'), ('support', 'no', '`{kind: frame|keywords|none, text}`. A frame with `___` shows filled in after a right answer.'), ('secondary_text', 'no', 'Don\'t put the hint here; put it in the feedback.'),
                    ('feedback_success', 'yes', 'Restate the rule in one line.'), ('allow_retry', 'yes', '')] + ANSWER, 'Continue unlocks after a right answer or 2 attempts.'),
    'speaking': ('App', 'Say (or type) a reply to a character.', 'yes',
                 [('title', 'yes', 'Left out on screen inside a `sequence` group (the frame carries the heading).'), ('situation', 'no', ''), ('partner', 'no', '`{audio}`: what the character says first.'), ('prompt', 'yes', ''),
                  ('cue', 'no (proposed)', '`{text, lang?}`: what to recall, shown large on its own, e.g. `{"text": "البرازيل", "lang": "ar"}` with the prompt "Say it in English." Required content. Must not itself be an accepted answer.'),
                  ('role', 'no (proposed)', '`{facts: [{label, value}]}` (1–4), e.g. Name: Leo. See guided_exchange.'), ('support', 'no', ''), ('secondary_text', 'no', ''), ('feedback_success', 'yes', ''), ('allow_retry', 'yes', ''), ('text_fallback', 'yes', 'true lets the learner type.')] + ANSWER,
                 'If they type, the preview says speaking wasn\'t checked.'),
    'guided_exchange': ('App', 'A short scripted conversation: character lines and learner turns.', 'yes',
                        [('title', 'no', ''), ('situation', 'yes', 'The scene. It sits in a panel that collapses once the learner replies.'), ('goal', 'yes', 'Don\'t spell out the answer here.'),
                         ('role', 'no (proposed)', '`{facts: [{label, value}]}` (1–4 short facts), e.g. `[{"label": "Country", "value": "Japan"}]`. A role card that stays on screen at every learner turn. Facts only: the checker rejects a card that contains an expected answer.'), ('phrase_bank', 'no', 'Screen-wide phrase chips.'), ('turns', 'yes', 'Character turn `{speaker, text, audio}` or learner turn `{learner: {move, required, accepted, near_misses, feedback_no_match, branches?, phrases? (proposed)}}`.'),
                         ('feedback_success', 'no', 'Name the skills shown.'), ('text_fallback', 'no', ''), ('allow_retry', 'no', '')], 'Hint after a miss; "Skip this line" after 2 misses.'),
    'recap': ('App', 'A short list of what the lesson covered (allowed by the validator; the preview renders it, the app player doesn\'t yet).', 'no',
              [('title', 'yes', ''), ('items', 'yes, 1–6', '')], ''),
    'ai_setup': ('App', 'Introduces a scripted conversation scenario (mostly checkpoints).', 'no',
                 [('title', 'yes', ''), ('scenario_id', 'yes', 'Id in the lesson\'s `ai_scenarios`, e.g. B1-C04-AI-01.'), ('useful_language', 'yes (may be empty)', '')], ''),
    'ai_conversation': ('App', 'Plays the scenario named by scenario_id (scripted; not a live AI).', 'yes',
                        [('scenario_id', 'yes', 'The scenario: situation, learner_role, goal, characters, turns, success criteria, rubric.')], 'Assessed in checkpoints: support used per required turn feeds the can-do score.'),
    'checkpoint_intro': ('App', 'The cover of a checkpoint lesson.', 'no', [('title', 'yes', ''), ('subtitle', 'no', ''), ('body', 'no', ''), ('image', 'no', '')], ''),
    'reply_choice': ('Proposed', 'Reply to a character in conversation; the character reacts to your reply.', 'yes',
                     [('title', 'yes (may be null)', ''), ('context', 'yes (may be null)', 'The learner\'s facts.'), ('turn', 'yes', '`{speaker, text, audio}`: what the character says.'), ('prompt', 'yes', ''),
                      ('options', 'yes, 2–4', '`{text, correct, feedback, reply?}`. `reply` is the character\'s answer. For a wrong option, a natural confused reaction.')],
                     'Wrong picks stay marked and the learner tries again; the first right pick collapses the options into a finished conversation.'),
    'open_response': ('Proposed', 'Personal speaking or writing; never graded.', 'yes (first submission)',
                      [('title', 'yes', ''), ('prompt', 'yes', ''), ('situation', 'yes (may be null)', ''), ('support', 'yes (may be null)', '`{kind: frame|keywords, text}`; `\\n` for new lines.'), ('allow_speech', 'yes', ''),
                       ('watch_for', 'yes', '`{pattern (JS RegExp), feedback}`: tips for common slips. Must not fire on the model.'), ('look_for', 'no', '`{pattern, feedback}`: "You used **…**". Detection only, never praise; must fire on the model.'),
                       ('checklist', 'yes, 0–5', 'Self-check about communication goals.'), ('model', 'yes', '`{text, audio}`, shown only on request.'), ('feedback_done', 'yes', 'Neutral next step; nothing was graded.')],
                      'Shows "Saved · not graded", spotted language, tips, the self-check and an optional example.'),
    'word_forms': ('Proposed', 'Groups of related forms (e.g. base → past → participle), each with an example.', 'no',
                   [('title', 'yes', ''), ('intro', 'yes (may be null)', 'The explanation, shown first.'), ('columns', 'yes, 2–3', 'The last column is highlighted as the target.'), ('groups', 'yes, 1–3', '`{label, rows: [{forms, example: {text, audio}}]}` (1–4 rows).'), ('note', 'yes (may be null)', '')], ''),
    'matching': ('Proposed', 'Match two lists, e.g. new words to their meanings (recognition, not recall).', 'yes',
                 [('title', 'yes (may be null)', ''), ('prompt', 'yes', ''), ('left', 'yes, 2–6', '`{id, text, lang?, audio?}`. Ids are lowercase (`egypt`). With audio, tapping the item plays it.'),
                  ('right', 'yes, same number', '`{id, text, lang?}`. `lang: "ar"` for Arabic text. No two right items with the same text, and no item matched to its own text.'),
                  ('pairs', 'yes', '`[left id, right id]` for every left item; one-to-one.'), ('feedback_success', 'yes', 'Shown when every pair is right.'), ('feedback_retry', 'yes', 'Shown when some pairs are wrong; those come apart to try again.')],
                 'Tap one item on each side to pair them (no dragging); tap a paired item to undo. Both columns are shuffled, never in matching order. **Check** grades the whole set as one answer; right pairs lock in. First-try correct only if every pair was right on the first check.'),
}


def load_examples():
    """One real screen per type, preferring the rebuilt B1-C04, then A1, then anything."""
    files = sorted(glob.glob(str(ROOT / 'levels/*/02-pilots/*/data/*.json')))
    files.sort(key=lambda f: (0 if '/b1/' in f and 'ch04' in f else 1 if '/a1/' in f else 2, f))
    found = {}
    for f in files:
        try:
            doc = json.loads(Path(f).read_text())
        except json.JSONDecodeError:
            continue
        if doc.get('schema_version') != 'lc-lesson/0.2':
            continue
        for s in doc['screens']:
            if s['type'] in found:
                continue
            if s['type'] == 'dialogue' and not s.get('listen_first') and 'ch04' in f:
                continue  # prefer showing the listen_first variant
            found[s['type']] = s
    return found


def trim(screen):
    s = dict(screen)
    if isinstance(s.get('turns'), list) and len(s['turns']) > 4:
        s['turns'] = s['turns'][:4] + ['… more turns …']
    if isinstance(s.get('lines'), list) and len(s['lines']) > 4:
        s['lines'] = s['lines'][:4] + ['… more lines …']
    return s


def main():
    examples = load_examples()
    out = [f'# Screen types for LanguaCinema lessons',
           '',
           f'Generated {date.today().isoformat()} by `tools/build_screen_types_doc.py` (field lists from the app validator and `tools/proposed_lc_extensions.ts`; examples are real screens from the current lessons). Don\'t edit by hand.',
           '',
           '**App** types are in the app\'s `lc-lesson/0.2` validator. **Proposed** types and fields are additions the preview renders; the owner will add them to the app later. A new type can be proposed when a lesson needs it (see `prompts/review_lesson.md`).',
           '',
           '## Fields every screen has',
           '',
           '| Field | Notes |',
           '|---|---|',
           '| `id` | `<lesson id>-S01`, `-S02`, …; a screen inserted later gets a letter (`-S07A`) so other ids don\'t change. |',
           '| `type` | One of the types below. |',
           '| `activity_type` | Activity code `AT-01` … `AT-39` (see `00-shared/activity-system/`), or null. |',
           '| `support_level` | `S0` (none) … `S5` (most), or null. |',
           '| `scored`, `critical` | true only in checkpoint lessons. |',
           '| `cta` | The button text, e.g. "Continue", "Finish lesson". |',
           '| `group` | Proposed, optional. Puts consecutive screens in one container, see below. |',
           '| `localizations` | Proposed, optional. Support-language text for the screen\'s guidance, see below. |',
           '',
           '### Groups (proposed)',
           '',
           '`"group": {"id": "countries-a", "title": "Three countries", "mode": "set"}` on each screen of the group. The screens must be consecutive (one run per id), 2–6 of them, with the same mode and title. Not used in checkpoints.',
           '',
           '- `set`: language cards shown together on one page as compact rows (word, audio, meaning, example). Every card still counts as viewed. Use it for 2–4 related words.',
           '- `sequence`: answer screens shown one at a time in a shared frame with "1 of 3" progress. Each keeps its own answer and first-try result. Needs a title.',
           '',
           'A group never merges answers: every screen keeps its id and is recorded on its own.',
           '',
           '### Arabic and English: three kinds of content',
           '',
           '- **Target language:** English targets, audio, answers and patterns. Never translated.',
           '- **Required content:** anything needed to answer, in base fields: Arabic meanings on language cards, recall cues (`cue`), Arabic options, matching items. Always shown.',
           '- **Optional support (proposed):** `"localizations": {"ar": {"prompt": "استمع واختر."}}` for guidance fields only (title, subtitle, context, situation, goal, prompt, secondary_text, note, explanation, intro). Shown under the English as its own right-to-left line when the learner\'s support language is Arabic; hidden when it is off. **Support text off must never hide what an answer needs:** the checker requires every Arabic option or matching item to be taught earlier in required content, and `meaning` can\'t be support text.',
           '',
           'Don\'t join languages in one string ("English · Arabic"); the checker flags it.',
           '',
           '**Audio:** every spoken line is `{text, audio: {text, speaker}}`. The speaker is a character id from the chapter cast, or `narrator`, and the audio text should read the shown text.',
           '',
           '**Images:** `{id: "<screen id lowercase>-<slug>", aspect: "3:2"|"1:1", brief: "… No text in the image.", characters: [...]}`. Images are deferred; the brief is for later artwork.',
           '',
           '**Answer patterns** (`accepted`, `near_misses.pattern`): `(a|b)` for alternatives, `[optional words]`, and slots `{name} {place} {language} {age} {phone} {email}`. Case and punctuation are ignored. The matcher does **not** expand I\'ve, haven\'t, hasn\'t or didn\'t, so write `(I\'ve|I have)`. `[,]` is not allowed, because punctuation is ignored anyway.',
           '',
           '## Types at a glance',
           '',
           '| Type | Group | What it is for | Blocks Continue? |',
           '|---|---|---|---|']
    for t, (group, purpose, blocks, _, _n) in TYPES.items():
        out.append(f'| `{t}` | {group} | {purpose} | {blocks} |')
    for t, (group, purpose, blocks, fields, notes) in TYPES.items():
        out += ['', f'## `{t}` · {group}', '', purpose, '', '| Field | Required | Notes |', '|---|---|---|']
        out += [f'| `{f}` | {req} | {note} |' for f, req, note in fields]
        if notes:
            out += ['', f'**In the player:** {notes}']
        ex = examples.get(t)
        if ex:
            out += ['', f'Example (`{ex["id"]}`):', '', '```json', json.dumps(trim(ex), ensure_ascii=False, indent=1), '```']
        else:
            out += ['', '_No lesson uses this type yet._']
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text('\n'.join(out) + '\n')
    print('wrote', OUT.relative_to(ROOT), len(TYPES), 'types,', sum(t in examples for t in TYPES), 'with real examples')


if __name__ == '__main__':
    main()
