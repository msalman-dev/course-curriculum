#!/usr/bin/env python3
"""Final minor corrections from the owner's approval review (28 Nov 2026), making the two pilots the
reference lessons v1.0. Run once from the repo root, after refine_pilots_owner_review.py:

    python3 00-project/imports/2026-11-28-chatgpt-engine-improvement-v1/finalize_reference_v1_0.py

Backup: 00-project/backups/2026-11-28-before-reference-v1.0/. No ids change; no screens are added.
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


lesson, S = load(C01)
assert 'supporting' not in lesson['target_language'], 'already finalized'
# S06 presents the alternative name statements explicitly: supporting (recognition) targets, not incidental exposure.
tl = lesson['target_language']
tl['supporting'] = [x for x in tl['exposure'] if x in ('I am [name].', 'My name is [name].', "My name's [name].")]
tl['exposure'] = [x for x in tl['exposure'] if x not in tl['supporting']]
# S14: one mark per example, the mark named in the label (the preview boxes punctuation-only highlights).
alex = {'text': "I'm Alex.", 'speaker': 'alex'}
S['S14']['examples'] = [
    {'text': "I'm Alex.", 'audio': dict(alex), 'highlight': ['I', 'A'], 'label': 'Capital letters'},
    {'text': "I'm Alex.", 'audio': dict(alex), 'highlight': ["'"], 'label': "Apostrophe ( ' ) in I'm"},
    {'text': "I'm Alex.", 'audio': dict(alex), 'highlight': ['.'], 'label': 'Full stop ( . ) at the end'},
]
# S08: true for every accepted answer (I'm Mia. / My name is Mia. / My name's Mia.).
S['S08']['feedback_success'] = 'Well done! Check the capital letters, any apostrophe and the full stop.'
save(C01, lesson)

lesson, S = load(C02)
# S26: the required Arabic cue is the stimulus, apart from the English instruction.
S['S26'].update(prompt='Choose the English word.', stimulus={'text': 'إيطاليا'})
S['S26']['localizations'] = {'ar': {'prompt': 'اختر الكلمة الإنجليزية.'}}
# S28: both Arabic words for "country", as on the S11 card.
S['S28']['cue'] = {'text': 'دولة / بلد', 'lang': 'ar'}
if not any(n['pattern'] == 'دولة' for n in S['S28']['near_misses']):
    S['S28']['near_misses'].insert(1, {'pattern': 'دولة', 'feedback': 'Say it in English.'})
save(C02, lesson)
print('done')
