#!/usr/bin/env python3
"""Owner review of the reshaped pilots (28 Nov 2026), applied by hand-written edits, screen by screen.
Run once from the repo root, after apply_to_pilots.py:

    python3 00-project/imports/2026-11-28-chatgpt-engine-improvement-v1/refine_pilots_owner_review.py

Input backup: 00-project/backups/2026-11-28-before-pilot-refinement/. Every existing screen id is kept.
New ids (only where a genuinely new activity is needed): A1-C01-L01-S14 (writing conventions, a
notice right before the orthography choice S07C) and A1-C01-L01-S15 (a short recap before the end).

Content kinds (owner decision):
  - target language: English targets, audio, answers. Never localized.
  - required stimuli and options: anything needed to answer, including Arabic meaning cues
    (language-card meanings, recall cues, Arabic options). Kept in base fields, shown even with
    "Support text: Off".
  - optional support: localizations.ar.<guidance field>. Hidden when the support text is off.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
C01 = ROOT / 'levels/a1/02-pilots/ch01-meeting-someone-new/data/a1_ch1_lesson_01.json'
C02 = ROOT / 'levels/a1/02-pilots/ch02-where-are-you-from/data/a1_ch2_lesson_01.json'


def load(path):
    lesson = json.loads(path.read_text())
    return lesson, {s['id'].rsplit('-', 1)[1]: s for s in lesson['screens']}


def save(path, lesson):
    path.write_text(json.dumps(lesson, indent=2, ensure_ascii=False) + '\n')


def set_ar(screen, **fields):
    """Optional support text; replaces the screen's Arabic localizations."""
    if fields:
        screen['localizations'] = {'ar': fields}
    else:
        screen.pop('localizations', None)


def options_feedback(screen, right, wrong):
    for o in screen['options']:
        o['feedback'] = right if o['correct'] else wrong(o)


def insert_after(lesson, after_id, screen):
    i = next(i for i, s in enumerate(lesson['screens']) if s['id'] == after_id)
    lesson['screens'].insert(i + 1, screen)


def insert_before(lesson, before_id, screen):
    i = next(i for i, s in enumerate(lesson['screens']) if s['id'] == before_id)
    lesson['screens'].insert(i, screen)


def c01():
    lesson, S = load(C01)
    assert 'S14' not in S and 'S15' not in S, 'already refined'
    # Greetings: the Arabic meaning is required content; one shared, simpler note.
    shared = 'Both are greetings. Hi is more casual.'
    S['S03'].update(meaning='مرحبًا', note=shared)
    S['S04'].update(meaning='أهلًا', note=shared)
    for k in ('S03', 'S04'):
        set_ar(S[k], note='كلتاهما تحية، و Hi أقل رسمية.')
    # name: S13 asks for its Arabic meaning, so اسم must be required content. Note dropped (it repeated the example).
    S['S12'].update(meaning='اسم', note=None)
    set_ar(S['S12'])
    options_feedback(S['S13'], 'Yes. name = اسم.', lambda o: 'That one means Hello. name = اسم.' if o['text'] == 'مرحبًا' else 'Not this one. name = اسم.')
    # I'm Leo first; the other two are alternatives.
    S['S06'].update(lead_first=True, note='Start with I’m Leo. The other two are also correct.')
    set_ar(S['S06'], note='ابدأ بـ I’m Leo. والعبارتان الأخريان صحيحتان أيضًا.')
    # S07: the contraction only. Written conventions move to the new S14.
    S['S07'].update(title='I’m = I am', explanation='**I’m** is the short form of **I am**. They mean the same.')
    S['S07']['examples'][0]['label'] = 'Full form'
    S['S07']['examples'][1]['label'] = 'Short form'
    set_ar(S['S07'], explanation='I’m هي الصيغة المختصرة من I am، والمعنى واحد.')
    S['S09']['feedback_clear'] = 'Good. Play the model again and compare.'
    alex = lambda t: {'text': t, 'speaker': 'alex'}
    insert_before(lesson, 'A1-C01-L01-S07C', {
        'id': 'A1-C01-L01-S14', 'type': 'notice', 'activity_type': 'AT-11', 'support_level': 'S1', 'scored': False, 'critical': False, 'cta': 'Continue',
        'title': 'Writing I’m and names',
        'explanation': 'When you write, use a capital **I**, a capital letter at the start of a name, an apostrophe in **I’m** and a full stop.',
        'examples': [
            {'text': "I'm Alex.", 'audio': alex("I'm Alex."), 'highlight': ['I', 'A'], 'label': 'Capital letters'},
            {'text': "I'm Alex.", 'audio': alex("I'm Alex."), 'highlight': ["'", '.'], 'label': 'Apostrophe and full stop'},
        ],
        'image': None,
        'localizations': {'ar': {'explanation': 'عند الكتابة: حرف I كبير، وحرف كبير في أول الاسم، وعلامة الاختصار في I’m، ونقطة في النهاية.'}},
        'authoring_note': 'Owner review 28 Nov: written conventions separated from the contraction (S07) and shown right before the orthography choice (S07C).',
    })
    S['S08'].update(secondary_text='Check the capital letters and the full stop.',
                    feedback_success='Good. Now check it: capital I, capital M, full stop.',
                    feedback_no_match='Write: **I\'m Mia.**')
    for n in S['S08']['near_misses']:
        n['feedback'] = {'Mia.': 'Add I’m before Mia.', 'I Mia.': 'Use I’m before Mia.', "I'm {name}.": 'Use the name Mia.'}.get(n['pattern'], n['feedback'])
    # Assigned name: the role card shows the fact, the prompt doesn't repeat it.
    S['S10'].update(prompt='Say hello to Maya and give your name.', role={'facts': [{'label': 'Name', 'value': 'Leo'}]},
                    feedback_success='Good. You greeted Maya and gave the name Leo.')
    S['S11'].update(feedback_success='Good. You said hello and gave a name.', cta='Continue')
    recap = ['Hello. · Hi.', 'I’m Leo. = I am Leo.', 'name = اسم']
    insert_after(lesson, 'A1-C01-L01-S11', {
        'id': 'A1-C01-L01-S15', 'type': 'recap', 'activity_type': None, 'support_level': None, 'scored': False, 'critical': False, 'cta': 'Finish lesson',
        'title': 'Today you learned', 'items': recap,
        'authoring_note': 'Owner review 28 Nov: a short recap the learner sees (the completion screen does not show completion.recap).',
    })
    lesson['completion']['recap'] = recap
    save(C01, lesson)
    print('A1-C01-L01:', len(lesson['screens']), 'screens')


def recall(screen, english, arabic, confusable):
    screen.update(prompt='Say it in English.', cue={'text': arabic, 'lang': 'ar'},
                  feedback_success=f'Yes: {english}.', feedback_no_match=f'It’s {english}. Try saying it.')
    screen.pop('secondary_text', None)  # the Type instead control already offers typing
    set_ar(screen, prompt='قلها بالإنجليزية.')
    for n in screen['near_misses']:
        n['feedback'] = 'Say it in English.' if n['pattern'] == arabic else f'{confusable[0]} is {confusable[1]}. Try again.'


def c02():
    lesson, S = load(C02)
    assert 'cue' not in S['S19'], 'already refined'
    S['S11']['note'] = None  # repeated the meaning
    for k in ('S12', 'S13', 'S14', 'S15', 'S16', 'S17'):
        S[k]['note'] = 'Listen and say each country.'
    S['S03'].update(example=None, note=None)  # identical question example; repeated meaning
    S['S04']['target']['highlight'] = ['Brazil']
    S['S04']['example']['highlight'] = ['Japan']
    S['S04']['note'] = 'Change the country. I am from = I’m from.'
    set_ar(S['S04'], note='غيّر اسم البلد. و I am from لها المعنى نفسه.')
    options_feedback(S['S05'], 'Yes: Japan = اليابان.', lambda o: 'Not this one. Listen again.')
    options_feedback(S['S21'], 'Yes: Australia = أستراليا.', lambda o: 'Not this one. Listen again.')
    options_feedback(S['S29'], 'Yes: Egypt = مصر.', lambda o: 'Not this one. Egypt = مصر.')
    recall(S['S19'], 'Brazil', 'البرازيل', ('Egypt', 'مصر'))
    recall(S['S20'], 'Japan', 'اليابان', ('China', 'الصين'))
    recall(S['S18'], 'Egypt', 'مصر', ('Brazil', 'البرازيل'))
    recall(S['S22'], 'China', 'الصين', ('Japan', 'اليابان'))
    recall(S['S23'], 'Italy', 'إيطاليا', ('Australia', 'أستراليا'))
    recall(S['S24'], 'Australia', 'أستراليا', ('Italy', 'إيطاليا'))
    recall(S['S28'], 'country', 'بلد', ('city', 'مدينة'))
    S['S07']['feedback_clear'] = 'Good. Play Maya’s question again and compare.'
    S['S08'].update(feedback_success='Good. You said where you are from.', feedback_no_match="Say: **I'm from Italy.** Or use your own country.")
    S['S09']['feedback_success'] = 'Yes. That’s the question.'
    # Role-play: the country stays visible on the role card; the goal no longer spells out the answer.
    S10 = S['S10']
    S10.update(role={'facts': [{'label': 'Country', 'value': 'Japan'}]}, goal='Ask Mia where she is from. Then answer her question.',
               feedback_success='Well done. You asked Mia and told her your country.')
    closing = [t for t in S10['turns'] if t.get('text') == 'OK.']
    assert len(closing) == 1
    closing[0].update(text='Japan! Nice to meet you.', audio={'text': 'Japan! Nice to meet you.', 'speaker': 'mia'})  # taught in A1-C01-L02
    for t in S10['turns']:
        for n in t.get('learner', {}).get('near_misses', []):
            if n['feedback'] == 'Use Japan for this practice.':
                n['feedback'] = 'Check your role card: your country is Japan.'
    save(C02, lesson)
    print('A1-C02-L01:', len(lesson['screens']), 'screens')


if __name__ == '__main__':
    c01()
    c02()
